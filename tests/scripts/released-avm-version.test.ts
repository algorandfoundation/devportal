import { describe, expect, it } from 'vitest';
import {
  logicSigVersionOf,
  parseCurrentConsensusVersion,
  releasedAvmVersion,
} from '../../scripts/released-avm-version.js';

// Trimmed from go-algorand v5.1.1-stable, keeping the shapes that matter:
// a protocol copied from the previous one without changing LogicSigVersion
// (v43), a future protocol that does change it, a separate network series,
// and trailing comments.
const PROTOCOL_SRC = `
// ConsensusFuture is a protocol that should not appear in any production
// network, but is used to test features before they are released.
const ConsensusFuture = ConsensusVersion(
	"future",
)

// ConsensusCurrentVersion is the latest version and should be used
// when a specific version is not provided.
const ConsensusCurrentVersion = ConsensusV43
`;

const CONFIG_SRC = `
func initConsensusProtocols() {
	v41 := v40
	v41.ApprovedUpgrades = map[protocol.ConsensusVersion]uint64{}
	v41.LogicSigVersion = 12
	Consensus[protocol.ConsensusV41] = v41

	v42 := v41
	v42.LogicSigVersion = 13
	Consensus[protocol.ConsensusV42] = v42

	// v43 is a fix-only release, so it keeps v42's LogicSigVersion.
	v43 := v42
	v43.CloseRequiresBaseMinBalance = true

	Consensus[protocol.ConsensusV43] = v43

	vFuture := v43
	vFuture.LogicSigVersion = 14 // When moving this to a release, put a new higher LogicSigVersion here
	Consensus[protocol.ConsensusFuture] = vFuture

	vFnet5 := v41
	vFnet5.LogicSigVersion = 13
	Consensus[protocol.ConsensusVFnet5] = vFnet5
}
`;

// v40 has to exist for v41 to copy; prepend a minimal chain.
const CONFIG = `
	v39 := v38
	v39.LogicSigVersion = 10
	Consensus[protocol.ConsensusV39] = v39
	v40 := v39
	v40.LogicSigVersion = 11
	Consensus[protocol.ConsensusV40] = v40
${CONFIG_SRC}`;

describe('parseCurrentConsensusVersion', () => {
  it('reads the constant ConsensusCurrentVersion points to', () => {
    expect(parseCurrentConsensusVersion(PROTOCOL_SRC)).toBe('ConsensusV43');
  });

  it('fails loudly when the constant is missing', () => {
    expect(() =>
      parseCurrentConsensusVersion('const ConsensusFuture = x'),
    ).toThrow(/ConsensusCurrentVersion/);
  });
});

describe('logicSigVersionOf', () => {
  it('follows a copy that does not change LogicSigVersion', () => {
    expect(logicSigVersionOf(CONFIG, 'ConsensusV43')).toBe(13);
  });

  it('reads an explicit assignment, ignoring trailing comments', () => {
    expect(logicSigVersionOf(CONFIG, 'ConsensusFuture')).toBe(14);
  });

  it('snapshots the value at registration, as Go copies structs by value', () => {
    const src = `
	v1 := v0
	v1.LogicSigVersion = 5
	Consensus[protocol.ConsensusV1] = v1
	v1.LogicSigVersion = 6
`;
    expect(logicSigVersionOf(src, 'ConsensusV1')).toBe(5);
  });

  it('fails loudly for a protocol that is not registered', () => {
    expect(() => logicSigVersionOf(CONFIG, 'ConsensusV99')).toThrow(
      /ConsensusV99/,
    );
  });

  it('fails loudly when the version cannot be traced', () => {
    const src = `
	v1 := ConsensusParams{}
	Consensus[protocol.ConsensusV1] = v1
`;
    expect(() => logicSigVersionOf(src, 'ConsensusV1')).toThrow(
      /LogicSigVersion/,
    );
  });
});

describe('releasedAvmVersion', () => {
  it('is the current protocol’s version, not the future protocol’s', () => {
    // The regression: v5.1.1-stable bundles langspec_v14.json, but only
    // ConsensusFuture enables v14. Production stays on 13.
    expect(releasedAvmVersion(PROTOCOL_SRC, CONFIG)).toBe(13);
  });

  it('moves when a release makes a newer protocol current', () => {
    const protocol = PROTOCOL_SRC.replace('ConsensusV43', 'ConsensusFuture');
    expect(releasedAvmVersion(protocol, CONFIG)).toBe(14);
  });
});
