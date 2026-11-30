/**
 * Released AVM version, derived from go-algorand's consensus parameters.
 *
 * A go-algorand release can bundle the language spec for an AVM version that
 * no production network can use yet: v5.1.1-stable ships `langspec_v14.json`,
 * but only the experimental `ConsensusFuture` protocol sets
 * `LogicSigVersion = 14`. The version a release actually puts into production
 * is the `LogicSigVersion` of its current consensus protocol, so that is what
 * this module computes:
 *
 * 1. `protocol/consensus.go` names the current protocol:
 *        const ConsensusCurrentVersion = ConsensusV43
 * 2. `config/consensus.go` builds each protocol by copying the previous one
 *    and overriding fields, then registers it:
 *        v43 := v42                        // inherits LogicSigVersion 13
 *        Consensus[protocol.ConsensusV43] = v43
 *    Replaying those copies and assignments in order gives the
 *    `LogicSigVersion` of the registered current protocol.
 *
 * The functions here are pure (source text in, number out) so they can be
 * tested against fixtures; scripts/update-opcodes.ts does the fetching.
 */

/** Name of the constant `ConsensusCurrentVersion` points to, e.g. `ConsensusV43`. */
export function parseCurrentConsensusVersion(protocolSource: string): string {
  const match = protocolSource.match(
    /^\s*const\s+ConsensusCurrentVersion\s*=\s*(\w+)\s*$/m,
  );
  if (!match) {
    throw new Error(
      'Could not find `const ConsensusCurrentVersion = ...` in protocol/consensus.go.',
    );
  }
  return match[1];
}

/**
 * `LogicSigVersion` of the protocol registered as `Consensus[protocol.<name>]`
 * in config/consensus.go, replaying variable copies in source order.
 *
 * Go structs are copied by value, so a protocol keeps the `LogicSigVersion`
 * its variable had at the moment it was registered; later changes to that
 * variable (or to copies of it) do not affect it.
 */
export function logicSigVersionOf(
  configSource: string,
  protocolName: string,
): number {
  const versions = new Map<string, number | undefined>();
  const registered = new Map<string, number | undefined>();

  const copy = /^\s*(\w+)\s*:=\s*(\w+)\s*(?:\/\/.*)?$/;
  const assign = /^\s*(\w+)\.LogicSigVersion\s*=\s*(\d+)\b/;
  const register =
    /^\s*Consensus\[protocol\.(\w+)\]\s*=\s*(\w+)\s*(?:\/\/.*)?$/;

  for (const line of configSource.split('\n')) {
    let m: RegExpMatchArray | null;
    if ((m = line.match(assign))) {
      versions.set(m[1], Number(m[2]));
    } else if ((m = line.match(register))) {
      registered.set(m[1], versions.get(m[2]));
    } else if ((m = line.match(copy)) && versions.has(m[2])) {
      versions.set(m[1], versions.get(m[2]));
    } else if ((m = line.match(copy))) {
      // Copy of something we have no LogicSigVersion for (e.g. a struct
      // literal's variable before its first assignment).
      versions.set(m[1], undefined);
    }
  }

  if (!registered.has(protocolName)) {
    throw new Error(
      `config/consensus.go does not register Consensus[protocol.${protocolName}].`,
    );
  }
  const version = registered.get(protocolName);
  if (version === undefined) {
    throw new Error(
      `Could not determine LogicSigVersion for ${protocolName} from config/consensus.go.`,
    );
  }
  return version;
}

/** AVM version enabled by the current consensus protocol of a release. */
export function releasedAvmVersion(
  protocolSource: string,
  configSource: string,
): number {
  return logicSigVersionOf(
    configSource,
    parseCurrentConsensusVersion(protocolSource),
  );
}
