---
title: "algopy.gtxn"
---

<div class="api-ref">

## Module Contents

### Classes

| Name | Description |
|-------------------------------------------------------------------------|------------------------------------|
| [`TransactionBase`](#class-transactionbase)                       | Shared transaction properties      |
| [`PaymentTransaction`](#class-paymenttransaction)                 | Payment group transaction          |
| [`KeyRegistrationTransaction`](#class-keyregistrationtransaction) | Key registration group transaction |
| [`AssetConfigTransaction`](#class-assetconfigtransaction)         | Asset config group transaction     |
| [`AssetTransferTransaction`](#class-assettransfertransaction)     | Asset transfer group transaction   |
| [`AssetFreezeTransaction`](#class-assetfreezetransaction)         | Asset freeze group transaction     |
| [`ApplicationCallTransaction`](#class-applicationcalltransaction) | Application call group transaction |
| [`Transaction`](#class-transaction)                               | Group Transaction of any type      |

### API

### *class* TransactionBase

Shared transaction properties

#### *property* TransactionBase.sender *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* TransactionBase.fee *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

microalgos

#### *property* TransactionBase.first_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* TransactionBase.first_valid_time *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

UNIX timestamp of block before txn.FirstValid. Fails if negative

#### *property* TransactionBase.last_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* TransactionBase.note *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Any data up to 1024 bytes

#### *property* TransactionBase.lease *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

32 byte lease value

#### *property* TransactionBase.type_bytes *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Transaction type as bytes

#### *property* TransactionBase.type *: [TransactionType](/docs/algorand-python/python/latest/api/algopy/algopy/#class-transactiontype)*

Transaction type as integer

#### *property* TransactionBase.group_index *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Position of this transaction within an atomic transaction group.
A stand-alone transaction is implicitly element 0 in a group of 1

#### *property* TransactionBase.txn_id *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

The computed ID for this transaction. 32 bytes.

#### *property* TransactionBase.rekey_to *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte Sender’s new AuthAddr

### *class* PaymentTransaction

<div class="api-signature">

PaymentTransaction(group_index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int)

</div>

Bases: [`algopy.gtxn.TransactionBase`](#class-transactionbase), `algopy.gtxn._GroupTransaction`

Payment group transaction

#### *property* PaymentTransaction.receiver *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* PaymentTransaction.amount *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

microalgos

#### *property* PaymentTransaction.close_remainder_to *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* PaymentTransaction.sender *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* PaymentTransaction.fee *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

microalgos

#### *property* PaymentTransaction.first_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* PaymentTransaction.first_valid_time *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

UNIX timestamp of block before txn.FirstValid. Fails if negative

#### *property* PaymentTransaction.last_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* PaymentTransaction.note *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Any data up to 1024 bytes

#### *property* PaymentTransaction.lease *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

32 byte lease value

#### *property* PaymentTransaction.type_bytes *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Transaction type as bytes

#### *property* PaymentTransaction.type *: [TransactionType](/docs/algorand-python/python/latest/api/algopy/algopy/#class-transactiontype)*

Transaction type as integer

#### *property* PaymentTransaction.group_index *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Position of this transaction within an atomic transaction group.
A stand-alone transaction is implicitly element 0 in a group of 1

#### *property* PaymentTransaction.txn_id *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

The computed ID for this transaction. 32 bytes.

#### *property* PaymentTransaction.rekey_to *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte Sender’s new AuthAddr

### *class* KeyRegistrationTransaction

<div class="api-signature">

KeyRegistrationTransaction(group_index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int)

</div>

Bases: [`algopy.gtxn.TransactionBase`](#class-transactionbase), `algopy.gtxn._GroupTransaction`

Key registration group transaction

#### *property* KeyRegistrationTransaction.vote_key *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

32 byte address

#### *property* KeyRegistrationTransaction.selection_key *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

32 byte address

#### *property* KeyRegistrationTransaction.vote_first *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

The first round that the participation key is valid.

#### *property* KeyRegistrationTransaction.vote_last *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

The last round that the participation key is valid.

#### *property* KeyRegistrationTransaction.vote_key_dilution *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Dilution for the 2-level participation key

#### *property* KeyRegistrationTransaction.non_participation *: bool*

Marks an account nonparticipating for rewards

#### *property* KeyRegistrationTransaction.state_proof_key *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

64 byte state proof public key

#### *property* KeyRegistrationTransaction.sender *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* KeyRegistrationTransaction.fee *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

microalgos

#### *property* KeyRegistrationTransaction.first_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* KeyRegistrationTransaction.first_valid_time *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

UNIX timestamp of block before txn.FirstValid. Fails if negative

#### *property* KeyRegistrationTransaction.last_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* KeyRegistrationTransaction.note *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Any data up to 1024 bytes

#### *property* KeyRegistrationTransaction.lease *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

32 byte lease value

#### *property* KeyRegistrationTransaction.type_bytes *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Transaction type as bytes

#### *property* KeyRegistrationTransaction.type *: [TransactionType](/docs/algorand-python/python/latest/api/algopy/algopy/#class-transactiontype)*

Transaction type as integer

#### *property* KeyRegistrationTransaction.group_index *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Position of this transaction within an atomic transaction group.
A stand-alone transaction is implicitly element 0 in a group of 1

#### *property* KeyRegistrationTransaction.txn_id *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

The computed ID for this transaction. 32 bytes.

#### *property* KeyRegistrationTransaction.rekey_to *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte Sender’s new AuthAddr

### *class* AssetConfigTransaction

<div class="api-signature">

AssetConfigTransaction(group_index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int)

</div>

Bases: [`algopy.gtxn.TransactionBase`](#class-transactionbase), `algopy.gtxn._GroupTransaction`

Asset config group transaction

#### *property* AssetConfigTransaction.config_asset *: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)*

Asset ID in asset config transaction

#### *property* AssetConfigTransaction.total *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Total number of units of this asset created

#### *property* AssetConfigTransaction.decimals *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of digits to display after the decimal place when displaying the asset

#### *property* AssetConfigTransaction.default_frozen *: bool*

Whether the asset’s slots are frozen by default or not, 0 or 1

#### *property* AssetConfigTransaction.unit_name *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Unit name of the asset

#### *property* AssetConfigTransaction.asset_name *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

The asset name

#### *property* AssetConfigTransaction.url *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

URL

#### *property* AssetConfigTransaction.metadata_hash *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

32 byte commitment to unspecified asset metadata

#### *property* AssetConfigTransaction.manager *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* AssetConfigTransaction.reserve *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* AssetConfigTransaction.freeze *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* AssetConfigTransaction.clawback *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* AssetConfigTransaction.created_asset *: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)*

Asset ID allocated by the creation of an ASA

#### *property* AssetConfigTransaction.sender *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* AssetConfigTransaction.fee *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

microalgos

#### *property* AssetConfigTransaction.first_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* AssetConfigTransaction.first_valid_time *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

UNIX timestamp of block before txn.FirstValid. Fails if negative

#### *property* AssetConfigTransaction.last_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* AssetConfigTransaction.note *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Any data up to 1024 bytes

#### *property* AssetConfigTransaction.lease *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

32 byte lease value

#### *property* AssetConfigTransaction.type_bytes *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Transaction type as bytes

#### *property* AssetConfigTransaction.type *: [TransactionType](/docs/algorand-python/python/latest/api/algopy/algopy/#class-transactiontype)*

Transaction type as integer

#### *property* AssetConfigTransaction.group_index *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Position of this transaction within an atomic transaction group.
A stand-alone transaction is implicitly element 0 in a group of 1

#### *property* AssetConfigTransaction.txn_id *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

The computed ID for this transaction. 32 bytes.

#### *property* AssetConfigTransaction.rekey_to *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte Sender’s new AuthAddr

### *class* AssetTransferTransaction

<div class="api-signature">

AssetTransferTransaction(group_index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int)

</div>

Bases: [`algopy.gtxn.TransactionBase`](#class-transactionbase), `algopy.gtxn._GroupTransaction`

Asset transfer group transaction

#### *property* AssetTransferTransaction.xfer_asset *: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)*

Asset ID

#### *property* AssetTransferTransaction.asset_amount *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

value in Asset’s units

#### *property* AssetTransferTransaction.asset_sender *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address. Source of assets if Sender is the Asset’s Clawback address.

#### *property* AssetTransferTransaction.asset_receiver *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* AssetTransferTransaction.asset_close_to *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* AssetTransferTransaction.sender *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* AssetTransferTransaction.fee *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

microalgos

#### *property* AssetTransferTransaction.first_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* AssetTransferTransaction.first_valid_time *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

UNIX timestamp of block before txn.FirstValid. Fails if negative

#### *property* AssetTransferTransaction.last_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* AssetTransferTransaction.note *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Any data up to 1024 bytes

#### *property* AssetTransferTransaction.lease *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

32 byte lease value

#### *property* AssetTransferTransaction.type_bytes *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Transaction type as bytes

#### *property* AssetTransferTransaction.type *: [TransactionType](/docs/algorand-python/python/latest/api/algopy/algopy/#class-transactiontype)*

Transaction type as integer

#### *property* AssetTransferTransaction.group_index *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Position of this transaction within an atomic transaction group.
A stand-alone transaction is implicitly element 0 in a group of 1

#### *property* AssetTransferTransaction.txn_id *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

The computed ID for this transaction. 32 bytes.

#### *property* AssetTransferTransaction.rekey_to *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte Sender’s new AuthAddr

### *class* AssetFreezeTransaction

<div class="api-signature">

AssetFreezeTransaction(group_index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int)

</div>

Bases: [`algopy.gtxn.TransactionBase`](#class-transactionbase), `algopy.gtxn._GroupTransaction`

Asset freeze group transaction

#### *property* AssetFreezeTransaction.freeze_asset *: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)*

Asset ID being frozen or un-frozen

#### *property* AssetFreezeTransaction.freeze_account *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address of the account whose asset slot is being frozen or un-frozen

#### *property* AssetFreezeTransaction.frozen *: bool*

The new frozen value, 0 or 1

#### *property* AssetFreezeTransaction.sender *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* AssetFreezeTransaction.fee *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

microalgos

#### *property* AssetFreezeTransaction.first_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* AssetFreezeTransaction.first_valid_time *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

UNIX timestamp of block before txn.FirstValid. Fails if negative

#### *property* AssetFreezeTransaction.last_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* AssetFreezeTransaction.note *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Any data up to 1024 bytes

#### *property* AssetFreezeTransaction.lease *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

32 byte lease value

#### *property* AssetFreezeTransaction.type_bytes *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Transaction type as bytes

#### *property* AssetFreezeTransaction.type *: [TransactionType](/docs/algorand-python/python/latest/api/algopy/algopy/#class-transactiontype)*

Transaction type as integer

#### *property* AssetFreezeTransaction.group_index *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Position of this transaction within an atomic transaction group.
A stand-alone transaction is implicitly element 0 in a group of 1

#### *property* AssetFreezeTransaction.txn_id *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

The computed ID for this transaction. 32 bytes.

#### *property* AssetFreezeTransaction.rekey_to *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte Sender’s new AuthAddr

### *class* ApplicationCallTransaction

<div class="api-signature">

ApplicationCallTransaction(group_index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int)

</div>

Bases: [`algopy.gtxn.TransactionBase`](#class-transactionbase), `algopy.gtxn._GroupTransaction`

Application call group transaction

#### *property* ApplicationCallTransaction.app_id *: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application)*

ApplicationID from ApplicationCall transaction

#### *property* ApplicationCallTransaction.on_completion *: [OnCompleteAction](/docs/algorand-python/python/latest/api/algopy/algopy/#class-oncompleteaction)*

ApplicationCall transaction on completion action

#### *property* ApplicationCallTransaction.num_app_args *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of ApplicationArgs

#### *property* ApplicationCallTransaction.num_accounts *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of ApplicationArgs

#### *property* ApplicationCallTransaction.approval_program *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Approval program

#### *property* ApplicationCallTransaction.clear_state_program *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Clear State program

#### *property* ApplicationCallTransaction.num_assets *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of Assets

#### *property* ApplicationCallTransaction.num_apps *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of Applications

#### *property* ApplicationCallTransaction.global_num_uint *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of global state integers in ApplicationCall

#### *property* ApplicationCallTransaction.global_num_bytes *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of global state byteslices in ApplicationCall

#### *property* ApplicationCallTransaction.local_num_uint *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of local state integers in ApplicationCall

#### *property* ApplicationCallTransaction.local_num_bytes *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of local state byteslices in ApplicationCall

#### *property* ApplicationCallTransaction.extra_program_pages *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of additional pages for each of the application’s approval and clear state programs. An ExtraProgramPages of 1 means 2048 more total bytes, or 1024 for each program.

#### *property* ApplicationCallTransaction.last_log *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

The last message emitted. Empty bytes if none were emitted. Application mode only

#### ApplicationCallTransaction.logs

<div class="api-signature">

ApplicationCallTransaction.logs(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

Log messages emitted by an application call

#### *property* ApplicationCallTransaction.num_logs *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of logs

#### *property* ApplicationCallTransaction.created_app *: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application)*

ApplicationID allocated by the creation of an application

#### *property* ApplicationCallTransaction.num_approval_program_pages *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of Approval Program pages

#### *property* ApplicationCallTransaction.num_clear_state_program_pages *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of Clear State Program pages

#### ApplicationCallTransaction.app_args

<div class="api-signature">

ApplicationCallTransaction.app_args(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

Arguments passed to the application in the ApplicationCall transaction

#### ApplicationCallTransaction.accounts

<div class="api-signature">

ApplicationCallTransaction.accounts(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

</div>

Accounts listed in the ApplicationCall transaction

#### ApplicationCallTransaction.assets

<div class="api-signature">

ApplicationCallTransaction.assets(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)

</div>

Foreign Assets listed in the ApplicationCall transaction

#### ApplicationCallTransaction.apps

<div class="api-signature">

ApplicationCallTransaction.apps(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application)

</div>

Foreign Apps listed in the ApplicationCall transaction

#### ApplicationCallTransaction.approval_program_pages

<div class="api-signature">

ApplicationCallTransaction.approval_program_pages(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

Approval Program as an array of pages

#### ApplicationCallTransaction.clear_state_program_pages

<div class="api-signature">

ApplicationCallTransaction.clear_state_program_pages(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

Clear State Program as an array of pages

#### *property* ApplicationCallTransaction.reject_version *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Application version for which the txn must reject

#### *property* ApplicationCallTransaction.sender *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* ApplicationCallTransaction.fee *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

microalgos

#### *property* ApplicationCallTransaction.first_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* ApplicationCallTransaction.first_valid_time *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

UNIX timestamp of block before txn.FirstValid. Fails if negative

#### *property* ApplicationCallTransaction.last_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* ApplicationCallTransaction.note *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Any data up to 1024 bytes

#### *property* ApplicationCallTransaction.lease *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

32 byte lease value

#### *property* ApplicationCallTransaction.type_bytes *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Transaction type as bytes

#### *property* ApplicationCallTransaction.type *: [TransactionType](/docs/algorand-python/python/latest/api/algopy/algopy/#class-transactiontype)*

Transaction type as integer

#### *property* ApplicationCallTransaction.group_index *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Position of this transaction within an atomic transaction group.
A stand-alone transaction is implicitly element 0 in a group of 1

#### *property* ApplicationCallTransaction.txn_id *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

The computed ID for this transaction. 32 bytes.

#### *property* ApplicationCallTransaction.rekey_to *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte Sender’s new AuthAddr

### *class* Transaction

<div class="api-signature">

Transaction(group_index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int)

</div>

Bases: [`algopy.gtxn.TransactionBase`](#class-transactionbase), `algopy.gtxn._GroupTransaction`

Group Transaction of any type

#### *property* Transaction.receiver *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* Transaction.amount *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

microalgos

#### *property* Transaction.close_remainder_to *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* Transaction.vote_key *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

32 byte address

#### *property* Transaction.selection_key *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

32 byte address

#### *property* Transaction.vote_first *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

The first round that the participation key is valid.

#### *property* Transaction.vote_last *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

The last round that the participation key is valid.

#### *property* Transaction.vote_key_dilution *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Dilution for the 2-level participation key

#### *property* Transaction.non_participation *: bool*

Marks an account nonparticipating for rewards

#### *property* Transaction.state_proof_key *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

64 byte state proof public key

#### *property* Transaction.config_asset *: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)*

Asset ID in asset config transaction

#### *property* Transaction.total *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Total number of units of this asset created

#### *property* Transaction.decimals *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of digits to display after the decimal place when displaying the asset

#### *property* Transaction.default_frozen *: bool*

Whether the asset’s slots are frozen by default or not, 0 or 1

#### *property* Transaction.unit_name *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Unit name of the asset

#### *property* Transaction.asset_name *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

The asset name

#### *property* Transaction.url *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

URL

#### *property* Transaction.metadata_hash *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

32 byte commitment to unspecified asset metadata

#### *property* Transaction.manager *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* Transaction.reserve *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* Transaction.freeze *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* Transaction.clawback *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* Transaction.created_asset *: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)*

Asset ID allocated by the creation of an ASA

#### *property* Transaction.xfer_asset *: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)*

Asset ID

#### *property* Transaction.asset_amount *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

value in Asset’s units

#### *property* Transaction.asset_sender *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address. Source of assets if Sender is the Asset’s Clawback address.

#### *property* Transaction.asset_receiver *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* Transaction.asset_close_to *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* Transaction.freeze_asset *: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)*

Asset ID being frozen or un-frozen

#### *property* Transaction.freeze_account *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address of the account whose asset slot is being frozen or un-frozen

#### *property* Transaction.frozen *: bool*

The new frozen value, 0 or 1

#### *property* Transaction.app_id *: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application)*

ApplicationID from ApplicationCall transaction

#### *property* Transaction.on_completion *: [OnCompleteAction](/docs/algorand-python/python/latest/api/algopy/algopy/#class-oncompleteaction)*

ApplicationCall transaction on completion action

#### *property* Transaction.num_app_args *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of ApplicationArgs

#### *property* Transaction.num_accounts *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of ApplicationArgs

#### *property* Transaction.approval_program *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Approval program

#### *property* Transaction.clear_state_program *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Clear State program

#### *property* Transaction.num_assets *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of Assets

#### *property* Transaction.num_apps *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of Applications

#### *property* Transaction.global_num_uint *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of global state integers in ApplicationCall

#### *property* Transaction.global_num_bytes *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of global state byteslices in ApplicationCall

#### *property* Transaction.local_num_uint *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of local state integers in ApplicationCall

#### *property* Transaction.local_num_bytes *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of local state byteslices in ApplicationCall

#### *property* Transaction.extra_program_pages *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of additional pages for each of the application’s approval and clear state programs. An ExtraProgramPages of 1 means 2048 more total bytes, or 1024 for each program.

#### *property* Transaction.last_log *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

The last message emitted. Empty bytes if none were emitted. Application mode only

#### Transaction.logs

<div class="api-signature">

Transaction.logs(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

Log messages emitted by an application call

#### *property* Transaction.num_logs *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of logs

#### *property* Transaction.created_app *: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application)*

ApplicationID allocated by the creation of an application

#### *property* Transaction.num_approval_program_pages *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of Approval Program pages

#### *property* Transaction.num_clear_state_program_pages *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of Clear State Program pages

#### Transaction.app_args

<div class="api-signature">

Transaction.app_args(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

Arguments passed to the application in the ApplicationCall transaction

#### Transaction.accounts

<div class="api-signature">

Transaction.accounts(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

</div>

Accounts listed in the ApplicationCall transaction

#### Transaction.assets

<div class="api-signature">

Transaction.assets(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)

</div>

Foreign Assets listed in the ApplicationCall transaction

#### Transaction.apps

<div class="api-signature">

Transaction.apps(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application)

</div>

Foreign Apps listed in the ApplicationCall transaction

#### Transaction.approval_program_pages

<div class="api-signature">

Transaction.approval_program_pages(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

Approval Program as an array of pages

#### Transaction.clear_state_program_pages

<div class="api-signature">

Transaction.clear_state_program_pages(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

Clear State Program as an array of pages

#### *property* Transaction.reject_version *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Application version for which the txn must reject

#### *property* Transaction.sender *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* Transaction.fee *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

microalgos

#### *property* Transaction.first_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* Transaction.first_valid_time *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

UNIX timestamp of block before txn.FirstValid. Fails if negative

#### *property* Transaction.last_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* Transaction.note *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Any data up to 1024 bytes

#### *property* Transaction.lease *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

32 byte lease value

#### *property* Transaction.type_bytes *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Transaction type as bytes

#### *property* Transaction.type *: [TransactionType](/docs/algorand-python/python/latest/api/algopy/algopy/#class-transactiontype)*

Transaction type as integer

#### *property* Transaction.group_index *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Position of this transaction within an atomic transaction group.
A stand-alone transaction is implicitly element 0 in a group of 1

#### *property* Transaction.txn_id *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

The computed ID for this transaction. 32 bytes.

#### *property* Transaction.rekey_to *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte Sender’s new AuthAddr


</div>