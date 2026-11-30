---
title: "algopy.itxn"
---

<div class="api-ref">

## Module Contents

### Classes

| Name | Description |
|-----------------------------------------------------------------------------------------|------------------------------------------------------------------------------|
| [`PaymentInnerTransaction`](#class-paymentinnertransaction)                       | Payment inner transaction                                                    |
| [`KeyRegistrationInnerTransaction`](#class-keyregistrationinnertransaction)       | Key Registration inner transaction                                           |
| [`AssetConfigInnerTransaction`](#class-assetconfiginnertransaction)               | Asset Config inner transaction                                               |
| [`AssetTransferInnerTransaction`](#class-assettransferinnertransaction)           | Asset Transfer inner transaction                                             |
| [`AssetFreezeInnerTransaction`](#class-assetfreezeinnertransaction)               | Asset Freeze inner transaction                                               |
| [`ApplicationCallInnerTransaction`](#class-applicationcallinnertransaction)       | Application Call inner transaction                                           |
| [`InnerTransactionResult`](#class-innertransactionresult)                         | An inner transaction of any type                                             |
| [`InnerTransaction`](#class-innertransaction)                                     | Creates a set of fields used to submit an inner transaction of any type      |
| [`Payment`](#class-payment)                                                       | Creates a set of fields used to submit a Payment inner transaction           |
| [`KeyRegistration`](#class-keyregistration)                                       | Creates a set of fields used to submit a Key Registration inner transaction  |
| [`AssetConfig`](#class-assetconfig)                                               | Creates a set of fields used to submit an Asset Config inner transaction     |
| [`AssetTransfer`](#class-assettransfer)                                           | Creates a set of fields used to submit an Asset Transfer inner transaction   |
| [`AssetFreeze`](#class-assetfreeze)                                               | Creates a set of fields used to submit a Asset Freeze inner transaction      |
| [`ApplicationCall`](#class-applicationcall)                                       | Creates a set of fields used to submit an Application Call inner transaction |
| [`ABIApplicationCallInnerTransaction`](#class-abiapplicationcallinnertransaction) | Application Call inner transaction                                           |
| [`ABIApplicationCall`](#class-abiapplicationcall)                                 |                                                                              |

### Functions

| Name | Description |
|-----------------------------------------------|-------------------------------------------------------------|
| [`submit_txns`](#submit_txns)     | Submits a group of up to 16 inner transactions parameters   |
| [`submit_staged`](#submit_staged) | Submits all staged inner transactions                       |

### Data

| Name | Description |
|---------------------------------------|----|

### API

### *class* PaymentInnerTransaction

Payment inner transaction

#### *property* PaymentInnerTransaction.receiver *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* PaymentInnerTransaction.amount *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

microalgos

#### *property* PaymentInnerTransaction.close_remainder_to *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* PaymentInnerTransaction.sender *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* PaymentInnerTransaction.fee *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

microalgos

#### *property* PaymentInnerTransaction.first_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* PaymentInnerTransaction.first_valid_time *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

UNIX timestamp of block before txn.FirstValid. Fails if negative

#### *property* PaymentInnerTransaction.last_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* PaymentInnerTransaction.note *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Any data up to 1024 bytes

#### *property* PaymentInnerTransaction.lease *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

32 byte lease value

#### *property* PaymentInnerTransaction.type_bytes *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Transaction type as bytes

#### *property* PaymentInnerTransaction.type *: [TransactionType](/docs/algorand-python/python/latest/api/algopy/algopy/#class-transactiontype)*

Transaction type as integer

#### *property* PaymentInnerTransaction.group_index *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Position of this transaction within an atomic transaction group.
A stand-alone transaction is implicitly element 0 in a group of 1

#### *property* PaymentInnerTransaction.txn_id *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

The computed ID for this transaction. 32 bytes.

#### *property* PaymentInnerTransaction.rekey_to *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte Sender’s new AuthAddr

### *class* KeyRegistrationInnerTransaction

Key Registration inner transaction

#### *property* KeyRegistrationInnerTransaction.vote_key *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

32 byte address

#### *property* KeyRegistrationInnerTransaction.selection_key *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

32 byte address

#### *property* KeyRegistrationInnerTransaction.vote_first *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

The first round that the participation key is valid.

#### *property* KeyRegistrationInnerTransaction.vote_last *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

The last round that the participation key is valid.

#### *property* KeyRegistrationInnerTransaction.vote_key_dilution *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Dilution for the 2-level participation key

#### *property* KeyRegistrationInnerTransaction.non_participation *: bool*

Marks an account nonparticipating for rewards

#### *property* KeyRegistrationInnerTransaction.state_proof_key *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

64 byte state proof public key

#### *property* KeyRegistrationInnerTransaction.sender *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* KeyRegistrationInnerTransaction.fee *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

microalgos

#### *property* KeyRegistrationInnerTransaction.first_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* KeyRegistrationInnerTransaction.first_valid_time *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

UNIX timestamp of block before txn.FirstValid. Fails if negative

#### *property* KeyRegistrationInnerTransaction.last_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* KeyRegistrationInnerTransaction.note *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Any data up to 1024 bytes

#### *property* KeyRegistrationInnerTransaction.lease *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

32 byte lease value

#### *property* KeyRegistrationInnerTransaction.type_bytes *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Transaction type as bytes

#### *property* KeyRegistrationInnerTransaction.type *: [TransactionType](/docs/algorand-python/python/latest/api/algopy/algopy/#class-transactiontype)*

Transaction type as integer

#### *property* KeyRegistrationInnerTransaction.group_index *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Position of this transaction within an atomic transaction group.
A stand-alone transaction is implicitly element 0 in a group of 1

#### *property* KeyRegistrationInnerTransaction.txn_id *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

The computed ID for this transaction. 32 bytes.

#### *property* KeyRegistrationInnerTransaction.rekey_to *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte Sender’s new AuthAddr

### *class* AssetConfigInnerTransaction

Asset Config inner transaction

#### *property* AssetConfigInnerTransaction.config_asset *: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)*

Asset ID in asset config transaction

#### *property* AssetConfigInnerTransaction.total *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Total number of units of this asset created

#### *property* AssetConfigInnerTransaction.decimals *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of digits to display after the decimal place when displaying the asset

#### *property* AssetConfigInnerTransaction.default_frozen *: bool*

Whether the asset’s slots are frozen by default or not, 0 or 1

#### *property* AssetConfigInnerTransaction.unit_name *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Unit name of the asset

#### *property* AssetConfigInnerTransaction.asset_name *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

The asset name

#### *property* AssetConfigInnerTransaction.url *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

URL

#### *property* AssetConfigInnerTransaction.metadata_hash *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

32 byte commitment to unspecified asset metadata

#### *property* AssetConfigInnerTransaction.manager *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* AssetConfigInnerTransaction.reserve *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* AssetConfigInnerTransaction.freeze *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* AssetConfigInnerTransaction.clawback *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* AssetConfigInnerTransaction.created_asset *: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)*

Asset ID allocated by the creation of an ASA

#### *property* AssetConfigInnerTransaction.sender *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* AssetConfigInnerTransaction.fee *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

microalgos

#### *property* AssetConfigInnerTransaction.first_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* AssetConfigInnerTransaction.first_valid_time *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

UNIX timestamp of block before txn.FirstValid. Fails if negative

#### *property* AssetConfigInnerTransaction.last_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* AssetConfigInnerTransaction.note *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Any data up to 1024 bytes

#### *property* AssetConfigInnerTransaction.lease *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

32 byte lease value

#### *property* AssetConfigInnerTransaction.type_bytes *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Transaction type as bytes

#### *property* AssetConfigInnerTransaction.type *: [TransactionType](/docs/algorand-python/python/latest/api/algopy/algopy/#class-transactiontype)*

Transaction type as integer

#### *property* AssetConfigInnerTransaction.group_index *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Position of this transaction within an atomic transaction group.
A stand-alone transaction is implicitly element 0 in a group of 1

#### *property* AssetConfigInnerTransaction.txn_id *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

The computed ID for this transaction. 32 bytes.

#### *property* AssetConfigInnerTransaction.rekey_to *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte Sender’s new AuthAddr

### *class* AssetTransferInnerTransaction

Asset Transfer inner transaction

#### *property* AssetTransferInnerTransaction.xfer_asset *: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)*

Asset ID

#### *property* AssetTransferInnerTransaction.asset_amount *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

value in Asset’s units

#### *property* AssetTransferInnerTransaction.asset_sender *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address. Source of assets if Sender is the Asset’s Clawback address.

#### *property* AssetTransferInnerTransaction.asset_receiver *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* AssetTransferInnerTransaction.asset_close_to *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* AssetTransferInnerTransaction.sender *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* AssetTransferInnerTransaction.fee *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

microalgos

#### *property* AssetTransferInnerTransaction.first_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* AssetTransferInnerTransaction.first_valid_time *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

UNIX timestamp of block before txn.FirstValid. Fails if negative

#### *property* AssetTransferInnerTransaction.last_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* AssetTransferInnerTransaction.note *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Any data up to 1024 bytes

#### *property* AssetTransferInnerTransaction.lease *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

32 byte lease value

#### *property* AssetTransferInnerTransaction.type_bytes *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Transaction type as bytes

#### *property* AssetTransferInnerTransaction.type *: [TransactionType](/docs/algorand-python/python/latest/api/algopy/algopy/#class-transactiontype)*

Transaction type as integer

#### *property* AssetTransferInnerTransaction.group_index *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Position of this transaction within an atomic transaction group.
A stand-alone transaction is implicitly element 0 in a group of 1

#### *property* AssetTransferInnerTransaction.txn_id *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

The computed ID for this transaction. 32 bytes.

#### *property* AssetTransferInnerTransaction.rekey_to *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte Sender’s new AuthAddr

### *class* AssetFreezeInnerTransaction

Asset Freeze inner transaction

#### *property* AssetFreezeInnerTransaction.freeze_asset *: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)*

Asset ID being frozen or un-frozen

#### *property* AssetFreezeInnerTransaction.freeze_account *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address of the account whose asset slot is being frozen or un-frozen

#### *property* AssetFreezeInnerTransaction.frozen *: bool*

The new frozen value, 0 or 1

#### *property* AssetFreezeInnerTransaction.sender *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* AssetFreezeInnerTransaction.fee *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

microalgos

#### *property* AssetFreezeInnerTransaction.first_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* AssetFreezeInnerTransaction.first_valid_time *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

UNIX timestamp of block before txn.FirstValid. Fails if negative

#### *property* AssetFreezeInnerTransaction.last_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* AssetFreezeInnerTransaction.note *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Any data up to 1024 bytes

#### *property* AssetFreezeInnerTransaction.lease *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

32 byte lease value

#### *property* AssetFreezeInnerTransaction.type_bytes *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Transaction type as bytes

#### *property* AssetFreezeInnerTransaction.type *: [TransactionType](/docs/algorand-python/python/latest/api/algopy/algopy/#class-transactiontype)*

Transaction type as integer

#### *property* AssetFreezeInnerTransaction.group_index *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Position of this transaction within an atomic transaction group.
A stand-alone transaction is implicitly element 0 in a group of 1

#### *property* AssetFreezeInnerTransaction.txn_id *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

The computed ID for this transaction. 32 bytes.

#### *property* AssetFreezeInnerTransaction.rekey_to *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte Sender’s new AuthAddr

### *class* ApplicationCallInnerTransaction

Application Call inner transaction

#### *property* ApplicationCallInnerTransaction.app_id *: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application)*

ApplicationID from ApplicationCall transaction

#### *property* ApplicationCallInnerTransaction.on_completion *: [OnCompleteAction](/docs/algorand-python/python/latest/api/algopy/algopy/#class-oncompleteaction)*

ApplicationCall transaction on completion action

#### *property* ApplicationCallInnerTransaction.num_app_args *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of ApplicationArgs

#### *property* ApplicationCallInnerTransaction.num_accounts *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of ApplicationArgs

#### *property* ApplicationCallInnerTransaction.approval_program *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Approval program

#### *property* ApplicationCallInnerTransaction.clear_state_program *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Clear State program

#### *property* ApplicationCallInnerTransaction.num_assets *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of Assets

#### *property* ApplicationCallInnerTransaction.num_apps *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of Applications

#### *property* ApplicationCallInnerTransaction.global_num_uint *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of global state integers in ApplicationCall

#### *property* ApplicationCallInnerTransaction.global_num_bytes *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of global state byteslices in ApplicationCall

#### *property* ApplicationCallInnerTransaction.local_num_uint *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of local state integers in ApplicationCall

#### *property* ApplicationCallInnerTransaction.local_num_bytes *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of local state byteslices in ApplicationCall

#### *property* ApplicationCallInnerTransaction.extra_program_pages *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of additional pages for each of the application’s approval and clear state programs. An ExtraProgramPages of 1 means 2048 more total bytes, or 1024 for each program.

#### *property* ApplicationCallInnerTransaction.last_log *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

The last message emitted. Empty bytes if none were emitted. Application mode only

#### ApplicationCallInnerTransaction.logs

<div class="api-signature">

ApplicationCallInnerTransaction.logs(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

Log messages emitted by an application call

#### *property* ApplicationCallInnerTransaction.num_logs *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of logs

#### *property* ApplicationCallInnerTransaction.created_app *: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application)*

ApplicationID allocated by the creation of an application

#### *property* ApplicationCallInnerTransaction.num_approval_program_pages *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of Approval Program pages

#### *property* ApplicationCallInnerTransaction.num_clear_state_program_pages *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of Clear State Program pages

#### ApplicationCallInnerTransaction.app_args

<div class="api-signature">

ApplicationCallInnerTransaction.app_args(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

Arguments passed to the application in the ApplicationCall transaction

#### ApplicationCallInnerTransaction.accounts

<div class="api-signature">

ApplicationCallInnerTransaction.accounts(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

</div>

Accounts listed in the ApplicationCall transaction

#### ApplicationCallInnerTransaction.assets

<div class="api-signature">

ApplicationCallInnerTransaction.assets(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)

</div>

Foreign Assets listed in the ApplicationCall transaction

#### ApplicationCallInnerTransaction.apps

<div class="api-signature">

ApplicationCallInnerTransaction.apps(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application)

</div>

Foreign Apps listed in the ApplicationCall transaction

#### ApplicationCallInnerTransaction.approval_program_pages

<div class="api-signature">

ApplicationCallInnerTransaction.approval_program_pages(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

Approval Program as an array of pages

#### ApplicationCallInnerTransaction.clear_state_program_pages

<div class="api-signature">

ApplicationCallInnerTransaction.clear_state_program_pages(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

Clear State Program as an array of pages

#### *property* ApplicationCallInnerTransaction.reject_version *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Application version for which the txn must reject

#### *property* ApplicationCallInnerTransaction.sender *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* ApplicationCallInnerTransaction.fee *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

microalgos

#### *property* ApplicationCallInnerTransaction.first_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* ApplicationCallInnerTransaction.first_valid_time *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

UNIX timestamp of block before txn.FirstValid. Fails if negative

#### *property* ApplicationCallInnerTransaction.last_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* ApplicationCallInnerTransaction.note *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Any data up to 1024 bytes

#### *property* ApplicationCallInnerTransaction.lease *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

32 byte lease value

#### *property* ApplicationCallInnerTransaction.type_bytes *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Transaction type as bytes

#### *property* ApplicationCallInnerTransaction.type *: [TransactionType](/docs/algorand-python/python/latest/api/algopy/algopy/#class-transactiontype)*

Transaction type as integer

#### *property* ApplicationCallInnerTransaction.group_index *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Position of this transaction within an atomic transaction group.
A stand-alone transaction is implicitly element 0 in a group of 1

#### *property* ApplicationCallInnerTransaction.txn_id *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

The computed ID for this transaction. 32 bytes.

#### *property* ApplicationCallInnerTransaction.rekey_to *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte Sender’s new AuthAddr

### *class* InnerTransactionResult

Bases: [`algopy.itxn.PaymentInnerTransaction`](#class-paymentinnertransaction), [`algopy.itxn.KeyRegistrationInnerTransaction`](#class-keyregistrationinnertransaction), [`algopy.itxn.AssetConfigInnerTransaction`](#class-assetconfiginnertransaction), [`algopy.itxn.AssetTransferInnerTransaction`](#class-assettransferinnertransaction), [`algopy.itxn.AssetFreezeInnerTransaction`](#class-assetfreezeinnertransaction), [`algopy.itxn.ApplicationCallInnerTransaction`](#class-applicationcallinnertransaction)

An inner transaction of any type

#### *property* InnerTransactionResult.sender *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* InnerTransactionResult.fee *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

microalgos

#### *property* InnerTransactionResult.first_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* InnerTransactionResult.first_valid_time *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

UNIX timestamp of block before txn.FirstValid. Fails if negative

#### *property* InnerTransactionResult.last_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* InnerTransactionResult.note *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Any data up to 1024 bytes

#### *property* InnerTransactionResult.lease *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

32 byte lease value

#### *property* InnerTransactionResult.type_bytes *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Transaction type as bytes

#### *property* InnerTransactionResult.type *: [TransactionType](/docs/algorand-python/python/latest/api/algopy/algopy/#class-transactiontype)*

Transaction type as integer

#### *property* InnerTransactionResult.group_index *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Position of this transaction within an atomic transaction group.
A stand-alone transaction is implicitly element 0 in a group of 1

#### *property* InnerTransactionResult.txn_id *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

The computed ID for this transaction. 32 bytes.

#### *property* InnerTransactionResult.rekey_to *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte Sender’s new AuthAddr

#### *property* InnerTransactionResult.receiver *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* InnerTransactionResult.amount *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

microalgos

#### *property* InnerTransactionResult.close_remainder_to *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* InnerTransactionResult.vote_key *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

32 byte address

#### *property* InnerTransactionResult.selection_key *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

32 byte address

#### *property* InnerTransactionResult.vote_first *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

The first round that the participation key is valid.

#### *property* InnerTransactionResult.vote_last *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

The last round that the participation key is valid.

#### *property* InnerTransactionResult.vote_key_dilution *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Dilution for the 2-level participation key

#### *property* InnerTransactionResult.non_participation *: bool*

Marks an account nonparticipating for rewards

#### *property* InnerTransactionResult.state_proof_key *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

64 byte state proof public key

#### *property* InnerTransactionResult.config_asset *: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)*

Asset ID in asset config transaction

#### *property* InnerTransactionResult.total *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Total number of units of this asset created

#### *property* InnerTransactionResult.decimals *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of digits to display after the decimal place when displaying the asset

#### *property* InnerTransactionResult.default_frozen *: bool*

Whether the asset’s slots are frozen by default or not, 0 or 1

#### *property* InnerTransactionResult.unit_name *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Unit name of the asset

#### *property* InnerTransactionResult.asset_name *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

The asset name

#### *property* InnerTransactionResult.url *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

URL

#### *property* InnerTransactionResult.metadata_hash *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

32 byte commitment to unspecified asset metadata

#### *property* InnerTransactionResult.manager *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* InnerTransactionResult.reserve *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* InnerTransactionResult.freeze *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* InnerTransactionResult.clawback *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* InnerTransactionResult.created_asset *: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)*

Asset ID allocated by the creation of an ASA

#### *property* InnerTransactionResult.xfer_asset *: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)*

Asset ID

#### *property* InnerTransactionResult.asset_amount *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

value in Asset’s units

#### *property* InnerTransactionResult.asset_sender *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address. Source of assets if Sender is the Asset’s Clawback address.

#### *property* InnerTransactionResult.asset_receiver *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* InnerTransactionResult.asset_close_to *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* InnerTransactionResult.freeze_asset *: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)*

Asset ID being frozen or un-frozen

#### *property* InnerTransactionResult.freeze_account *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address of the account whose asset slot is being frozen or un-frozen

#### *property* InnerTransactionResult.frozen *: bool*

The new frozen value, 0 or 1

#### *property* InnerTransactionResult.app_id *: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application)*

ApplicationID from ApplicationCall transaction

#### *property* InnerTransactionResult.on_completion *: [OnCompleteAction](/docs/algorand-python/python/latest/api/algopy/algopy/#class-oncompleteaction)*

ApplicationCall transaction on completion action

#### *property* InnerTransactionResult.num_app_args *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of ApplicationArgs

#### *property* InnerTransactionResult.num_accounts *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of ApplicationArgs

#### *property* InnerTransactionResult.approval_program *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Approval program

#### *property* InnerTransactionResult.clear_state_program *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Clear State program

#### *property* InnerTransactionResult.num_assets *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of Assets

#### *property* InnerTransactionResult.num_apps *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of Applications

#### *property* InnerTransactionResult.global_num_uint *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of global state integers in ApplicationCall

#### *property* InnerTransactionResult.global_num_bytes *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of global state byteslices in ApplicationCall

#### *property* InnerTransactionResult.local_num_uint *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of local state integers in ApplicationCall

#### *property* InnerTransactionResult.local_num_bytes *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of local state byteslices in ApplicationCall

#### *property* InnerTransactionResult.extra_program_pages *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of additional pages for each of the application’s approval and clear state programs. An ExtraProgramPages of 1 means 2048 more total bytes, or 1024 for each program.

#### *property* InnerTransactionResult.last_log *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

The last message emitted. Empty bytes if none were emitted. Application mode only

#### InnerTransactionResult.logs

<div class="api-signature">

InnerTransactionResult.logs(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

Log messages emitted by an application call

#### *property* InnerTransactionResult.num_logs *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of logs

#### *property* InnerTransactionResult.created_app *: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application)*

ApplicationID allocated by the creation of an application

#### *property* InnerTransactionResult.num_approval_program_pages *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of Approval Program pages

#### *property* InnerTransactionResult.num_clear_state_program_pages *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of Clear State Program pages

#### InnerTransactionResult.app_args

<div class="api-signature">

InnerTransactionResult.app_args(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

Arguments passed to the application in the ApplicationCall transaction

#### InnerTransactionResult.accounts

<div class="api-signature">

InnerTransactionResult.accounts(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

</div>

Accounts listed in the ApplicationCall transaction

#### InnerTransactionResult.assets

<div class="api-signature">

InnerTransactionResult.assets(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)

</div>

Foreign Assets listed in the ApplicationCall transaction

#### InnerTransactionResult.apps

<div class="api-signature">

InnerTransactionResult.apps(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application)

</div>

Foreign Apps listed in the ApplicationCall transaction

#### InnerTransactionResult.approval_program_pages

<div class="api-signature">

InnerTransactionResult.approval_program_pages(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

Approval Program as an array of pages

#### InnerTransactionResult.clear_state_program_pages

<div class="api-signature">

InnerTransactionResult.clear_state_program_pages(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

Clear State Program as an array of pages

#### *property* InnerTransactionResult.reject_version *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Application version for which the txn must reject

### *class* InnerTransaction

<div class="api-signature">

InnerTransaction(\*, type: [TransactionType](/docs/algorand-python/python/latest/api/algopy/algopy/#class-transactiontype), receiver: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., amount: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., close_remainder_to: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., vote_key: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | bytes = ..., selection_key: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | bytes = ..., vote_first: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., vote_last: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., vote_key_dilution: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., non_participation: bool = ..., state_proof_key: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | bytes = ..., config_asset: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., total: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., unit_name: [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | str | bytes = ..., asset_name: [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | str | bytes = ..., decimals: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., default_frozen: bool = ..., url: [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | bytes | str = ..., metadata_hash: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | bytes = ..., manager: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., reserve: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., freeze: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., clawback: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., xfer_asset: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., asset_amount: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., asset_sender: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., asset_receiver: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., asset_close_to: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., freeze_asset: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., freeze_account: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., frozen: bool = ..., app_id: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., approval_program: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | bytes | tuple[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), ...] = ..., clear_state_program: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | bytes | tuple[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), ...] = ..., on_completion: [OnCompleteAction](/docs/algorand-python/python/latest/api/algopy/algopy/#class-oncompleteaction) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., global_num_uint: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., global_num_bytes: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., local_num_uint: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., local_num_bytes: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., extra_program_pages: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., app_args: tuple[object, ...] = ..., accounts: tuple[[Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account), ...] = ..., assets: tuple[[Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset), ...] = ..., apps: tuple[[Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application), ...] = ..., reject_version: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., sender: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., fee: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = 0, note: [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | str | bytes = ..., rekey_to: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ...)

</div>

Bases: `algopy.itxn._InnerTransaction`[[`algopy.itxn.InnerTransactionResult`](#class-innertransactionresult)]

Creates a set of fields used to submit an inner transaction of any type

#### InnerTransaction.set

<div class="api-signature">

InnerTransaction.set(\*, type: [TransactionType](/docs/algorand-python/python/latest/api/algopy/algopy/#class-transactiontype) = ..., receiver: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., amount: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., close_remainder_to: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., vote_key: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | bytes = ..., selection_key: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | bytes = ..., vote_first: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., vote_last: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., vote_key_dilution: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., non_participation: bool = ..., state_proof_key: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | bytes = ..., config_asset: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., total: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., unit_name: [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | str | bytes = ..., asset_name: [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | str | bytes = ..., decimals: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., default_frozen: bool = ..., url: [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | bytes | str = ..., metadata_hash: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | bytes = ..., manager: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., reserve: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., freeze: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., clawback: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., xfer_asset: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., asset_amount: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., asset_sender: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., asset_receiver: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., asset_close_to: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., freeze_asset: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., freeze_account: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., frozen: bool = ..., app_id: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., approval_program: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | bytes | tuple[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), ...] = ..., clear_state_program: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | bytes | tuple[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), ...] = ..., on_completion: [OnCompleteAction](/docs/algorand-python/python/latest/api/algopy/algopy/#class-oncompleteaction) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., global_num_uint: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., global_num_bytes: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., local_num_uint: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., local_num_bytes: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., extra_program_pages: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., app_args: tuple[object, ...] = ..., accounts: tuple[[Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account), ...] = ..., assets: tuple[[Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset), ...] = ..., apps: tuple[[Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application), ...] = ..., reject_version: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., sender: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., fee: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = 0, note: [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | str | bytes = ..., rekey_to: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ...) → None

</div>

Updates inner transaction parameter values

#### InnerTransaction.stage

<div class="api-signature">

InnerTransaction.stage(\*, begin_group: bool = False) → None

</div>

Stages inner transaction parameters for submission

* **Parameters:**
  * **begin_group** – If True, begins a new inner transaction group with this transaction as the first transaction in the group
* **Note:**
  - use [algopy.itxn.submit_staged](#submit_staged) to submit all staged inner transaction parameters

#### InnerTransaction.submit

<div class="api-signature">

InnerTransaction.submit() → _TResult_co

</div>

Submits inner transaction parameters and returns the resulting inner transaction

#### InnerTransaction.copy

<div class="api-signature">

InnerTransaction.copy() → Self

</div>

Copies a set of inner transaction parameters

### *class* Payment

<div class="api-signature">

Payment(\*, receiver: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str, amount: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., close_remainder_to: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., sender: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., fee: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = 0, note: [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | str | bytes = ..., rekey_to: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ...)

</div>

Bases: `algopy.itxn._InnerTransaction`[[`algopy.itxn.PaymentInnerTransaction`](#class-paymentinnertransaction)]

Creates a set of fields used to submit a Payment inner transaction

#### Payment.set

<div class="api-signature">

Payment.set(\*, receiver: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., amount: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., close_remainder_to: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., sender: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., fee: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = 0, note: [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | str | bytes = ..., rekey_to: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ...) → None

</div>

Updates inner transaction parameter values

#### Payment.stage

<div class="api-signature">

Payment.stage(\*, begin_group: bool = False) → None

</div>

Stages inner transaction parameters for submission

* **Parameters:**
  * **begin_group** – If True, begins a new inner transaction group with this transaction as the first transaction in the group
* **Note:**
  - use [algopy.itxn.submit_staged](#submit_staged) to submit all staged inner transaction parameters

#### Payment.submit

<div class="api-signature">

Payment.submit() → _TResult_co

</div>

Submits inner transaction parameters and returns the resulting inner transaction

#### Payment.copy

<div class="api-signature">

Payment.copy() → Self

</div>

Copies a set of inner transaction parameters

### *class* KeyRegistration

<div class="api-signature">

KeyRegistration(\*, vote_key: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | bytes = ..., selection_key: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | bytes = ..., vote_first: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., vote_last: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., vote_key_dilution: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., non_participation: bool = ..., state_proof_key: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | bytes = ..., sender: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., fee: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = 0, note: [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | str | bytes = ..., rekey_to: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ...)

</div>

Bases: `algopy.itxn._InnerTransaction`[[`algopy.itxn.KeyRegistrationInnerTransaction`](#class-keyregistrationinnertransaction)]

Creates a set of fields used to submit a Key Registration inner transaction

#### KeyRegistration.set

<div class="api-signature">

KeyRegistration.set(\*, vote_key: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | bytes = ..., selection_key: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | bytes = ..., vote_first: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., vote_last: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., vote_key_dilution: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., non_participation: bool = ..., state_proof_key: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | bytes = ..., sender: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., fee: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = 0, note: [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | str | bytes = ..., rekey_to: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ...) → None

</div>

Updates inner transaction parameter values

#### KeyRegistration.stage

<div class="api-signature">

KeyRegistration.stage(\*, begin_group: bool = False) → None

</div>

Stages inner transaction parameters for submission

* **Parameters:**
  * **begin_group** – If True, begins a new inner transaction group with this transaction as the first transaction in the group
* **Note:**
  - use [algopy.itxn.submit_staged](#submit_staged) to submit all staged inner transaction parameters

#### KeyRegistration.submit

<div class="api-signature">

KeyRegistration.submit() → _TResult_co

</div>

Submits inner transaction parameters and returns the resulting inner transaction

#### KeyRegistration.copy

<div class="api-signature">

KeyRegistration.copy() → Self

</div>

Copies a set of inner transaction parameters

### *class* AssetConfig

<div class="api-signature">

AssetConfig(\*, config_asset: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., total: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., unit_name: [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | str | bytes = ..., asset_name: [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | str | bytes = ..., decimals: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., default_frozen: bool = ..., url: [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | str | bytes = ..., metadata_hash: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | bytes = ..., manager: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., reserve: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., freeze: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., clawback: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., sender: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., fee: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = 0, note: [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | str | bytes = ..., rekey_to: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ...)

</div>

Bases: `algopy.itxn._InnerTransaction`[[`algopy.itxn.AssetConfigInnerTransaction`](#class-assetconfiginnertransaction)]

Creates a set of fields used to submit an Asset Config inner transaction

#### AssetConfig.set

<div class="api-signature">

AssetConfig.set(\*, config_asset: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., total: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., unit_name: [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | str | bytes = ..., asset_name: [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | str | bytes = ..., decimals: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., default_frozen: bool = ..., url: [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | str | bytes = ..., metadata_hash: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | bytes = ..., manager: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., reserve: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., freeze: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., clawback: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., sender: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., fee: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = 0, note: [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | str | bytes = ..., rekey_to: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ...) → None

</div>

Updates inner transaction parameter values

#### AssetConfig.stage

<div class="api-signature">

AssetConfig.stage(\*, begin_group: bool = False) → None

</div>

Stages inner transaction parameters for submission

* **Parameters:**
  * **begin_group** – If True, begins a new inner transaction group with this transaction as the first transaction in the group
* **Note:**
  - use [algopy.itxn.submit_staged](#submit_staged) to submit all staged inner transaction parameters

#### AssetConfig.submit

<div class="api-signature">

AssetConfig.submit() → _TResult_co

</div>

Submits inner transaction parameters and returns the resulting inner transaction

#### AssetConfig.copy

<div class="api-signature">

AssetConfig.copy() → Self

</div>

Copies a set of inner transaction parameters

### *class* AssetTransfer

<div class="api-signature">

AssetTransfer(\*, xfer_asset: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, asset_receiver: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str, asset_amount: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., asset_sender: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., asset_close_to: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., sender: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., fee: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = 0, note: [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | str | bytes = ..., rekey_to: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ...)

</div>

Bases: `algopy.itxn._InnerTransaction`[[`algopy.itxn.AssetTransferInnerTransaction`](#class-assettransferinnertransaction)]

Creates a set of fields used to submit an Asset Transfer inner transaction

#### AssetTransfer.set

<div class="api-signature">

AssetTransfer.set(\*, xfer_asset: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., asset_amount: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., asset_sender: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., asset_receiver: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., asset_close_to: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., sender: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., fee: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = 0, note: [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | str | bytes = ..., rekey_to: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ...) → None

</div>

Updates transaction parameter values

#### AssetTransfer.stage

<div class="api-signature">

AssetTransfer.stage(\*, begin_group: bool = False) → None

</div>

Stages inner transaction parameters for submission

* **Parameters:**
  * **begin_group** – If True, begins a new inner transaction group with this transaction as the first transaction in the group
* **Note:**
  - use [algopy.itxn.submit_staged](#submit_staged) to submit all staged inner transaction parameters

#### AssetTransfer.submit

<div class="api-signature">

AssetTransfer.submit() → _TResult_co

</div>

Submits inner transaction parameters and returns the resulting inner transaction

#### AssetTransfer.copy

<div class="api-signature">

AssetTransfer.copy() → Self

</div>

Copies a set of inner transaction parameters

### *class* AssetFreeze

<div class="api-signature">

AssetFreeze(\*, freeze_asset: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, freeze_account: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str, frozen: bool, sender: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., fee: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = 0, note: [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | str | bytes = ..., rekey_to: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ...)

</div>

Bases: `algopy.itxn._InnerTransaction`[[`algopy.itxn.AssetFreezeInnerTransaction`](#class-assetfreezeinnertransaction)]

Creates a set of fields used to submit a Asset Freeze inner transaction

#### AssetFreeze.set

<div class="api-signature">

AssetFreeze.set(\*, freeze_asset: [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., freeze_account: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., frozen: bool = ..., sender: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., fee: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = 0, note: [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | str | bytes = ..., rekey_to: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ...) → None

</div>

Updates inner transaction parameter values

#### AssetFreeze.stage

<div class="api-signature">

AssetFreeze.stage(\*, begin_group: bool = False) → None

</div>

Stages inner transaction parameters for submission

* **Parameters:**
  * **begin_group** – If True, begins a new inner transaction group with this transaction as the first transaction in the group
* **Note:**
  - use [algopy.itxn.submit_staged](#submit_staged) to submit all staged inner transaction parameters

#### AssetFreeze.submit

<div class="api-signature">

AssetFreeze.submit() → _TResult_co

</div>

Submits inner transaction parameters and returns the resulting inner transaction

#### AssetFreeze.copy

<div class="api-signature">

AssetFreeze.copy() → Self

</div>

Copies a set of inner transaction parameters

### *class* ApplicationCall

<div class="api-signature">

ApplicationCall(\*, app_id: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., approval_program: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | bytes | tuple[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), ...] = ..., clear_state_program: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | bytes | tuple[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), ...] = ..., on_completion: [OnCompleteAction](/docs/algorand-python/python/latest/api/algopy/algopy/#class-oncompleteaction) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., global_num_uint: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., global_num_bytes: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., local_num_uint: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., local_num_bytes: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., extra_program_pages: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., app_args: tuple[object, ...] = ..., accounts: tuple[[Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account), ...] = ..., assets: tuple[[Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset), ...] = ..., apps: tuple[[Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application), ...] = ..., reject_version: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., sender: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., fee: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = 0, note: [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | str | bytes = ..., rekey_to: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ...)

</div>

Bases: `algopy.itxn._InnerTransaction`[[`algopy.itxn.ApplicationCallInnerTransaction`](#class-applicationcallinnertransaction)]

Creates a set of fields used to submit an Application Call inner transaction

#### ApplicationCall.set

<div class="api-signature">

ApplicationCall.set(\*, app_id: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., approval_program: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | bytes | tuple[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), ...] = ..., clear_state_program: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | bytes | tuple[[Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), ...] = ..., on_completion: [OnCompleteAction](/docs/algorand-python/python/latest/api/algopy/algopy/#class-oncompleteaction) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., global_num_uint: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., global_num_bytes: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., local_num_uint: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., local_num_bytes: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., extra_program_pages: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., app_args: tuple[object, ...] = ..., accounts: tuple[[Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account), ...] = ..., assets: tuple[[Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset), ...] = ..., apps: tuple[[Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application), ...] = ..., reject_version: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ..., sender: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., fee: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = 0, note: [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | str | bytes = ..., rekey_to: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ...) → None

</div>

Updates inner transaction parameter values

#### ApplicationCall.stage

<div class="api-signature">

ApplicationCall.stage(\*, begin_group: bool = False) → None

</div>

Stages inner transaction parameters for submission

* **Parameters:**
  * **begin_group** – If True, begins a new inner transaction group with this transaction as the first transaction in the group
* **Note:**
  - use [algopy.itxn.submit_staged](#submit_staged) to submit all staged inner transaction parameters

#### ApplicationCall.submit

<div class="api-signature">

ApplicationCall.submit() → _TResult_co

</div>

Submits inner transaction parameters and returns the resulting inner transaction

#### ApplicationCall.copy

<div class="api-signature">

ApplicationCall.copy() → Self

</div>

Copies a set of inner transaction parameters

### submit_txns

<div class="api-signature">

submit_txns(\_t1: _InnerTransaction[_T1], \_t2: _InnerTransaction[_T2], \_t3: _InnerTransaction[_T3], \_t4: _InnerTransaction[_T4], \_t5: _InnerTransaction[_T5], \_t6: _InnerTransaction[_T6], \_t7: _InnerTransaction[_T7], \_t8: _InnerTransaction[_T8], \_t9: _InnerTransaction[_T9], \_t10: _InnerTransaction[_T10], \_t11: _InnerTransaction[_T11], \_t12: _InnerTransaction[_T12], \_t13: _InnerTransaction[_T13], \_t14: _InnerTransaction[_T14], \_t15: _InnerTransaction[_T15], \_t16: _InnerTransaction[_T16], /) → tuple[algopy.itxn._T1, _T2, _T3, _T4, _T5, _T6, _T7, _T8, _T9, _T10, _T11, _T12, _T13, _T14, _T15, _T16]

</div>

Submits a group of up to 16 inner transactions parameters

* **Returns:**
  A tuple of the resulting inner transactions

### submit_staged

<div class="api-signature">

submit_staged() → None

</div>

Submits all staged inner transactions

* **Note:**
  `op.GITxn.last_log(n)` (and other methods on the GITxn object) can be used to read fields from the most recently submitted

transaction group where `n` is a compile time constant representing the index of the transaction in the group.

### *class* ABIApplicationCallInnerTransaction

Bases: [`algopy.itxn.ApplicationCallInnerTransaction`](#class-applicationcallinnertransaction)

Application Call inner transaction

#### *property* ABIApplicationCallInnerTransaction.result *: T*

#### *property* ABIApplicationCallInnerTransaction.app_id *: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application)*

ApplicationID from ApplicationCall transaction

#### *property* ABIApplicationCallInnerTransaction.on_completion *: [OnCompleteAction](/docs/algorand-python/python/latest/api/algopy/algopy/#class-oncompleteaction)*

ApplicationCall transaction on completion action

#### *property* ABIApplicationCallInnerTransaction.num_app_args *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of ApplicationArgs

#### *property* ABIApplicationCallInnerTransaction.num_accounts *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of ApplicationArgs

#### *property* ABIApplicationCallInnerTransaction.approval_program *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Approval program

#### *property* ABIApplicationCallInnerTransaction.clear_state_program *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Clear State program

#### *property* ABIApplicationCallInnerTransaction.num_assets *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of Assets

#### *property* ABIApplicationCallInnerTransaction.num_apps *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of Applications

#### *property* ABIApplicationCallInnerTransaction.global_num_uint *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of global state integers in ApplicationCall

#### *property* ABIApplicationCallInnerTransaction.global_num_bytes *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of global state byteslices in ApplicationCall

#### *property* ABIApplicationCallInnerTransaction.local_num_uint *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of local state integers in ApplicationCall

#### *property* ABIApplicationCallInnerTransaction.local_num_bytes *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of local state byteslices in ApplicationCall

#### *property* ABIApplicationCallInnerTransaction.extra_program_pages *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of additional pages for each of the application’s approval and clear state programs. An ExtraProgramPages of 1 means 2048 more total bytes, or 1024 for each program.

#### *property* ABIApplicationCallInnerTransaction.last_log *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

The last message emitted. Empty bytes if none were emitted. Application mode only

#### ABIApplicationCallInnerTransaction.logs

<div class="api-signature">

ABIApplicationCallInnerTransaction.logs(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

Log messages emitted by an application call

#### *property* ABIApplicationCallInnerTransaction.num_logs *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of logs

#### *property* ABIApplicationCallInnerTransaction.created_app *: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application)*

ApplicationID allocated by the creation of an application

#### *property* ABIApplicationCallInnerTransaction.num_approval_program_pages *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of Approval Program pages

#### *property* ABIApplicationCallInnerTransaction.num_clear_state_program_pages *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Number of Clear State Program pages

#### ABIApplicationCallInnerTransaction.app_args

<div class="api-signature">

ABIApplicationCallInnerTransaction.app_args(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

Arguments passed to the application in the ApplicationCall transaction

#### ABIApplicationCallInnerTransaction.accounts

<div class="api-signature">

ABIApplicationCallInnerTransaction.accounts(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)

</div>

Accounts listed in the ApplicationCall transaction

#### ABIApplicationCallInnerTransaction.assets

<div class="api-signature">

ABIApplicationCallInnerTransaction.assets(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Asset](/docs/algorand-python/python/latest/api/algopy/algopy/#class-asset)

</div>

Foreign Assets listed in the ApplicationCall transaction

#### ABIApplicationCallInnerTransaction.apps

<div class="api-signature">

ABIApplicationCallInnerTransaction.apps(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application)

</div>

Foreign Apps listed in the ApplicationCall transaction

#### ABIApplicationCallInnerTransaction.approval_program_pages

<div class="api-signature">

ABIApplicationCallInnerTransaction.approval_program_pages(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

Approval Program as an array of pages

#### ABIApplicationCallInnerTransaction.clear_state_program_pages

<div class="api-signature">

ABIApplicationCallInnerTransaction.clear_state_program_pages(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

Clear State Program as an array of pages

#### *property* ABIApplicationCallInnerTransaction.reject_version *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Application version for which the txn must reject

#### *property* ABIApplicationCallInnerTransaction.sender *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte address

#### *property* ABIApplicationCallInnerTransaction.fee *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

microalgos

#### *property* ABIApplicationCallInnerTransaction.first_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* ABIApplicationCallInnerTransaction.first_valid_time *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

UNIX timestamp of block before txn.FirstValid. Fails if negative

#### *property* ABIApplicationCallInnerTransaction.last_valid *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

round number

#### *property* ABIApplicationCallInnerTransaction.note *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Any data up to 1024 bytes

#### *property* ABIApplicationCallInnerTransaction.lease *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

32 byte lease value

#### *property* ABIApplicationCallInnerTransaction.type_bytes *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Transaction type as bytes

#### *property* ABIApplicationCallInnerTransaction.type *: [TransactionType](/docs/algorand-python/python/latest/api/algopy/algopy/#class-transactiontype)*

Transaction type as integer

#### *property* ABIApplicationCallInnerTransaction.group_index *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Position of this transaction within an atomic transaction group.
A stand-alone transaction is implicitly element 0 in a group of 1

#### *property* ABIApplicationCallInnerTransaction.txn_id *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

The computed ID for this transaction. 32 bytes.

#### *property* ABIApplicationCallInnerTransaction.rekey_to *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

32 byte Sender’s new AuthAddr

### *class* ABIApplicationCall

Bases: `algopy.itxn._InnerTransaction`[[`algopy.itxn.ABIApplicationCallInnerTransaction`](#class-abiapplicationcallinnertransaction)[`algopy.itxn.ABIApplicationCall.T`]]

#### ABIApplicationCall.stage

<div class="api-signature">

ABIApplicationCall.stage(\*, begin_group: bool = False) → None

</div>

Stages inner transaction parameters for submission

* **Parameters:**
  * **begin_group** – If True, begins a new inner transaction group with this transaction as the first transaction in the group
* **Note:**
  - use [algopy.itxn.submit_staged](#submit_staged) to submit all staged inner transaction parameters

#### ABIApplicationCall.submit

<div class="api-signature">

ABIApplicationCall.submit() → _TResult_co

</div>

Submits inner transaction parameters and returns the resulting inner transaction

#### ABIApplicationCall.copy

<div class="api-signature">

ABIApplicationCall.copy() → Self

</div>

Copies a set of inner transaction parameters



</div>