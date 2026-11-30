---
title: "algopy.op"
---

<div class="api-ref">

## Module Contents

### Classes

| Name | Description |
|-----------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| [`EC`](#class-ec)                                           | Available values for the `EC` enum                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| [`Base64`](#class-base64)                                   | Available values for the `base64` enum                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| [`ECDSA`](#class-ecdsa)                                     | Available values for the `ECDSA` enum                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| [`MiMCConfigurations`](#class-mimcconfigurations)           | Available values for the `Mimc Configurations` enum                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| [`Poseidon2Configurations`](#class-poseidon2configurations) | Available values for the `Poseidon2 Configurations` enum                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| [`VrfVerify`](#class-vrfverify)                             | Available values for the `vrf_verify` enum                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| [`AcctParamsGet`](#class-acctparamsget)                     | X is field F from account A. Y is 1 if A owns positive algos, else 0<br/>Native TEAL op: [`acct_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#acct_params_get)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| [`AppBox`](#class-appbox)                                   | Get or modify the box state of an app, subject to its box access settings<br/>Native TEAL ops: [`app_box_create`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_box_create), [`app_box_del`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_box_del), [`app_box_extract`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_box_extract), [`app_box_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_box_get), [`app_box_len`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_box_len), [`app_box_put`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_box_put), [`app_box_replace`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_box_replace), [`app_box_resize`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_box_resize), [`app_box_splice`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_box_splice) |
| [`AppGlobal`](#class-appglobal)                             | Get or modify Global app state<br/>Native TEAL ops: [`app_global_del`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_global_del), [`app_global_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_global_get), [`app_global_get_ex`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_global_get_ex), [`app_global_put`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_global_put)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| [`AppLocal`](#class-applocal)                               | Get or modify Local app state<br/>Native TEAL ops: [`app_local_del`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_local_del), [`app_local_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_local_get), [`app_local_get_ex`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_local_get_ex), [`app_local_put`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_local_put)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| [`AppParamsGet`](#class-appparamsget)                       | X is field F from app A. Y is 1 if A exists, else 0 params: Txn.ForeignApps offset or an \_available_ app id. Return: did_exist flag (1 if the application existed and 0 otherwise), value.<br/>Native TEAL op: [`app_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_params_get)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| [`AppParamsSet`](#class-appparamsset)                       | set field F of the current app to A<br/>Native TEAL op: [`app_params_set`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_params_set)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| [`AssetHoldingGet`](#class-assetholdingget)                 | X is field F from account A’s holding of asset B. Y is 1 if A is opted into B, else 0 params: Txn.Accounts offset (or, since v4, an \_available_ address), asset id (or, since v4, a Txn.ForeignAssets offset). Return: did_exist flag (1 if the asset existed and 0 otherwise), value.<br/>Native TEAL op: [`asset_holding_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#asset_holding_get)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| [`AssetParamsGet`](#class-assetparamsget)                   | X is field F from asset A. Y is 1 if A exists, else 0 params: Txn.ForeignAssets offset (or, since v4, an \_available_ asset id. Return: did_exist flag (1 if the asset existed and 0 otherwise), value.<br/>Native TEAL op: [`asset_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#asset_params_get)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| [`Block`](#class-block)                                     | field F of block A. Fail unless A falls between txn.LastValid-1002 and txn.FirstValid (exclusive)<br/>Native TEAL op: [`block`](https://dev.algorand.co/reference/algorand-teal/opcodes/#block)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| [`Box`](#class-box)                                         | Get or modify box state<br/>Native TEAL ops: [`box_create`](https://dev.algorand.co/reference/algorand-teal/opcodes/#box_create), [`box_del`](https://dev.algorand.co/reference/algorand-teal/opcodes/#box_del), [`box_extract`](https://dev.algorand.co/reference/algorand-teal/opcodes/#box_extract), [`box_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#box_get), [`box_len`](https://dev.algorand.co/reference/algorand-teal/opcodes/#box_len), [`box_put`](https://dev.algorand.co/reference/algorand-teal/opcodes/#box_put), [`box_replace`](https://dev.algorand.co/reference/algorand-teal/opcodes/#box_replace), [`box_resize`](https://dev.algorand.co/reference/algorand-teal/opcodes/#box_resize), [`box_splice`](https://dev.algorand.co/reference/algorand-teal/opcodes/#box_splice)                                                                                                                                                               |
| [`EllipticCurve`](#class-ellipticcurve)                     | Elliptic Curve functions<br/>Native TEAL ops: [`ec_add`](https://dev.algorand.co/reference/algorand-teal/opcodes/#ec_add), [`ec_map_to`](https://dev.algorand.co/reference/algorand-teal/opcodes/#ec_map_to), [`ec_multi_scalar_mul`](https://dev.algorand.co/reference/algorand-teal/opcodes/#ec_multi_scalar_mul), [`ec_pairing_check`](https://dev.algorand.co/reference/algorand-teal/opcodes/#ec_pairing_check), [`ec_scalar_mul`](https://dev.algorand.co/reference/algorand-teal/opcodes/#ec_scalar_mul), [`ec_subgroup_check`](https://dev.algorand.co/reference/algorand-teal/opcodes/#ec_subgroup_check)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| [`GITxn`](#class-gitxn)                                     | Get values for inner transaction in the last group submitted<br/>Native TEAL ops: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn), [`gitxnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxnas)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| [`GTxn`](#class-gtxn)                                       | Get values for transactions in the current group<br/>Native TEAL ops: [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns), [`gtxnsas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxnsas)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| [`Global`](#class-global)                                   | Get Global values<br/>Native TEAL op: [`global`](https://dev.algorand.co/reference/algorand-teal/opcodes/#global)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| [`ITxn`](#class-itxn)                                       | Get values for the last inner transaction<br/>Native TEAL ops: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn), [`itxnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxnas)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| [`ITxnCreate`](#class-itxncreate)                           | Create inner transactions<br/>Native TEAL ops: [`itxn_begin`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_begin), [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field), [`itxn_next`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_next), [`itxn_submit`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_submit)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| [`JsonRef`](#class-jsonref)                                 | key B’s value, of type R, from a [valid](/docs/algorand-python/python/latest/api/algopy/jsonspec/) utf-8 encoded json object A \_Warning_: Usage should be restricted to very rare use cases, as JSON decoding is expensive and quite limited. In addition, JSON objects are large and not optimized for size.  Almost all smart contracts should use simpler and smaller methods (such as the [ABI](https://arc.algorand.foundation/ARCs/arc-0004). This opcode should only be used in cases where JSON is only available option, e.g. when a third-party only signs JSON.<br/>Native TEAL op: [`json_ref`](https://dev.algorand.co/reference/algorand-teal/opcodes/#json_ref)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| [`Scratch`](#class-scratch)                                 | Load or store scratch values<br/>Native TEAL ops: [`loads`](https://dev.algorand.co/reference/algorand-teal/opcodes/#loads), [`stores`](https://dev.algorand.co/reference/algorand-teal/opcodes/#stores)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| [`Txn`](#class-txn)                                         | Get values for the current executing transaction<br/>Native TEAL ops: [`txn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#txn), [`txnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#txnas)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| [`VoterParamsGet`](#class-voterparamsget)                   | X is field F from online account A as of the balance round: 320 rounds before the current round. Y is 1 if A had positive algos online in the agreement round, else Y is 0 and X is a type specific zero-value<br/>Native TEAL op: [`voter_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#voter_params_get)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |

### Functions

| Name | Description |
|---------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| [`addw`](#addw)                               | A plus B as a 128-bit result. X is the carry-bit, Y is the low-order 64 bits.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| [`app_opted_in`](#app_opted_in)               | 1 if account A is opted in to application B, else 0<br/>params: Txn.Accounts offset (or, since v4, an \_available_ account address), \_available_ application id (or, since v4, a Txn.ForeignApps offset). Return: 1 if opted in and 0 otherwise.                                                                                                                                                                                                                                                                                                                                                                                   |
| [`arg`](#arg)                                 | Ath LogicSig argument                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| [`balance`](#balance)                         | balance for account A, in microalgos. The balance is observed after the effects of previous transactions in the group, and after the fee for the current transaction is deducted. Changes caused by inner transactions are observable immediately following `itxn_submit`<br/>params: Txn.Accounts offset (or, since v4, an \_available_ account address), \_available_ application id (or, since v4, a Txn.ForeignApps offset). Return: value.                                                                                                                                                                                     |
| [`base64_decode`](#base64_decode)             | decode A which was base64-encoded using \_encoding_ E. Fail if A is not base64 encoded with encoding E<br/>\_Warning_: Usage should be restricted to very rare use cases. In almost all cases, smart contracts should directly handle non-encoded byte-strings. This opcode should only be used in cases where base64 is the only available option, e.g. interoperability with a third-party that only signs base64 strings.                                                                                                                                                                                                        |
| [`bitlen`](#bitlen)                           | The highest set bit in A. If A is a byte-array, it is interpreted as a big-endian unsigned integer. bitlen of 0 is 0, bitlen of 8 is 4<br/>bitlen interprets arrays as big-endian integers, unlike setbit/getbit                                                                                                                                                                                                                                                                                                                                                                                                                    |
| [`bsqrt`](#bsqrt)                             | The largest integer I such that I^2 <= A. A and I are interpreted as big-endian unsigned integers                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| [`btoi`](#btoi)                               | converts big-endian byte array A to uint64. Fails if len(A) > 8. Padded by leading 0s if len(A) < 8.<br/>`btoi` fails if the input is longer than 8 bytes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| [`bzero`](#bzero)                             | zero filled byte-array of length A                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| [`concat`](#concat)                           | join A and B<br/>`concat` fails if the result would be greater than 4096 bytes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| [`divmodw`](#divmodw)                         | W,X = (A,B / C,D); Y,Z = (A,B modulo C,D)<br/>The notation J,K indicates that two uint64 values J and K are interpreted as a uint128 value, with J as the high uint64 and K the low.                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| [`divw`](#divw)                               | A,B / C. Fail if C == 0 or if result overflows.<br/>The notation A,B indicates that A and B are interpreted as a uint128 value, with A as the high uint64 and B the low.                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| [`ecdsa_pk_decompress`](#ecdsa_pk_decompress) | decompress pubkey A into components X, Y<br/>The 33 byte public key in a compressed form to be decompressed into X and Y (top) components. All values are big-endian encoded.                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| [`ecdsa_pk_recover`](#ecdsa_pk_recover)       | for (data A, recovery id B, signature C, D) recover a public key<br/>S (top) and R elements of a signature, recovery id and data (bottom) are expected on the stack and used to deriver a public key. All values are big-endian encoded. The signed data must be 32 bytes long.                                                                                                                                                                                                                                                                                                                                                     |
| [`ecdsa_verify`](#ecdsa_verify)               | for (data A, signature B, C and pubkey D, E) verify the signature of the data against the pubkey => {0 or 1}<br/>The 32 byte Y-component of a public key is the last element on the stack, preceded by X-component of a pubkey, preceded by S and R components of a signature, preceded by the data that is fifth element on the stack. All values are big-endian encoded. The signed data must be 32 bytes long, and signatures in lower-S form are only accepted.                                                                                                                                                                 |
| [`ed25519verify`](#ed25519verify)             | for (data A, signature B, pubkey C) verify the signature of (“ProgData” || program_hash || data) against the pubkey => {0 or 1}<br/>The 32 byte public key is the last element on the stack, preceded by the 64 byte signature at the second-to-last element on the stack, preceded by the data which was signed at the third-to-last element on the stack.                                                                                                                                                                                                                                                                         |
| [`ed25519verify_bare`](#ed25519verify_bare)   | for (data A, signature B, pubkey C) verify the signature of the data against the pubkey => {0 or 1}                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| [`err`](#err)                                 | Fail immediately.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| [`exit`](#exit)                               | use A as success value; end                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| [`exp`](#exp)                                 | A raised to the Bth power. Fail if A == B == 0 and on overflow                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| [`expw`](#expw)                               | A raised to the Bth power as a 128-bit result in two uint64s. X is the high 64 bits, Y is the low. Fail if A == B == 0 or if the results exceeds 2^128-1                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| [`extract`](#extract)                         | A range of bytes from A starting at B up to but not including B+C. If B+C is larger than the array length, the program fails                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| [`extract_uint16`](#extract_uint16)           | A uint16 formed from a range of big-endian bytes from A starting at B up to but not including B+2. If B+2 is larger than the array length, the program fails                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| [`extract_uint32`](#extract_uint32)           | A uint32 formed from a range of big-endian bytes from A starting at B up to but not including B+4. If B+4 is larger than the array length, the program fails                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| [`extract_uint64`](#extract_uint64)           | A uint64 formed from a range of big-endian bytes from A starting at B up to but not including B+8. If B+8 is larger than the array length, the program fails                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| [`falcon_verify`](#falcon_verify)             | for (data A, deterministic FALCON-1024 compressed-format signature B, pubkey C) verify the signature of data against the pubkey => {0 or 1}<br/>Signature B is variable-length, with maximum size 1423 bytes.<br/>Min AVM version: 12                                                                                                                                                                                                                                                                                                                                                                                               |
| [`gaid`](#gaid)                               | ID of the asset or application created in the Ath transaction of the current group<br/>`gaids` fails unless the requested transaction created an asset or application and A < GroupIndex.                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| [`getbit`](#getbit)                           | Bth bit of (byte-array or integer) A. If B is greater than or equal to the bit length of the value (8\*byte length), the program fails<br/>see explanation of bit ordering in setbit                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| [`getbyte`](#getbyte)                         | Bth byte of A, as an integer. If B is greater than or equal to the array length, the program fails                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| [`gload_bytes`](#gload_bytes)                 | Bth scratch space value of the Ath transaction in the current group                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| [`gload_uint64`](#gload_uint64)               | Bth scratch space value of the Ath transaction in the current group                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| [`itob`](#itob)                               | converts uint64 A to big-endian byte array, always of length 8                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| [`keccak256`](#keccak256)                     | Keccak256 hash of value A, yields [32]byte                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| [`mimc`](#mimc)                               | MiMC hash of scalars A, using curve and parameters specified by configuration C<br/>A is a non-empty list of concatenated 32 byte big-endian unsigned integer scalars.  Fail if A’s length is not a multiple of 32 or any element is greater than or equal to the scalar field modulus.                                                                                                                                                                                                                                                                                                                                             |
| [`min_balance`](#min_balance)                 | minimum required balance for account A, in microalgos. Required balance is affected by ASA, App, and Box usage. When creating or opting into an app, the minimum balance grows before the app code runs, therefore the increase is visible there. When deleting or closing out, the minimum balance decreases after the app executes. Changes caused by inner transactions or box usage are observable immediately following the opcode effecting the change.<br/>params: Txn.Accounts offset (or, since v4, an \_available_ account address), \_available_ application id (or, since v4, a Txn.ForeignApps offset). Return: value. |
| [`mulw`](#mulw)                               | A times B as a 128-bit result in two uint64s. X is the high 64 bits, Y is the low                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| [`online_stake`](#online_stake)               | the total online stake in the agreement round<br/>Min AVM version: 11                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| [`poseidon2`](#poseidon2)                     | Poseidon2 hash of scalars A, using curve and parameters specified by configuration C<br/>A is a non-empty list of concatenated 32 byte big-endian unsigned integer scalars. Fail if A’s length is not a multiple of 32 or any element is greater than or equal to the scalar field modulus.                                                                                                                                                                                                                                                                                                                                         |
| [`replace`](#replace)                         | Copy of A with the bytes starting at B replaced by the bytes of C. Fails if B+len(C) exceeds len(A)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| [`select_bytes`](#select_bytes)               | selects one of two values based on top-of-stack: B if C != 0, else A                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| [`select_uint64`](#select_uint64)             | selects one of two values based on top-of-stack: B if C != 0, else A                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| [`setbit_bytes`](#setbit_bytes)               | Copy of (byte-array or integer) A, with the Bth bit set to (0 or 1) C. If B is greater than or equal to the bit length of the value (8\*byte length), the program fails<br/>When A is a uint64, index 0 is the least significant bit. Setting bit 3 to 1 on the integer 0 yields 8, or 2^3. When A is a byte array, index 0 is the leftmost bit of the leftmost byte. Setting bits 0 through 11 to 1 in a 4-byte-array of 0s yields the byte array 0xfff00000. Setting bit 3 to 1 on the 1-byte-array 0x00 yields the byte array 0x10.                                                                                              |
| [`setbit_uint64`](#setbit_uint64)             | Copy of (byte-array or integer) A, with the Bth bit set to (0 or 1) C. If B is greater than or equal to the bit length of the value (8\*byte length), the program fails<br/>When A is a uint64, index 0 is the least significant bit. Setting bit 3 to 1 on the integer 0 yields 8, or 2^3. When A is a byte array, index 0 is the leftmost bit of the leftmost byte. Setting bits 0 through 11 to 1 in a 4-byte-array of 0s yields the byte array 0xfff00000. Setting bit 3 to 1 on the 1-byte-array 0x00 yields the byte array 0x10.                                                                                              |
| [`setbyte`](#setbyte)                         | Copy of A with the Bth byte set to small integer (between 0..255) C. If B is greater than or equal to the array length, the program fails                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| [`sha256`](#sha256)                           | SHA256 hash of value A, yields [32]byte                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| [`sha3_256`](#sha3_256)                       | SHA3_256 hash of value A, yields [32]byte                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| [`sha512`](#sha512)                           | SHA512 of value A, yields [64]byte<br/>Min AVM version: 13                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| [`sha512_256`](#sha512_256)                   | SHA512_256 hash of value A, yields [32]byte                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| [`shl`](#shl)                                 | A times 2^B, modulo 2^64                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| [`shr`](#shr)                                 | A divided by 2^B                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| [`sqrt`](#sqrt)                               | The largest integer I such that I^2 <= A                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| [`substring`](#substring)                     | A range of bytes from A starting at B up to but not including C. If C < B, or either is larger than the array length, the program fails                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| [`sumhash512`](#sumhash512)                   | sumhash512 of value A, yields [64]byte<br/>Min AVM version: 14                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| [`vrf_verify`](#vrf_verify)                   | Verify the proof B of message A against pubkey C. Returns vrf output and verification flag.<br/>`VrfAlgorand` is the VRF used in Algorand. It is ECVRF-ED25519-SHA512-Elligator2, specified in the IETF internet draft [draft-irtf-cfrg-vrf-03](https://datatracker.ietf.org/doc/draft-irtf-cfrg-vrf/03/).                                                                                                                                                                                                                                                              |

### API

### *class* EC

Bases: `str`

Available values for the `EC` enum

### Initialization

Initialize self.  See help(type(self)) for accurate signature.

#### EC.BN254g1 *: [EC](#class-ec)*

G1 of the BN254 curve. Points encoded as 32 byte X following by 32 byte Y

#### EC.BN254g2 *: [EC](#class-ec)*

G2 of the BN254 curve. Points encoded as 64 byte X following by 64 byte Y

#### EC.BLS12_381g1 *: [EC](#class-ec)*

G1 of the BLS 12-381 curve. Points encoded as 48 byte X following by 48 byte Y

#### EC.BLS12_381g2 *: [EC](#class-ec)*

G2 of the BLS 12-381 curve. Points encoded as 96 byte X following by 96 byte Y

#### EC.capitalize

<div class="api-signature">

EC.capitalize()

</div>

Return a capitalized version of the string.

More specifically, make the first character have upper case and the rest lower
case.

#### EC.casefold

<div class="api-signature">

EC.casefold()

</div>

Return a version of the string suitable for caseless comparisons.

#### EC.center

<div class="api-signature">

EC.center()

</div>

Return a centered string of length width.

Padding is done using the specified fill character (default is a space).

#### EC.count

<div class="api-signature">

EC.count()

</div>

Return the number of non-overlapping occurrences of substring sub in
string S[start:end].  Optional arguments start and end are
interpreted as in slice notation.

#### EC.encode

<div class="api-signature">

EC.encode()

</div>

Encode the string using the codec registered for encoding.

encoding
: The encoding in which to encode the string.

errors
: The error handling scheme to use for encoding errors.
  The default is ‘strict’ meaning that encoding errors raise a
  UnicodeEncodeError.  Other possible values are ‘ignore’, ‘replace’ and
  ‘xmlcharrefreplace’ as well as any other name registered with
  codecs.register_error that can handle UnicodeEncodeErrors.

#### EC.endswith

<div class="api-signature">

EC.endswith()

</div>

Return True if S ends with the specified suffix, False otherwise.
With optional start, test S beginning at that position.
With optional end, stop comparing S at that position.
suffix can also be a tuple of strings to try.

#### EC.expandtabs

<div class="api-signature">

EC.expandtabs()

</div>

Return a copy where all tab characters are expanded using spaces.

If tabsize is not given, a tab size of 8 characters is assumed.

#### EC.find

<div class="api-signature">

EC.find()

</div>

Return the lowest index in S where substring sub is found,
such that sub is contained within S[start:end].  Optional
arguments start and end are interpreted as in slice notation.

Return -1 on failure.

#### EC.format

<div class="api-signature">

EC.format()

</div>

Return a formatted version of S, using substitutions from args and kwargs.
The substitutions are identified by braces (‘{’ and ‘}’).

#### EC.format_map

<div class="api-signature">

EC.format_map()

</div>

Return a formatted version of S, using substitutions from mapping.
The substitutions are identified by braces (‘{’ and ‘}’).

#### EC.index

<div class="api-signature">

EC.index()

</div>

Return the lowest index in S where substring sub is found,
such that sub is contained within S[start:end].  Optional
arguments start and end are interpreted as in slice notation.

Raises ValueError when the substring is not found.

#### EC.isalnum

<div class="api-signature">

EC.isalnum()

</div>

Return True if the string is an alpha-numeric string, False otherwise.

A string is alpha-numeric if all characters in the string are alpha-numeric and
there is at least one character in the string.

#### EC.isalpha

<div class="api-signature">

EC.isalpha()

</div>

Return True if the string is an alphabetic string, False otherwise.

A string is alphabetic if all characters in the string are alphabetic and there
is at least one character in the string.

#### EC.isascii

<div class="api-signature">

EC.isascii()

</div>

Return True if all characters in the string are ASCII, False otherwise.

ASCII characters have code points in the range U+0000-U+007F.
Empty string is ASCII too.

#### EC.isdecimal

<div class="api-signature">

EC.isdecimal()

</div>

Return True if the string is a decimal string, False otherwise.

A string is a decimal string if all characters in the string are decimal and
there is at least one character in the string.

#### EC.isdigit

<div class="api-signature">

EC.isdigit()

</div>

Return True if the string is a digit string, False otherwise.

A string is a digit string if all characters in the string are digits and there
is at least one character in the string.

#### EC.isidentifier

<div class="api-signature">

EC.isidentifier()

</div>

Return True if the string is a valid Python identifier, False otherwise.

Call keyword.iskeyword(s) to test whether string s is a reserved identifier,
such as “def” or “class”.

#### EC.islower

<div class="api-signature">

EC.islower()

</div>

Return True if the string is a lowercase string, False otherwise.

A string is lowercase if all cased characters in the string are lowercase and
there is at least one cased character in the string.

#### EC.isnumeric

<div class="api-signature">

EC.isnumeric()

</div>

Return True if the string is a numeric string, False otherwise.

A string is numeric if all characters in the string are numeric and there is at
least one character in the string.

#### EC.isprintable

<div class="api-signature">

EC.isprintable()

</div>

Return True if all characters in the string are printable, False otherwise.

A character is printable if repr() may use it in its output.

#### EC.isspace

<div class="api-signature">

EC.isspace()

</div>

Return True if the string is a whitespace string, False otherwise.

A string is whitespace if all characters in the string are whitespace and there
is at least one character in the string.

#### EC.istitle

<div class="api-signature">

EC.istitle()

</div>

Return True if the string is a title-cased string, False otherwise.

In a title-cased string, upper- and title-case characters may only
follow uncased characters and lowercase characters only cased ones.

#### EC.isupper

<div class="api-signature">

EC.isupper()

</div>

Return True if the string is an uppercase string, False otherwise.

A string is uppercase if all cased characters in the string are uppercase and
there is at least one cased character in the string.

#### EC.join

<div class="api-signature">

EC.join()

</div>

Concatenate any number of strings.

The string whose method is called is inserted in between each given string.
The result is returned as a new string.

Example: ‘.’.join([‘ab’, ‘pq’, ‘rs’]) -> ‘ab.pq.rs’

#### EC.ljust

<div class="api-signature">

EC.ljust()

</div>

Return a left-justified string of length width.

Padding is done using the specified fill character (default is a space).

#### EC.lower

<div class="api-signature">

EC.lower()

</div>

Return a copy of the string converted to lowercase.

#### EC.lstrip

<div class="api-signature">

EC.lstrip()

</div>

Return a copy of the string with leading whitespace removed.

If chars is given and not None, remove characters in chars instead.

#### EC.partition

<div class="api-signature">

EC.partition()

</div>

Partition the string into three parts using the given separator.

This will search for the separator in the string.  If the separator is found,
returns a 3-tuple containing the part before the separator, the separator
itself, and the part after it.

If the separator is not found, returns a 3-tuple containing the original string
and two empty strings.

#### EC.removeprefix

<div class="api-signature">

EC.removeprefix()

</div>

Return a str with the given prefix string removed if present.

If the string starts with the prefix string, return string[len(prefix):].
Otherwise, return a copy of the original string.

#### EC.removesuffix

<div class="api-signature">

EC.removesuffix()

</div>

Return a str with the given suffix string removed if present.

If the string ends with the suffix string and that suffix is not empty,
return string[:-len(suffix)]. Otherwise, return a copy of the original
string.

#### EC.replace

<div class="api-signature">

EC.replace()

</div>

Return a copy with all occurrences of substring old replaced by new.

> count
> : Maximum number of occurrences to replace.
>   -1 (the default value) means replace all occurrences.

If the optional argument count is given, only the first count occurrences are
replaced.

#### EC.rfind

<div class="api-signature">

EC.rfind()

</div>

Return the highest index in S where substring sub is found,
such that sub is contained within S[start:end].  Optional
arguments start and end are interpreted as in slice notation.

Return -1 on failure.

#### EC.rindex

<div class="api-signature">

EC.rindex()

</div>

Return the highest index in S where substring sub is found,
such that sub is contained within S[start:end].  Optional
arguments start and end are interpreted as in slice notation.

Raises ValueError when the substring is not found.

#### EC.rjust

<div class="api-signature">

EC.rjust()

</div>

Return a right-justified string of length width.

Padding is done using the specified fill character (default is a space).

#### EC.rpartition

<div class="api-signature">

EC.rpartition()

</div>

Partition the string into three parts using the given separator.

This will search for the separator in the string, starting at the end. If
the separator is found, returns a 3-tuple containing the part before the
separator, the separator itself, and the part after it.

If the separator is not found, returns a 3-tuple containing two empty strings
and the original string.

#### EC.rsplit

<div class="api-signature">

EC.rsplit()

</div>

Return a list of the substrings in the string, using sep as the separator string.

> sep
> : The separator used to split the string.
>   <br/>
>   When set to None (the default value), will split on any whitespace
>   character (including n r t f and spaces) and will discard
>   empty strings from the result.

> maxsplit
> : Maximum number of splits.
>   -1 (the default value) means no limit.

Splitting starts at the end of the string and works to the front.

#### EC.rstrip

<div class="api-signature">

EC.rstrip()

</div>

Return a copy of the string with trailing whitespace removed.

If chars is given and not None, remove characters in chars instead.

#### EC.split

<div class="api-signature">

EC.split()

</div>

Return a list of the substrings in the string, using sep as the separator string.

> sep
> : The separator used to split the string.
>   <br/>
>   When set to None (the default value), will split on any whitespace
>   character (including n r t f and spaces) and will discard
>   empty strings from the result.

> maxsplit
> : Maximum number of splits.
>   -1 (the default value) means no limit.

Splitting starts at the front of the string and works to the end.

Note, str.split() is mainly useful for data that has been intentionally
delimited.  With natural text that includes punctuation, consider using
the regular expression module.

#### EC.splitlines

<div class="api-signature">

EC.splitlines()

</div>

Return a list of the lines in the string, breaking at line boundaries.

Line breaks are not included in the resulting list unless keepends is given and
true.

#### EC.startswith

<div class="api-signature">

EC.startswith()

</div>

Return True if S starts with the specified prefix, False otherwise.
With optional start, test S beginning at that position.
With optional end, stop comparing S at that position.
prefix can also be a tuple of strings to try.

#### EC.strip

<div class="api-signature">

EC.strip()

</div>

Return a copy of the string with leading and trailing whitespace removed.

If chars is given and not None, remove characters in chars instead.

#### EC.swapcase

<div class="api-signature">

EC.swapcase()

</div>

Convert uppercase characters to lowercase and lowercase characters to uppercase.

#### EC.title

<div class="api-signature">

EC.title()

</div>

Return a version of the string where each word is titlecased.

More specifically, words start with uppercased characters and all remaining
cased characters have lower case.

#### EC.translate

<div class="api-signature">

EC.translate()

</div>

Replace each character in the string using the given translation table.

> table
> : Translation table, which must be a mapping of Unicode ordinals to
>   Unicode ordinals, strings, or None.

The table must implement lookup/indexing via \_\_getitem_\_, for instance a
dictionary or list.  If this operation raises LookupError, the character is
left untouched.  Characters mapped to None are deleted.

#### EC.upper

<div class="api-signature">

EC.upper()

</div>

Return a copy of the string converted to uppercase.

#### EC.zfill

<div class="api-signature">

EC.zfill()

</div>

Pad a numeric string with zeros on the left, to fill a field of the given width.

The string is never truncated.

### *class* Base64

Bases: `str`

Available values for the `base64` enum

### Initialization

Initialize self.  See help(type(self)) for accurate signature.

#### Base64.URLEncoding *: [Base64](#class-base64)*

#### Base64.StdEncoding *: [Base64](#class-base64)*

#### Base64.capitalize

<div class="api-signature">

Base64.capitalize()

</div>

Return a capitalized version of the string.

More specifically, make the first character have upper case and the rest lower
case.

#### Base64.casefold

<div class="api-signature">

Base64.casefold()

</div>

Return a version of the string suitable for caseless comparisons.

#### Base64.center

<div class="api-signature">

Base64.center()

</div>

Return a centered string of length width.

Padding is done using the specified fill character (default is a space).

#### Base64.count

<div class="api-signature">

Base64.count()

</div>

Return the number of non-overlapping occurrences of substring sub in
string S[start:end].  Optional arguments start and end are
interpreted as in slice notation.

#### Base64.encode

<div class="api-signature">

Base64.encode()

</div>

Encode the string using the codec registered for encoding.

encoding
: The encoding in which to encode the string.

errors
: The error handling scheme to use for encoding errors.
  The default is ‘strict’ meaning that encoding errors raise a
  UnicodeEncodeError.  Other possible values are ‘ignore’, ‘replace’ and
  ‘xmlcharrefreplace’ as well as any other name registered with
  codecs.register_error that can handle UnicodeEncodeErrors.

#### Base64.endswith

<div class="api-signature">

Base64.endswith()

</div>

Return True if S ends with the specified suffix, False otherwise.
With optional start, test S beginning at that position.
With optional end, stop comparing S at that position.
suffix can also be a tuple of strings to try.

#### Base64.expandtabs

<div class="api-signature">

Base64.expandtabs()

</div>

Return a copy where all tab characters are expanded using spaces.

If tabsize is not given, a tab size of 8 characters is assumed.

#### Base64.find

<div class="api-signature">

Base64.find()

</div>

Return the lowest index in S where substring sub is found,
such that sub is contained within S[start:end].  Optional
arguments start and end are interpreted as in slice notation.

Return -1 on failure.

#### Base64.format

<div class="api-signature">

Base64.format()

</div>

Return a formatted version of S, using substitutions from args and kwargs.
The substitutions are identified by braces (‘{’ and ‘}’).

#### Base64.format_map

<div class="api-signature">

Base64.format_map()

</div>

Return a formatted version of S, using substitutions from mapping.
The substitutions are identified by braces (‘{’ and ‘}’).

#### Base64.index

<div class="api-signature">

Base64.index()

</div>

Return the lowest index in S where substring sub is found,
such that sub is contained within S[start:end].  Optional
arguments start and end are interpreted as in slice notation.

Raises ValueError when the substring is not found.

#### Base64.isalnum

<div class="api-signature">

Base64.isalnum()

</div>

Return True if the string is an alpha-numeric string, False otherwise.

A string is alpha-numeric if all characters in the string are alpha-numeric and
there is at least one character in the string.

#### Base64.isalpha

<div class="api-signature">

Base64.isalpha()

</div>

Return True if the string is an alphabetic string, False otherwise.

A string is alphabetic if all characters in the string are alphabetic and there
is at least one character in the string.

#### Base64.isascii

<div class="api-signature">

Base64.isascii()

</div>

Return True if all characters in the string are ASCII, False otherwise.

ASCII characters have code points in the range U+0000-U+007F.
Empty string is ASCII too.

#### Base64.isdecimal

<div class="api-signature">

Base64.isdecimal()

</div>

Return True if the string is a decimal string, False otherwise.

A string is a decimal string if all characters in the string are decimal and
there is at least one character in the string.

#### Base64.isdigit

<div class="api-signature">

Base64.isdigit()

</div>

Return True if the string is a digit string, False otherwise.

A string is a digit string if all characters in the string are digits and there
is at least one character in the string.

#### Base64.isidentifier

<div class="api-signature">

Base64.isidentifier()

</div>

Return True if the string is a valid Python identifier, False otherwise.

Call keyword.iskeyword(s) to test whether string s is a reserved identifier,
such as “def” or “class”.

#### Base64.islower

<div class="api-signature">

Base64.islower()

</div>

Return True if the string is a lowercase string, False otherwise.

A string is lowercase if all cased characters in the string are lowercase and
there is at least one cased character in the string.

#### Base64.isnumeric

<div class="api-signature">

Base64.isnumeric()

</div>

Return True if the string is a numeric string, False otherwise.

A string is numeric if all characters in the string are numeric and there is at
least one character in the string.

#### Base64.isprintable

<div class="api-signature">

Base64.isprintable()

</div>

Return True if all characters in the string are printable, False otherwise.

A character is printable if repr() may use it in its output.

#### Base64.isspace

<div class="api-signature">

Base64.isspace()

</div>

Return True if the string is a whitespace string, False otherwise.

A string is whitespace if all characters in the string are whitespace and there
is at least one character in the string.

#### Base64.istitle

<div class="api-signature">

Base64.istitle()

</div>

Return True if the string is a title-cased string, False otherwise.

In a title-cased string, upper- and title-case characters may only
follow uncased characters and lowercase characters only cased ones.

#### Base64.isupper

<div class="api-signature">

Base64.isupper()

</div>

Return True if the string is an uppercase string, False otherwise.

A string is uppercase if all cased characters in the string are uppercase and
there is at least one cased character in the string.

#### Base64.join

<div class="api-signature">

Base64.join()

</div>

Concatenate any number of strings.

The string whose method is called is inserted in between each given string.
The result is returned as a new string.

Example: ‘.’.join([‘ab’, ‘pq’, ‘rs’]) -> ‘ab.pq.rs’

#### Base64.ljust

<div class="api-signature">

Base64.ljust()

</div>

Return a left-justified string of length width.

Padding is done using the specified fill character (default is a space).

#### Base64.lower

<div class="api-signature">

Base64.lower()

</div>

Return a copy of the string converted to lowercase.

#### Base64.lstrip

<div class="api-signature">

Base64.lstrip()

</div>

Return a copy of the string with leading whitespace removed.

If chars is given and not None, remove characters in chars instead.

#### Base64.partition

<div class="api-signature">

Base64.partition()

</div>

Partition the string into three parts using the given separator.

This will search for the separator in the string.  If the separator is found,
returns a 3-tuple containing the part before the separator, the separator
itself, and the part after it.

If the separator is not found, returns a 3-tuple containing the original string
and two empty strings.

#### Base64.removeprefix

<div class="api-signature">

Base64.removeprefix()

</div>

Return a str with the given prefix string removed if present.

If the string starts with the prefix string, return string[len(prefix):].
Otherwise, return a copy of the original string.

#### Base64.removesuffix

<div class="api-signature">

Base64.removesuffix()

</div>

Return a str with the given suffix string removed if present.

If the string ends with the suffix string and that suffix is not empty,
return string[:-len(suffix)]. Otherwise, return a copy of the original
string.

#### Base64.replace

<div class="api-signature">

Base64.replace()

</div>

Return a copy with all occurrences of substring old replaced by new.

> count
> : Maximum number of occurrences to replace.
>   -1 (the default value) means replace all occurrences.

If the optional argument count is given, only the first count occurrences are
replaced.

#### Base64.rfind

<div class="api-signature">

Base64.rfind()

</div>

Return the highest index in S where substring sub is found,
such that sub is contained within S[start:end].  Optional
arguments start and end are interpreted as in slice notation.

Return -1 on failure.

#### Base64.rindex

<div class="api-signature">

Base64.rindex()

</div>

Return the highest index in S where substring sub is found,
such that sub is contained within S[start:end].  Optional
arguments start and end are interpreted as in slice notation.

Raises ValueError when the substring is not found.

#### Base64.rjust

<div class="api-signature">

Base64.rjust()

</div>

Return a right-justified string of length width.

Padding is done using the specified fill character (default is a space).

#### Base64.rpartition

<div class="api-signature">

Base64.rpartition()

</div>

Partition the string into three parts using the given separator.

This will search for the separator in the string, starting at the end. If
the separator is found, returns a 3-tuple containing the part before the
separator, the separator itself, and the part after it.

If the separator is not found, returns a 3-tuple containing two empty strings
and the original string.

#### Base64.rsplit

<div class="api-signature">

Base64.rsplit()

</div>

Return a list of the substrings in the string, using sep as the separator string.

> sep
> : The separator used to split the string.
>   <br/>
>   When set to None (the default value), will split on any whitespace
>   character (including n r t f and spaces) and will discard
>   empty strings from the result.

> maxsplit
> : Maximum number of splits.
>   -1 (the default value) means no limit.

Splitting starts at the end of the string and works to the front.

#### Base64.rstrip

<div class="api-signature">

Base64.rstrip()

</div>

Return a copy of the string with trailing whitespace removed.

If chars is given and not None, remove characters in chars instead.

#### Base64.split

<div class="api-signature">

Base64.split()

</div>

Return a list of the substrings in the string, using sep as the separator string.

> sep
> : The separator used to split the string.
>   <br/>
>   When set to None (the default value), will split on any whitespace
>   character (including n r t f and spaces) and will discard
>   empty strings from the result.

> maxsplit
> : Maximum number of splits.
>   -1 (the default value) means no limit.

Splitting starts at the front of the string and works to the end.

Note, str.split() is mainly useful for data that has been intentionally
delimited.  With natural text that includes punctuation, consider using
the regular expression module.

#### Base64.splitlines

<div class="api-signature">

Base64.splitlines()

</div>

Return a list of the lines in the string, breaking at line boundaries.

Line breaks are not included in the resulting list unless keepends is given and
true.

#### Base64.startswith

<div class="api-signature">

Base64.startswith()

</div>

Return True if S starts with the specified prefix, False otherwise.
With optional start, test S beginning at that position.
With optional end, stop comparing S at that position.
prefix can also be a tuple of strings to try.

#### Base64.strip

<div class="api-signature">

Base64.strip()

</div>

Return a copy of the string with leading and trailing whitespace removed.

If chars is given and not None, remove characters in chars instead.

#### Base64.swapcase

<div class="api-signature">

Base64.swapcase()

</div>

Convert uppercase characters to lowercase and lowercase characters to uppercase.

#### Base64.title

<div class="api-signature">

Base64.title()

</div>

Return a version of the string where each word is titlecased.

More specifically, words start with uppercased characters and all remaining
cased characters have lower case.

#### Base64.translate

<div class="api-signature">

Base64.translate()

</div>

Replace each character in the string using the given translation table.

> table
> : Translation table, which must be a mapping of Unicode ordinals to
>   Unicode ordinals, strings, or None.

The table must implement lookup/indexing via \_\_getitem_\_, for instance a
dictionary or list.  If this operation raises LookupError, the character is
left untouched.  Characters mapped to None are deleted.

#### Base64.upper

<div class="api-signature">

Base64.upper()

</div>

Return a copy of the string converted to uppercase.

#### Base64.zfill

<div class="api-signature">

Base64.zfill()

</div>

Pad a numeric string with zeros on the left, to fill a field of the given width.

The string is never truncated.

### *class* ECDSA

Bases: `str`

Available values for the `ECDSA` enum

### Initialization

Initialize self.  See help(type(self)) for accurate signature.

#### ECDSA.Secp256k1 *: [ECDSA](#class-ecdsa)*

secp256k1 curve, used in Bitcoin

#### ECDSA.Secp256r1 *: [ECDSA](#class-ecdsa)*

secp256r1 curve, NIST standard

#### ECDSA.capitalize

<div class="api-signature">

ECDSA.capitalize()

</div>

Return a capitalized version of the string.

More specifically, make the first character have upper case and the rest lower
case.

#### ECDSA.casefold

<div class="api-signature">

ECDSA.casefold()

</div>

Return a version of the string suitable for caseless comparisons.

#### ECDSA.center

<div class="api-signature">

ECDSA.center()

</div>

Return a centered string of length width.

Padding is done using the specified fill character (default is a space).

#### ECDSA.count

<div class="api-signature">

ECDSA.count()

</div>

Return the number of non-overlapping occurrences of substring sub in
string S[start:end].  Optional arguments start and end are
interpreted as in slice notation.

#### ECDSA.encode

<div class="api-signature">

ECDSA.encode()

</div>

Encode the string using the codec registered for encoding.

encoding
: The encoding in which to encode the string.

errors
: The error handling scheme to use for encoding errors.
  The default is ‘strict’ meaning that encoding errors raise a
  UnicodeEncodeError.  Other possible values are ‘ignore’, ‘replace’ and
  ‘xmlcharrefreplace’ as well as any other name registered with
  codecs.register_error that can handle UnicodeEncodeErrors.

#### ECDSA.endswith

<div class="api-signature">

ECDSA.endswith()

</div>

Return True if S ends with the specified suffix, False otherwise.
With optional start, test S beginning at that position.
With optional end, stop comparing S at that position.
suffix can also be a tuple of strings to try.

#### ECDSA.expandtabs

<div class="api-signature">

ECDSA.expandtabs()

</div>

Return a copy where all tab characters are expanded using spaces.

If tabsize is not given, a tab size of 8 characters is assumed.

#### ECDSA.find

<div class="api-signature">

ECDSA.find()

</div>

Return the lowest index in S where substring sub is found,
such that sub is contained within S[start:end].  Optional
arguments start and end are interpreted as in slice notation.

Return -1 on failure.

#### ECDSA.format

<div class="api-signature">

ECDSA.format()

</div>

Return a formatted version of S, using substitutions from args and kwargs.
The substitutions are identified by braces (‘{’ and ‘}’).

#### ECDSA.format_map

<div class="api-signature">

ECDSA.format_map()

</div>

Return a formatted version of S, using substitutions from mapping.
The substitutions are identified by braces (‘{’ and ‘}’).

#### ECDSA.index

<div class="api-signature">

ECDSA.index()

</div>

Return the lowest index in S where substring sub is found,
such that sub is contained within S[start:end].  Optional
arguments start and end are interpreted as in slice notation.

Raises ValueError when the substring is not found.

#### ECDSA.isalnum

<div class="api-signature">

ECDSA.isalnum()

</div>

Return True if the string is an alpha-numeric string, False otherwise.

A string is alpha-numeric if all characters in the string are alpha-numeric and
there is at least one character in the string.

#### ECDSA.isalpha

<div class="api-signature">

ECDSA.isalpha()

</div>

Return True if the string is an alphabetic string, False otherwise.

A string is alphabetic if all characters in the string are alphabetic and there
is at least one character in the string.

#### ECDSA.isascii

<div class="api-signature">

ECDSA.isascii()

</div>

Return True if all characters in the string are ASCII, False otherwise.

ASCII characters have code points in the range U+0000-U+007F.
Empty string is ASCII too.

#### ECDSA.isdecimal

<div class="api-signature">

ECDSA.isdecimal()

</div>

Return True if the string is a decimal string, False otherwise.

A string is a decimal string if all characters in the string are decimal and
there is at least one character in the string.

#### ECDSA.isdigit

<div class="api-signature">

ECDSA.isdigit()

</div>

Return True if the string is a digit string, False otherwise.

A string is a digit string if all characters in the string are digits and there
is at least one character in the string.

#### ECDSA.isidentifier

<div class="api-signature">

ECDSA.isidentifier()

</div>

Return True if the string is a valid Python identifier, False otherwise.

Call keyword.iskeyword(s) to test whether string s is a reserved identifier,
such as “def” or “class”.

#### ECDSA.islower

<div class="api-signature">

ECDSA.islower()

</div>

Return True if the string is a lowercase string, False otherwise.

A string is lowercase if all cased characters in the string are lowercase and
there is at least one cased character in the string.

#### ECDSA.isnumeric

<div class="api-signature">

ECDSA.isnumeric()

</div>

Return True if the string is a numeric string, False otherwise.

A string is numeric if all characters in the string are numeric and there is at
least one character in the string.

#### ECDSA.isprintable

<div class="api-signature">

ECDSA.isprintable()

</div>

Return True if all characters in the string are printable, False otherwise.

A character is printable if repr() may use it in its output.

#### ECDSA.isspace

<div class="api-signature">

ECDSA.isspace()

</div>

Return True if the string is a whitespace string, False otherwise.

A string is whitespace if all characters in the string are whitespace and there
is at least one character in the string.

#### ECDSA.istitle

<div class="api-signature">

ECDSA.istitle()

</div>

Return True if the string is a title-cased string, False otherwise.

In a title-cased string, upper- and title-case characters may only
follow uncased characters and lowercase characters only cased ones.

#### ECDSA.isupper

<div class="api-signature">

ECDSA.isupper()

</div>

Return True if the string is an uppercase string, False otherwise.

A string is uppercase if all cased characters in the string are uppercase and
there is at least one cased character in the string.

#### ECDSA.join

<div class="api-signature">

ECDSA.join()

</div>

Concatenate any number of strings.

The string whose method is called is inserted in between each given string.
The result is returned as a new string.

Example: ‘.’.join([‘ab’, ‘pq’, ‘rs’]) -> ‘ab.pq.rs’

#### ECDSA.ljust

<div class="api-signature">

ECDSA.ljust()

</div>

Return a left-justified string of length width.

Padding is done using the specified fill character (default is a space).

#### ECDSA.lower

<div class="api-signature">

ECDSA.lower()

</div>

Return a copy of the string converted to lowercase.

#### ECDSA.lstrip

<div class="api-signature">

ECDSA.lstrip()

</div>

Return a copy of the string with leading whitespace removed.

If chars is given and not None, remove characters in chars instead.

#### ECDSA.partition

<div class="api-signature">

ECDSA.partition()

</div>

Partition the string into three parts using the given separator.

This will search for the separator in the string.  If the separator is found,
returns a 3-tuple containing the part before the separator, the separator
itself, and the part after it.

If the separator is not found, returns a 3-tuple containing the original string
and two empty strings.

#### ECDSA.removeprefix

<div class="api-signature">

ECDSA.removeprefix()

</div>

Return a str with the given prefix string removed if present.

If the string starts with the prefix string, return string[len(prefix):].
Otherwise, return a copy of the original string.

#### ECDSA.removesuffix

<div class="api-signature">

ECDSA.removesuffix()

</div>

Return a str with the given suffix string removed if present.

If the string ends with the suffix string and that suffix is not empty,
return string[:-len(suffix)]. Otherwise, return a copy of the original
string.

#### ECDSA.replace

<div class="api-signature">

ECDSA.replace()

</div>

Return a copy with all occurrences of substring old replaced by new.

> count
> : Maximum number of occurrences to replace.
>   -1 (the default value) means replace all occurrences.

If the optional argument count is given, only the first count occurrences are
replaced.

#### ECDSA.rfind

<div class="api-signature">

ECDSA.rfind()

</div>

Return the highest index in S where substring sub is found,
such that sub is contained within S[start:end].  Optional
arguments start and end are interpreted as in slice notation.

Return -1 on failure.

#### ECDSA.rindex

<div class="api-signature">

ECDSA.rindex()

</div>

Return the highest index in S where substring sub is found,
such that sub is contained within S[start:end].  Optional
arguments start and end are interpreted as in slice notation.

Raises ValueError when the substring is not found.

#### ECDSA.rjust

<div class="api-signature">

ECDSA.rjust()

</div>

Return a right-justified string of length width.

Padding is done using the specified fill character (default is a space).

#### ECDSA.rpartition

<div class="api-signature">

ECDSA.rpartition()

</div>

Partition the string into three parts using the given separator.

This will search for the separator in the string, starting at the end. If
the separator is found, returns a 3-tuple containing the part before the
separator, the separator itself, and the part after it.

If the separator is not found, returns a 3-tuple containing two empty strings
and the original string.

#### ECDSA.rsplit

<div class="api-signature">

ECDSA.rsplit()

</div>

Return a list of the substrings in the string, using sep as the separator string.

> sep
> : The separator used to split the string.
>   <br/>
>   When set to None (the default value), will split on any whitespace
>   character (including n r t f and spaces) and will discard
>   empty strings from the result.

> maxsplit
> : Maximum number of splits.
>   -1 (the default value) means no limit.

Splitting starts at the end of the string and works to the front.

#### ECDSA.rstrip

<div class="api-signature">

ECDSA.rstrip()

</div>

Return a copy of the string with trailing whitespace removed.

If chars is given and not None, remove characters in chars instead.

#### ECDSA.split

<div class="api-signature">

ECDSA.split()

</div>

Return a list of the substrings in the string, using sep as the separator string.

> sep
> : The separator used to split the string.
>   <br/>
>   When set to None (the default value), will split on any whitespace
>   character (including n r t f and spaces) and will discard
>   empty strings from the result.

> maxsplit
> : Maximum number of splits.
>   -1 (the default value) means no limit.

Splitting starts at the front of the string and works to the end.

Note, str.split() is mainly useful for data that has been intentionally
delimited.  With natural text that includes punctuation, consider using
the regular expression module.

#### ECDSA.splitlines

<div class="api-signature">

ECDSA.splitlines()

</div>

Return a list of the lines in the string, breaking at line boundaries.

Line breaks are not included in the resulting list unless keepends is given and
true.

#### ECDSA.startswith

<div class="api-signature">

ECDSA.startswith()

</div>

Return True if S starts with the specified prefix, False otherwise.
With optional start, test S beginning at that position.
With optional end, stop comparing S at that position.
prefix can also be a tuple of strings to try.

#### ECDSA.strip

<div class="api-signature">

ECDSA.strip()

</div>

Return a copy of the string with leading and trailing whitespace removed.

If chars is given and not None, remove characters in chars instead.

#### ECDSA.swapcase

<div class="api-signature">

ECDSA.swapcase()

</div>

Convert uppercase characters to lowercase and lowercase characters to uppercase.

#### ECDSA.title

<div class="api-signature">

ECDSA.title()

</div>

Return a version of the string where each word is titlecased.

More specifically, words start with uppercased characters and all remaining
cased characters have lower case.

#### ECDSA.translate

<div class="api-signature">

ECDSA.translate()

</div>

Replace each character in the string using the given translation table.

> table
> : Translation table, which must be a mapping of Unicode ordinals to
>   Unicode ordinals, strings, or None.

The table must implement lookup/indexing via \_\_getitem_\_, for instance a
dictionary or list.  If this operation raises LookupError, the character is
left untouched.  Characters mapped to None are deleted.

#### ECDSA.upper

<div class="api-signature">

ECDSA.upper()

</div>

Return a copy of the string converted to uppercase.

#### ECDSA.zfill

<div class="api-signature">

ECDSA.zfill()

</div>

Pad a numeric string with zeros on the left, to fill a field of the given width.

The string is never truncated.

### *class* MiMCConfigurations

Bases: `str`

Available values for the `Mimc Configurations` enum

### Initialization

Initialize self.  See help(type(self)) for accurate signature.

#### MiMCConfigurations.BN254Mp110 *: [MiMCConfigurations](#class-mimcconfigurations)*

MiMC configuration for the BN254 curve with Miyaguchi-Preneel mode, 110 rounds, exponent 5, seed “seed”
Min AVM version: 11

#### MiMCConfigurations.BLS12_381Mp111 *: [MiMCConfigurations](#class-mimcconfigurations)*

MiMC configuration for the BLS12-381 curve with Miyaguchi-Preneel mode, 111 rounds, exponent 5, seed “seed”
Min AVM version: 11

#### MiMCConfigurations.capitalize

<div class="api-signature">

MiMCConfigurations.capitalize()

</div>

Return a capitalized version of the string.

More specifically, make the first character have upper case and the rest lower
case.

#### MiMCConfigurations.casefold

<div class="api-signature">

MiMCConfigurations.casefold()

</div>

Return a version of the string suitable for caseless comparisons.

#### MiMCConfigurations.center

<div class="api-signature">

MiMCConfigurations.center()

</div>

Return a centered string of length width.

Padding is done using the specified fill character (default is a space).

#### MiMCConfigurations.count

<div class="api-signature">

MiMCConfigurations.count()

</div>

Return the number of non-overlapping occurrences of substring sub in
string S[start:end].  Optional arguments start and end are
interpreted as in slice notation.

#### MiMCConfigurations.encode

<div class="api-signature">

MiMCConfigurations.encode()

</div>

Encode the string using the codec registered for encoding.

encoding
: The encoding in which to encode the string.

errors
: The error handling scheme to use for encoding errors.
  The default is ‘strict’ meaning that encoding errors raise a
  UnicodeEncodeError.  Other possible values are ‘ignore’, ‘replace’ and
  ‘xmlcharrefreplace’ as well as any other name registered with
  codecs.register_error that can handle UnicodeEncodeErrors.

#### MiMCConfigurations.endswith

<div class="api-signature">

MiMCConfigurations.endswith()

</div>

Return True if S ends with the specified suffix, False otherwise.
With optional start, test S beginning at that position.
With optional end, stop comparing S at that position.
suffix can also be a tuple of strings to try.

#### MiMCConfigurations.expandtabs

<div class="api-signature">

MiMCConfigurations.expandtabs()

</div>

Return a copy where all tab characters are expanded using spaces.

If tabsize is not given, a tab size of 8 characters is assumed.

#### MiMCConfigurations.find

<div class="api-signature">

MiMCConfigurations.find()

</div>

Return the lowest index in S where substring sub is found,
such that sub is contained within S[start:end].  Optional
arguments start and end are interpreted as in slice notation.

Return -1 on failure.

#### MiMCConfigurations.format

<div class="api-signature">

MiMCConfigurations.format()

</div>

Return a formatted version of S, using substitutions from args and kwargs.
The substitutions are identified by braces (‘{’ and ‘}’).

#### MiMCConfigurations.format_map

<div class="api-signature">

MiMCConfigurations.format_map()

</div>

Return a formatted version of S, using substitutions from mapping.
The substitutions are identified by braces (‘{’ and ‘}’).

#### MiMCConfigurations.index

<div class="api-signature">

MiMCConfigurations.index()

</div>

Return the lowest index in S where substring sub is found,
such that sub is contained within S[start:end].  Optional
arguments start and end are interpreted as in slice notation.

Raises ValueError when the substring is not found.

#### MiMCConfigurations.isalnum

<div class="api-signature">

MiMCConfigurations.isalnum()

</div>

Return True if the string is an alpha-numeric string, False otherwise.

A string is alpha-numeric if all characters in the string are alpha-numeric and
there is at least one character in the string.

#### MiMCConfigurations.isalpha

<div class="api-signature">

MiMCConfigurations.isalpha()

</div>

Return True if the string is an alphabetic string, False otherwise.

A string is alphabetic if all characters in the string are alphabetic and there
is at least one character in the string.

#### MiMCConfigurations.isascii

<div class="api-signature">

MiMCConfigurations.isascii()

</div>

Return True if all characters in the string are ASCII, False otherwise.

ASCII characters have code points in the range U+0000-U+007F.
Empty string is ASCII too.

#### MiMCConfigurations.isdecimal

<div class="api-signature">

MiMCConfigurations.isdecimal()

</div>

Return True if the string is a decimal string, False otherwise.

A string is a decimal string if all characters in the string are decimal and
there is at least one character in the string.

#### MiMCConfigurations.isdigit

<div class="api-signature">

MiMCConfigurations.isdigit()

</div>

Return True if the string is a digit string, False otherwise.

A string is a digit string if all characters in the string are digits and there
is at least one character in the string.

#### MiMCConfigurations.isidentifier

<div class="api-signature">

MiMCConfigurations.isidentifier()

</div>

Return True if the string is a valid Python identifier, False otherwise.

Call keyword.iskeyword(s) to test whether string s is a reserved identifier,
such as “def” or “class”.

#### MiMCConfigurations.islower

<div class="api-signature">

MiMCConfigurations.islower()

</div>

Return True if the string is a lowercase string, False otherwise.

A string is lowercase if all cased characters in the string are lowercase and
there is at least one cased character in the string.

#### MiMCConfigurations.isnumeric

<div class="api-signature">

MiMCConfigurations.isnumeric()

</div>

Return True if the string is a numeric string, False otherwise.

A string is numeric if all characters in the string are numeric and there is at
least one character in the string.

#### MiMCConfigurations.isprintable

<div class="api-signature">

MiMCConfigurations.isprintable()

</div>

Return True if all characters in the string are printable, False otherwise.

A character is printable if repr() may use it in its output.

#### MiMCConfigurations.isspace

<div class="api-signature">

MiMCConfigurations.isspace()

</div>

Return True if the string is a whitespace string, False otherwise.

A string is whitespace if all characters in the string are whitespace and there
is at least one character in the string.

#### MiMCConfigurations.istitle

<div class="api-signature">

MiMCConfigurations.istitle()

</div>

Return True if the string is a title-cased string, False otherwise.

In a title-cased string, upper- and title-case characters may only
follow uncased characters and lowercase characters only cased ones.

#### MiMCConfigurations.isupper

<div class="api-signature">

MiMCConfigurations.isupper()

</div>

Return True if the string is an uppercase string, False otherwise.

A string is uppercase if all cased characters in the string are uppercase and
there is at least one cased character in the string.

#### MiMCConfigurations.join

<div class="api-signature">

MiMCConfigurations.join()

</div>

Concatenate any number of strings.

The string whose method is called is inserted in between each given string.
The result is returned as a new string.

Example: ‘.’.join([‘ab’, ‘pq’, ‘rs’]) -> ‘ab.pq.rs’

#### MiMCConfigurations.ljust

<div class="api-signature">

MiMCConfigurations.ljust()

</div>

Return a left-justified string of length width.

Padding is done using the specified fill character (default is a space).

#### MiMCConfigurations.lower

<div class="api-signature">

MiMCConfigurations.lower()

</div>

Return a copy of the string converted to lowercase.

#### MiMCConfigurations.lstrip

<div class="api-signature">

MiMCConfigurations.lstrip()

</div>

Return a copy of the string with leading whitespace removed.

If chars is given and not None, remove characters in chars instead.

#### MiMCConfigurations.partition

<div class="api-signature">

MiMCConfigurations.partition()

</div>

Partition the string into three parts using the given separator.

This will search for the separator in the string.  If the separator is found,
returns a 3-tuple containing the part before the separator, the separator
itself, and the part after it.

If the separator is not found, returns a 3-tuple containing the original string
and two empty strings.

#### MiMCConfigurations.removeprefix

<div class="api-signature">

MiMCConfigurations.removeprefix()

</div>

Return a str with the given prefix string removed if present.

If the string starts with the prefix string, return string[len(prefix):].
Otherwise, return a copy of the original string.

#### MiMCConfigurations.removesuffix

<div class="api-signature">

MiMCConfigurations.removesuffix()

</div>

Return a str with the given suffix string removed if present.

If the string ends with the suffix string and that suffix is not empty,
return string[:-len(suffix)]. Otherwise, return a copy of the original
string.

#### MiMCConfigurations.replace

<div class="api-signature">

MiMCConfigurations.replace()

</div>

Return a copy with all occurrences of substring old replaced by new.

> count
> : Maximum number of occurrences to replace.
>   -1 (the default value) means replace all occurrences.

If the optional argument count is given, only the first count occurrences are
replaced.

#### MiMCConfigurations.rfind

<div class="api-signature">

MiMCConfigurations.rfind()

</div>

Return the highest index in S where substring sub is found,
such that sub is contained within S[start:end].  Optional
arguments start and end are interpreted as in slice notation.

Return -1 on failure.

#### MiMCConfigurations.rindex

<div class="api-signature">

MiMCConfigurations.rindex()

</div>

Return the highest index in S where substring sub is found,
such that sub is contained within S[start:end].  Optional
arguments start and end are interpreted as in slice notation.

Raises ValueError when the substring is not found.

#### MiMCConfigurations.rjust

<div class="api-signature">

MiMCConfigurations.rjust()

</div>

Return a right-justified string of length width.

Padding is done using the specified fill character (default is a space).

#### MiMCConfigurations.rpartition

<div class="api-signature">

MiMCConfigurations.rpartition()

</div>

Partition the string into three parts using the given separator.

This will search for the separator in the string, starting at the end. If
the separator is found, returns a 3-tuple containing the part before the
separator, the separator itself, and the part after it.

If the separator is not found, returns a 3-tuple containing two empty strings
and the original string.

#### MiMCConfigurations.rsplit

<div class="api-signature">

MiMCConfigurations.rsplit()

</div>

Return a list of the substrings in the string, using sep as the separator string.

> sep
> : The separator used to split the string.
>   <br/>
>   When set to None (the default value), will split on any whitespace
>   character (including n r t f and spaces) and will discard
>   empty strings from the result.

> maxsplit
> : Maximum number of splits.
>   -1 (the default value) means no limit.

Splitting starts at the end of the string and works to the front.

#### MiMCConfigurations.rstrip

<div class="api-signature">

MiMCConfigurations.rstrip()

</div>

Return a copy of the string with trailing whitespace removed.

If chars is given and not None, remove characters in chars instead.

#### MiMCConfigurations.split

<div class="api-signature">

MiMCConfigurations.split()

</div>

Return a list of the substrings in the string, using sep as the separator string.

> sep
> : The separator used to split the string.
>   <br/>
>   When set to None (the default value), will split on any whitespace
>   character (including n r t f and spaces) and will discard
>   empty strings from the result.

> maxsplit
> : Maximum number of splits.
>   -1 (the default value) means no limit.

Splitting starts at the front of the string and works to the end.

Note, str.split() is mainly useful for data that has been intentionally
delimited.  With natural text that includes punctuation, consider using
the regular expression module.

#### MiMCConfigurations.splitlines

<div class="api-signature">

MiMCConfigurations.splitlines()

</div>

Return a list of the lines in the string, breaking at line boundaries.

Line breaks are not included in the resulting list unless keepends is given and
true.

#### MiMCConfigurations.startswith

<div class="api-signature">

MiMCConfigurations.startswith()

</div>

Return True if S starts with the specified prefix, False otherwise.
With optional start, test S beginning at that position.
With optional end, stop comparing S at that position.
prefix can also be a tuple of strings to try.

#### MiMCConfigurations.strip

<div class="api-signature">

MiMCConfigurations.strip()

</div>

Return a copy of the string with leading and trailing whitespace removed.

If chars is given and not None, remove characters in chars instead.

#### MiMCConfigurations.swapcase

<div class="api-signature">

MiMCConfigurations.swapcase()

</div>

Convert uppercase characters to lowercase and lowercase characters to uppercase.

#### MiMCConfigurations.title

<div class="api-signature">

MiMCConfigurations.title()

</div>

Return a version of the string where each word is titlecased.

More specifically, words start with uppercased characters and all remaining
cased characters have lower case.

#### MiMCConfigurations.translate

<div class="api-signature">

MiMCConfigurations.translate()

</div>

Replace each character in the string using the given translation table.

> table
> : Translation table, which must be a mapping of Unicode ordinals to
>   Unicode ordinals, strings, or None.

The table must implement lookup/indexing via \_\_getitem_\_, for instance a
dictionary or list.  If this operation raises LookupError, the character is
left untouched.  Characters mapped to None are deleted.

#### MiMCConfigurations.upper

<div class="api-signature">

MiMCConfigurations.upper()

</div>

Return a copy of the string converted to uppercase.

#### MiMCConfigurations.zfill

<div class="api-signature">

MiMCConfigurations.zfill()

</div>

Pad a numeric string with zeros on the left, to fill a field of the given width.

The string is never truncated.

### *class* Poseidon2Configurations

Bases: `str`

Available values for the `Poseidon2 Configurations` enum

### Initialization

Initialize self.  See help(type(self)) for accurate signature.

#### Poseidon2Configurations.BN254t2 *: [Poseidon2Configurations](#class-poseidon2configurations)*

Poseidon2 Merkle-Damgard configuration for BN254 with width = 2, full rounds = 6, partial rounds = 50
Min AVM version: 13

#### Poseidon2Configurations.BLS12_381t2 *: [Poseidon2Configurations](#class-poseidon2configurations)*

Poseidon2 Merkle-Damgard configuration for BLS12-381 with width = 2, full rounds = 6, partial rounds = 50
Min AVM version: 13

#### Poseidon2Configurations.capitalize

<div class="api-signature">

Poseidon2Configurations.capitalize()

</div>

Return a capitalized version of the string.

More specifically, make the first character have upper case and the rest lower
case.

#### Poseidon2Configurations.casefold

<div class="api-signature">

Poseidon2Configurations.casefold()

</div>

Return a version of the string suitable for caseless comparisons.

#### Poseidon2Configurations.center

<div class="api-signature">

Poseidon2Configurations.center()

</div>

Return a centered string of length width.

Padding is done using the specified fill character (default is a space).

#### Poseidon2Configurations.count

<div class="api-signature">

Poseidon2Configurations.count()

</div>

Return the number of non-overlapping occurrences of substring sub in
string S[start:end].  Optional arguments start and end are
interpreted as in slice notation.

#### Poseidon2Configurations.encode

<div class="api-signature">

Poseidon2Configurations.encode()

</div>

Encode the string using the codec registered for encoding.

encoding
: The encoding in which to encode the string.

errors
: The error handling scheme to use for encoding errors.
  The default is ‘strict’ meaning that encoding errors raise a
  UnicodeEncodeError.  Other possible values are ‘ignore’, ‘replace’ and
  ‘xmlcharrefreplace’ as well as any other name registered with
  codecs.register_error that can handle UnicodeEncodeErrors.

#### Poseidon2Configurations.endswith

<div class="api-signature">

Poseidon2Configurations.endswith()

</div>

Return True if S ends with the specified suffix, False otherwise.
With optional start, test S beginning at that position.
With optional end, stop comparing S at that position.
suffix can also be a tuple of strings to try.

#### Poseidon2Configurations.expandtabs

<div class="api-signature">

Poseidon2Configurations.expandtabs()

</div>

Return a copy where all tab characters are expanded using spaces.

If tabsize is not given, a tab size of 8 characters is assumed.

#### Poseidon2Configurations.find

<div class="api-signature">

Poseidon2Configurations.find()

</div>

Return the lowest index in S where substring sub is found,
such that sub is contained within S[start:end].  Optional
arguments start and end are interpreted as in slice notation.

Return -1 on failure.

#### Poseidon2Configurations.format

<div class="api-signature">

Poseidon2Configurations.format()

</div>

Return a formatted version of S, using substitutions from args and kwargs.
The substitutions are identified by braces (‘{’ and ‘}’).

#### Poseidon2Configurations.format_map

<div class="api-signature">

Poseidon2Configurations.format_map()

</div>

Return a formatted version of S, using substitutions from mapping.
The substitutions are identified by braces (‘{’ and ‘}’).

#### Poseidon2Configurations.index

<div class="api-signature">

Poseidon2Configurations.index()

</div>

Return the lowest index in S where substring sub is found,
such that sub is contained within S[start:end].  Optional
arguments start and end are interpreted as in slice notation.

Raises ValueError when the substring is not found.

#### Poseidon2Configurations.isalnum

<div class="api-signature">

Poseidon2Configurations.isalnum()

</div>

Return True if the string is an alpha-numeric string, False otherwise.

A string is alpha-numeric if all characters in the string are alpha-numeric and
there is at least one character in the string.

#### Poseidon2Configurations.isalpha

<div class="api-signature">

Poseidon2Configurations.isalpha()

</div>

Return True if the string is an alphabetic string, False otherwise.

A string is alphabetic if all characters in the string are alphabetic and there
is at least one character in the string.

#### Poseidon2Configurations.isascii

<div class="api-signature">

Poseidon2Configurations.isascii()

</div>

Return True if all characters in the string are ASCII, False otherwise.

ASCII characters have code points in the range U+0000-U+007F.
Empty string is ASCII too.

#### Poseidon2Configurations.isdecimal

<div class="api-signature">

Poseidon2Configurations.isdecimal()

</div>

Return True if the string is a decimal string, False otherwise.

A string is a decimal string if all characters in the string are decimal and
there is at least one character in the string.

#### Poseidon2Configurations.isdigit

<div class="api-signature">

Poseidon2Configurations.isdigit()

</div>

Return True if the string is a digit string, False otherwise.

A string is a digit string if all characters in the string are digits and there
is at least one character in the string.

#### Poseidon2Configurations.isidentifier

<div class="api-signature">

Poseidon2Configurations.isidentifier()

</div>

Return True if the string is a valid Python identifier, False otherwise.

Call keyword.iskeyword(s) to test whether string s is a reserved identifier,
such as “def” or “class”.

#### Poseidon2Configurations.islower

<div class="api-signature">

Poseidon2Configurations.islower()

</div>

Return True if the string is a lowercase string, False otherwise.

A string is lowercase if all cased characters in the string are lowercase and
there is at least one cased character in the string.

#### Poseidon2Configurations.isnumeric

<div class="api-signature">

Poseidon2Configurations.isnumeric()

</div>

Return True if the string is a numeric string, False otherwise.

A string is numeric if all characters in the string are numeric and there is at
least one character in the string.

#### Poseidon2Configurations.isprintable

<div class="api-signature">

Poseidon2Configurations.isprintable()

</div>

Return True if all characters in the string are printable, False otherwise.

A character is printable if repr() may use it in its output.

#### Poseidon2Configurations.isspace

<div class="api-signature">

Poseidon2Configurations.isspace()

</div>

Return True if the string is a whitespace string, False otherwise.

A string is whitespace if all characters in the string are whitespace and there
is at least one character in the string.

#### Poseidon2Configurations.istitle

<div class="api-signature">

Poseidon2Configurations.istitle()

</div>

Return True if the string is a title-cased string, False otherwise.

In a title-cased string, upper- and title-case characters may only
follow uncased characters and lowercase characters only cased ones.

#### Poseidon2Configurations.isupper

<div class="api-signature">

Poseidon2Configurations.isupper()

</div>

Return True if the string is an uppercase string, False otherwise.

A string is uppercase if all cased characters in the string are uppercase and
there is at least one cased character in the string.

#### Poseidon2Configurations.join

<div class="api-signature">

Poseidon2Configurations.join()

</div>

Concatenate any number of strings.

The string whose method is called is inserted in between each given string.
The result is returned as a new string.

Example: ‘.’.join([‘ab’, ‘pq’, ‘rs’]) -> ‘ab.pq.rs’

#### Poseidon2Configurations.ljust

<div class="api-signature">

Poseidon2Configurations.ljust()

</div>

Return a left-justified string of length width.

Padding is done using the specified fill character (default is a space).

#### Poseidon2Configurations.lower

<div class="api-signature">

Poseidon2Configurations.lower()

</div>

Return a copy of the string converted to lowercase.

#### Poseidon2Configurations.lstrip

<div class="api-signature">

Poseidon2Configurations.lstrip()

</div>

Return a copy of the string with leading whitespace removed.

If chars is given and not None, remove characters in chars instead.

#### Poseidon2Configurations.partition

<div class="api-signature">

Poseidon2Configurations.partition()

</div>

Partition the string into three parts using the given separator.

This will search for the separator in the string.  If the separator is found,
returns a 3-tuple containing the part before the separator, the separator
itself, and the part after it.

If the separator is not found, returns a 3-tuple containing the original string
and two empty strings.

#### Poseidon2Configurations.removeprefix

<div class="api-signature">

Poseidon2Configurations.removeprefix()

</div>

Return a str with the given prefix string removed if present.

If the string starts with the prefix string, return string[len(prefix):].
Otherwise, return a copy of the original string.

#### Poseidon2Configurations.removesuffix

<div class="api-signature">

Poseidon2Configurations.removesuffix()

</div>

Return a str with the given suffix string removed if present.

If the string ends with the suffix string and that suffix is not empty,
return string[:-len(suffix)]. Otherwise, return a copy of the original
string.

#### Poseidon2Configurations.replace

<div class="api-signature">

Poseidon2Configurations.replace()

</div>

Return a copy with all occurrences of substring old replaced by new.

> count
> : Maximum number of occurrences to replace.
>   -1 (the default value) means replace all occurrences.

If the optional argument count is given, only the first count occurrences are
replaced.

#### Poseidon2Configurations.rfind

<div class="api-signature">

Poseidon2Configurations.rfind()

</div>

Return the highest index in S where substring sub is found,
such that sub is contained within S[start:end].  Optional
arguments start and end are interpreted as in slice notation.

Return -1 on failure.

#### Poseidon2Configurations.rindex

<div class="api-signature">

Poseidon2Configurations.rindex()

</div>

Return the highest index in S where substring sub is found,
such that sub is contained within S[start:end].  Optional
arguments start and end are interpreted as in slice notation.

Raises ValueError when the substring is not found.

#### Poseidon2Configurations.rjust

<div class="api-signature">

Poseidon2Configurations.rjust()

</div>

Return a right-justified string of length width.

Padding is done using the specified fill character (default is a space).

#### Poseidon2Configurations.rpartition

<div class="api-signature">

Poseidon2Configurations.rpartition()

</div>

Partition the string into three parts using the given separator.

This will search for the separator in the string, starting at the end. If
the separator is found, returns a 3-tuple containing the part before the
separator, the separator itself, and the part after it.

If the separator is not found, returns a 3-tuple containing two empty strings
and the original string.

#### Poseidon2Configurations.rsplit

<div class="api-signature">

Poseidon2Configurations.rsplit()

</div>

Return a list of the substrings in the string, using sep as the separator string.

> sep
> : The separator used to split the string.
>   <br/>
>   When set to None (the default value), will split on any whitespace
>   character (including n r t f and spaces) and will discard
>   empty strings from the result.

> maxsplit
> : Maximum number of splits.
>   -1 (the default value) means no limit.

Splitting starts at the end of the string and works to the front.

#### Poseidon2Configurations.rstrip

<div class="api-signature">

Poseidon2Configurations.rstrip()

</div>

Return a copy of the string with trailing whitespace removed.

If chars is given and not None, remove characters in chars instead.

#### Poseidon2Configurations.split

<div class="api-signature">

Poseidon2Configurations.split()

</div>

Return a list of the substrings in the string, using sep as the separator string.

> sep
> : The separator used to split the string.
>   <br/>
>   When set to None (the default value), will split on any whitespace
>   character (including n r t f and spaces) and will discard
>   empty strings from the result.

> maxsplit
> : Maximum number of splits.
>   -1 (the default value) means no limit.

Splitting starts at the front of the string and works to the end.

Note, str.split() is mainly useful for data that has been intentionally
delimited.  With natural text that includes punctuation, consider using
the regular expression module.

#### Poseidon2Configurations.splitlines

<div class="api-signature">

Poseidon2Configurations.splitlines()

</div>

Return a list of the lines in the string, breaking at line boundaries.

Line breaks are not included in the resulting list unless keepends is given and
true.

#### Poseidon2Configurations.startswith

<div class="api-signature">

Poseidon2Configurations.startswith()

</div>

Return True if S starts with the specified prefix, False otherwise.
With optional start, test S beginning at that position.
With optional end, stop comparing S at that position.
prefix can also be a tuple of strings to try.

#### Poseidon2Configurations.strip

<div class="api-signature">

Poseidon2Configurations.strip()

</div>

Return a copy of the string with leading and trailing whitespace removed.

If chars is given and not None, remove characters in chars instead.

#### Poseidon2Configurations.swapcase

<div class="api-signature">

Poseidon2Configurations.swapcase()

</div>

Convert uppercase characters to lowercase and lowercase characters to uppercase.

#### Poseidon2Configurations.title

<div class="api-signature">

Poseidon2Configurations.title()

</div>

Return a version of the string where each word is titlecased.

More specifically, words start with uppercased characters and all remaining
cased characters have lower case.

#### Poseidon2Configurations.translate

<div class="api-signature">

Poseidon2Configurations.translate()

</div>

Replace each character in the string using the given translation table.

> table
> : Translation table, which must be a mapping of Unicode ordinals to
>   Unicode ordinals, strings, or None.

The table must implement lookup/indexing via \_\_getitem_\_, for instance a
dictionary or list.  If this operation raises LookupError, the character is
left untouched.  Characters mapped to None are deleted.

#### Poseidon2Configurations.upper

<div class="api-signature">

Poseidon2Configurations.upper()

</div>

Return a copy of the string converted to uppercase.

#### Poseidon2Configurations.zfill

<div class="api-signature">

Poseidon2Configurations.zfill()

</div>

Pad a numeric string with zeros on the left, to fill a field of the given width.

The string is never truncated.

### *class* VrfVerify

Bases: `str`

Available values for the `vrf_verify` enum

### Initialization

Initialize self.  See help(type(self)) for accurate signature.

#### VrfVerify.VrfAlgorand *: [VrfVerify](#class-vrfverify)*

#### VrfVerify.capitalize

<div class="api-signature">

VrfVerify.capitalize()

</div>

Return a capitalized version of the string.

More specifically, make the first character have upper case and the rest lower
case.

#### VrfVerify.casefold

<div class="api-signature">

VrfVerify.casefold()

</div>

Return a version of the string suitable for caseless comparisons.

#### VrfVerify.center

<div class="api-signature">

VrfVerify.center()

</div>

Return a centered string of length width.

Padding is done using the specified fill character (default is a space).

#### VrfVerify.count

<div class="api-signature">

VrfVerify.count()

</div>

Return the number of non-overlapping occurrences of substring sub in
string S[start:end].  Optional arguments start and end are
interpreted as in slice notation.

#### VrfVerify.encode

<div class="api-signature">

VrfVerify.encode()

</div>

Encode the string using the codec registered for encoding.

encoding
: The encoding in which to encode the string.

errors
: The error handling scheme to use for encoding errors.
  The default is ‘strict’ meaning that encoding errors raise a
  UnicodeEncodeError.  Other possible values are ‘ignore’, ‘replace’ and
  ‘xmlcharrefreplace’ as well as any other name registered with
  codecs.register_error that can handle UnicodeEncodeErrors.

#### VrfVerify.endswith

<div class="api-signature">

VrfVerify.endswith()

</div>

Return True if S ends with the specified suffix, False otherwise.
With optional start, test S beginning at that position.
With optional end, stop comparing S at that position.
suffix can also be a tuple of strings to try.

#### VrfVerify.expandtabs

<div class="api-signature">

VrfVerify.expandtabs()

</div>

Return a copy where all tab characters are expanded using spaces.

If tabsize is not given, a tab size of 8 characters is assumed.

#### VrfVerify.find

<div class="api-signature">

VrfVerify.find()

</div>

Return the lowest index in S where substring sub is found,
such that sub is contained within S[start:end].  Optional
arguments start and end are interpreted as in slice notation.

Return -1 on failure.

#### VrfVerify.format

<div class="api-signature">

VrfVerify.format()

</div>

Return a formatted version of S, using substitutions from args and kwargs.
The substitutions are identified by braces (‘{’ and ‘}’).

#### VrfVerify.format_map

<div class="api-signature">

VrfVerify.format_map()

</div>

Return a formatted version of S, using substitutions from mapping.
The substitutions are identified by braces (‘{’ and ‘}’).

#### VrfVerify.index

<div class="api-signature">

VrfVerify.index()

</div>

Return the lowest index in S where substring sub is found,
such that sub is contained within S[start:end].  Optional
arguments start and end are interpreted as in slice notation.

Raises ValueError when the substring is not found.

#### VrfVerify.isalnum

<div class="api-signature">

VrfVerify.isalnum()

</div>

Return True if the string is an alpha-numeric string, False otherwise.

A string is alpha-numeric if all characters in the string are alpha-numeric and
there is at least one character in the string.

#### VrfVerify.isalpha

<div class="api-signature">

VrfVerify.isalpha()

</div>

Return True if the string is an alphabetic string, False otherwise.

A string is alphabetic if all characters in the string are alphabetic and there
is at least one character in the string.

#### VrfVerify.isascii

<div class="api-signature">

VrfVerify.isascii()

</div>

Return True if all characters in the string are ASCII, False otherwise.

ASCII characters have code points in the range U+0000-U+007F.
Empty string is ASCII too.

#### VrfVerify.isdecimal

<div class="api-signature">

VrfVerify.isdecimal()

</div>

Return True if the string is a decimal string, False otherwise.

A string is a decimal string if all characters in the string are decimal and
there is at least one character in the string.

#### VrfVerify.isdigit

<div class="api-signature">

VrfVerify.isdigit()

</div>

Return True if the string is a digit string, False otherwise.

A string is a digit string if all characters in the string are digits and there
is at least one character in the string.

#### VrfVerify.isidentifier

<div class="api-signature">

VrfVerify.isidentifier()

</div>

Return True if the string is a valid Python identifier, False otherwise.

Call keyword.iskeyword(s) to test whether string s is a reserved identifier,
such as “def” or “class”.

#### VrfVerify.islower

<div class="api-signature">

VrfVerify.islower()

</div>

Return True if the string is a lowercase string, False otherwise.

A string is lowercase if all cased characters in the string are lowercase and
there is at least one cased character in the string.

#### VrfVerify.isnumeric

<div class="api-signature">

VrfVerify.isnumeric()

</div>

Return True if the string is a numeric string, False otherwise.

A string is numeric if all characters in the string are numeric and there is at
least one character in the string.

#### VrfVerify.isprintable

<div class="api-signature">

VrfVerify.isprintable()

</div>

Return True if all characters in the string are printable, False otherwise.

A character is printable if repr() may use it in its output.

#### VrfVerify.isspace

<div class="api-signature">

VrfVerify.isspace()

</div>

Return True if the string is a whitespace string, False otherwise.

A string is whitespace if all characters in the string are whitespace and there
is at least one character in the string.

#### VrfVerify.istitle

<div class="api-signature">

VrfVerify.istitle()

</div>

Return True if the string is a title-cased string, False otherwise.

In a title-cased string, upper- and title-case characters may only
follow uncased characters and lowercase characters only cased ones.

#### VrfVerify.isupper

<div class="api-signature">

VrfVerify.isupper()

</div>

Return True if the string is an uppercase string, False otherwise.

A string is uppercase if all cased characters in the string are uppercase and
there is at least one cased character in the string.

#### VrfVerify.join

<div class="api-signature">

VrfVerify.join()

</div>

Concatenate any number of strings.

The string whose method is called is inserted in between each given string.
The result is returned as a new string.

Example: ‘.’.join([‘ab’, ‘pq’, ‘rs’]) -> ‘ab.pq.rs’

#### VrfVerify.ljust

<div class="api-signature">

VrfVerify.ljust()

</div>

Return a left-justified string of length width.

Padding is done using the specified fill character (default is a space).

#### VrfVerify.lower

<div class="api-signature">

VrfVerify.lower()

</div>

Return a copy of the string converted to lowercase.

#### VrfVerify.lstrip

<div class="api-signature">

VrfVerify.lstrip()

</div>

Return a copy of the string with leading whitespace removed.

If chars is given and not None, remove characters in chars instead.

#### VrfVerify.partition

<div class="api-signature">

VrfVerify.partition()

</div>

Partition the string into three parts using the given separator.

This will search for the separator in the string.  If the separator is found,
returns a 3-tuple containing the part before the separator, the separator
itself, and the part after it.

If the separator is not found, returns a 3-tuple containing the original string
and two empty strings.

#### VrfVerify.removeprefix

<div class="api-signature">

VrfVerify.removeprefix()

</div>

Return a str with the given prefix string removed if present.

If the string starts with the prefix string, return string[len(prefix):].
Otherwise, return a copy of the original string.

#### VrfVerify.removesuffix

<div class="api-signature">

VrfVerify.removesuffix()

</div>

Return a str with the given suffix string removed if present.

If the string ends with the suffix string and that suffix is not empty,
return string[:-len(suffix)]. Otherwise, return a copy of the original
string.

#### VrfVerify.replace

<div class="api-signature">

VrfVerify.replace()

</div>

Return a copy with all occurrences of substring old replaced by new.

> count
> : Maximum number of occurrences to replace.
>   -1 (the default value) means replace all occurrences.

If the optional argument count is given, only the first count occurrences are
replaced.

#### VrfVerify.rfind

<div class="api-signature">

VrfVerify.rfind()

</div>

Return the highest index in S where substring sub is found,
such that sub is contained within S[start:end].  Optional
arguments start and end are interpreted as in slice notation.

Return -1 on failure.

#### VrfVerify.rindex

<div class="api-signature">

VrfVerify.rindex()

</div>

Return the highest index in S where substring sub is found,
such that sub is contained within S[start:end].  Optional
arguments start and end are interpreted as in slice notation.

Raises ValueError when the substring is not found.

#### VrfVerify.rjust

<div class="api-signature">

VrfVerify.rjust()

</div>

Return a right-justified string of length width.

Padding is done using the specified fill character (default is a space).

#### VrfVerify.rpartition

<div class="api-signature">

VrfVerify.rpartition()

</div>

Partition the string into three parts using the given separator.

This will search for the separator in the string, starting at the end. If
the separator is found, returns a 3-tuple containing the part before the
separator, the separator itself, and the part after it.

If the separator is not found, returns a 3-tuple containing two empty strings
and the original string.

#### VrfVerify.rsplit

<div class="api-signature">

VrfVerify.rsplit()

</div>

Return a list of the substrings in the string, using sep as the separator string.

> sep
> : The separator used to split the string.
>   <br/>
>   When set to None (the default value), will split on any whitespace
>   character (including n r t f and spaces) and will discard
>   empty strings from the result.

> maxsplit
> : Maximum number of splits.
>   -1 (the default value) means no limit.

Splitting starts at the end of the string and works to the front.

#### VrfVerify.rstrip

<div class="api-signature">

VrfVerify.rstrip()

</div>

Return a copy of the string with trailing whitespace removed.

If chars is given and not None, remove characters in chars instead.

#### VrfVerify.split

<div class="api-signature">

VrfVerify.split()

</div>

Return a list of the substrings in the string, using sep as the separator string.

> sep
> : The separator used to split the string.
>   <br/>
>   When set to None (the default value), will split on any whitespace
>   character (including n r t f and spaces) and will discard
>   empty strings from the result.

> maxsplit
> : Maximum number of splits.
>   -1 (the default value) means no limit.

Splitting starts at the front of the string and works to the end.

Note, str.split() is mainly useful for data that has been intentionally
delimited.  With natural text that includes punctuation, consider using
the regular expression module.

#### VrfVerify.splitlines

<div class="api-signature">

VrfVerify.splitlines()

</div>

Return a list of the lines in the string, breaking at line boundaries.

Line breaks are not included in the resulting list unless keepends is given and
true.

#### VrfVerify.startswith

<div class="api-signature">

VrfVerify.startswith()

</div>

Return True if S starts with the specified prefix, False otherwise.
With optional start, test S beginning at that position.
With optional end, stop comparing S at that position.
prefix can also be a tuple of strings to try.

#### VrfVerify.strip

<div class="api-signature">

VrfVerify.strip()

</div>

Return a copy of the string with leading and trailing whitespace removed.

If chars is given and not None, remove characters in chars instead.

#### VrfVerify.swapcase

<div class="api-signature">

VrfVerify.swapcase()

</div>

Convert uppercase characters to lowercase and lowercase characters to uppercase.

#### VrfVerify.title

<div class="api-signature">

VrfVerify.title()

</div>

Return a version of the string where each word is titlecased.

More specifically, words start with uppercased characters and all remaining
cased characters have lower case.

#### VrfVerify.translate

<div class="api-signature">

VrfVerify.translate()

</div>

Replace each character in the string using the given translation table.

> table
> : Translation table, which must be a mapping of Unicode ordinals to
>   Unicode ordinals, strings, or None.

The table must implement lookup/indexing via \_\_getitem_\_, for instance a
dictionary or list.  If this operation raises LookupError, the character is
left untouched.  Characters mapped to None are deleted.

#### VrfVerify.upper

<div class="api-signature">

VrfVerify.upper()

</div>

Return a copy of the string converted to uppercase.

#### VrfVerify.zfill

<div class="api-signature">

VrfVerify.zfill()

</div>

Pad a numeric string with zeros on the left, to fill a field of the given width.

The string is never truncated.

### addw

<div class="api-signature">

addw(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]

</div>

A plus B as a 128-bit result. X is the carry-bit, Y is the low-order 64 bits.

Native TEAL opcode: [`addw`](https://dev.algorand.co/reference/algorand-teal/opcodes/#addw)

### app_opted_in

<div class="api-signature">

app_opted_in(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → bool

</div>

1 if account A is opted in to application B, else 0
params: Txn.Accounts offset (or, since v4, an \_available_ account address), \_available_ application id (or, since v4, a Txn.ForeignApps offset). Return: 1 if opted in and 0 otherwise.

Native TEAL opcode: [`app_opted_in`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_opted_in)

### arg

<div class="api-signature">

arg(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

Ath LogicSig argument

Native TEAL opcode: [`arg`](https://dev.algorand.co/reference/algorand-teal/opcodes/#arg), [`args`](https://dev.algorand.co/reference/algorand-teal/opcodes/#args)

### balance

<div class="api-signature">

balance(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

</div>

balance for account A, in microalgos. The balance is observed after the effects of previous transactions in the group, and after the fee for the current transaction is deducted. Changes caused by inner transactions are observable immediately following `itxn_submit`
params: Txn.Accounts offset (or, since v4, an \_available_ account address), \_available_ application id (or, since v4, a Txn.ForeignApps offset). Return: value.

Native TEAL opcode: [`balance`](https://dev.algorand.co/reference/algorand-teal/opcodes/#balance)

### base64_decode

<div class="api-signature">

base64_decode(e: [Base64](#class-base64), a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

decode A which was base64-encoded using \_encoding_ E. Fail if A is not base64 encoded with encoding E
\_Warning_: Usage should be restricted to very rare use cases. In almost all cases, smart contracts should directly handle non-encoded byte-strings. This opcode should only be used in cases where base64 is the only available option, e.g. interoperability with a third-party that only signs base64 strings.

> Decodes A using the base64 encoding E. Specify the encoding with an immediate arg either as URL and Filename Safe (`URLEncoding`) or Standard (`StdEncoding`). See [RFC 4648 sections 4 and 5](https://rfc-editor.org/rfc/rfc4648.html#section-4). It is assumed that the encoding ends with the exact number of `=` padding characters as required by the RFC. When padding occurs, any unused pad bits in the encoding must be set to zero or the decoding will fail. The special cases of `\n` and `\r` are allowed but completely ignored. An error will result when attempting to decode a string with a character that is not in the encoding alphabet or not one of `=`, `\r`, or `\n`.
* **Parameters:**
  **e** ([*Base64*](#class-base64)) – encoding index

Native TEAL opcode: [`base64_decode`](https://dev.algorand.co/reference/algorand-teal/opcodes/#base64_decode)

### bitlen

<div class="api-signature">

bitlen(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | int | bytes, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

</div>

The highest set bit in A. If A is a byte-array, it is interpreted as a big-endian unsigned integer. bitlen of 0 is 0, bitlen of 8 is 4
bitlen interprets arrays as big-endian integers, unlike setbit/getbit

Native TEAL opcode: [`bitlen`](https://dev.algorand.co/reference/algorand-teal/opcodes/#bitlen)

### bsqrt

<div class="api-signature">

bsqrt(a: [BigUInt](/docs/algorand-python/python/latest/api/algopy/algopy/#class-biguint) | int, /) → [BigUInt](/docs/algorand-python/python/latest/api/algopy/algopy/#class-biguint)

</div>

The largest integer I such that I^2 <= A. A and I are interpreted as big-endian unsigned integers

Native TEAL opcode: [`bsqrt`](https://dev.algorand.co/reference/algorand-teal/opcodes/#bsqrt)

### btoi

<div class="api-signature">

btoi(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

</div>

converts big-endian byte array A to uint64. Fails if len(A) > 8. Padded by leading 0s if len(A) < 8.
`btoi` fails if the input is longer than 8 bytes.

Native TEAL opcode: [`btoi`](https://dev.algorand.co/reference/algorand-teal/opcodes/#btoi)

### bzero

<div class="api-signature">

bzero(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

zero filled byte-array of length A

Native TEAL opcode: [`bzero`](https://dev.algorand.co/reference/algorand-teal/opcodes/#bzero)

### concat

<div class="api-signature">

concat(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

join A and B
`concat` fails if the result would be greater than 4096 bytes.

Native TEAL opcode: [`concat`](https://dev.algorand.co/reference/algorand-teal/opcodes/#concat)

### divmodw

<div class="api-signature">

divmodw(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, c: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, d: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]

</div>

W,X = (A,B / C,D); Y,Z = (A,B modulo C,D)
The notation J,K indicates that two uint64 values J and K are interpreted as a uint128 value, with J as the high uint64 and K the low.

Native TEAL opcode: [`divmodw`](https://dev.algorand.co/reference/algorand-teal/opcodes/#divmodw)

### divw

<div class="api-signature">

divw(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, c: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

</div>

A,B / C. Fail if C == 0 or if result overflows.
The notation A,B indicates that A and B are interpreted as a uint128 value, with A as the high uint64 and B the low.

Native TEAL opcode: [`divw`](https://dev.algorand.co/reference/algorand-teal/opcodes/#divw)

### ecdsa_pk_decompress

<div class="api-signature">

ecdsa_pk_decompress(v: [ECDSA](#class-ecdsa), a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → tuple[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)]

</div>

decompress pubkey A into components X, Y
The 33 byte public key in a compressed form to be decompressed into X and Y (top) components. All values are big-endian encoded.

* **Parameters:**
  **v** ([*ECDSA*](#class-ecdsa)) – curve index

Native TEAL opcode: [`ecdsa_pk_decompress`](https://dev.algorand.co/reference/algorand-teal/opcodes/#ecdsa_pk_decompress)

### ecdsa_pk_recover

<div class="api-signature">

ecdsa_pk_recover(v: [ECDSA](#class-ecdsa), a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, c: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, d: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → tuple[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)]

</div>

for (data A, recovery id B, signature C, D) recover a public key
S (top) and R elements of a signature, recovery id and data (bottom) are expected on the stack and used to deriver a public key. All values are big-endian encoded. The signed data must be 32 bytes long.

* **Parameters:**
  **v** ([*ECDSA*](#class-ecdsa)) – curve index

Native TEAL opcode: [`ecdsa_pk_recover`](https://dev.algorand.co/reference/algorand-teal/opcodes/#ecdsa_pk_recover)

### ecdsa_verify

<div class="api-signature">

ecdsa_verify(v: [ECDSA](#class-ecdsa), a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, c: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, d: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, e: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → bool

</div>

for (data A, signature B, C and pubkey D, E) verify the signature of the data against the pubkey => {0 or 1}
The 32 byte Y-component of a public key is the last element on the stack, preceded by X-component of a pubkey, preceded by S and R components of a signature, preceded by the data that is fifth element on the stack. All values are big-endian encoded. The signed data must be 32 bytes long, and signatures in lower-S form are only accepted.

* **Parameters:**
  **v** ([*ECDSA*](#class-ecdsa)) – curve index

Native TEAL opcode: [`ecdsa_verify`](https://dev.algorand.co/reference/algorand-teal/opcodes/#ecdsa_verify)

### ed25519verify

<div class="api-signature">

ed25519verify(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, c: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → bool

</div>

for (data A, signature B, pubkey C) verify the signature of (“ProgData” || program_hash || data) against the pubkey => {0 or 1}
The 32 byte public key is the last element on the stack, preceded by the 64 byte signature at the second-to-last element on the stack, preceded by the data which was signed at the third-to-last element on the stack.

Native TEAL opcode: [`ed25519verify`](https://dev.algorand.co/reference/algorand-teal/opcodes/#ed25519verify)

### ed25519verify_bare

<div class="api-signature">

ed25519verify_bare(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, c: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → bool

</div>

for (data A, signature B, pubkey C) verify the signature of the data against the pubkey => {0 or 1}

Native TEAL opcode: [`ed25519verify_bare`](https://dev.algorand.co/reference/algorand-teal/opcodes/#ed25519verify_bare)

### err

<div class="api-signature">

err(message: LiteralString | None = None, /) → Never

</div>

Fail immediately.

* **Returns typing.Never:**
  Halts program

Native TEAL opcode: [`err`](https://dev.algorand.co/reference/algorand-teal/opcodes/#err)

### exit

<div class="api-signature">

exit(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → Never

</div>

use A as success value; end

* **Returns typing.Never:**
  Halts program

Native TEAL opcode: [`return`](https://dev.algorand.co/reference/algorand-teal/opcodes/#return)

### exp

<div class="api-signature">

exp(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

</div>

A raised to the Bth power. Fail if A == B == 0 and on overflow

Native TEAL opcode: [`exp`](https://dev.algorand.co/reference/algorand-teal/opcodes/#exp)

### expw

<div class="api-signature">

expw(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]

</div>

A raised to the Bth power as a 128-bit result in two uint64s. X is the high 64 bits, Y is the low. Fail if A == B == 0 or if the results exceeds 2^128-1

Native TEAL opcode: [`expw`](https://dev.algorand.co/reference/algorand-teal/opcodes/#expw)

### extract

<div class="api-signature">

extract(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, c: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

A range of bytes from A starting at B up to but not including B+C. If B+C is larger than the array length, the program fails

Native TEAL opcode: [`extract`](https://dev.algorand.co/reference/algorand-teal/opcodes/#extract), [`extract3`](https://dev.algorand.co/reference/algorand-teal/opcodes/#extract3)

### extract_uint16

<div class="api-signature">

extract_uint16(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

</div>

A uint16 formed from a range of big-endian bytes from A starting at B up to but not including B+2. If B+2 is larger than the array length, the program fails

Native TEAL opcode: [`extract_uint16`](https://dev.algorand.co/reference/algorand-teal/opcodes/#extract_uint16)

### extract_uint32

<div class="api-signature">

extract_uint32(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

</div>

A uint32 formed from a range of big-endian bytes from A starting at B up to but not including B+4. If B+4 is larger than the array length, the program fails

Native TEAL opcode: [`extract_uint32`](https://dev.algorand.co/reference/algorand-teal/opcodes/#extract_uint32)

### extract_uint64

<div class="api-signature">

extract_uint64(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

</div>

A uint64 formed from a range of big-endian bytes from A starting at B up to but not including B+8. If B+8 is larger than the array length, the program fails

Native TEAL opcode: [`extract_uint64`](https://dev.algorand.co/reference/algorand-teal/opcodes/#extract_uint64)

### falcon_verify

<div class="api-signature">

falcon_verify(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, c: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → bool

</div>

for (data A, deterministic FALCON-1024 compressed-format signature B, pubkey C) verify the signature of data against the pubkey => {0 or 1}
Signature B is variable-length, with maximum size 1423 bytes.
Min AVM version: 12

Native TEAL opcode: [`falcon_verify`](https://dev.algorand.co/reference/algorand-teal/opcodes/#falcon_verify)

### gaid

<div class="api-signature">

gaid(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

</div>

ID of the asset or application created in the Ath transaction of the current group
`gaids` fails unless the requested transaction created an asset or application and A < GroupIndex.

Native TEAL opcode: [`gaid`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gaid), [`gaids`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gaids)

### getbit

<div class="api-signature">

getbit(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | int | bytes, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → bool

</div>

Bth bit of (byte-array or integer) A. If B is greater than or equal to the bit length of the value (8\*byte length), the program fails
see explanation of bit ordering in setbit

Native TEAL opcode: [`getbit`](https://dev.algorand.co/reference/algorand-teal/opcodes/#getbit)

### getbyte

<div class="api-signature">

getbyte(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

</div>

Bth byte of A, as an integer. If B is greater than or equal to the array length, the program fails

Native TEAL opcode: [`getbyte`](https://dev.algorand.co/reference/algorand-teal/opcodes/#getbyte)

### gload_bytes

<div class="api-signature">

gload_bytes(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

Bth scratch space value of the Ath transaction in the current group

Native TEAL opcode: [`gload`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gload), [`gloads`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gloads), [`gloadss`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gloadss)

### gload_uint64

<div class="api-signature">

gload_uint64(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

</div>

Bth scratch space value of the Ath transaction in the current group

Native TEAL opcode: [`gload`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gload), [`gloads`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gloads), [`gloadss`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gloadss)

### itob

<div class="api-signature">

itob(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

converts uint64 A to big-endian byte array, always of length 8

Native TEAL opcode: [`itob`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itob)

### keccak256

<div class="api-signature">

keccak256(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

Keccak256 hash of value A, yields [32]byte

Native TEAL opcode: [`keccak256`](https://dev.algorand.co/reference/algorand-teal/opcodes/#keccak256)

### mimc

<div class="api-signature">

mimc(c: [MiMCConfigurations](#class-mimcconfigurations), a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

MiMC hash of scalars A, using curve and parameters specified by configuration C
A is a non-empty list of concatenated 32 byte big-endian unsigned integer scalars.  Fail if A’s length is not a multiple of 32 or any element is greater than or equal to the scalar field modulus.

MiMC hashes field elements, not arbitrary byte strings; reducing external inputs modulo the scalar field modulus makes congruent inputs hash identically. MiMC is thus not a general purpose hash function, but meant to be used in zero knowledge applications to match a zk-circuit implementation.
Min AVM version: 11

* **Parameters:**
  **c** ([*MiMCConfigurations*](#class-mimcconfigurations)) – configuration index

Native TEAL opcode: [`mimc`](https://dev.algorand.co/reference/algorand-teal/opcodes/#mimc)

### min_balance

<div class="api-signature">

min_balance(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

</div>

minimum required balance for account A, in microalgos. Required balance is affected by ASA, App, and Box usage. When creating or opting into an app, the minimum balance grows before the app code runs, therefore the increase is visible there. When deleting or closing out, the minimum balance decreases after the app executes. Changes caused by inner transactions or box usage are observable immediately following the opcode effecting the change.
params: Txn.Accounts offset (or, since v4, an \_available_ account address), \_available_ application id (or, since v4, a Txn.ForeignApps offset). Return: value.

Native TEAL opcode: [`min_balance`](https://dev.algorand.co/reference/algorand-teal/opcodes/#min_balance)

### mulw

<div class="api-signature">

mulw(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]

</div>

A times B as a 128-bit result in two uint64s. X is the high 64 bits, Y is the low

Native TEAL opcode: [`mulw`](https://dev.algorand.co/reference/algorand-teal/opcodes/#mulw)

### online_stake

<div class="api-signature">

online_stake() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

</div>

the total online stake in the agreement round
Min AVM version: 11

Native TEAL opcode: [`online_stake`](https://dev.algorand.co/reference/algorand-teal/opcodes/#online_stake)

### poseidon2

<div class="api-signature">

poseidon2(c: [Poseidon2Configurations](#class-poseidon2configurations), a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

Poseidon2 hash of scalars A, using curve and parameters specified by configuration C
A is a non-empty list of concatenated 32 byte big-endian unsigned integer scalars. Fail if A’s length is not a multiple of 32 or any element is greater than or equal to the scalar field modulus.

Poseidon2 hashes field elements, not arbitrary byte strings; reducing external inputs modulo the scalar field modulus makes congruent inputs hash identically. Poseidon2 is thus not a general purpose hash function, but meant to be used in zero knowledge applications to match a zk-circuit implementation.
Min AVM version: 13

* **Parameters:**
  **c** ([*Poseidon2Configurations*](#class-poseidon2configurations)) – configuration index

Native TEAL opcode: [`poseidon2`](https://dev.algorand.co/reference/algorand-teal/opcodes/#poseidon2)

### replace

<div class="api-signature">

replace(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, c: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

Copy of A with the bytes starting at B replaced by the bytes of C. Fails if B+len(C) exceeds len(A)

Native TEAL opcode: [`replace2`](https://dev.algorand.co/reference/algorand-teal/opcodes/#replace2), [`replace3`](https://dev.algorand.co/reference/algorand-teal/opcodes/#replace3)

### select_bytes

<div class="api-signature">

select_bytes(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, c: bool | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

selects one of two values based on top-of-stack: B if C != 0, else A

Native TEAL opcode: [`select`](https://dev.algorand.co/reference/algorand-teal/opcodes/#select)

### select_uint64

<div class="api-signature">

select_uint64(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, c: bool | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

</div>

selects one of two values based on top-of-stack: B if C != 0, else A

Native TEAL opcode: [`select`](https://dev.algorand.co/reference/algorand-teal/opcodes/#select)

### setbit_bytes

<div class="api-signature">

setbit_bytes(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, c: bool, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

Copy of (byte-array or integer) A, with the Bth bit set to (0 or 1) C. If B is greater than or equal to the bit length of the value (8\*byte length), the program fails
When A is a uint64, index 0 is the least significant bit. Setting bit 3 to 1 on the integer 0 yields 8, or 2^3. When A is a byte array, index 0 is the leftmost bit of the leftmost byte. Setting bits 0 through 11 to 1 in a 4-byte-array of 0s yields the byte array 0xfff00000. Setting bit 3 to 1 on the 1-byte-array 0x00 yields the byte array 0x10.

Native TEAL opcode: [`setbit`](https://dev.algorand.co/reference/algorand-teal/opcodes/#setbit)

### setbit_uint64

<div class="api-signature">

setbit_uint64(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, c: bool, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

</div>

Copy of (byte-array or integer) A, with the Bth bit set to (0 or 1) C. If B is greater than or equal to the bit length of the value (8\*byte length), the program fails
When A is a uint64, index 0 is the least significant bit. Setting bit 3 to 1 on the integer 0 yields 8, or 2^3. When A is a byte array, index 0 is the leftmost bit of the leftmost byte. Setting bits 0 through 11 to 1 in a 4-byte-array of 0s yields the byte array 0xfff00000. Setting bit 3 to 1 on the 1-byte-array 0x00 yields the byte array 0x10.

Native TEAL opcode: [`setbit`](https://dev.algorand.co/reference/algorand-teal/opcodes/#setbit)

### setbyte

<div class="api-signature">

setbyte(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, c: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

Copy of A with the Bth byte set to small integer (between 0..255) C. If B is greater than or equal to the array length, the program fails

Native TEAL opcode: [`setbyte`](https://dev.algorand.co/reference/algorand-teal/opcodes/#setbyte)

### sha256

<div class="api-signature">

sha256(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

SHA256 hash of value A, yields [32]byte

Native TEAL opcode: [`sha256`](https://dev.algorand.co/reference/algorand-teal/opcodes/#sha256)

### sha3_256

<div class="api-signature">

sha3_256(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

SHA3_256 hash of value A, yields [32]byte

Native TEAL opcode: [`sha3_256`](https://dev.algorand.co/reference/algorand-teal/opcodes/#sha3_256)

### sha512

<div class="api-signature">

sha512(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

SHA512 of value A, yields [64]byte
Min AVM version: 13

Native TEAL opcode: [`sha512`](https://dev.algorand.co/reference/algorand-teal/opcodes/#sha512)

### sha512_256

<div class="api-signature">

sha512_256(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

SHA512_256 hash of value A, yields [32]byte

Native TEAL opcode: [`sha512_256`](https://dev.algorand.co/reference/algorand-teal/opcodes/#sha512_256)

### shl

<div class="api-signature">

shl(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

</div>

A times 2^B, modulo 2^64

Native TEAL opcode: [`shl`](https://dev.algorand.co/reference/algorand-teal/opcodes/#shl)

### shr

<div class="api-signature">

shr(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

</div>

A divided by 2^B

Native TEAL opcode: [`shr`](https://dev.algorand.co/reference/algorand-teal/opcodes/#shr)

### sqrt

<div class="api-signature">

sqrt(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

</div>

The largest integer I such that I^2 <= A

Native TEAL opcode: [`sqrt`](https://dev.algorand.co/reference/algorand-teal/opcodes/#sqrt)

### substring

<div class="api-signature">

substring(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, c: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

A range of bytes from A starting at B up to but not including C. If C < B, or either is larger than the array length, the program fails

Native TEAL opcode: [`substring`](https://dev.algorand.co/reference/algorand-teal/opcodes/#substring), [`substring3`](https://dev.algorand.co/reference/algorand-teal/opcodes/#substring3)

### sumhash512

<div class="api-signature">

sumhash512(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

sumhash512 of value A, yields [64]byte
Min AVM version: 14

Native TEAL opcode: [`sumhash512`](https://dev.algorand.co/reference/algorand-teal/opcodes/#sumhash512)

### vrf_verify

<div class="api-signature">

vrf_verify(s: [VrfVerify](#class-vrfverify), a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, c: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → tuple[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), bool]

</div>

Verify the proof B of message A against pubkey C. Returns vrf output and verification flag.
`VrfAlgorand` is the VRF used in Algorand. It is ECVRF-ED25519-SHA512-Elligator2, specified in the IETF internet draft [draft-irtf-cfrg-vrf-03](https://datatracker.ietf.org/doc/draft-irtf-cfrg-vrf/03/).

* **Parameters:**
  **s** ([*VrfVerify*](#class-vrfverify)) – parameters index

Native TEAL opcode: [`vrf_verify`](https://dev.algorand.co/reference/algorand-teal/opcodes/#vrf_verify)

### *class* AcctParamsGet

X is field F from account A. Y is 1 if A owns positive algos, else 0
Native TEAL op: [`acct_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#acct_params_get)

#### *static* AcctParamsGet.acct_balance(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), bool]

Account balance in microalgos

Native TEAL opcode: [`acct_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#acct_params_get)

#### *static* AcctParamsGet.acct_min_balance(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), bool]

Minimum required balance for account, in microalgos

Native TEAL opcode: [`acct_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#acct_params_get)

#### *static* AcctParamsGet.acct_auth_addr(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account), bool]

Address the account is rekeyed to.

Native TEAL opcode: [`acct_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#acct_params_get)

#### *static* AcctParamsGet.acct_total_num_uint(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), bool]

The total number of uint64 values allocated by this account in Global and Local States.

Native TEAL opcode: [`acct_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#acct_params_get)

#### *static* AcctParamsGet.acct_total_num_byte_slice(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), bool]

The total number of byte array values allocated by this account in Global and Local States.

Native TEAL opcode: [`acct_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#acct_params_get)

#### *static* AcctParamsGet.acct_total_extra_app_pages(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), bool]

The number of extra app code pages used by this account.

Native TEAL opcode: [`acct_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#acct_params_get)

#### *static* AcctParamsGet.acct_total_apps_created(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), bool]

The number of existing apps created by this account.

Native TEAL opcode: [`acct_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#acct_params_get)

#### *static* AcctParamsGet.acct_total_apps_opted_in(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), bool]

The number of apps this account is opted into.

Native TEAL opcode: [`acct_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#acct_params_get)

#### *static* AcctParamsGet.acct_total_assets_created(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), bool]

The number of existing ASAs created by this account.

Native TEAL opcode: [`acct_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#acct_params_get)

#### *static* AcctParamsGet.acct_total_assets(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), bool]

The numbers of ASAs held by this account (including ASAs this account created).

Native TEAL opcode: [`acct_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#acct_params_get)

#### *static* AcctParamsGet.acct_total_boxes(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), bool]

The number of existing boxes created by this account’s app.

Native TEAL opcode: [`acct_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#acct_params_get)

#### *static* AcctParamsGet.acct_total_box_bytes(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), bool]

The total number of bytes used by this account’s app’s box keys and values.

Native TEAL opcode: [`acct_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#acct_params_get)

#### *static* AcctParamsGet.acct_incentive_eligible(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[bool, bool]

Min AVM version: 11

* **Returns tuple[bool, bool]:**
  Has this account opted into block payouts

Native TEAL opcode: [`acct_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#acct_params_get)

#### *static* AcctParamsGet.acct_last_proposed(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), bool]

Min AVM version: 11

* **Returns tuple[UInt64, bool]:**
  The round number of the last block this account proposed.

Native TEAL opcode: [`acct_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#acct_params_get)

#### *static* AcctParamsGet.acct_last_heartbeat(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), bool]

Min AVM version: 11

* **Returns tuple[UInt64, bool]:**
  The round number of the last block this account sent a heartbeat.

Native TEAL opcode: [`acct_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#acct_params_get)

### *class* AppBox

Get or modify the box state of an app, subject to its box access settings
Native TEAL ops: [`app_box_create`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_box_create), [`app_box_del`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_box_del), [`app_box_extract`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_box_extract), [`app_box_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_box_get), [`app_box_len`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_box_len), [`app_box_put`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_box_put), [`app_box_replace`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_box_replace), [`app_box_resize`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_box_resize), [`app_box_splice`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_box_splice)

#### *static* AppBox.create(a: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, c: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → bool

create a box named B, of length C, for app A. Fail if the name B is empty or C exceeds 32,768. Returns 0 if B already existed, else 1
Newly created boxes are filled with 0 bytes. `app_box_create` will fail if the referenced box already exists with a different size. Otherwise, existing boxes are unchanged by `app_box_create`.
Min AVM version: 13

Native TEAL opcode: [`app_box_create`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_box_create)

#### *static* AppBox.delete(a: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → bool

delete box named B of app A if it exists. Return 1 if B existed, 0 otherwise
Min AVM version: 13

Native TEAL opcode: [`app_box_del`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_box_del)

#### *static* AppBox.extract(a: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, c: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, d: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

read D bytes from box B of app A, starting at offset C. Fail if box B does not exist, or the byte range is outside B’s size.
Min AVM version: 13

Native TEAL opcode: [`app_box_extract`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_box_extract)

#### *static* AppBox.get(a: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → tuple[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), bool]

X is the contents of box B of app A if B exists, else ‘’. Y is 1 if B exists, else 0.
For boxes that exceed 4,096 bytes, consider `app_box_create`, `app_box_extract`, and `app_box_replace`
Min AVM version: 13

Native TEAL opcode: [`app_box_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_box_get)

#### *static* AppBox.length(a: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), bool]

X is the length of box B of app A if B exists, else 0. Y is 1 if B exists, else 0.
Min AVM version: 13

Native TEAL opcode: [`app_box_len`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_box_len)

#### *static* AppBox.put(a: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, c: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → None

replaces the contents of box B of app A with byte-array C. Fails if B exists and len(C) != len(box B). Creates B if it does not exist
For boxes that exceed 4,096 bytes, consider `app_box_create`, `app_box_extract`, and `app_box_replace`
Min AVM version: 13

Native TEAL opcode: [`app_box_put`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_box_put)

#### *static* AppBox.replace(a: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, c: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, d: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → None

write byte-array D into box B of app A, starting at offset C. Fail if box B does not exist, or the byte range is outside B’s size.
Min AVM version: 13

Native TEAL opcode: [`app_box_replace`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_box_replace)

#### *static* AppBox.resize(a: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, c: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → None

change the size of box named B of app A to be of length C, adding zero bytes to end or removing bytes from the end, as needed. Fail if the name B is empty, B is not an existing box, or C exceeds 32,768.
Min AVM version: 13

Native TEAL opcode: [`app_box_resize`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_box_resize)

#### *static* AppBox.splice(a: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, c: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, d: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, e: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → None

set box B of app A to contain its previous bytes up to index C, followed by E, followed by the original bytes of B that began at index C+D.
Boxes are of constant length. If D < len(E), then len(E)-D bytes will be removed from the end. If D > len(E), zero bytes will be appended to the end to reach the box length.
Min AVM version: 13

Native TEAL opcode: [`app_box_splice`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_box_splice)

### *class* AppGlobal

Get or modify Global app state
Native TEAL ops: [`app_global_del`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_global_del), [`app_global_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_global_get), [`app_global_get_ex`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_global_get_ex), [`app_global_put`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_global_put)

#### *static* AppGlobal.get_bytes(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

global state of the key A in the current application
params: state key. Return: value. The value is zero (of type uint64) if the key does not exist.

Native TEAL opcode: [`app_global_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_global_get)

#### *static* AppGlobal.get_uint64(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

global state of the key A in the current application
params: state key. Return: value. The value is zero (of type uint64) if the key does not exist.

Native TEAL opcode: [`app_global_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_global_get)

#### *static* AppGlobal.get_ex_bytes(a: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → tuple[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), bool]

X is the global state of application A, key B. Y is 1 if key existed, else 0
params: Txn.ForeignApps offset (or, since v4, an \_available_ application id), state key. Return: did_exist flag (top of the stack, 1 if the application and key existed and 0 otherwise), value. The value is zero (of type uint64) if the key does not exist.

Native TEAL opcode: [`app_global_get_ex`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_global_get_ex)

#### *static* AppGlobal.get_ex_uint64(a: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), bool]

X is the global state of application A, key B. Y is 1 if key existed, else 0
params: Txn.ForeignApps offset (or, since v4, an \_available_ application id), state key. Return: did_exist flag (top of the stack, 1 if the application and key existed and 0 otherwise), value. The value is zero (of type uint64) if the key does not exist.

Native TEAL opcode: [`app_global_get_ex`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_global_get_ex)

#### *static* AppGlobal.delete(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → None

delete key A from the global state of the current application
params: state key.

Deleting a key which is already absent has no effect on the application global state. (In particular, it does \_not_ cause the program to fail.)

Native TEAL opcode: [`app_global_del`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_global_del)

#### *static* AppGlobal.put(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | int | bytes, /) → None

write B to key A in the global state of the current application

Native TEAL opcode: [`app_global_put`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_global_put)

### *class* AppLocal

Get or modify Local app state
Native TEAL ops: [`app_local_del`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_local_del), [`app_local_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_local_get), [`app_local_get_ex`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_local_get_ex), [`app_local_put`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_local_put)

#### *static* AppLocal.get_bytes(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

local state of the key B in the current application in account A
params: Txn.Accounts offset (or, since v4, an \_available_ account address), state key. Return: value. The value is zero (of type uint64) if the key does not exist.

Native TEAL opcode: [`app_local_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_local_get)

#### *static* AppLocal.get_uint64(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

local state of the key B in the current application in account A
params: Txn.Accounts offset (or, since v4, an \_available_ account address), state key. Return: value. The value is zero (of type uint64) if the key does not exist.

Native TEAL opcode: [`app_local_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_local_get)

#### *static* AppLocal.get_ex_bytes(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, c: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → tuple[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), bool]

X is the local state of application B, key C in account A. Y is 1 if key existed, else 0
params: Txn.Accounts offset (or, since v4, an \_available_ account address), \_available_ application id (or, since v4, a Txn.ForeignApps offset), state key. Return: did_exist flag (top of the stack, 1 if the application and key existed and 0 otherwise), value. The value is zero (of type uint64) if the key does not exist.

Native TEAL opcode: [`app_local_get_ex`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_local_get_ex)

#### *static* AppLocal.get_ex_uint64(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, c: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), bool]

X is the local state of application B, key C in account A. Y is 1 if key existed, else 0
params: Txn.Accounts offset (or, since v4, an \_available_ account address), \_available_ application id (or, since v4, a Txn.ForeignApps offset), state key. Return: did_exist flag (top of the stack, 1 if the application and key existed and 0 otherwise), value. The value is zero (of type uint64) if the key does not exist.

Native TEAL opcode: [`app_local_get_ex`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_local_get_ex)

#### *static* AppLocal.delete(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → None

delete key B from account A’s local state of the current application
params: Txn.Accounts offset (or, since v4, an \_available_ account address), state key.

Deleting a key which is already absent has no effect on the application local state. (In particular, it does \_not_ cause the program to fail.)

Native TEAL opcode: [`app_local_del`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_local_del)

#### *static* AppLocal.put(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, c: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | int | bytes, /) → None

write C to key B in account A’s local state of the current application
params: Txn.Accounts offset (or, since v4, an \_available_ account address), state key, value.

Native TEAL opcode: [`app_local_put`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_local_put)

### *class* AppParamsGet

X is field F from app A. Y is 1 if A exists, else 0 params: Txn.ForeignApps offset or an \_available_ app id. Return: did_exist flag (1 if the application existed and 0 otherwise), value.
Native TEAL op: [`app_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_params_get)

#### *static* AppParamsGet.app_approval_program(a: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), bool]

Bytecode of Approval Program

Native TEAL opcode: [`app_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_params_get)

#### *static* AppParamsGet.app_clear_state_program(a: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), bool]

Bytecode of Clear State Program

Native TEAL opcode: [`app_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_params_get)

#### *static* AppParamsGet.app_global_num_uint(a: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), bool]

Number of uint64 values allowed in Global State

Native TEAL opcode: [`app_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_params_get)

#### *static* AppParamsGet.app_global_num_byte_slice(a: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), bool]

Number of byte array values allowed in Global State

Native TEAL opcode: [`app_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_params_get)

#### *static* AppParamsGet.app_local_num_uint(a: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), bool]

Number of uint64 values allowed in Local State

Native TEAL opcode: [`app_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_params_get)

#### *static* AppParamsGet.app_local_num_byte_slice(a: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), bool]

Number of byte array values allowed in Local State

Native TEAL opcode: [`app_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_params_get)

#### *static* AppParamsGet.app_extra_program_pages(a: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), bool]

Number of Extra Program Pages of code space

Native TEAL opcode: [`app_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_params_get)

#### *static* AppParamsGet.app_creator(a: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account), bool]

Creator address

Native TEAL opcode: [`app_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_params_get)

#### *static* AppParamsGet.app_address(a: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account), bool]

Address for which this application has authority

Native TEAL opcode: [`app_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_params_get)

#### *static* AppParamsGet.app_version(a: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), bool]

Min AVM version: 12

* **Returns tuple[UInt64, bool]:**
  Version of the app, incremented each time the approval or clear program changes

Native TEAL opcode: [`app_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_params_get)

#### *static* AppParamsGet.app_size_sponsor(a: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account), bool]

Min AVM version: 13

* **Returns tuple[Account, bool]:**
  If non-zero, this account is responsible for the app’s extra pages and global state balance requirement

Native TEAL opcode: [`app_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_params_get)

#### *static* AppParamsGet.app_foreign_box_reads(a: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[bool, bool]

Min AVM version: 13

* **Returns tuple[bool, bool]:**
  This app’s boxes may be read by any app

Native TEAL opcode: [`app_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_params_get)

#### *static* AppParamsGet.app_family_box_access(a: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[bool, bool]

Min AVM version: 13

* **Returns tuple[bool, bool]:**
  This app’s boxes may be read and written by any app (existing or future) with the same creator

Native TEAL opcode: [`app_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_params_get)

### *class* AppParamsSet

set field F of the current app to A
Native TEAL op: [`app_params_set`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_params_set)

#### *static* AppParamsSet.app_foreign_box_reads(a: bool | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → None

Min AVM version: 13

* **Parameters:**
  **a** (*bool* *|* [*UInt64*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) *|* *int*) – This app’s boxes may be read by any app

Native TEAL opcode: [`app_params_set`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_params_set)

#### *static* AppParamsSet.app_family_box_access(a: bool | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → None

Min AVM version: 13

* **Parameters:**
  **a** (*bool* *|* [*UInt64*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) *|* *int*) – This app’s boxes may be read and written by any app (existing or future) with the same creator

Native TEAL opcode: [`app_params_set`](https://dev.algorand.co/reference/algorand-teal/opcodes/#app_params_set)

### *class* AssetHoldingGet

X is field F from account A’s holding of asset B. Y is 1 if A is opted into B, else 0 params: Txn.Accounts offset (or, since v4, an \_available_ address), asset id (or, since v4, a Txn.ForeignAssets offset). Return: did_exist flag (1 if the asset existed and 0 otherwise), value.
Native TEAL op: [`asset_holding_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#asset_holding_get)

#### *static* AssetHoldingGet.asset_balance(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), bool]

Amount of the asset unit held by this account

Native TEAL opcode: [`asset_holding_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#asset_holding_get)

#### *static* AssetHoldingGet.asset_frozen(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[bool, bool]

Is the asset frozen or not

Native TEAL opcode: [`asset_holding_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#asset_holding_get)

### *class* AssetParamsGet

X is field F from asset A. Y is 1 if A exists, else 0 params: Txn.ForeignAssets offset (or, since v4, an \_available_ asset id. Return: did_exist flag (1 if the asset existed and 0 otherwise), value.
Native TEAL op: [`asset_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#asset_params_get)

#### *static* AssetParamsGet.asset_total(a: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), bool]

Total number of units of this asset

Native TEAL opcode: [`asset_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#asset_params_get)

#### *static* AssetParamsGet.asset_decimals(a: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), bool]

See AssetParams.Decimals

Native TEAL opcode: [`asset_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#asset_params_get)

#### *static* AssetParamsGet.asset_default_frozen(a: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[bool, bool]

Frozen by default or not

Native TEAL opcode: [`asset_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#asset_params_get)

#### *static* AssetParamsGet.asset_unit_name(a: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), bool]

Asset unit name

Native TEAL opcode: [`asset_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#asset_params_get)

#### *static* AssetParamsGet.asset_name(a: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), bool]

Asset name

Native TEAL opcode: [`asset_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#asset_params_get)

#### *static* AssetParamsGet.asset_url(a: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), bool]

URL with additional info about the asset

Native TEAL opcode: [`asset_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#asset_params_get)

#### *static* AssetParamsGet.asset_metadata_hash(a: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), bool]

Arbitrary commitment

Native TEAL opcode: [`asset_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#asset_params_get)

#### *static* AssetParamsGet.asset_manager(a: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account), bool]

Manager address

Native TEAL opcode: [`asset_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#asset_params_get)

#### *static* AssetParamsGet.asset_reserve(a: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account), bool]

Reserve address

Native TEAL opcode: [`asset_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#asset_params_get)

#### *static* AssetParamsGet.asset_freeze(a: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account), bool]

Freeze address

Native TEAL opcode: [`asset_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#asset_params_get)

#### *static* AssetParamsGet.asset_clawback(a: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account), bool]

Clawback address

Native TEAL opcode: [`asset_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#asset_params_get)

#### *static* AssetParamsGet.asset_creator(a: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account), bool]

Creator address

Native TEAL opcode: [`asset_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#asset_params_get)

### *class* Block

field F of block A. Fail unless A falls between txn.LastValid-1002 and txn.FirstValid (exclusive)
Native TEAL op: [`block`](https://dev.algorand.co/reference/algorand-teal/opcodes/#block)

#### *static* Block.blk_seed(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

Native TEAL opcode: [`block`](https://dev.algorand.co/reference/algorand-teal/opcodes/#block)

#### *static* Block.blk_timestamp(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Native TEAL opcode: [`block`](https://dev.algorand.co/reference/algorand-teal/opcodes/#block)

#### *static* Block.blk_proposer(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

Min AVM version: 11

Native TEAL opcode: [`block`](https://dev.algorand.co/reference/algorand-teal/opcodes/#block)

#### *static* Block.blk_fees_collected(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Min AVM version: 11

Native TEAL opcode: [`block`](https://dev.algorand.co/reference/algorand-teal/opcodes/#block)

#### *static* Block.blk_bonus(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Min AVM version: 11

Native TEAL opcode: [`block`](https://dev.algorand.co/reference/algorand-teal/opcodes/#block)

#### *static* Block.blk_branch(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

Min AVM version: 11

Native TEAL opcode: [`block`](https://dev.algorand.co/reference/algorand-teal/opcodes/#block)

#### *static* Block.blk_fee_sink(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

Min AVM version: 11

Native TEAL opcode: [`block`](https://dev.algorand.co/reference/algorand-teal/opcodes/#block)

#### *static* Block.blk_protocol(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

Min AVM version: 11

Native TEAL opcode: [`block`](https://dev.algorand.co/reference/algorand-teal/opcodes/#block)

#### *static* Block.blk_txn_counter(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Min AVM version: 11

Native TEAL opcode: [`block`](https://dev.algorand.co/reference/algorand-teal/opcodes/#block)

#### *static* Block.blk_proposer_payout(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Min AVM version: 11

Native TEAL opcode: [`block`](https://dev.algorand.co/reference/algorand-teal/opcodes/#block)

#### *static* Block.blk_branch512(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

Min AVM version: 13

Native TEAL opcode: [`block`](https://dev.algorand.co/reference/algorand-teal/opcodes/#block)

#### *static* Block.blk_sha512_256_txn_commitment(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

Min AVM version: 13

Native TEAL opcode: [`block`](https://dev.algorand.co/reference/algorand-teal/opcodes/#block)

#### *static* Block.blk_sha256_txn_commitment(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

Min AVM version: 13

Native TEAL opcode: [`block`](https://dev.algorand.co/reference/algorand-teal/opcodes/#block)

#### *static* Block.blk_sha512_txn_commitment(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

Min AVM version: 13

Native TEAL opcode: [`block`](https://dev.algorand.co/reference/algorand-teal/opcodes/#block)

### *class* Box

Get or modify box state
Native TEAL ops: [`box_create`](https://dev.algorand.co/reference/algorand-teal/opcodes/#box_create), [`box_del`](https://dev.algorand.co/reference/algorand-teal/opcodes/#box_del), [`box_extract`](https://dev.algorand.co/reference/algorand-teal/opcodes/#box_extract), [`box_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#box_get), [`box_len`](https://dev.algorand.co/reference/algorand-teal/opcodes/#box_len), [`box_put`](https://dev.algorand.co/reference/algorand-teal/opcodes/#box_put), [`box_replace`](https://dev.algorand.co/reference/algorand-teal/opcodes/#box_replace), [`box_resize`](https://dev.algorand.co/reference/algorand-teal/opcodes/#box_resize), [`box_splice`](https://dev.algorand.co/reference/algorand-teal/opcodes/#box_splice)

#### *static* Box.create(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → bool

create a box named A, of length B. Fail if the name A is empty or B exceeds 32,768. Returns 0 if A already existed, else 1
Newly created boxes are filled with 0 bytes. `box_create` will fail if the referenced box already exists with a different size. Otherwise, existing boxes are unchanged by `box_create`.

Native TEAL opcode: [`box_create`](https://dev.algorand.co/reference/algorand-teal/opcodes/#box_create)

#### *static* Box.delete(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → bool

delete box named A if it exists. Return 1 if A existed, 0 otherwise

Native TEAL opcode: [`box_del`](https://dev.algorand.co/reference/algorand-teal/opcodes/#box_del)

#### *static* Box.extract(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, c: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

read C bytes from box A, starting at offset B. Fail if A does not exist, or the byte range is outside A’s size.

Native TEAL opcode: [`box_extract`](https://dev.algorand.co/reference/algorand-teal/opcodes/#box_extract)

#### *static* Box.get(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → tuple[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), bool]

X is the contents of box A if A exists, else ‘’. Y is 1 if A exists, else 0.
For boxes that exceed 4,096 bytes, consider `box_create`, `box_extract`, and `box_replace`

Native TEAL opcode: [`box_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#box_get)

#### *static* Box.length(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), bool]

X is the length of box A if A exists, else 0. Y is 1 if A exists, else 0.

Native TEAL opcode: [`box_len`](https://dev.algorand.co/reference/algorand-teal/opcodes/#box_len)

#### *static* Box.put(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → None

replaces the contents of box A with byte-array B. Fails if A exists and len(B) != len(box A). Creates A if it does not exist
For boxes that exceed 4,096 bytes, consider `box_create`, `box_extract`, and `box_replace`

Native TEAL opcode: [`box_put`](https://dev.algorand.co/reference/algorand-teal/opcodes/#box_put)

#### *static* Box.replace(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, c: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → None

write byte-array C into box A, starting at offset B. Fail if A does not exist, or the byte range is outside A’s size.

Native TEAL opcode: [`box_replace`](https://dev.algorand.co/reference/algorand-teal/opcodes/#box_replace)

#### *static* Box.resize(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → None

change the size of box named A to be of length B, adding zero bytes to end or removing bytes from the end, as needed. Fail if the name A is empty, A is not an existing box, or B exceeds 32,768.

Native TEAL opcode: [`box_resize`](https://dev.algorand.co/reference/algorand-teal/opcodes/#box_resize)

#### *static* Box.splice(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, c: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, d: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → None

set box A to contain its previous bytes up to index B, followed by D, followed by the original bytes of A that began at index B+C.
Boxes are of constant length. If C < len(D), then len(D)-C bytes will be removed from the end. If C > len(D), zero bytes will be appended to the end to reach the box length.

Native TEAL opcode: [`box_splice`](https://dev.algorand.co/reference/algorand-teal/opcodes/#box_splice)

### *class* EllipticCurve

Elliptic Curve functions
Native TEAL ops: [`ec_add`](https://dev.algorand.co/reference/algorand-teal/opcodes/#ec_add), [`ec_map_to`](https://dev.algorand.co/reference/algorand-teal/opcodes/#ec_map_to), [`ec_multi_scalar_mul`](https://dev.algorand.co/reference/algorand-teal/opcodes/#ec_multi_scalar_mul), [`ec_pairing_check`](https://dev.algorand.co/reference/algorand-teal/opcodes/#ec_pairing_check), [`ec_scalar_mul`](https://dev.algorand.co/reference/algorand-teal/opcodes/#ec_scalar_mul), [`ec_subgroup_check`](https://dev.algorand.co/reference/algorand-teal/opcodes/#ec_subgroup_check)

#### *static* EllipticCurve.add(g: [EC](#class-ec), a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

for curve points A and B, return the curve point A + B
A and B are curve points in affine representation: field element X concatenated with field element Y. Field element `Z` is encoded as follows.
For the base field elements (Fp), `Z` is encoded as a big-endian number and must be lower than the field modulus.
For the quadratic field extension (Fp2), `Z` is encoded as the concatenation of the individual encoding of the coefficients. For an Fp2 element of the form `Z = Z0 + Z1 i`, where `i` is a formal quadratic non-residue, the encoding of Z is the concatenation of the encoding of `Z0` and `Z1` in this order. (`Z0` and `Z1` must be less than the field modulus).

The point at infinity is encoded as `(X,Y) = (0,0)`.
Groups G1 and G2 are denoted additively.

Fails if A or B is not in G.
A and/or B are allowed to be the point at infinity.
Does \_not_ check if A and B are in the main prime-order subgroup.

* **Parameters:**
  **g** ([*EC*](#class-ec)) – curve index

Native TEAL opcode: [`ec_add`](https://dev.algorand.co/reference/algorand-teal/opcodes/#ec_add)

#### *static* EllipticCurve.map_to(g: [EC](#class-ec), a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

maps field element A to group G
BN254 points are mapped by the SVDW map. BLS12-381 points are mapped by the SSWU map.
G1 element inputs are base field elements and G2 element inputs are quadratic field elements, with nearly the same encoding rules (for field elements) as defined in `ec_add`. There is one difference of encoding rule: G1 element inputs do not need to be 0-padded if they fit in less than 32 bytes for BN254 and less than 48 bytes for BLS12-381. (As usual, the empty byte array represents 0.) G2 elements inputs need to be always have the required size.

* **Parameters:**
  **g** ([*EC*](#class-ec)) – curve index

Native TEAL opcode: [`ec_map_to`](https://dev.algorand.co/reference/algorand-teal/opcodes/#ec_map_to)

#### *static* EllipticCurve.scalar_mul_multi(g: [EC](#class-ec), a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

for curve points A and scalars B, return curve point B0A0 + B1A1 + B2A2 + … + BnAn
A is a list of concatenated points, encoded and checked as described in `ec_add`. B is a list of concatenated scalars which, unlike ec_scalar_mul, must all be exactly 32 bytes long.
The name `ec_multi_scalar_mul` was chosen to reflect common usage, but a more consistent name would be `ec_multi_scalar_mul`. AVM values are limited to 4096 bytes, so `ec_multi_scalar_mul` is limited by the size of the points in the group being operated upon.

* **Parameters:**
  **g** ([*EC*](#class-ec)) – curve index

Native TEAL opcode: [`ec_multi_scalar_mul`](https://dev.algorand.co/reference/algorand-teal/opcodes/#ec_multi_scalar_mul)

#### *static* EllipticCurve.pairing_check(g: [EC](#class-ec), a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → bool

1 if the product of the pairing of each point in A with its respective point in B is equal to the identity element of the target group Gt, else 0
A and B are concatenated points, encoded and checked as described in `ec_add`. A contains points of the group G, B contains points of the associated group (G2 if G is G1, and vice versa). Fails if A and B have a different number of points, or if any point is not in its described group or outside the main prime-order subgroup - a stronger condition than other opcodes. AVM values are limited to 4096 bytes, so `ec_pairing_check` is limited by the size of the points in the groups being operated upon.

* **Parameters:**
  **g** ([*EC*](#class-ec)) – curve index

Native TEAL opcode: [`ec_pairing_check`](https://dev.algorand.co/reference/algorand-teal/opcodes/#ec_pairing_check)

#### *static* EllipticCurve.scalar_mul(g: [EC](#class-ec), a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

for curve point A and scalar B, return the curve point BA, the point A multiplied by the scalar B.
A is a curve point encoded and checked as described in `ec_add`. Scalar B is interpreted as a big-endian unsigned integer. Fails if B exceeds 32 bytes.

* **Parameters:**
  **g** ([*EC*](#class-ec)) – curve index

Native TEAL opcode: [`ec_scalar_mul`](https://dev.algorand.co/reference/algorand-teal/opcodes/#ec_scalar_mul)

#### *static* EllipticCurve.subgroup_check(g: [EC](#class-ec), a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → bool

1 if A is in the main prime-order subgroup of G (including the point at infinity) else 0. Program fails if A is not in G at all.

* **Parameters:**
  **g** ([*EC*](#class-ec)) – curve index

Native TEAL opcode: [`ec_subgroup_check`](https://dev.algorand.co/reference/algorand-teal/opcodes/#ec_subgroup_check)

### *class* GITxn

Get values for inner transaction in the last group submitted
Native TEAL ops: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn), [`gitxnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxnas)

#### *static* GITxn.sender(t: int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Account:**
  32 byte address

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.fee(t: int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns UInt64:**
  microalgos

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.first_valid(t: int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns UInt64:**
  round number

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.first_valid_time(t: int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns UInt64:**
  UNIX timestamp of block before txn.FirstValid. Fails if negative

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.last_valid(t: int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns UInt64:**
  round number

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.note(t: int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Bytes:**
  Any data up to 1024 bytes

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.lease(t: int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Bytes:**
  32 byte lease value

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.receiver(t: int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Account:**
  32 byte address

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.amount(t: int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns UInt64:**
  microalgos

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.close_remainder_to(t: int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Account:**
  32 byte address

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.vote_pk(t: int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Bytes:**
  32 byte address

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.selection_pk(t: int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Bytes:**
  32 byte address

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.vote_first(t: int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns UInt64:**
  The first round that the participation key is valid.

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.vote_last(t: int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns UInt64:**
  The last round that the participation key is valid.

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.vote_key_dilution(t: int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns UInt64:**
  Dilution for the 2-level participation key

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.type(t: int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Bytes:**
  Transaction type as bytes

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.type_enum(t: int, /) → [TransactionType](/docs/algorand-python/python/latest/api/algopy/algopy/#class-transactiontype)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns TransactionType:**
  Transaction type as integer

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.xfer_asset(t: int, /) → [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Asset:**
  Asset ID

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.asset_amount(t: int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns UInt64:**
  value in Asset’s units

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.asset_sender(t: int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Account:**
  32 byte address. Source of assets if Sender is the Asset’s Clawback address.

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.asset_receiver(t: int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Account:**
  32 byte address

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.asset_close_to(t: int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Account:**
  32 byte address

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.group_index(t: int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns UInt64:**
  Position of this transaction within an atomic transaction group. A stand-alone transaction is implicitly element 0 in a group of 1

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.tx_id(t: int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Bytes:**
  The computed ID for this transaction. 32 bytes.

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.application_id(t: int, /) → [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Application:**
  ApplicationID from ApplicationCall transaction

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.on_completion(t: int, /) → [OnCompleteAction](/docs/algorand-python/python/latest/api/algopy/algopy/#class-oncompleteaction)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns OnCompleteAction:**
  ApplicationCall transaction on completion action

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.application_args(t: int, a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Bytes:**
  Arguments passed to the application in the ApplicationCall transaction

Native TEAL opcode: [`gitxna`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxna), [`gitxnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxnas)

#### *static* GITxn.num_app_args(t: int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns UInt64:**
  Number of ApplicationArgs

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.accounts(t: int, a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Account:**
  Accounts listed in the ApplicationCall transaction

Native TEAL opcode: [`gitxna`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxna), [`gitxnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxnas)

#### *static* GITxn.num_accounts(t: int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns UInt64:**
  Number of Accounts

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.approval_program(t: int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Bytes:**
  Approval program

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.clear_state_program(t: int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Bytes:**
  Clear state program

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.rekey_to(t: int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Account:**
  32 byte Sender’s new AuthAddr

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.config_asset(t: int, /) → [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Asset:**
  Asset ID in asset config transaction

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.config_asset_total(t: int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns UInt64:**
  Total number of units of this asset created

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.config_asset_decimals(t: int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns UInt64:**
  Number of digits to display after the decimal place when displaying the asset

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.config_asset_default_frozen(t: int, /) → bool

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns bool:**
  Whether the asset’s slots are frozen by default or not, 0 or 1

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.config_asset_unit_name(t: int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Bytes:**
  Unit name of the asset

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.config_asset_name(t: int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Bytes:**
  The asset name

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.config_asset_url(t: int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Bytes:**
  URL

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.config_asset_metadata_hash(t: int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Bytes:**
  32 byte commitment to unspecified asset metadata

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.config_asset_manager(t: int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Account:**
  32 byte address

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.config_asset_reserve(t: int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Account:**
  32 byte address

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.config_asset_freeze(t: int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Account:**
  32 byte address

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.config_asset_clawback(t: int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Account:**
  32 byte address

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.freeze_asset(t: int, /) → [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Asset:**
  Asset ID being frozen or un-frozen

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.freeze_asset_account(t: int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Account:**
  32 byte address of the account whose asset slot is being frozen or un-frozen

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.freeze_asset_frozen(t: int, /) → bool

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns bool:**
  The new frozen value, 0 or 1

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.assets(t: int, a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Asset:**
  Foreign Assets listed in the ApplicationCall transaction

Native TEAL opcode: [`gitxna`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxna), [`gitxnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxnas)

#### *static* GITxn.num_assets(t: int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns UInt64:**
  Number of Assets

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.applications(t: int, a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Application:**
  Foreign Apps listed in the ApplicationCall transaction

Native TEAL opcode: [`gitxna`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxna), [`gitxnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxnas)

#### *static* GITxn.num_applications(t: int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns UInt64:**
  Number of Applications

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.global_num_uint(t: int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns UInt64:**
  Number of global state integers in ApplicationCall

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.global_num_byte_slice(t: int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns UInt64:**
  Number of global state byteslices in ApplicationCall

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.local_num_uint(t: int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns UInt64:**
  Number of local state integers in ApplicationCall

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.local_num_byte_slice(t: int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns UInt64:**
  Number of local state byteslices in ApplicationCall

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.extra_program_pages(t: int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns UInt64:**
  Number of additional pages for each of the application’s approval and clear state programs. An ExtraProgramPages of 1 means 2048 more total bytes, or 1024 for each program.

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.nonparticipation(t: int, /) → bool

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns bool:**
  Marks an account nonparticipating for rewards

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.logs(t: int, a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Bytes:**
  Log messages emitted by an application call (only with `itxn` in v5). Application mode only

Native TEAL opcode: [`gitxna`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxna), [`gitxnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxnas)

#### *static* GITxn.num_logs(t: int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns UInt64:**
  Number of Logs (only with `itxn` in v5). Application mode only

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.created_asset_id(t: int, /) → [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Asset:**
  Asset ID allocated by the creation of an ASA (only with `itxn` in v5). Application mode only

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.created_application_id(t: int, /) → [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Application:**
  ApplicationID allocated by the creation of an application (only with `itxn` in v5). Application mode only

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.last_log(t: int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Bytes:**
  The last message emitted. Empty bytes if none were emitted. Application mode only

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.state_proof_pk(t: int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Bytes:**
  State proof public key

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.approval_program_pages(t: int, a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Bytes:**
  Approval Program as an array of pages

Native TEAL opcode: [`gitxna`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxna), [`gitxnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxnas)

#### *static* GITxn.num_approval_program_pages(t: int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns UInt64:**
  Number of Approval Program pages

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.clear_state_program_pages(t: int, a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns Bytes:**
  ClearState Program as an array of pages

Native TEAL opcode: [`gitxna`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxna), [`gitxnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxnas)

#### *static* GITxn.num_clear_state_program_pages(t: int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns UInt64:**
  Number of ClearState Program pages

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

#### *static* GITxn.reject_version(t: int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Min AVM version: 12

* **Parameters:**
  **t** (*int*) – transaction group index
* **Returns UInt64:**
  Application version for which the txn must reject

Native TEAL opcode: [`gitxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gitxn)

### *class* GTxn

Get values for transactions in the current group
Native TEAL ops: [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns), [`gtxnsas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxnsas)

#### *static* GTxn.sender(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

32 byte address

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.fee(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

microalgos

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.first_valid(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

round number

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.first_valid_time(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

UNIX timestamp of block before txn.FirstValid. Fails if negative

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.last_valid(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

round number

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.note(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

Any data up to 1024 bytes

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.lease(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

32 byte lease value

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.receiver(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

32 byte address

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.amount(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

microalgos

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.close_remainder_to(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

32 byte address

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.vote_pk(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

32 byte address

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.selection_pk(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

32 byte address

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.vote_first(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

The first round that the participation key is valid.

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.vote_last(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

The last round that the participation key is valid.

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.vote_key_dilution(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Dilution for the 2-level participation key

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.type(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

Transaction type as bytes

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.type_enum(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [TransactionType](/docs/algorand-python/python/latest/api/algopy/algopy/#class-transactiontype)

Transaction type as integer

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.xfer_asset(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)

Asset ID

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.asset_amount(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

value in Asset’s units

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.asset_sender(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

32 byte address. Source of assets if Sender is the Asset’s Clawback address.

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.asset_receiver(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

32 byte address

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.asset_close_to(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

32 byte address

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.group_index(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Position of this transaction within an atomic transaction group. A stand-alone transaction is implicitly element 0 in a group of 1

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.tx_id(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

The computed ID for this transaction. 32 bytes.

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.application_id(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application)

ApplicationID from ApplicationCall transaction

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.on_completion(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [OnCompleteAction](/docs/algorand-python/python/latest/api/algopy/algopy/#class-oncompleteaction)

ApplicationCall transaction on completion action

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.application_args(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

Arguments passed to the application in the ApplicationCall transaction

Native TEAL opcode: [`gtxna`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxna), [`gtxnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxnas), [`gtxnsa`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxnsa), [`gtxnsas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxnsas)

#### *static* GTxn.num_app_args(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Number of ApplicationArgs

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.accounts(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

Accounts listed in the ApplicationCall transaction

Native TEAL opcode: [`gtxna`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxna), [`gtxnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxnas), [`gtxnsa`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxnsa), [`gtxnsas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxnsas)

#### *static* GTxn.num_accounts(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Number of Accounts

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.approval_program(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

Approval program

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.clear_state_program(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

Clear state program

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.rekey_to(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

32 byte Sender’s new AuthAddr

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.config_asset(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)

Asset ID in asset config transaction

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.config_asset_total(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Total number of units of this asset created

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.config_asset_decimals(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Number of digits to display after the decimal place when displaying the asset

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.config_asset_default_frozen(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → bool

Whether the asset’s slots are frozen by default or not, 0 or 1

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.config_asset_unit_name(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

Unit name of the asset

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.config_asset_name(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

The asset name

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.config_asset_url(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

URL

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.config_asset_metadata_hash(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

32 byte commitment to unspecified asset metadata

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.config_asset_manager(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

32 byte address

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.config_asset_reserve(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

32 byte address

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.config_asset_freeze(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

32 byte address

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.config_asset_clawback(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

32 byte address

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.freeze_asset(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)

Asset ID being frozen or un-frozen

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.freeze_asset_account(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

32 byte address of the account whose asset slot is being frozen or un-frozen

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.freeze_asset_frozen(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → bool

The new frozen value, 0 or 1

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.assets(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)

Foreign Assets listed in the ApplicationCall transaction

Native TEAL opcode: [`gtxna`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxna), [`gtxnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxnas), [`gtxnsa`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxnsa), [`gtxnsas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxnsas)

#### *static* GTxn.num_assets(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Number of Assets

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.applications(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application)

Foreign Apps listed in the ApplicationCall transaction

Native TEAL opcode: [`gtxna`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxna), [`gtxnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxnas), [`gtxnsa`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxnsa), [`gtxnsas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxnsas)

#### *static* GTxn.num_applications(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Number of Applications

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.global_num_uint(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Number of global state integers in ApplicationCall

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.global_num_byte_slice(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Number of global state byteslices in ApplicationCall

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.local_num_uint(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Number of local state integers in ApplicationCall

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.local_num_byte_slice(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Number of local state byteslices in ApplicationCall

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.extra_program_pages(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Number of additional pages for each of the application’s approval and clear state programs. An ExtraProgramPages of 1 means 2048 more total bytes, or 1024 for each program.

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.nonparticipation(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → bool

Marks an account nonparticipating for rewards

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.logs(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

Log messages emitted by an application call (only with `itxn` in v5). Application mode only

Native TEAL opcode: [`gtxna`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxna), [`gtxnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxnas), [`gtxnsa`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxnsa), [`gtxnsas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxnsas)

#### *static* GTxn.num_logs(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Number of Logs (only with `itxn` in v5). Application mode only

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.created_asset_id(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)

Asset ID allocated by the creation of an ASA (only with `itxn` in v5). Application mode only

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.created_application_id(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application)

ApplicationID allocated by the creation of an application (only with `itxn` in v5). Application mode only

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.last_log(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

The last message emitted. Empty bytes if none were emitted. Application mode only

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.state_proof_pk(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

State proof public key

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.approval_program_pages(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

Approval Program as an array of pages

Native TEAL opcode: [`gtxna`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxna), [`gtxnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxnas), [`gtxnsa`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxnsa), [`gtxnsas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxnsas)

#### *static* GTxn.num_approval_program_pages(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Number of Approval Program pages

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.clear_state_program_pages(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

ClearState Program as an array of pages

Native TEAL opcode: [`gtxna`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxna), [`gtxnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxnas), [`gtxnsa`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxnsa), [`gtxnsas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxnsas)

#### *static* GTxn.num_clear_state_program_pages(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Number of ClearState Program pages

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

#### *static* GTxn.reject_version(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Min AVM version: 12

* **Returns UInt64:**
  Application version for which the txn must reject

Native TEAL opcode: [`gtxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxn), [`gtxns`](https://dev.algorand.co/reference/algorand-teal/opcodes/#gtxns)

### *class* Global

Get Global values
Native TEAL op: [`global`](https://dev.algorand.co/reference/algorand-teal/opcodes/#global)

#### Global.min_txn_fee *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

microalgos

#### Global.min_balance *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

microalgos

#### Global.max_txn_life *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

rounds

#### Global.zero_address *: Final[[Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)]*

32 byte address of all zero bytes

#### Global.group_size *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

Number of transactions in this atomic transaction group. At least 1

#### Global.logic_sig_version *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

Maximum supported version

#### Global.round *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

Current round number. Application mode only.

#### Global.latest_timestamp *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

Last confirmed block UNIX timestamp. Fails if negative. Application mode only.

#### Global.current_application_id *: Final[[Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application)]*

ID of current application executing. Application mode only.

#### Global.creator_address *: Final[[Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)]*

Address of the creator of the current application. Application mode only.

#### Global.current_application_address *: Final[[Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)]*

Address that the current application controls. Application mode only.

#### Global.group_id *: Final[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)]*

ID of the transaction group. 32 zero bytes if the transaction is not part of a group.

#### *static* Global.opcode_budget() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

The remaining cost that can be spent by opcodes in this program.

Native TEAL opcode: [`global`](https://dev.algorand.co/reference/algorand-teal/opcodes/#global)

#### Global.caller_application_id *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

The application ID of the application that called this application. 0 if this application is at the top-level. Application mode only.

#### Global.caller_application_address *: Final[[Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)]*

The application address of the application that called this application. ZeroAddress if this application is at the top-level. Application mode only.

#### Global.asset_create_min_balance *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

The additional minimum balance required to create (and opt-in to) an asset.

#### Global.asset_opt_in_min_balance *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

The additional minimum balance required to opt-in to an asset.

#### Global.genesis_hash *: Final[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)]*

The Genesis Hash for the network.

#### Global.payouts_enabled *: Final[bool]*

Whether block proposal payouts are enabled.
Min AVM version: 11

#### Global.payouts_go_online_fee *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

The fee required in a keyreg transaction to make an account incentive eligible.
Min AVM version: 11

#### Global.payouts_percent *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

The percentage of transaction fees in a block that can be paid to the block proposer.
Min AVM version: 11

#### Global.payouts_min_balance *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

The minimum balance an account must have in the agreement round to receive block payouts in the proposal round.
Min AVM version: 11

#### Global.payouts_max_balance *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

The maximum balance an account can have in the agreement round to receive block payouts in the proposal round.
Min AVM version: 11

### *class* ITxn

Get values for the last inner transaction
Native TEAL ops: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn), [`itxnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxnas)

#### *static* ITxn.sender() → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

32 byte address

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.fee() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

microalgos

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.first_valid() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

round number

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.first_valid_time() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

UNIX timestamp of block before txn.FirstValid. Fails if negative

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.last_valid() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

round number

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.note() → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

Any data up to 1024 bytes

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.lease() → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

32 byte lease value

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.receiver() → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

32 byte address

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.amount() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

microalgos

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.close_remainder_to() → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

32 byte address

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.vote_pk() → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

32 byte address

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.selection_pk() → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

32 byte address

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.vote_first() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

The first round that the participation key is valid.

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.vote_last() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

The last round that the participation key is valid.

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.vote_key_dilution() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Dilution for the 2-level participation key

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.type() → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

Transaction type as bytes

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.type_enum() → [TransactionType](/docs/algorand-python/python/latest/api/algopy/algopy/#class-transactiontype)

Transaction type as integer

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.xfer_asset() → [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)

Asset ID

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.asset_amount() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

value in Asset’s units

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.asset_sender() → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

32 byte address. Source of assets if Sender is the Asset’s Clawback address.

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.asset_receiver() → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

32 byte address

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.asset_close_to() → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

32 byte address

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.group_index() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Position of this transaction within an atomic transaction group. A stand-alone transaction is implicitly element 0 in a group of 1

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.tx_id() → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

The computed ID for this transaction. 32 bytes.

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.application_id() → [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application)

ApplicationID from ApplicationCall transaction

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.on_completion() → [OnCompleteAction](/docs/algorand-python/python/latest/api/algopy/algopy/#class-oncompleteaction)

ApplicationCall transaction on completion action

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.application_args(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

Arguments passed to the application in the ApplicationCall transaction

Native TEAL opcode: [`itxna`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxna), [`itxnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxnas)

#### *static* ITxn.num_app_args() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Number of ApplicationArgs

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.accounts(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

Accounts listed in the ApplicationCall transaction

Native TEAL opcode: [`itxna`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxna), [`itxnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxnas)

#### *static* ITxn.num_accounts() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Number of Accounts

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.approval_program() → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

Approval program

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.clear_state_program() → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

Clear state program

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.rekey_to() → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

32 byte Sender’s new AuthAddr

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.config_asset() → [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)

Asset ID in asset config transaction

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.config_asset_total() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Total number of units of this asset created

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.config_asset_decimals() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Number of digits to display after the decimal place when displaying the asset

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.config_asset_default_frozen() → bool

Whether the asset’s slots are frozen by default or not, 0 or 1

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.config_asset_unit_name() → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

Unit name of the asset

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.config_asset_name() → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

The asset name

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.config_asset_url() → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

URL

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.config_asset_metadata_hash() → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

32 byte commitment to unspecified asset metadata

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.config_asset_manager() → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

32 byte address

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.config_asset_reserve() → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

32 byte address

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.config_asset_freeze() → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

32 byte address

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.config_asset_clawback() → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

32 byte address

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.freeze_asset() → [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)

Asset ID being frozen or un-frozen

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.freeze_asset_account() → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

32 byte address of the account whose asset slot is being frozen or un-frozen

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.freeze_asset_frozen() → bool

The new frozen value, 0 or 1

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.assets(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)

Foreign Assets listed in the ApplicationCall transaction

Native TEAL opcode: [`itxna`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxna), [`itxnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxnas)

#### *static* ITxn.num_assets() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Number of Assets

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.applications(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application)

Foreign Apps listed in the ApplicationCall transaction

Native TEAL opcode: [`itxna`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxna), [`itxnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxnas)

#### *static* ITxn.num_applications() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Number of Applications

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.global_num_uint() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Number of global state integers in ApplicationCall

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.global_num_byte_slice() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Number of global state byteslices in ApplicationCall

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.local_num_uint() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Number of local state integers in ApplicationCall

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.local_num_byte_slice() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Number of local state byteslices in ApplicationCall

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.extra_program_pages() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Number of additional pages for each of the application’s approval and clear state programs. An ExtraProgramPages of 1 means 2048 more total bytes, or 1024 for each program.

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.nonparticipation() → bool

Marks an account nonparticipating for rewards

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.logs(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

Log messages emitted by an application call (only with `itxn` in v5). Application mode only

Native TEAL opcode: [`itxna`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxna), [`itxnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxnas)

#### *static* ITxn.num_logs() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Number of Logs (only with `itxn` in v5). Application mode only

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.created_asset_id() → [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)

Asset ID allocated by the creation of an ASA (only with `itxn` in v5). Application mode only

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.created_application_id() → [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application)

ApplicationID allocated by the creation of an application (only with `itxn` in v5). Application mode only

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.last_log() → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

The last message emitted. Empty bytes if none were emitted. Application mode only

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.state_proof_pk() → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

State proof public key

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.approval_program_pages(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

Approval Program as an array of pages

Native TEAL opcode: [`itxna`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxna), [`itxnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxnas)

#### *static* ITxn.num_approval_program_pages() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Number of Approval Program pages

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.clear_state_program_pages(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

ClearState Program as an array of pages

Native TEAL opcode: [`itxna`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxna), [`itxnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxnas)

#### *static* ITxn.num_clear_state_program_pages() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Number of ClearState Program pages

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

#### *static* ITxn.reject_version() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Min AVM version: 12

* **Returns UInt64:**
  Application version for which the txn must reject

Native TEAL opcode: [`itxn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn)

### *class* ITxnCreate

Create inner transactions
Native TEAL ops: [`itxn_begin`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_begin), [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field), [`itxn_next`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_next), [`itxn_submit`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_submit)

#### *static* ITxnCreate.begin() → None

begin preparation of a new inner transaction in a new transaction group
`itxn_begin` initializes Sender to the application address; Fee to the minimum allowable, taking into account MinTxnFee and credit from overpaying in earlier transactions; FirstValid/LastValid to the values in the invoking transaction, and all other fields to zero or empty values.

Native TEAL opcode: [`itxn_begin`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_begin)

#### *static* ITxnCreate.next() → None

begin preparation of a new inner transaction in the same transaction group
`itxn_next` initializes the transaction exactly as `itxn_begin` does

Native TEAL opcode: [`itxn_next`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_next)

#### *static* ITxnCreate.submit() → None

execute the current inner transaction group. Fail if executing this group would exceed the inner transaction limit, or if any transaction in the group fails.
`itxn_submit` resets the current transaction so that it can not be resubmitted. A new `itxn_begin` is required to prepare another inner transaction.

Native TEAL opcode: [`itxn_submit`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_submit)

#### *static* ITxnCreate.set_sender(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account), /) → None

* **Parameters:**
  **a** ([*Account*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)) – 32 byte address

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_fee(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → None

* **Parameters:**
  **a** ([*UInt64*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) *|* *int*) – microalgos

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_note(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → None

* **Parameters:**
  **a** ([*BytesBacked*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) *|* *bytes*) – Any data up to 1024 bytes

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_receiver(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account), /) → None

* **Parameters:**
  **a** ([*Account*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)) – 32 byte address

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_amount(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → None

* **Parameters:**
  **a** ([*UInt64*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) *|* *int*) – microalgos

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_close_remainder_to(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account), /) → None

* **Parameters:**
  **a** ([*Account*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)) – 32 byte address

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_vote_pk(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → None

* **Parameters:**
  **a** ([*BytesBacked*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) *|* *bytes*) – 32 byte address

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_selection_pk(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → None

* **Parameters:**
  **a** ([*BytesBacked*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) *|* *bytes*) – 32 byte address

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_vote_first(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → None

* **Parameters:**
  **a** ([*UInt64*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) *|* *int*) – The first round that the participation key is valid.

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_vote_last(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → None

* **Parameters:**
  **a** ([*UInt64*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) *|* *int*) – The last round that the participation key is valid.

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_vote_key_dilution(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → None

* **Parameters:**
  **a** ([*UInt64*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) *|* *int*) – Dilution for the 2-level participation key

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_type(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → None

* **Parameters:**
  **a** ([*BytesBacked*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) *|* *bytes*) – Transaction type as bytes

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_type_enum(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → None

* **Parameters:**
  **a** ([*UInt64*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) *|* *int*) – Transaction type as integer

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_xfer_asset(a: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → None

* **Parameters:**
  **a** ([*Asset*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) *|* [*UInt64*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) *|* *int*) – Asset ID

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_asset_amount(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → None

* **Parameters:**
  **a** ([*UInt64*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) *|* *int*) – value in Asset’s units

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_asset_sender(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account), /) → None

* **Parameters:**
  **a** ([*Account*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)) – 32 byte address. Source of assets if Sender is the Asset’s Clawback address.

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_asset_receiver(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account), /) → None

* **Parameters:**
  **a** ([*Account*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)) – 32 byte address

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_asset_close_to(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account), /) → None

* **Parameters:**
  **a** ([*Account*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)) – 32 byte address

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_application_id(a: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → None

* **Parameters:**
  **a** ([*Application*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) *|* [*UInt64*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) *|* *int*) – ApplicationID from ApplicationCall transaction

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_on_completion(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → None

* **Parameters:**
  **a** ([*UInt64*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) *|* *int*) – ApplicationCall transaction on completion action

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_application_args(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → None

* **Parameters:**
  **a** ([*BytesBacked*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) *|* *bytes*) – Arguments passed to the application in the ApplicationCall transaction

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_accounts(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account), /) → None

* **Parameters:**
  **a** ([*Account*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)) – Accounts listed in the ApplicationCall transaction

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_approval_program(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → None

* **Parameters:**
  **a** ([*BytesBacked*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) *|* *bytes*) – Approval program

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_clear_state_program(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → None

* **Parameters:**
  **a** ([*BytesBacked*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) *|* *bytes*) – Clear state program

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_rekey_to(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account), /) → None

* **Parameters:**
  **a** ([*Account*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)) – 32 byte Sender’s new AuthAddr

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_config_asset(a: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → None

* **Parameters:**
  **a** ([*Asset*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) *|* [*UInt64*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) *|* *int*) – Asset ID in asset config transaction

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_config_asset_total(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → None

* **Parameters:**
  **a** ([*UInt64*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) *|* *int*) – Total number of units of this asset created

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_config_asset_decimals(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → None

* **Parameters:**
  **a** ([*UInt64*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) *|* *int*) – Number of digits to display after the decimal place when displaying the asset

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_config_asset_default_frozen(a: bool, /) → None

* **Parameters:**
  **a** (*bool*) – Whether the asset’s slots are frozen by default or not, 0 or 1

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_config_asset_unit_name(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → None

* **Parameters:**
  **a** ([*BytesBacked*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) *|* *bytes*) – Unit name of the asset

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_config_asset_name(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → None

* **Parameters:**
  **a** ([*BytesBacked*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) *|* *bytes*) – The asset name

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_config_asset_url(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → None

* **Parameters:**
  **a** ([*BytesBacked*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) *|* *bytes*) – URL

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_config_asset_metadata_hash(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → None

* **Parameters:**
  **a** ([*BytesBacked*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) *|* *bytes*) – 32 byte commitment to unspecified asset metadata

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_config_asset_manager(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account), /) → None

* **Parameters:**
  **a** ([*Account*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)) – 32 byte address

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_config_asset_reserve(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account), /) → None

* **Parameters:**
  **a** ([*Account*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)) – 32 byte address

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_config_asset_freeze(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account), /) → None

* **Parameters:**
  **a** ([*Account*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)) – 32 byte address

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_config_asset_clawback(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account), /) → None

* **Parameters:**
  **a** ([*Account*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)) – 32 byte address

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_freeze_asset(a: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → None

* **Parameters:**
  **a** ([*Asset*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) *|* [*UInt64*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) *|* *int*) – Asset ID being frozen or un-frozen

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_freeze_asset_account(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account), /) → None

* **Parameters:**
  **a** ([*Account*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)) – 32 byte address of the account whose asset slot is being frozen or un-frozen

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_freeze_asset_frozen(a: bool, /) → None

* **Parameters:**
  **a** (*bool*) – The new frozen value, 0 or 1

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_assets(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → None

* **Parameters:**
  **a** ([*UInt64*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) *|* *int*) – Foreign Assets listed in the ApplicationCall transaction

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_applications(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → None

* **Parameters:**
  **a** ([*UInt64*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) *|* *int*) – Foreign Apps listed in the ApplicationCall transaction

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_global_num_uint(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → None

* **Parameters:**
  **a** ([*UInt64*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) *|* *int*) – Number of global state integers in ApplicationCall

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_global_num_byte_slice(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → None

* **Parameters:**
  **a** ([*UInt64*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) *|* *int*) – Number of global state byteslices in ApplicationCall

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_local_num_uint(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → None

* **Parameters:**
  **a** ([*UInt64*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) *|* *int*) – Number of local state integers in ApplicationCall

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_local_num_byte_slice(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → None

* **Parameters:**
  **a** ([*UInt64*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) *|* *int*) – Number of local state byteslices in ApplicationCall

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_extra_program_pages(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → None

* **Parameters:**
  **a** ([*UInt64*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) *|* *int*) – Number of additional pages for each of the application’s approval and clear state programs. An ExtraProgramPages of 1 means 2048 more total bytes, or 1024 for each program.

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_nonparticipation(a: bool, /) → None

* **Parameters:**
  **a** (*bool*) – Marks an account nonparticipating for rewards

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_state_proof_pk(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → None

* **Parameters:**
  **a** ([*BytesBacked*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) *|* *bytes*) – State proof public key

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_approval_program_pages(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → None

* **Parameters:**
  **a** ([*BytesBacked*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) *|* *bytes*) – Approval Program as an array of pages

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_clear_state_program_pages(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → None

* **Parameters:**
  **a** ([*BytesBacked*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) *|* *bytes*) – ClearState Program as an array of pages

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

#### *static* ITxnCreate.set_reject_version(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → None

Min AVM version: 12

* **Parameters:**
  **a** ([*UInt64*](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) *|* *int*) – Application version for which the txn must reject

Native TEAL opcode: [`itxn_field`](https://dev.algorand.co/reference/algorand-teal/opcodes/#itxn_field)

### *class* JsonRef

key B’s value, of type R, from a [valid](/docs/algorand-python/python/latest/api/algopy/jsonspec/) utf-8 encoded json object A \_Warning_: Usage should be restricted to very rare use cases, as JSON decoding is expensive and quite limited. In addition, JSON objects are large and not optimized for size.  Almost all smart contracts should use simpler and smaller methods (such as the [ABI](https://arc.algorand.foundation/ARCs/arc-0004). This opcode should only be used in cases where JSON is only available option, e.g. when a third-party only signs JSON.
Native TEAL op: [`json_ref`](https://dev.algorand.co/reference/algorand-teal/opcodes/#json_ref)

#### *static* JsonRef.json_string(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

Native TEAL opcode: [`json_ref`](https://dev.algorand.co/reference/algorand-teal/opcodes/#json_ref)

#### *static* JsonRef.json_uint64(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Native TEAL opcode: [`json_ref`](https://dev.algorand.co/reference/algorand-teal/opcodes/#json_ref)

#### *static* JsonRef.json_object(a: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, b: [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | bytes, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

Native TEAL opcode: [`json_ref`](https://dev.algorand.co/reference/algorand-teal/opcodes/#json_ref)

### *class* Scratch

Load or store scratch values
Native TEAL ops: [`loads`](https://dev.algorand.co/reference/algorand-teal/opcodes/#loads), [`stores`](https://dev.algorand.co/reference/algorand-teal/opcodes/#stores)

#### *static* Scratch.load_bytes(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

Ath scratch space value.  All scratch spaces are 0 at program start.

Native TEAL opcode: [`loads`](https://dev.algorand.co/reference/algorand-teal/opcodes/#loads)

#### *static* Scratch.load_uint64(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

Ath scratch space value.  All scratch spaces are 0 at program start.

Native TEAL opcode: [`loads`](https://dev.algorand.co/reference/algorand-teal/opcodes/#loads)

#### *static* Scratch.store(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, b: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | [BytesBacked](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytesbacked) | int | bytes, /) → None

store B to the Ath scratch space

Native TEAL opcode: [`stores`](https://dev.algorand.co/reference/algorand-teal/opcodes/#stores)

### *class* Txn

Get values for the current executing transaction
Native TEAL ops: [`txn`](https://dev.algorand.co/reference/algorand-teal/opcodes/#txn), [`txnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#txnas)

#### Txn.sender *: Final[[Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)]*

32 byte address

#### Txn.fee *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

microalgos

#### Txn.first_valid *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

round number

#### Txn.first_valid_time *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

UNIX timestamp of block before txn.FirstValid. Fails if negative

#### Txn.last_valid *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

round number

#### Txn.note *: Final[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)]*

Any data up to 1024 bytes

#### Txn.lease *: Final[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)]*

32 byte lease value

#### Txn.receiver *: Final[[Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)]*

32 byte address

#### Txn.amount *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

microalgos

#### Txn.close_remainder_to *: Final[[Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)]*

32 byte address

#### Txn.vote_pk *: Final[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)]*

32 byte address

#### Txn.selection_pk *: Final[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)]*

32 byte address

#### Txn.vote_first *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

The first round that the participation key is valid.

#### Txn.vote_last *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

The last round that the participation key is valid.

#### Txn.vote_key_dilution *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

Dilution for the 2-level participation key

#### Txn.type *: Final[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)]*

Transaction type as bytes

#### Txn.type_enum *: Final[[TransactionType](/docs/algorand-python/python/latest/api/algopy/algopy/#class-transactiontype)]*

Transaction type as integer

#### Txn.xfer_asset *: Final[[Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)]*

Asset ID

#### Txn.asset_amount *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

value in Asset’s units

#### Txn.asset_sender *: Final[[Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)]*

32 byte address. Source of assets if Sender is the Asset’s Clawback address.

#### Txn.asset_receiver *: Final[[Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)]*

32 byte address

#### Txn.asset_close_to *: Final[[Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)]*

32 byte address

#### Txn.group_index *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

Position of this transaction within an atomic transaction group. A stand-alone transaction is implicitly element 0 in a group of 1

#### Txn.tx_id *: Final[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)]*

The computed ID for this transaction. 32 bytes.

#### Txn.application_id *: Final[[Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application)]*

ApplicationID from ApplicationCall transaction

#### Txn.on_completion *: Final[[OnCompleteAction](/docs/algorand-python/python/latest/api/algopy/algopy/#class-oncompleteaction)]*

ApplicationCall transaction on completion action

#### *static* Txn.application_args(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

Arguments passed to the application in the ApplicationCall transaction

Native TEAL opcode: [`txna`](https://dev.algorand.co/reference/algorand-teal/opcodes/#txna), [`txnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#txnas)

#### Txn.num_app_args *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

Number of ApplicationArgs

#### *static* Txn.accounts(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

Accounts listed in the ApplicationCall transaction

Native TEAL opcode: [`txna`](https://dev.algorand.co/reference/algorand-teal/opcodes/#txna), [`txnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#txnas)

#### Txn.num_accounts *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

Number of Accounts

#### Txn.approval_program *: Final[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)]*

Approval program

#### Txn.clear_state_program *: Final[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)]*

Clear state program

#### Txn.rekey_to *: Final[[Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)]*

32 byte Sender’s new AuthAddr

#### Txn.config_asset *: Final[[Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)]*

Asset ID in asset config transaction

#### Txn.config_asset_total *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

Total number of units of this asset created

#### Txn.config_asset_decimals *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

Number of digits to display after the decimal place when displaying the asset

#### Txn.config_asset_default_frozen *: Final[bool]*

Whether the asset’s slots are frozen by default or not, 0 or 1

#### Txn.config_asset_unit_name *: Final[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)]*

Unit name of the asset

#### Txn.config_asset_name *: Final[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)]*

The asset name

#### Txn.config_asset_url *: Final[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)]*

URL

#### Txn.config_asset_metadata_hash *: Final[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)]*

32 byte commitment to unspecified asset metadata

#### Txn.config_asset_manager *: Final[[Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)]*

32 byte address

#### Txn.config_asset_reserve *: Final[[Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)]*

32 byte address

#### Txn.config_asset_freeze *: Final[[Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)]*

32 byte address

#### Txn.config_asset_clawback *: Final[[Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)]*

32 byte address

#### Txn.freeze_asset *: Final[[Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)]*

Asset ID being frozen or un-frozen

#### Txn.freeze_asset_account *: Final[[Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)]*

32 byte address of the account whose asset slot is being frozen or un-frozen

#### Txn.freeze_asset_frozen *: Final[bool]*

The new frozen value, 0 or 1

#### *static* Txn.assets(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)

Foreign Assets listed in the ApplicationCall transaction

Native TEAL opcode: [`txna`](https://dev.algorand.co/reference/algorand-teal/opcodes/#txna), [`txnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#txnas)

#### Txn.num_assets *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

Number of Assets

#### *static* Txn.applications(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application)

Foreign Apps listed in the ApplicationCall transaction

Native TEAL opcode: [`txna`](https://dev.algorand.co/reference/algorand-teal/opcodes/#txna), [`txnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#txnas)

#### Txn.num_applications *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

Number of Applications

#### Txn.global_num_uint *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

Number of global state integers in ApplicationCall

#### Txn.global_num_byte_slice *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

Number of global state byteslices in ApplicationCall

#### Txn.local_num_uint *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

Number of local state integers in ApplicationCall

#### Txn.local_num_byte_slice *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

Number of local state byteslices in ApplicationCall

#### Txn.extra_program_pages *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

Number of additional pages for each of the application’s approval and clear state programs. An ExtraProgramPages of 1 means 2048 more total bytes, or 1024 for each program.

#### Txn.nonparticipation *: Final[bool]*

Marks an account nonparticipating for rewards

#### *static* Txn.logs(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

Log messages emitted by an application call (only with `itxn` in v5). Application mode only

Native TEAL opcode: [`txna`](https://dev.algorand.co/reference/algorand-teal/opcodes/#txna), [`txnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#txnas)

#### Txn.num_logs *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

Number of Logs (only with `itxn` in v5). Application mode only

#### Txn.created_asset_id *: Final[[Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)]*

Asset ID allocated by the creation of an ASA (only with `itxn` in v5). Application mode only

#### Txn.created_application_id *: Final[[Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application)]*

ApplicationID allocated by the creation of an application (only with `itxn` in v5). Application mode only

#### Txn.last_log *: Final[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)]*

The last message emitted. Empty bytes if none were emitted. Application mode only

#### Txn.state_proof_pk *: Final[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)]*

State proof public key

#### *static* Txn.approval_program_pages(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

Approval Program as an array of pages

Native TEAL opcode: [`txna`](https://dev.algorand.co/reference/algorand-teal/opcodes/#txna), [`txnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#txnas)

#### Txn.num_approval_program_pages *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

Number of Approval Program pages

#### *static* Txn.clear_state_program_pages(a: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

ClearState Program as an array of pages

Native TEAL opcode: [`txna`](https://dev.algorand.co/reference/algorand-teal/opcodes/#txna), [`txnas`](https://dev.algorand.co/reference/algorand-teal/opcodes/#txnas)

#### Txn.num_clear_state_program_pages *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

Number of ClearState Program pages

#### Txn.reject_version *: Final[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)]*

Application version for which the txn must reject
Min AVM version: 12

### *class* VoterParamsGet

X is field F from online account A as of the balance round: 320 rounds before the current round. Y is 1 if A had positive algos online in the agreement round, else Y is 0 and X is a type specific zero-value
Native TEAL op: [`voter_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#voter_params_get)

#### *static* VoterParamsGet.voter_balance(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[[UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64), bool]

Min AVM version: 11

* **Returns tuple[UInt64, bool]:**
  Online stake in microalgos

Native TEAL opcode: [`voter_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#voter_params_get)

#### *static* VoterParamsGet.voter_incentive_eligible(a: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → tuple[bool, bool]

Min AVM version: 11

* **Returns tuple[bool, bool]:**
  Had this account opted into block payouts

Native TEAL opcode: [`voter_params_get`](https://dev.algorand.co/reference/algorand-teal/opcodes/#voter_params_get)


</div>