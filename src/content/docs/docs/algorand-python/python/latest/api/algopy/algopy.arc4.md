---
title: "algopy.arc4"
---

<div class="api-ref">

## Module Contents

### Classes

| Name | Description |
|-----------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| [`ARC4Contract`](#class-arc4contract)   | A contract that conforms to the ARC-4 ABI specification, functions decorated with<br/>`@abimethod` or `@baremethod` will form the public interface of the contract   |
| [`String`](#class-string)               | An ARC-4 sequence of bytes containing a UTF8 string                                                                                                                  |
| [`UIntN`](#class-uintn)                 | An ARC-4 UInt consisting of the number of bits specified.                                                                                                            |
| [`BigUIntN`](#class-biguintn)           | An ARC-4 UInt consisting of the number of bits specified.                                                                                                            |
| [`UFixedNxM`](#class-ufixednxm)         | An ARC-4 UFixed representing a decimal with the number of bits and precision specified.                                                                              |
| [`BigUFixedNxM`](#class-bigufixednxm)   | An ARC-4 UFixed representing a decimal with the number of bits and precision specified.                                                                              |
| [`Byte`](#class-byte)                   | An ARC-4 alias for a UInt8                                                                                                                                           |
| [`Bool`](#class-bool)                   | An ARC-4 encoded bool                                                                                                                                                |
| [`StaticArray`](#class-staticarray)     | A fixed length ARC-4 Array of the specified type and length                                                                                                          |
| [`DynamicArray`](#class-dynamicarray)   | A dynamically sized ARC-4 Array of the specified type                                                                                                                |
| [`Address`](#class-address)             | An alias for an array containing 32 bytes representing an Algorand address                                                                                           |
| [`DynamicBytes`](#class-dynamicbytes)   | A variable sized array of bytes                                                                                                                                      |
| [`Tuple`](#class-tuple)                 | An ARC-4 ABI tuple, containing other ARC-4 ABI types                                                                                                                 |
| [`Struct`](#class-struct)               | Base class for ARC-4 Struct types                                                                                                                                    |
| [`ARC4Client`](#class-arc4client)       | Used to provide typed method signatures for ARC-4 contracts                                                                                                          |

### Functions

| Name | Description |
|-------------------------------------------------|---------------------------------------------------------------------------------------------|
| [`abimethod`](#abimethod)           | Decorator that indicates a method is an ARC-4 ABI method.                                   |
| [`baremethod`](#baremethod)         | Decorator that indicates a method is an ARC-4 bare method.                                  |
| [`arc4_signature`](#arc4_signature) | Returns the ARC-4 encoded method selector for the specified signature or abi method         |
| [`arc4_create`](#arc4_create)       | Provides a typesafe and convenient way of creating an ARC4Contract via an inner transaction |
| [`arc4_update`](#arc4_update)       | Provides a typesafe and convenient way of updating an ARC4Contract via an inner transaction |
| [`emit`](#emit)                     | Emit an ARC-28 event for the provided event signature or name, and provided args.           |
| [`encode`](#encode)                 | Encode a value to ARC-4 bytes.                                                              |
| [`decode`](#decode)                 | Decode ARC-4 encoded bytes to a value of the specified type.                                |

### Data

| Name | Description |
|-------------------------------------|---------------------------------------------------------------------------|
| [`UInt8`](#uint8--typealias)       | An ARC-4 UInt8                                                            |
| [`UInt16`](#uint16--typealias)     | An ARC-4 UInt16                                                           |
| [`UInt32`](#uint32--typealias)     | An ARC-4 UInt32                                                           |
| [`UInt64`](#uint64--typealias)     | An ARC-4 UInt64                                                           |
| [`UInt128`](#uint128--typealias)   | An ARC-4 UInt128                                                          |
| [`UInt256`](#uint256--typealias)   | An ARC-4 UInt256                                                          |
| [`UInt512`](#uint512--typealias)   | An ARC-4 UInt512                                                          |
| [`abi_call`](#abi_call) | Provides a typesafe way of calling ARC-4 methods via an inner transaction |

### API

### *class* ARC4Contract

Bases: [`algopy.Contract`](/docs/algorand-python/python/latest/api/algopy/algopy/#class-contract)

A contract that conforms to the ARC-4 ABI specification, functions decorated with
`@abimethod` or `@baremethod` will form the public interface of the contract

The approval_program will be implemented by the compiler, and route application args
according to the ARC-4 ABI specification

The clear_state_program will by default return True, but can be overridden

#### ARC4Contract.approval_program

<div class="api-signature">

ARC4Contract.approval_program() → bool

</div>

Represents the program called for all transactions
where `OnCompletion` != `ClearState`

#### ARC4Contract.clear_state_program

<div class="api-signature">

ARC4Contract.clear_state_program() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | bool

</div>

Represents the program called when `OnCompletion` == `ClearState`

### abimethod

<div class="api-signature">

abimethod(\*, name: str = ..., create: Literal[allow, require, disallow] = 'disallow', allow_actions: Sequence[[OnCompleteAction](/docs/algorand-python/python/latest/api/algopy/algopy/#class-oncompleteaction) | Literal[NoOp, OptIn, CloseOut, UpdateApplication, DeleteApplication]] = ('NoOp',), resource_encoding: Literal[index, value] = ..., readonly: bool = False, default_args: Mapping[str, str | _ReadOnlyNoArgsMethod | object] = ..., validate_encoding: Literal[unsafe_disabled, args] = ...) → Callable[[collections.abc.Callable[algopy.arc4._P, _R]], Callable[algopy.arc4._P, _R]]

</div>

Decorator that indicates a method is an ARC-4 ABI method.

* **Parameters:**
  * **name** – Name component of the ABI method selector. Defaults to using the function name.
  * **create** – Controls the validation of the Application ID. “require” means it must be zero,
    “disallow” requires it must be non-zero, and “allow” disables the validation.
  * **allow_actions** – A sequence of allowed On-Completion Actions to validate against.
  * **resource_encoding** – If “index”, then resource types (Application, Asset, Account)
    should be passed as an index into their appropriate foreign array.
    The default option “value”, as of PuyaPy 5.0, is for these values to be
    passed directly.
    This can be overridden at the compiler level with the
    “resource_encoding” CLI flag.
    This option will be reflected in the method signature.
  * **readonly** – If True, then this method can be used via dry-run / simulate.
  * **default_args** – Default argument sources for clients to use. For dynamic defaults, this can
    be the name of, or reference to a method member, or the name of a storage
    member. For static defaults, this can be any expression which evaluates to
    a compile time constant of the exact same type as the parameter.
  * **validate_encoding** – Controls validation behaviour for this method.
    If “args”, then ABI arguments are validated automatically to ensure
    they are encoded correctly.
    If “unsafe_disabled”, then no automatic validation occurs. Arguments
    can instead be validated using the .validate() method.
    The default behaviour of this option can be controlled with the
    –validate-abi-args CLI flag.

### baremethod

<div class="api-signature">

baremethod(\*, create: Literal[allow, require, disallow] = 'disallow', allow_actions: Sequence[[OnCompleteAction](/docs/algorand-python/python/latest/api/algopy/algopy/#class-oncompleteaction) | Literal[NoOp, OptIn, CloseOut, UpdateApplication, DeleteApplication]] = ...) → Callable[[collections.abc.Callable[[_TARC4Contract], None]], Callable[[_TARC4Contract], None]]

</div>

Decorator that indicates a method is an ARC-4 bare method.

There can be only one bare method on a contract for each given On-Completion Action.

* **Parameters:**
  * **create** – Controls the validation of the Application ID. “require” means it must be zero,
    “disallow” requires it must be non-zero, and “allow” disables the validation.
  * **allow_actions** – Which On-Completion Action(s) to handle.

### arc4_signature

<div class="api-signature">

arc4_signature(signature: str | Callable[algopy.arc4._P, _R], /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

Returns the ARC-4 encoded method selector for the specified signature or abi method

### *class* String

<div class="api-signature">

String(value: [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | str = '', /)

</div>

Bases: `algopy.arc4._ABIEncoded`

An ARC-4 sequence of bytes containing a UTF8 string

### Initialization

A String can be initialized with a Python ``str`` literal, or a ``str`` variable
declared at the module level

#### *property* String.native *: [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string)*

Return the String representation of the UTF8 string after ARC-4 decoding

#### String.\_\_add_\_

<div class="api-signature">

String.\_\_add_\_(other: [String](#class-string) | [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | str) → [String](#class-string)

</div>

#### String.\_\_iadd_\_

<div class="api-signature">

String.\_\_iadd_\_(other: [String](#class-string) | [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | str) → [String](#class-string)

</div>

#### String.\_\_radd_\_

<div class="api-signature">

String.\_\_radd_\_(other: [String](#class-string) | [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | str) → [String](#class-string)

</div>

#### String.\_\_eq_\_

<div class="api-signature">

String.\_\_eq_\_(other: [String](#class-string) | [String](/docs/algorand-python/python/latest/api/algopy/algopy/#class-string) | str) → bool

</div>

Return self==value.

#### String.\_\_bool_\_

<div class="api-signature">

String.\_\_bool_\_() → bool

</div>

Returns `True` if length is not zero

#### *classmethod* String.from_log

<div class="api-signature">

String.from_log(log: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), /) → Self

</div>

Load an ABI type from application logs, checking for the ABI return prefix `0x151f7c75`

#### String.validate

<div class="api-signature">

String.validate() → None

</div>

Performs validation to ensure the value is well-formed, errors if it is not

### *class* UIntN

<div class="api-signature">

UIntN(value: [BigUInt](/docs/algorand-python/python/latest/api/algopy/algopy/#class-biguint) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = 0, /)

</div>

Bases: `algopy.arc4._UIntN`, `typing.Generic`[`algopy.arc4._TBitSize`]

An ARC-4 UInt consisting of the number of bits specified.

Max Size: 64 bits

#### *property* UIntN.native *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Return the UInt64 representation of the value after ARC-4 decoding

#### UIntN.as_uint64

<div class="api-signature">

UIntN.as_uint64() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

</div>

Return the UInt64 representation of the value after ARC-4 decoding

#### UIntN.as_biguint

<div class="api-signature">

UIntN.as_biguint() → [BigUInt](/docs/algorand-python/python/latest/api/algopy/algopy/#class-biguint)

</div>

Return the BigUInt representation of the value after ARC-4 decoding

#### *classmethod* UIntN.from_log

<div class="api-signature">

UIntN.from_log(log: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), /) → Self

</div>

Load an ABI type from application logs, checking for the ABI return prefix `0x151f7c75`

#### UIntN.validate

<div class="api-signature">

UIntN.validate() → None

</div>

Performs validation to ensure the value is well-formed, errors if it is not

### *class* BigUIntN

<div class="api-signature">

BigUIntN(value: [BigUInt](/docs/algorand-python/python/latest/api/algopy/algopy/#class-biguint) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = 0, /)

</div>

Bases: `algopy.arc4._UIntN`, `typing.Generic`[`algopy.arc4._TBitSize`]

An ARC-4 UInt consisting of the number of bits specified.

Max size: 512 bits

#### *property* BigUIntN.native *: [BigUInt](/docs/algorand-python/python/latest/api/algopy/algopy/#class-biguint)*

Return the BigUInt representation of the value after ARC-4 decoding

#### BigUIntN.as_uint64

<div class="api-signature">

BigUIntN.as_uint64() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

</div>

Return the UInt64 representation of the value after ARC-4 decoding

#### BigUIntN.as_biguint

<div class="api-signature">

BigUIntN.as_biguint() → [BigUInt](/docs/algorand-python/python/latest/api/algopy/algopy/#class-biguint)

</div>

Return the BigUInt representation of the value after ARC-4 decoding

#### *classmethod* BigUIntN.from_log

<div class="api-signature">

BigUIntN.from_log(log: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), /) → Self

</div>

Load an ABI type from application logs, checking for the ABI return prefix `0x151f7c75`

#### BigUIntN.validate

<div class="api-signature">

BigUIntN.validate() → None

</div>

Performs validation to ensure the value is well-formed, errors if it is not

### *class* UFixedNxM

<div class="api-signature">

UFixedNxM(value: str = '0.0', /)

</div>

Bases: `algopy.arc4._ABIEncoded`, `typing.Generic`[`algopy.arc4._TBitSize`, `algopy.arc4._TDecimalPlaces`]

An ARC-4 UFixed representing a decimal with the number of bits and precision specified.

Max size: 64 bits

### Initialization

Construct an instance of UFixedNxM where value (v) is determined from the original
decimal value (d) by the formula v = round(d \* (10^M))

#### UFixedNxM.\_\_bool_\_

<div class="api-signature">

UFixedNxM.\_\_bool_\_() → bool

</div>

Returns `True` if not equal to zero

#### UFixedNxM.\_\_eq_\_

<div class="api-signature">

UFixedNxM.\_\_eq_\_(other: Self) → bool

</div>

Compare for equality, note both operands must be the exact same type

#### *classmethod* UFixedNxM.from_log

<div class="api-signature">

UFixedNxM.from_log(log: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), /) → Self

</div>

Load an ABI type from application logs, checking for the ABI return prefix `0x151f7c75`

#### UFixedNxM.validate

<div class="api-signature">

UFixedNxM.validate() → None

</div>

Performs validation to ensure the value is well-formed, errors if it is not

### *class* BigUFixedNxM

<div class="api-signature">

BigUFixedNxM(value: str = '0.0', /)

</div>

Bases: `algopy.arc4._ABIEncoded`, `typing.Generic`[`algopy.arc4._TBitSize`, `algopy.arc4._TDecimalPlaces`]

An ARC-4 UFixed representing a decimal with the number of bits and precision specified.

Max size: 512 bits

### Initialization

Construct an instance of UFixedNxM where value (v) is determined from the original
decimal value (d) by the formula v = round(d \* (10^M))

#### BigUFixedNxM.\_\_bool_\_

<div class="api-signature">

BigUFixedNxM.\_\_bool_\_() → bool

</div>

Returns `True` if not equal to zero

#### BigUFixedNxM.\_\_eq_\_

<div class="api-signature">

BigUFixedNxM.\_\_eq_\_(other: Self) → bool

</div>

Compare for equality, note both operands must be the exact same type

#### *classmethod* BigUFixedNxM.from_log

<div class="api-signature">

BigUFixedNxM.from_log(log: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), /) → Self

</div>

Load an ABI type from application logs, checking for the ABI return prefix `0x151f7c75`

#### BigUFixedNxM.validate

<div class="api-signature">

BigUFixedNxM.validate() → None

</div>

Performs validation to ensure the value is well-formed, errors if it is not

### *class* Byte

<div class="api-signature">

Byte(value: [BigUInt](/docs/algorand-python/python/latest/api/algopy/algopy/#class-biguint) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = 0, /)

</div>

Bases: [`algopy.arc4.UIntN`](#class-uintn)[`typing.Literal`[`8`]]

An ARC-4 alias for a UInt8

#### *property* Byte.native *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Return the UInt64 representation of the value after ARC-4 decoding

#### Byte.as_uint64

<div class="api-signature">

Byte.as_uint64() → [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)

</div>

Return the UInt64 representation of the value after ARC-4 decoding

#### Byte.as_biguint

<div class="api-signature">

Byte.as_biguint() → [BigUInt](/docs/algorand-python/python/latest/api/algopy/algopy/#class-biguint)

</div>

Return the BigUInt representation of the value after ARC-4 decoding

#### *classmethod* Byte.from_log

<div class="api-signature">

Byte.from_log(log: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), /) → Self

</div>

Load an ABI type from application logs, checking for the ABI return prefix `0x151f7c75`

#### Byte.validate

<div class="api-signature">

Byte.validate() → None

</div>

Performs validation to ensure the value is well-formed, errors if it is not

### UInt8 *: TypeAlias*

An ARC-4 UInt8

### UInt16 *: TypeAlias*

An ARC-4 UInt16

### UInt32 *: TypeAlias*

An ARC-4 UInt32

### UInt64 *: TypeAlias*

An ARC-4 UInt64

### UInt128 *: TypeAlias*

An ARC-4 UInt128

### UInt256 *: TypeAlias*

An ARC-4 UInt256

### UInt512 *: TypeAlias*

An ARC-4 UInt512

### *class* Bool

<div class="api-signature">

Bool(value: bool = False, /)

</div>

Bases: `algopy.arc4._ABIEncoded`

An ARC-4 encoded bool

#### Bool.\_\_eq_\_

<div class="api-signature">

Bool.\_\_eq_\_(other: [Bool](#class-bool) | bool) → bool

</div>

Return self==value.

#### Bool.\_\_ne_\_

<div class="api-signature">

Bool.\_\_ne_\_(other: [Bool](#class-bool) | bool) → bool

</div>

Return self!=value.

#### *property* Bool.native *: bool*

Return the bool representation of the value after ARC-4 decoding

#### *classmethod* Bool.from_log

<div class="api-signature">

Bool.from_log(log: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), /) → Self

</div>

Load an ABI type from application logs, checking for the ABI return prefix `0x151f7c75`

#### Bool.validate

<div class="api-signature">

Bool.validate() → None

</div>

Performs validation to ensure the value is well-formed, errors if it is not

### *class* StaticArray

Bases: `algopy.arc4._ABIEncoded`, `typing.Generic`[`algopy.arc4._TArrayItem`, `algopy.arc4._TArrayLength`], `collections.abc.Reversible`[`algopy.arc4._TArrayItem`]

A fixed length ARC-4 Array of the specified type and length

#### StaticArray.\_\_iter_\_

<div class="api-signature">

StaticArray.\_\_iter_\_() → Iterator[_TArrayItem]

</div>

Returns an iterator for the items in the array

#### StaticArray.\_\_reversed_\_

<div class="api-signature">

StaticArray.\_\_reversed_\_() → Iterator[_TArrayItem]

</div>

Returns an iterator for the items in the array, in reverse order

#### *property* StaticArray.length *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Returns the (compile-time) length of the array

#### StaticArray.\_\_getitem_\_

<div class="api-signature">

StaticArray.\_\_getitem_\_(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int) → _TArrayItem

</div>

Gets the item of the array at provided index

#### StaticArray.\_\_setitem_\_

<div class="api-signature">

StaticArray.\_\_setitem_\_(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, value: _TArrayItem) → _TArrayItem

</div>

Sets the item of the array at specified index to provided value

#### StaticArray.copy

<div class="api-signature">

StaticArray.copy() → Self

</div>

Create a copy of this array

#### StaticArray.to_native

<div class="api-signature">

StaticArray.to_native(element_type: type[_TNativeArrayItem], /) → [FixedArray](/docs/algorand-python/python/latest/api/algopy/algopy/#class-fixedarray)[algopy.arc4._TNativeArrayItem, _TArrayLength]

</div>

Convert to an `algopy.FixedArray` with the specified element type.

Only allowed if the element type is compatible with this arrays element type e.g.
arc4.UInt64 -> UInt64

#### *classmethod* StaticArray.from_log

<div class="api-signature">

StaticArray.from_log(log: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), /) → Self

</div>

Load an ABI type from application logs, checking for the ABI return prefix `0x151f7c75`

#### StaticArray.validate

<div class="api-signature">

StaticArray.validate() → None

</div>

Performs validation to ensure the value is well-formed, errors if it is not

### *class* DynamicArray

<div class="api-signature">

DynamicArray(\*items: _TArrayItem)

</div>

Bases: `algopy.arc4._ABIEncoded`, `typing.Generic`[`algopy.arc4._TArrayItem`], `collections.abc.Reversible`[`algopy.arc4._TArrayItem`]

A dynamically sized ARC-4 Array of the specified type

### Initialization

Initializes a new array with items provided

#### DynamicArray.\_\_iter_\_

<div class="api-signature">

DynamicArray.\_\_iter_\_() → Iterator[_TArrayItem]

</div>

Returns an iterator for the items in the array

#### DynamicArray.\_\_reversed_\_

<div class="api-signature">

DynamicArray.\_\_reversed_\_() → Iterator[_TArrayItem]

</div>

Returns an iterator for the items in the array, in reverse order

#### *property* DynamicArray.length *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Returns the current length of the array

#### DynamicArray.\_\_getitem_\_

<div class="api-signature">

DynamicArray.\_\_getitem_\_(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int) → _TArrayItem

</div>

Gets the item of the array at provided index

#### DynamicArray.append

<div class="api-signature">

DynamicArray.append(item: _TArrayItem, /) → None

</div>

Append an item to this array

#### DynamicArray.extend

<div class="api-signature">

DynamicArray.extend(other: Iterable[_TArrayItem], /) → None

</div>

Extend this array with the contents of another array

#### DynamicArray.\_\_setitem_\_

<div class="api-signature">

DynamicArray.\_\_setitem_\_(index: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, value: _TArrayItem) → _TArrayItem

</div>

Sets the item of the array at specified index to provided value

#### DynamicArray.\_\_add_\_

<div class="api-signature">

DynamicArray.\_\_add_\_(other: Iterable[_TArrayItem]) → [DynamicArray](#class-dynamicarray)[_TArrayItem]

</div>

Concat two arrays together, returning a new array

#### DynamicArray.pop

<div class="api-signature">

DynamicArray.pop() → _TArrayItem

</div>

Remove and return the last item of this array

#### DynamicArray.copy

<div class="api-signature">

DynamicArray.copy() → Self

</div>

Create a copy of this array

#### DynamicArray.\_\_bool_\_

<div class="api-signature">

DynamicArray.\_\_bool_\_() → bool

</div>

Returns `True` if not an empty array

#### DynamicArray.to_native

<div class="api-signature">

DynamicArray.to_native(element_type: type[_TNativeArrayItem], /) → [Array](/docs/algorand-python/python/latest/api/algopy/algopy/#class-array)[_TNativeArrayItem]

</div>

Convert to an `algopy.Array` with the specified element type.

Only allowed if the element type is compatible with this arrays element type e.g.
arc4.UInt64 -> UInt64

#### *classmethod* DynamicArray.from_log

<div class="api-signature">

DynamicArray.from_log(log: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), /) → Self

</div>

Load an ABI type from application logs, checking for the ABI return prefix `0x151f7c75`

#### DynamicArray.validate

<div class="api-signature">

DynamicArray.validate() → None

</div>

Performs validation to ensure the value is well-formed, errors if it is not

### *class* Address

<div class="api-signature">

Address(value: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str | [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) = ..., /)

</div>

Bases: [`algopy.arc4.StaticArray`](#class-staticarray)[[`algopy.arc4.Byte`](#class-byte), `typing.Literal`[`32`]]

An alias for an array containing 32 bytes representing an Algorand address

### Initialization

If `value` is a string, it should be a 58 character base32 string,
ie a base32 string-encoded 32 bytes public key + 4 bytes checksum.
If `value` is a Bytes, it’s length checked to be 32 bytes - to avoid this
check, use `Address.from_bytes(...)` instead.
Defaults to the zero-address.

#### *property* Address.native *: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account)*

Return the Account representation of the address after ARC-4 decoding

#### Address.\_\_bool_\_

<div class="api-signature">

Address.\_\_bool_\_() → bool

</div>

Returns `True` if not equal to the zero address

#### Address.\_\_eq_\_

<div class="api-signature">

Address.\_\_eq_\_(other: [Address](#class-address) | [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str) → bool

</div>

Address equality is determined by the address of another
`arc4.Address`, `Account` or `str`

#### Address.\_\_ne_\_

<div class="api-signature">

Address.\_\_ne_\_(other: [Address](#class-address) | [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str) → bool

</div>

Address equality is determined by the address of another
`arc4.Address`, `Account` or `str`

#### *property* Address.length *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Returns the (compile-time) length of the array

#### Address.copy

<div class="api-signature">

Address.copy() → Self

</div>

Create a copy of this array

#### Address.to_native

<div class="api-signature">

Address.to_native(element_type: type[_TNativeArrayItem], /) → [FixedArray](/docs/algorand-python/python/latest/api/algopy/algopy/#class-fixedarray)[algopy.arc4._TNativeArrayItem, _TArrayLength]

</div>

Convert to an `algopy.FixedArray` with the specified element type.

Only allowed if the element type is compatible with this arrays element type e.g.
arc4.UInt64 -> UInt64

#### *classmethod* Address.from_log

<div class="api-signature">

Address.from_log(log: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), /) → Self

</div>

Load an ABI type from application logs, checking for the ABI return prefix `0x151f7c75`

#### Address.validate

<div class="api-signature">

Address.validate() → None

</div>

Performs validation to ensure the value is well-formed, errors if it is not

### *class* DynamicBytes

Bases: [`algopy.arc4.DynamicArray`](#class-dynamicarray)[[`algopy.arc4.Byte`](#class-byte)]

A variable sized array of bytes

#### *property* DynamicBytes.native *: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)*

Return the Bytes representation of the address after ARC-4 decoding

#### *property* DynamicBytes.length *: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64)*

Returns the current length of the array

#### DynamicBytes.append

<div class="api-signature">

DynamicBytes.append(item: _TArrayItem, /) → None

</div>

Append an item to this array

#### DynamicBytes.extend

<div class="api-signature">

DynamicBytes.extend(other: Iterable[_TArrayItem], /) → None

</div>

Extend this array with the contents of another array

#### DynamicBytes.pop

<div class="api-signature">

DynamicBytes.pop() → _TArrayItem

</div>

Remove and return the last item of this array

#### DynamicBytes.copy

<div class="api-signature">

DynamicBytes.copy() → Self

</div>

Create a copy of this array

#### DynamicBytes.to_native

<div class="api-signature">

DynamicBytes.to_native(element_type: type[_TNativeArrayItem], /) → [Array](/docs/algorand-python/python/latest/api/algopy/algopy/#class-array)[_TNativeArrayItem]

</div>

Convert to an `algopy.Array` with the specified element type.

Only allowed if the element type is compatible with this arrays element type e.g.
arc4.UInt64 -> UInt64

#### *classmethod* DynamicBytes.from_log

<div class="api-signature">

DynamicBytes.from_log(log: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), /) → Self

</div>

Load an ABI type from application logs, checking for the ABI return prefix `0x151f7c75`

#### DynamicBytes.validate

<div class="api-signature">

DynamicBytes.validate() → None

</div>

Performs validation to ensure the value is well-formed, errors if it is not

### *class* Tuple

<div class="api-signature">

Tuple(items: tuple[Unpack[_TTuple]], /)

</div>

Bases: `algopy.arc4._ABIEncoded`, `tuple`[`typing.Unpack`[`algopy.arc4._TTuple`]]

An ARC-4 ABI tuple, containing other ARC-4 ABI types

### Initialization

Construct an ARC-4 tuple from a native Python tuple

#### *property* Tuple.native *: tuple[Unpack[_TTuple]]*

Convert to a native Python tuple - note that the elements of the tuple
should be considered to be copies of the original elements

#### Tuple.copy

<div class="api-signature">

Tuple.copy() → Self

</div>

Create a copy of this tuple

#### *classmethod* Tuple.from_log

<div class="api-signature">

Tuple.from_log(log: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), /) → Self

</div>

Load an ABI type from application logs, checking for the ABI return prefix `0x151f7c75`

#### Tuple.validate

<div class="api-signature">

Tuple.validate() → None

</div>

Performs validation to ensure the value is well-formed, errors if it is not

#### Tuple.count

<div class="api-signature">

Tuple.count()

</div>

Return number of occurrences of value.

#### Tuple.index

<div class="api-signature">

Tuple.index()

</div>

Return first index of value.

Raises ValueError if the value is not present.

### *class* Struct

Bases: `algopy.arc4._ABIEncoded`

Base class for ARC-4 Struct types

#### *classmethod* Struct.\_\_init_subclass_\_

<div class="api-signature">

Struct.\_\_init_subclass_\_(\*, frozen: bool = False, kw_only: bool = False)

</div>

#### Struct.copy

<div class="api-signature">

Struct.copy() → Self

</div>

Create a copy of this struct

#### *classmethod* Struct.from_log

<div class="api-signature">

Struct.from_log(log: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes), /) → Self

</div>

Load an ABI type from application logs, checking for the ABI return prefix `0x151f7c75`

#### Struct.validate

<div class="api-signature">

Struct.validate() → None

</div>

Performs validation to ensure the value is well-formed, errors if it is not

### *class* ARC4Client

Bases: `typing.Protocol`

Used to provide typed method signatures for ARC-4 contracts

### abi_call

Provides a typesafe way of calling ARC-4 methods via an inner transaction

```python
def abi_call(
    self,
    method: Callable[..., _TABIResult_co] | str,
    /,
    *args: object,
    app_id: algopy.Application | algopy.UInt64 | int = ...,
    on_completion: algopy.OnCompleteAction = ...,
    approval_program: algopy.Bytes | bytes | tuple[algopy.Bytes, ...] = ...,
    clear_state_program: algopy.Bytes | bytes | tuple[algopy.Bytes, ...] = ...,
    global_num_uint: UInt64 | int = ...,
    global_num_bytes: UInt64 | int = ...,
    local_num_uint: UInt64 | int = ...,
    local_num_bytes: UInt64 | int = ...,
    extra_program_pages: UInt64 | int = ...,
    fee: algopy.UInt64 | int = 0,
    sender: algopy.Account | str = ...,
    note: algopy.Bytes | algopy.String | bytes | str = ...,
    rekey_to: algopy.Account | str = ...,
) -> tuple[_TABIResult_co, algopy.itxn.ApplicationCallInnerTransaction]: ...
```

PARAMETERS:

- **method:** The name, method selector or Algorand Python method to call
- **app_id:** Application to call, if 0 or not specified will create a new application
- **on_completion:** OnCompleteAction value for the transaction. If not specified will be inferred from Algorand Python method where possible
- **approval_program:** When creating or updating an application, the approval program
- **clear_state_program:** When creating or updating an application, the clear state program
- **global_num_uint:** When creating an application the number of global uints
- **global_num_bytes:** When creating an application the number of global bytes
- **local_num_uint:** When creating an application the number of local uints
- **local_num_bytes:** When creating an application the number of local bytes
- **extra_program_pages:** When creating an application the The number of extra program pages
- **fee:** The fee to pay for the transaction, defaults to 0
- **sender:** The sender address for the transaction
- **note:** Note to include with the transaction
- **rekey_to:** Account to rekey to

RETURNS:
If `method` references an Algorand Contract / Client or the function is indexed with a return type,
then the result is a tuple containing the ABI result and the inner transaction of the call.

If no return type is specified, or the method does not have a return value then the result
is the inner transaction of the call.

Examples:

```
# can reference another algopy contract method
result, txn = abi_call(HelloWorldContract.hello, arc4.String("World"), app=...)
assert result == "Hello, World"

# can reference a method selector
result, txn = abi_call[arc4.String](/docs/algorand-python/python/latest/api/algopy/algopy.arc4/"hello(string/)string", arc4.String("Algo"), app=...)
assert result == "Hello, Algo"

# can reference a method name, the method selector is inferred from arguments and return type
result, txn = abi_call[arc4.String]("hello", "There", app=...)
assert result == "Hello, There"

# calling a method without a return value
txn = abi_call(HelloWorldContract.no_return, arc4.String("World"), app=...)
```

### arc4_create

<div class="api-signature">

arc4_create(method: Callable[algopy.arc4._P, _TABIResult_co], /, \*args: object, compiled: [CompiledContract](/docs/algorand-python/python/latest/api/algopy/algopy/#class-compiledcontract) = ..., on_completion: [OnCompleteAction](/docs/algorand-python/python/latest/api/algopy/algopy/#class-oncompleteaction) = ..., fee: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = 0, sender: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., note: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | bytes | str = ..., rekey_to: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ...) → tuple[algopy.arc4._TABIResult_co, [ApplicationCallInnerTransaction](/docs/algorand-python/python/latest/api/algopy/algopyitxn/#class-applicationcallinnertransaction)]

</div>

Provides a typesafe and convenient way of creating an ARC4Contract via an inner transaction

* **Parameters:**
  * **method** – An ARC-4 create method (ABI or bare), or an ARC4Contract with a single create method
  * **args** – ABI args for chosen method
  * **compiled** – If supplied will be used to specify transaction parameters required for creation,
    can be omitted if template variables are not used
  * **on_completion** – OnCompleteAction value for the transaction
    If not specified will be inferred from Algorand Python method where possible
  * **fee** – The fee to pay for the transaction, defaults to 0
  * **sender** – The sender address for the transaction
  * **note** – Note to include with the transaction
  * **rekey_to** – Account to rekey to

### arc4_update

<div class="api-signature">

arc4_update(method: Callable[algopy.arc4._P, _TABIResult_co], /, \*args: object, app_id: [Application](/docs/algorand-python/python/latest/api/algopy/algopy/#class-application) | [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int, compiled: [CompiledContract](/docs/algorand-python/python/latest/api/algopy/algopy/#class-compiledcontract) = ..., fee: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = 0, sender: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., note: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | bytes | str = ..., rekey_to: [Account](/docs/algorand-python/python/latest/api/algopy/algopy/#class-account) | str = ..., reject_version: [UInt64](/docs/algorand-python/python/latest/api/algopy/algopy/#class-uint64) | int = ...) → tuple[algopy.arc4._TABIResult_co, [ApplicationCallInnerTransaction](/docs/algorand-python/python/latest/api/algopy/algopyitxn/#class-applicationcallinnertransaction)]

</div>

Provides a typesafe and convenient way of updating an ARC4Contract via an inner transaction

* **Parameters:**
  * **method** – An ARC-4 update method (ABI or bare), or an ARC4Contract with a single update method
  * **args** – ABI args for chosen method
  * **app_id** – Application to update
  * **compiled** – If supplied will be used to specify transaction parameters required for updating,
    can be omitted if template variables are not used
  * **fee** – The fee to pay for the transaction, defaults to 0
  * **sender** – The sender address for the transaction
  * **note** – Note to include with the transaction
  * **rekey_to** – Account to rekey to

### emit

<div class="api-signature">

emit(event: str | [Struct](#class-struct) | [Struct](/docs/algorand-python/python/latest/api/algopy/algopy/#class-struct), /, \*args: object) → None

</div>

Emit an ARC-28 event for the provided event signature or name, and provided args.

* **Parameters:**
  * **event** – Either an ARC-4 Struct, a native Struct, an event name, or event signature.
    * If event is an ARC-4 Struct, the event signature will be determined from the Struct name and fields
    * If event is a native Struct, its fields will be automatically converted to their ARC-4 equivalents
    * If event is a signature, then the following args will be typed checked to ensure they match.
    * If event is just a name, the event signature will be inferred from the name and following arguments
  * **args** – When event is a signature or name, args will be used as the event data. They will all be encoded as single ARC-4 Tuple

Example:

```
from algopy import ARC4Contract, arc4


class Swapped(arc4.Struct):
    a: arc4.UInt64
    b: arc4.UInt64


class EventEmitter(ARC4Contract):
    @arc4.abimethod
    def emit_swapped(self, a: arc4.UInt64, b: arc4.UInt64) -> None:
        arc4.emit(Swapped(b, a))
        arc4.emit("Swapped(uint64,uint64)", b, a)
        arc4.emit("Swapped", b, a)
```

### encode

<div class="api-signature">

encode(value: object, /) → [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes)

</div>

Encode a value to ARC-4 bytes.

When given a native value, performs ARC-4 encoding.
When given an already ARC-4 encoded value, reinterprets the underlying bytes.

### decode

<div class="api-signature">

decode(typ: type[_TDecode], value: [Bytes](/docs/algorand-python/python/latest/api/algopy/algopy/#class-bytes) | bytes, /, \*, validate: Literal[True, False] = True) → _TDecode

</div>

Decode ARC-4 encoded bytes to a value of the specified type.

* **Parameters:**
  * **typ** – The target type to decode into.
  * **value** – The ARC-4 encoded bytes to decode.
  * **validate** – If True (default), validates the encoding of `value` bytes.


</div>