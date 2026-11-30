---
title: "algopy"
---

<div class="api-ref">

## Submodules

* [`algopy.op`](/docs/algorand-python/python/latest/api/algopy/algopyop/)
* [`algopy.gtxn`](/docs/algorand-python/python/latest/api/algopy/algopygtxn/)
* [`algopy.itxn`](/docs/algorand-python/python/latest/api/algopy/algopyitxn/)
* [`algopy.arc4`](/docs/algorand-python/python/latest/api/algopy/algopyarc4/)

## Package Contents

### Classes

| Name | Description |
|------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| [`UInt64`](#class-uint64)                           | A 64-bit unsigned integer, one of the primary data types on the AVM                                                                                                                                                                                   |
| [`Bytes`](#class-bytes)                             | A byte sequence, with a maximum length of 4096 bytes, one of the primary data types on the AVM                                                                                                                                                        |
| [`BytesBacked`](#class-bytesbacked)                 | Abstract class for all types that can be used as arguments to intrinsics taking bytes                                                                                                                                                                 |
| [`FixedBytes`](#class-fixedbytes)                   | A statically-sized byte sequence, where the length is known at compile time.                                                                                                                                                                          |
| [`String`](#class-string)                           | A UTF-8 encoded string.                                                                                                                                                                                                                               |
| [`BigUInt`](#class-biguint)                         | A variable length (max 512-bit) unsigned integer                                                                                                                                                                                                      |
| [`OnCompleteAction`](#class-oncompleteaction)       | On Completion actions available in an application call transaction                                                                                                                                                                                    |
| [`TransactionType`](#class-transactiontype)         | The different transaction types available in a transaction                                                                                                                                                                                            |
| [`Account`](#class-account)                         | An Account on the Algorand network.                                                                                                                                                                                                                   |
| [`Asset`](#class-asset)                             | An Asset on the Algorand network.                                                                                                                                                                                                                     |
| [`Application`](#class-application)                 | An Application on the Algorand network.                                                                                                                                                                                                               |
| [`Box`](#class-box)                                 | Box abstracts the reading and writing of a single value to a single box.<br/>The box size will be reconfigured dynamically to fit the size of the value being assigned to<br/>it.                                                                     |
| [`BoxRef`](#class-boxref)                           | BoxRef abstracts the reading and writing of boxes containing raw binary data. The size is<br/>configured manually, and can be set to values larger than what the AVM can handle in a single<br/>value.                                                |
| [`BoxMap`](#class-boxmap)                           | BoxMap abstracts the reading and writing of a set of boxes using a common key and content type.<br/>Each composite key (prefix + key) still needs to be made available to the application via the<br/>`boxes` property of the Transaction.            |
| [`CompiledContract`](#class-compiledcontract)       | Provides compiled programs and state allocation values for a Contract.<br/>Create by calling [`compile_contract`](#compile_contract).                                                                                                          |
| [`CompiledLogicSig`](#class-compiledlogicsig)       | Provides account for a Logic Signature.<br/>Create by calling [`compile_logicsig`](#compile_logicsig).                                                                                                                                         |
| [`StateTotals`](#class-statetotals)                 | Options class to manually define the total amount of global and local state contract will use,<br/>used by [`Contract.__init_subclass__`](#class-contract).                                                                                          |
| [`Contract`](#class-contract)                       | Base class for an Algorand Smart Contract                                                                                                                                                                                                             |
| [`ImmutableFixedArray`](#class-immutablefixedarray) | An immutable fixed length Array of the specified type and length                                                                                                                                                                                      |
| [`FixedArray`](#class-fixedarray)                   | A fixed length Array of the specified type and length                                                                                                                                                                                                 |
| [`ImmutableArray`](#class-immutablearray)           | An immutable array that supports fixed and dynamically sized immutable elements.<br/>Modifications are done by returning a new copy of the array with the modifications applied.                                                                      |
| [`ReferenceArray`](#class-referencearray)           | A mutable array that supports fixed sized immutable elements. All references to this array<br/>will see any updates made to it.                                                                                                                       |
| [`Array`](#class-array)                             | A dynamically sized Array of the specified type                                                                                                                                                                                                       |
| [`Struct`](#class-struct)                           | Base class for Struct types                                                                                                                                                                                                                           |
| [`LocalState`](#class-localstate)                   | Local state associated with the application and an account                                                                                                                                                                                            |
| [`GlobalState`](#class-globalstate)                 | Global state associated with the application, the key will be the name of the member, this<br/>is assigned to                                                                                                                                         |
| [`GlobalMap`](#class-globalmap)                     | GlobalMap abstracts the reading and writing of a set of global state values using a<br/>common key and content type.<br/>Adequate space must be allocated for the application on creation (see algopy.StateTotals).                                   |
| [`LocalMap`](#class-localmap)                       | LocalMap abstracts the reading and writing of a set of local state values using a<br/>common key and content type, associated with a specific account.<br/>Adequate space must be allocated for the application on creation (see algopy.StateTotals). |
| [`urange`](#class-urange)                           | Produces a sequence of UInt64 from start (inclusive) to stop (exclusive) by step.                                                                                                                                                                     |
| [`uenumerate`](#class-uenumerate)                   | Yields pairs containing a count (from zero) and a value yielded by the iterable argument.                                                                                                                                                             |
| [`OpUpFeeSource`](#class-opupfeesource)             | Defines the source of fees for the OpUp utility.                                                                                                                                                                                                      |
| [`LogicSig`](#class-logicsig)                       | A logic signature                                                                                                                                                                                                                                     |

### Functions

| Name | Description |
|--------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------|
| [`compile_contract`](#compile_contract)   | Returns the compiled data for the specified contract                                                                             |
| [`compile_logicsig`](#compile_logicsig)   | Returns the Account for the specified logic signature                                                                            |
| [`subroutine`](#subroutine)               | Decorator to indicate functions or methods that can be called by a Smart Contract                                                |
| [`zero_bytes`](#zero_bytes)               | Initializes a new value of the specified type, based on it’s zero bytes representation.                                          |
| [`ensure_budget`](#ensure_budget)         | Ensure the available op code budget is greater than or equal to required_budget                                                  |
| [`log`](#log)                             | Concatenates and logs supplied args as a single bytes value.                                                                     |
| [`size_of`](#size_of)                     | Returns the number of bytes required to store a statically sized type,<br/>given as a type object or an expression of that type. |
| [`logged_assert`](#logged_assert)         | Asserts that a condition is true, logging a formatted error message before failing<br/>if the condition is false.                |
| [`logged_err`](#logged_err)               | Logs a formatted error message and immediately fails the transaction.                                                            |
| [`logicsig`](#logicsig)                   | Decorator to indicate a function is a logic signature                                                                            |

### Data

| Name | Description |
|----------------------------------------|-----------------------------------------------------------------------------------------------|
| [`TemplateVar`](#templatevar)   | Template variables can be used to represent a placeholder for a deploy-time provided value.   |

### API

### *class* UInt64

<div class="api-signature">

UInt64(value: int = 0, /)

</div>

A 64-bit unsigned integer, one of the primary data types on the AVM

### Initialization

A UInt64 can be initialized with a Python int literal, or an int variable
declared at the module level

#### UInt64.\_\_eq_\_

<div class="api-signature">

UInt64.\_\_eq_\_(other: [UInt64](#class-uint64) | int) → bool

</div>

A UInt64 can use the `==` operator with another UInt64 or int

#### UInt64.\_\_ne_\_

<div class="api-signature">

UInt64.\_\_ne_\_(other: [UInt64](#class-uint64) | int) → bool

</div>

A UInt64 can use the `!=` operator with another UInt64 or int

#### UInt64.\_\_le_\_

<div class="api-signature">

UInt64.\_\_le_\_(other: [UInt64](#class-uint64) | int) → bool

</div>

A UInt64 can use the `<=` operator with another UInt64 or int

#### UInt64.\_\_lt_\_

<div class="api-signature">

UInt64.\_\_lt_\_(other: [UInt64](#class-uint64) | int) → bool

</div>

A UInt64 can use the `<` operator with another UInt64 or int

#### UInt64.\_\_ge_\_

<div class="api-signature">

UInt64.\_\_ge_\_(other: [UInt64](#class-uint64) | int) → bool

</div>

A UInt64 can use the `>=` operator with another UInt64 or int

#### UInt64.\_\_gt_\_

<div class="api-signature">

UInt64.\_\_gt_\_(other: [UInt64](#class-uint64) | int) → bool

</div>

A UInt64 can use the `>` operator with another UInt64 or int

#### UInt64.\_\_bool_\_

<div class="api-signature">

UInt64.\_\_bool_\_() → bool

</div>

A UInt64 will evaluate to `False` if zero, and `True` otherwise

#### UInt64.\_\_add_\_

<div class="api-signature">

UInt64.\_\_add_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can be added with another UInt64 or int e.g. `UInt(4) + 2`.

This will error on overflow

#### UInt64.\_\_radd_\_

<div class="api-signature">

UInt64.\_\_radd_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can be added with another UInt64 or int e.g. `4 + UInt64(2)`.

This will error on overflow

#### UInt64.\_\_iadd_\_

<div class="api-signature">

UInt64.\_\_iadd_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can be incremented with another UInt64 or int e.g. `a += UInt(2)`.

This will error on overflow

#### UInt64.\_\_sub_\_

<div class="api-signature">

UInt64.\_\_sub_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can be subtracted with another UInt64 or int e.g. `UInt(4) - 2`.

This will error on underflow

#### UInt64.\_\_rsub_\_

<div class="api-signature">

UInt64.\_\_rsub_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can be subtracted with another UInt64 or int e.g. `4 - UInt64(2)`.

This will error on underflow

#### UInt64.\_\_isub_\_

<div class="api-signature">

UInt64.\_\_isub_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can be subtracted with another UInt64 or int e.g. `a -= UInt64(2)`.

This will error on underflow

#### UInt64.\_\_mul_\_

<div class="api-signature">

UInt64.\_\_mul_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can be multiplied with another UInt64 or int e.g. `4 + UInt64(2)`.

This will error on overflow

#### UInt64.\_\_rmul_\_

<div class="api-signature">

UInt64.\_\_rmul_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can be multiplied with another UInt64 or int e.g. `UInt64(4) + 2`.

This will error on overflow

#### UInt64.\_\_imul_\_

<div class="api-signature">

UInt64.\_\_imul_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can be multiplied with another UInt64 or int e.g. `a*= UInt64(2)`.

This will error on overflow

#### UInt64.\_\_floordiv_\_

<div class="api-signature">

UInt64.\_\_floordiv_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can be floor divided with another UInt64 or int e.g. `UInt64(4) // 2`.

This will error on divide by zero

#### UInt64.\_\_rfloordiv_\_

<div class="api-signature">

UInt64.\_\_rfloordiv_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can be floor divided with another UInt64 or int e.g. `4 // UInt64(2)`.

This will error on divide by zero

#### UInt64.\_\_ifloordiv_\_

<div class="api-signature">

UInt64.\_\_ifloordiv_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can be floor divided with another UInt64 or int e.g. `a //= UInt64(2)`.

This will error on divide by zero

#### UInt64.\_\_mod_\_

<div class="api-signature">

UInt64.\_\_mod_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can be modded with another UInt64 or int e.g. `UInt64(4) % 2`.

This will error on mod by zero

#### UInt64.\_\_rmod_\_

<div class="api-signature">

UInt64.\_\_rmod_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can be modded with another UInt64 or int e.g. `4 % UInt64(2)`.

This will error on mod by zero

#### UInt64.\_\_imod_\_

<div class="api-signature">

UInt64.\_\_imod_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can be modded with another UInt64 or int e.g. `a %= UInt64(2)`.

This will error on mod by zero

#### UInt64.\_\_pow_\_

<div class="api-signature">

UInt64.\_\_pow_\_(power: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can be raised to the power of another UInt64 or int e.g. `UInt64(4) ** 2`.

This will error on overflow

#### UInt64.\_\_rpow_\_

<div class="api-signature">

UInt64.\_\_rpow_\_(power: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can be raised to the power of another UInt64 or int e.g. `4 ** UInt64(2)`.

This will error on overflow

#### UInt64.\_\_ipow_\_

<div class="api-signature">

UInt64.\_\_ipow_\_(power: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can be raised to the power of another UInt64 or int e.g. `a **= UInt64(2)`.

This will error on overflow

#### UInt64.\_\_lshift_\_

<div class="api-signature">

UInt64.\_\_lshift_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can be left shifted by another UInt64 or int e.g. `UInt64(4) << 2`

#### UInt64.\_\_rlshift_\_

<div class="api-signature">

UInt64.\_\_rlshift_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can be left shifted by another UInt64 or int e.g. `4 << UInt64(2)`

#### UInt64.\_\_ilshift_\_

<div class="api-signature">

UInt64.\_\_ilshift_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can be left shifted by another UInt64 or int e.g. `a <<= UInt64(2)`

#### UInt64.\_\_rshift_\_

<div class="api-signature">

UInt64.\_\_rshift_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can be right shifted by another UInt64 or int e.g. `UInt64(4) >> 2`

#### UInt64.\_\_rrshift_\_

<div class="api-signature">

UInt64.\_\_rrshift_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can be right shifted by another UInt64 or int e.g. `4 >> UInt64(2)`

#### UInt64.\_\_irshift_\_

<div class="api-signature">

UInt64.\_\_irshift_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can be right shifted by another UInt64 or int e.g. `a >>= UInt64(2)`

#### UInt64.\_\_and_\_

<div class="api-signature">

UInt64.\_\_and_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can bitwise and with another UInt64 or int e.g. `UInt64(4) & 2`

#### UInt64.\_\_rand_\_

<div class="api-signature">

UInt64.\_\_rand_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can bitwise and with another UInt64 or int e.g. `4 & UInt64(2)`

#### UInt64.\_\_iand_\_

<div class="api-signature">

UInt64.\_\_iand_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can bitwise and with another UInt64 or int e.g. `a &= UInt64(2)`

#### UInt64.\_\_xor_\_

<div class="api-signature">

UInt64.\_\_xor_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can bitwise xor with another UInt64 or int e.g. `UInt64(4) ^ 2`

#### UInt64.\_\_rxor_\_

<div class="api-signature">

UInt64.\_\_rxor_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can bitwise xor with another UInt64 or int e.g. `4 ^ UInt64(2)`

#### UInt64.\_\_ixor_\_

<div class="api-signature">

UInt64.\_\_ixor_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can bitwise xor with another UInt64 or int e.g. `a ^= UInt64(2)`

#### UInt64.\_\_or_\_

<div class="api-signature">

UInt64.\_\_or_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can bitwise or with another UInt64 or int e.g. `UInt64(4) | 2`

#### UInt64.\_\_ror_\_

<div class="api-signature">

UInt64.\_\_ror_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can bitwise or with another UInt64 or int e.g. `4 | UInt64(2)`

#### UInt64.\_\_ior_\_

<div class="api-signature">

UInt64.\_\_ior_\_(other: [UInt64](#class-uint64) | int) → [UInt64](#class-uint64)

</div>

A UInt64 can bitwise or with another UInt64 or int e.g. `a |= UInt64(2)`

#### UInt64.\_\_invert_\_

<div class="api-signature">

UInt64.\_\_invert_\_() → [UInt64](#class-uint64)

</div>

A UInt64 can be bitwise inverted e.g. `~UInt64(4)`

#### UInt64.\_\_index_\_

<div class="api-signature">

UInt64.\_\_index_\_() → int

</div>

A UInt64 can be used in indexing/slice expressions

#### UInt64.\_\_pos_\_

<div class="api-signature">

UInt64.\_\_pos_\_() → [UInt64](#class-uint64)

</div>

Supports unary + operator. Redundant given the type is unsigned

### *class* Bytes

<div class="api-signature">

Bytes(value: bytes = b'', /)

</div>

Bases: [`BytesBacked`](#class-bytesbacked)

A byte sequence, with a maximum length of 4096 bytes, one of the primary data types on the AVM

### Initialization

Bytes can be initialized with a Python bytes literal, or bytes variable
declared at the module level

#### Bytes.\_\_iadd_\_

<div class="api-signature">

Bytes.\_\_iadd_\_(other: _BytesBase | bytes) → Self

</div>

Concatenate Bytes with another Bytes, bytes, or FixedBytes
e.g. `a += Bytes(b"World")`.

#### Bytes.\_\_and_\_

<div class="api-signature">

Bytes.\_\_and_\_(other: Self | [FixedBytes](#class-fixedbytes) | bytes) → Self

</div>

Bytes can bitwise and with another Bytes, bytes, or FixedBytes e.g. `Bytes(b"FF") & b"0F")`

#### Bytes.\_\_rand_\_

<div class="api-signature">

Bytes.\_\_rand_\_(other: bytes) → Self

</div>

Bytes can bitwise and with another Bytes, bytes, or FixedBytes e.g. `Bytes(b"FF") & b"0F")`

#### Bytes.\_\_iand_\_

<div class="api-signature">

Bytes.\_\_iand_\_(other: Self | [FixedBytes](#class-fixedbytes) | bytes) → Self

</div>

Bytes can bitwise and with another Bytes, bytes, or FixedBytes e.g. `a &= Bytes(b"0F")`

#### Bytes.\_\_xor_\_

<div class="api-signature">

Bytes.\_\_xor_\_(other: Self | [FixedBytes](#class-fixedbytes) | bytes) → Self

</div>

Bytes can bitwise xor with another Bytes, bytes, or FixedBytes e.g. `Bytes(b"FF") ^ b"0F")`

#### Bytes.\_\_rxor_\_

<div class="api-signature">

Bytes.\_\_rxor_\_(other: bytes) → Self

</div>

Bytes can bitwise xor with another Bytes, bytes, or FixedBytes e.g. `Bytes(b"FF") ^ b"0F")`

#### Bytes.\_\_ixor_\_

<div class="api-signature">

Bytes.\_\_ixor_\_(other: Self | [FixedBytes](#class-fixedbytes) | bytes) → Self

</div>

Bytes can bitwise xor with another Bytes, bytes, or FixedBytes e.g. `a ^= Bytes(b"0F")`

#### Bytes.\_\_or_\_

<div class="api-signature">

Bytes.\_\_or_\_(other: Self | [FixedBytes](#class-fixedbytes) | bytes) → Self

</div>

Bytes can bitwise or with another Bytes, bytes, or FixedBytes e.g. `Bytes(b"FF") | b"0F")`

#### Bytes.\_\_ror_\_

<div class="api-signature">

Bytes.\_\_ror_\_(other: bytes) → Self

</div>

Bytes can bitwise or with another Bytes, bytes, or FixedBytes e.g. `Bytes(b"FF") | b"0F")`

#### Bytes.\_\_ior_\_

<div class="api-signature">

Bytes.\_\_ior_\_(other: Self | [FixedBytes](#class-fixedbytes) | bytes) → Self

</div>

Bytes can bitwise or with another Bytes, bytes, or FixedBytes e.g. `a |= Bytes(b"0F")`

#### *classmethod* Bytes.from_base32

<div class="api-signature">

Bytes.from_base32(value: str, /) → Self

</div>

Creates an instance from a base32 encoded string

#### *classmethod* Bytes.from_base64

<div class="api-signature">

Bytes.from_base64(value: str, /) → Self

</div>

Creates an instance from a base64 encoded string

#### *classmethod* Bytes.from_hex

<div class="api-signature">

Bytes.from_hex(value: str, /) → Self

</div>

Creates an instance from a hex/octal encoded string

#### *property* Bytes.length *: [UInt64](#class-uint64)*

Returns the length of the instance

#### Bytes.\_\_bool_\_

<div class="api-signature">

Bytes.\_\_bool_\_() → bool

</div>

Returns `True` if the length is >0

#### Bytes.\_\_add_\_

<div class="api-signature">

Bytes.\_\_add_\_(other: [Bytes](#class-bytes) | [FixedBytes](#class-fixedbytes) | bytes) → [Bytes](#class-bytes)

</div>

Concatenate with another Bytes, bytes, or FixedBytes

#### Bytes.\_\_radd_\_

<div class="api-signature">

Bytes.\_\_radd_\_(other: bytes) → [Bytes](#class-bytes)

</div>

Concatenate with another Bytes, bytes, or FixedBytes

#### Bytes.\_\_contains_\_

<div class="api-signature">

Bytes.\_\_contains_\_(other: [Bytes](#class-bytes) | [FixedBytes](#class-fixedbytes) | bytes) → bool

</div>

Test whether another Bytes, bytes, or FixedBytes is a substring of this one.
Note this is expensive due to a lack of AVM support.

#### Bytes.\_\_invert_\_

<div class="api-signature">

Bytes.\_\_invert_\_() → Self

</div>

Can be bitwise inverted

#### Bytes.\_\_getitem_\_

<div class="api-signature">

Bytes.\_\_getitem_\_(index: [UInt64](#class-uint64) | int | slice[int | [UInt64](#class-uint64) | None, int | [UInt64](#class-uint64) | None, None]) → [Bytes](#class-bytes)

</div>

Returns a Bytes containing a single byte if indexed with UInt64 or int
otherwise the substring of Bytes described by the slice

#### Bytes.\_\_iter_\_

<div class="api-signature">

Bytes.\_\_iter_\_() → Iterator[[Bytes](#class-bytes)]

</div>

Can be iterated, yielding each consecutive byte

#### Bytes.\_\_reversed_\_

<div class="api-signature">

Bytes.\_\_reversed_\_() → Iterator[[Bytes](#class-bytes)]

</div>

Can be iterated in reverse, yield each preceding byte starting at the end

#### Bytes.\_\_eq_\_

<div class="api-signature">

Bytes.\_\_eq_\_(other: [Bytes](#class-bytes) | [FixedBytes](#class-fixedbytes) | bytes) → bool

</div>

Compare with with another Bytes, bytes, or FixedBytes using the `==` operator

#### Bytes.\_\_ne_\_

<div class="api-signature">

Bytes.\_\_ne_\_(other: [Bytes](#class-bytes) | [FixedBytes](#class-fixedbytes) | bytes) → bool

</div>

Compare with with another Bytes, bytes, or FixedBytes using the `!=` operator

### *class* BytesBacked

Bases: `abc.ABC`

Abstract class for all types that can be used as arguments to intrinsics taking bytes

### *class* FixedBytes

<div class="api-signature">

FixedBytes(value: [Bytes](#class-bytes) | bytes = ..., /)

</div>

Bases: `algopy._BytesConvertible`

A statically-sized byte sequence, where the length is known at compile time.

Example:

```python
FixedBytes[typing.Literal[32]]  # A 32-byte fixed-size bytes value
```

### Initialization

FixedBytes can be initialized with a Python bytes literal, or bytes variable declared at the module level.
The length must match the type parameter.

#### FixedBytes.\_\_rand_\_

<div class="api-signature">

FixedBytes.\_\_rand_\_(other: bytes) → [Bytes](#class-bytes)

</div>

FixedBytes can bitwise and with another Bytes, bytes, or FixedBytes e.g. `FixedBytes(b"FF") & b"0F")`

#### FixedBytes.\_\_iand_\_

<div class="api-signature">

FixedBytes.\_\_iand_\_(other: [Bytes](#class-bytes) | Self | bytes) → Self

</div>

FixedBytes can bitwise and with another Bytes, bytes, or FixedBytes of the same length e.g. `a &= FixedBytes(b"0F")`

#### FixedBytes.\_\_rxor_\_

<div class="api-signature">

FixedBytes.\_\_rxor_\_(other: bytes) → [Bytes](#class-bytes)

</div>

FixedBytes can bitwise xor with another FixedBytes, Bytes or bytes e.g. `FixedBytes(b"FF") ^ b"0F")`

#### FixedBytes.\_\_ixor_\_

<div class="api-signature">

FixedBytes.\_\_ixor_\_(other: [Bytes](#class-bytes) | Self | bytes) → Self

</div>

FixedBytes can bitwise xor with another Bytes, bytes, or FixedBytes of the same length e.g. `a ^= FixedBytes(b"0F")`

#### FixedBytes.\_\_ror_\_

<div class="api-signature">

FixedBytes.\_\_ror_\_(other: bytes) → [Bytes](#class-bytes)

</div>

FixedBytes can bitwise or with another Bytes, bytes, or FixedBytes e.g. `FixedBytes(b"FF") | b"0F")`

#### FixedBytes.\_\_ior_\_

<div class="api-signature">

FixedBytes.\_\_ior_\_(other: [Bytes](#class-bytes) | Self | bytes) → Self

</div>

FixedBytes can bitwise or with another Bytes, bytes, or FixedBytes of the same length e.g. `a |= FixedBytes(b"0F")`

#### *classmethod* FixedBytes.from_base32

<div class="api-signature">

FixedBytes.from_base32(value: str, /) → Self

</div>

Creates an instance from a base32 encoded string

#### *classmethod* FixedBytes.from_base64

<div class="api-signature">

FixedBytes.from_base64(value: str, /) → Self

</div>

Creates an instance from a base64 encoded string

#### *classmethod* FixedBytes.from_hex

<div class="api-signature">

FixedBytes.from_hex(value: str, /) → Self

</div>

Creates an instance from a hex/octal encoded string

#### *property* FixedBytes.length *: [UInt64](#class-uint64)*

Returns the length of the instance

#### FixedBytes.\_\_bool_\_

<div class="api-signature">

FixedBytes.\_\_bool_\_() → bool

</div>

Returns `True` if the length is >0

#### FixedBytes.\_\_add_\_

<div class="api-signature">

FixedBytes.\_\_add_\_(other: [Bytes](#class-bytes) | [FixedBytes](#class-fixedbytes) | bytes) → [Bytes](#class-bytes)

</div>

Concatenate with another Bytes, bytes, or FixedBytes

#### FixedBytes.\_\_radd_\_

<div class="api-signature">

FixedBytes.\_\_radd_\_(other: bytes) → [Bytes](#class-bytes)

</div>

Concatenate with another Bytes, bytes, or FixedBytes

#### FixedBytes.\_\_contains_\_

<div class="api-signature">

FixedBytes.\_\_contains_\_(other: [Bytes](#class-bytes) | [FixedBytes](#class-fixedbytes) | bytes) → bool

</div>

Test whether another Bytes, bytes, or FixedBytes is a substring of this one.
Note this is expensive due to a lack of AVM support.

#### FixedBytes.\_\_invert_\_

<div class="api-signature">

FixedBytes.\_\_invert_\_() → Self

</div>

Can be bitwise inverted

#### FixedBytes.\_\_getitem_\_

<div class="api-signature">

FixedBytes.\_\_getitem_\_(index: [UInt64](#class-uint64) | int | slice[int | [UInt64](#class-uint64) | None, int | [UInt64](#class-uint64) | None, None]) → [Bytes](#class-bytes)

</div>

Returns a Bytes containing a single byte if indexed with UInt64 or int
otherwise the substring of Bytes described by the slice

#### FixedBytes.\_\_iter_\_

<div class="api-signature">

FixedBytes.\_\_iter_\_() → Iterator[[Bytes](#class-bytes)]

</div>

Can be iterated, yielding each consecutive byte

#### FixedBytes.\_\_reversed_\_

<div class="api-signature">

FixedBytes.\_\_reversed_\_() → Iterator[[Bytes](#class-bytes)]

</div>

Can be iterated in reverse, yield each preceding byte starting at the end

#### FixedBytes.\_\_eq_\_

<div class="api-signature">

FixedBytes.\_\_eq_\_(other: [Bytes](#class-bytes) | [FixedBytes](#class-fixedbytes) | bytes) → bool

</div>

Compare with with another Bytes, bytes, or FixedBytes using the `==` operator

#### FixedBytes.\_\_ne_\_

<div class="api-signature">

FixedBytes.\_\_ne_\_(other: [Bytes](#class-bytes) | [FixedBytes](#class-fixedbytes) | bytes) → bool

</div>

Compare with with another Bytes, bytes, or FixedBytes using the `!=` operator

#### FixedBytes.validate

<div class="api-signature">

FixedBytes.validate() → None

</div>

Performs validation to ensure the value is well-formed, errors if it is not

#### *classmethod* FixedBytes.from_bytes

<div class="api-signature">

FixedBytes.from_bytes(value: [FixedBytes](#class-fixedbytes) | [Bytes](#class-bytes) | bytes, /) → Self

</div>

Construct an instance from the underlying bytes (no validation)

#### *property* FixedBytes.bytes *: [Bytes](#class-bytes)*

Get the underlying Bytes

### *class* String

<div class="api-signature">

String(value: str = '', /)

</div>

Bases: `algopy._BytesConvertible`, `collections.abc.Container`[[`algopy.String`](#class-string)]

A UTF-8 encoded string.

In comparison to `arc4.String`, this type does not store the array length prefix, since that
information is always available through the `len` AVM op. This makes it more efficient to
operate on when doing operations such as concatenation.

Note that due to the lack of UTF-8 support in the AVM, indexing and length operations are not
currently supported.

### Initialization

A String can be initialized with a Python `str` literal, or a `str` variable
declared at the module level

#### String.\_\_add_\_

<div class="api-signature">

String.\_\_add_\_(other: [String](#class-string) | str) → [String](#class-string)

</div>

Concatenate `String` with another `String` or `str` literal
e.g. `String("Hello ") + "World"`.

#### String.\_\_radd_\_

<div class="api-signature">

String.\_\_radd_\_(other: [String](#class-string) | str) → [String](#class-string)

</div>

Concatenate String with another `String` or `str` literal
e.g. `"Hello " + String("World")`.

#### String.\_\_iadd_\_

<div class="api-signature">

String.\_\_iadd_\_(other: [String](#class-string) | str) → [String](#class-string)

</div>

Concatenate `String` with another `String` or `str` literal
e.g. `a = String("Hello"); a += "World"`.

#### String.\_\_bool_\_

<div class="api-signature">

String.\_\_bool_\_() → bool

</div>

Returns `True` if the string is not empty

#### String.\_\_eq_\_

<div class="api-signature">

String.\_\_eq_\_(other: [String](#class-string) | str) → bool

</div>

Supports using the `==` operator with another `String` or literal `str`

#### String.\_\_ne_\_

<div class="api-signature">

String.\_\_ne_\_(other: [String](#class-string) | str) → bool

</div>

Supports using the `!=` operator with another `String` or literal `str`

#### String.\_\_contains_\_

<div class="api-signature">

String.\_\_contains_\_(other: [String](#class-string) | str) → bool

</div>

Test whether another string is a substring of this one.
Note this is expensive due to a lack of AVM support.

#### String.startswith

<div class="api-signature">

String.startswith(prefix: [String](#class-string) | str) → bool

</div>

Check if this string starts with another string.

The behaviour should mirror `str.startswith`, for example, if `prefix` is the empty string,
the result will always be `True`.

Only a single argument is currently supported.

#### String.endswith

<div class="api-signature">

String.endswith(suffix: [String](#class-string) | str) → bool

</div>

Check if this string ends with another string.

The behaviour should mirror `str.endswith`, for example, if `suffix` is the empty string,
the result will always be `True`.

Only a single argument is currently supported.

#### String.join

<div class="api-signature">

String.join(others: tuple[[String](#class-string) | str, ...], /) → [String](#class-string)

</div>

Join a sequence of Strings with a common separator.

The behaviour should mirror `str.join`.

#### *classmethod* String.from_bytes

<div class="api-signature">

String.from_bytes(value: [FixedBytes](#class-fixedbytes) | [Bytes](#class-bytes) | bytes, /) → Self

</div>

Construct an instance from the underlying bytes (no validation)

#### *property* String.bytes *: [Bytes](#class-bytes)*

Get the underlying Bytes

### *class* BigUInt

<div class="api-signature">

BigUInt(value: [UInt64](#class-uint64) | int = 0, /)

</div>

Bases: `algopy._BytesConvertible`

A variable length (max 512-bit) unsigned integer

### Initialization

A BigUInt can be initialized with a UInt64, a Python int literal, or an int variable
declared at the module level

#### BigUInt.\_\_eq_\_

<div class="api-signature">

BigUInt.\_\_eq_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → bool

</div>

A BigUInt can use the `==` operator with another BigUInt, UInt64 or int

#### BigUInt.\_\_ne_\_

<div class="api-signature">

BigUInt.\_\_ne_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → bool

</div>

A BigUInt can use the `!=` operator with another BigUInt, UInt64 or int

#### BigUInt.\_\_le_\_

<div class="api-signature">

BigUInt.\_\_le_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → bool

</div>

A BigUInt can use the `<=` operator with another BigUInt, UInt64 or int

#### BigUInt.\_\_lt_\_

<div class="api-signature">

BigUInt.\_\_lt_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → bool

</div>

A BigUInt can use the `<` operator with another BigUInt, UInt64 or int

#### BigUInt.\_\_ge_\_

<div class="api-signature">

BigUInt.\_\_ge_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → bool

</div>

A BigUInt can use the `>=` operator with another BigUInt, UInt64 or int

#### BigUInt.\_\_gt_\_

<div class="api-signature">

BigUInt.\_\_gt_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → bool

</div>

A BigUInt can use the `>` operator with another BigUInt, UInt64 or int

#### BigUInt.\_\_bool_\_

<div class="api-signature">

BigUInt.\_\_bool_\_() → bool

</div>

A BigUInt will evaluate to `False` if zero, and `True` otherwise

#### BigUInt.\_\_add_\_

<div class="api-signature">

BigUInt.\_\_add_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → [BigUInt](#class-biguint)

</div>

A BigUInt can be added with another BigUInt, UInt64 or int e.g. `BigUInt(4) + 2`.

#### BigUInt.\_\_radd_\_

<div class="api-signature">

BigUInt.\_\_radd_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → [BigUInt](#class-biguint)

</div>

A BigUInt can be added with another BigUInt, UInt64 or int e.g. `4 + BigUInt(2)`.

#### BigUInt.\_\_iadd_\_

<div class="api-signature">

BigUInt.\_\_iadd_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → [BigUInt](#class-biguint)

</div>

A BigUInt can be incremented with another BigUInt, UInt64 or int e.g. `a += BigUInt(2)`.

#### BigUInt.\_\_sub_\_

<div class="api-signature">

BigUInt.\_\_sub_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → [BigUInt](#class-biguint)

</div>

A BigUInt can be subtracted with another BigUInt, UInt64 or int e.g. `BigUInt(4) - 2`.

This will error on underflow

#### BigUInt.\_\_rsub_\_

<div class="api-signature">

BigUInt.\_\_rsub_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → [BigUInt](#class-biguint)

</div>

A BigUInt can be subtracted with another BigUInt, UInt64 or int e.g. `4 - BigUInt(2)`.

This will error on underflow

#### BigUInt.\_\_isub_\_

<div class="api-signature">

BigUInt.\_\_isub_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → [BigUInt](#class-biguint)

</div>

A BigUInt can be subtracted with another BigUInt, UInt64 or int e.g. `a -= BigUInt(2)`.

This will error on underflow

#### BigUInt.\_\_mul_\_

<div class="api-signature">

BigUInt.\_\_mul_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → [BigUInt](#class-biguint)

</div>

A BigUInt can be multiplied with another BigUInt, UInt64 or int e.g. `4 + BigUInt(2)`.

#### BigUInt.\_\_rmul_\_

<div class="api-signature">

BigUInt.\_\_rmul_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → [BigUInt](#class-biguint)

</div>

A BigUInt can be multiplied with another BigUInt, UInt64 or int e.g. `BigUInt(4) + 2`.

#### BigUInt.\_\_imul_\_

<div class="api-signature">

BigUInt.\_\_imul_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → [BigUInt](#class-biguint)

</div>

A BigUInt can be multiplied with another BigUInt, UInt64 or int e.g. `a*= BigUInt(2)`.

#### BigUInt.\_\_floordiv_\_

<div class="api-signature">

BigUInt.\_\_floordiv_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → [BigUInt](#class-biguint)

</div>

A BigUInt can be floor divided with another BigUInt, UInt64 or int e.g. `BigUInt(4) // 2`.

This will error on divide by zero

#### BigUInt.\_\_rfloordiv_\_

<div class="api-signature">

BigUInt.\_\_rfloordiv_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → [BigUInt](#class-biguint)

</div>

A BigUInt can be floor divided with another BigUInt, UInt64 or int e.g. `4 // BigUInt(2)`.

This will error on divide by zero

#### BigUInt.\_\_ifloordiv_\_

<div class="api-signature">

BigUInt.\_\_ifloordiv_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → [BigUInt](#class-biguint)

</div>

A BigUInt can be floor divided with another BigUInt, UInt64 or int e.g. `a //= BigUInt(2)`.

This will error on divide by zero

#### BigUInt.\_\_mod_\_

<div class="api-signature">

BigUInt.\_\_mod_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → [BigUInt](#class-biguint)

</div>

A BigUInt can be modded with another BigUInt, UInt64 or int e.g. `BigUInt(4) % 2`.

This will error on mod by zero

#### BigUInt.\_\_rmod_\_

<div class="api-signature">

BigUInt.\_\_rmod_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → [BigUInt](#class-biguint)

</div>

A BigUInt can be modded with another BigUInt, UInt64 or int e.g. `4 % BigUInt(2)`.

This will error on mod by zero

#### BigUInt.\_\_imod_\_

<div class="api-signature">

BigUInt.\_\_imod_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → [BigUInt](#class-biguint)

</div>

A BigUInt can be modded with another BigUInt, UInt64 or int e.g. `a %= BigUInt(2)`.

This will error on mod by zero

#### BigUInt.\_\_and_\_

<div class="api-signature">

BigUInt.\_\_and_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → [BigUInt](#class-biguint)

</div>

A BigUInt can bitwise and with another BigUInt, UInt64 or int e.g. `BigUInt(4) & 2`

#### BigUInt.\_\_rand_\_

<div class="api-signature">

BigUInt.\_\_rand_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → [BigUInt](#class-biguint)

</div>

A BigUInt can bitwise and with another BigUInt, UInt64 or int e.g. `4 & BigUInt(2)`

#### BigUInt.\_\_iand_\_

<div class="api-signature">

BigUInt.\_\_iand_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → [BigUInt](#class-biguint)

</div>

A BigUInt can bitwise and with another BigUInt, UInt64 or int e.g. `a &= BigUInt(2)`

#### BigUInt.\_\_xor_\_

<div class="api-signature">

BigUInt.\_\_xor_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → [BigUInt](#class-biguint)

</div>

A BigUInt can bitwise xor with another BigUInt, UInt64 or int e.g. `BigUInt(4) ^ 2`

#### BigUInt.\_\_rxor_\_

<div class="api-signature">

BigUInt.\_\_rxor_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → [BigUInt](#class-biguint)

</div>

A BigUInt can bitwise xor with another BigUInt, UInt64 or int e.g. `4 ^ BigUInt(2)`

#### BigUInt.\_\_ixor_\_

<div class="api-signature">

BigUInt.\_\_ixor_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → [BigUInt](#class-biguint)

</div>

A BigUInt can bitwise xor with another BigUInt, UInt64 or int e.g. `a ^= BigUInt(2)`

#### BigUInt.\_\_or_\_

<div class="api-signature">

BigUInt.\_\_or_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → [BigUInt](#class-biguint)

</div>

A BigUInt can bitwise or with another BigUInt, UInt64 or int e.g. `BigUInt(4) | 2`

#### BigUInt.\_\_ror_\_

<div class="api-signature">

BigUInt.\_\_ror_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → [BigUInt](#class-biguint)

</div>

A BigUInt can bitwise or with another BigUInt, UInt64 or int e.g. `4 | BigUInt(2)`

#### BigUInt.\_\_ior_\_

<div class="api-signature">

BigUInt.\_\_ior_\_(other: [BigUInt](#class-biguint) | [UInt64](#class-uint64) | int) → [BigUInt](#class-biguint)

</div>

A BigUInt can bitwise or with another BigUInt, UInt64 or int e.g. `a |= BigUInt(2)`

#### BigUInt.\_\_pos_\_

<div class="api-signature">

BigUInt.\_\_pos_\_() → [BigUInt](#class-biguint)

</div>

Supports unary + operator. Redundant given the type is unsigned

#### *classmethod* BigUInt.from_bytes

<div class="api-signature">

BigUInt.from_bytes(value: [FixedBytes](#class-fixedbytes) | [Bytes](#class-bytes) | bytes, /) → Self

</div>

Construct an instance from the underlying bytes (no validation)

#### *property* BigUInt.bytes *: [Bytes](#class-bytes)*

Get the underlying Bytes

### *class* OnCompleteAction

<div class="api-signature">

OnCompleteAction(value: int = 0, /)

</div>

Bases: [`algopy.UInt64`](#class-uint64)

On Completion actions available in an application call transaction

### Initialization

A UInt64 can be initialized with a Python int literal, or an int variable
declared at the module level

#### OnCompleteAction.NoOp *: [OnCompleteAction](#class-oncompleteaction)*

NoOP indicates that no additional action is performed when the transaction completes

#### OnCompleteAction.OptIn *: [OnCompleteAction](#class-oncompleteaction)*

OptIn indicates that an application transaction will allocate some
LocalState for the application in the sender’s account

#### OnCompleteAction.CloseOut *: [OnCompleteAction](#class-oncompleteaction)*

CloseOut indicates that an application transaction will deallocate
some LocalState for the application from the user’s account

#### OnCompleteAction.ClearState *: [OnCompleteAction](#class-oncompleteaction)*

ClearState is similar to CloseOut, but may never fail. This
allows users to reclaim their minimum balance from an application
they no longer wish to opt in to.

#### OnCompleteAction.UpdateApplication *: [OnCompleteAction](#class-oncompleteaction)*

UpdateApplication indicates that an application transaction will
update the ApprovalProgram and ClearStateProgram for the application

#### OnCompleteAction.DeleteApplication *: [OnCompleteAction](#class-oncompleteaction)*

DeleteApplication indicates that an application transaction will
delete the AppParams for the application from the creator’s balance
record

### *class* TransactionType

<div class="api-signature">

TransactionType(value: int = 0, /)

</div>

Bases: [`algopy.UInt64`](#class-uint64)

The different transaction types available in a transaction

### Initialization

A UInt64 can be initialized with a Python int literal, or an int variable
declared at the module level

#### TransactionType.Payment *: [TransactionType](#class-transactiontype)*

A Payment transaction

#### TransactionType.KeyRegistration *: [TransactionType](#class-transactiontype)*

A Key Registration transaction

#### TransactionType.AssetConfig *: [TransactionType](#class-transactiontype)*

An Asset Config transaction

#### TransactionType.AssetTransfer *: [TransactionType](#class-transactiontype)*

An Asset Transfer transaction

#### TransactionType.AssetFreeze *: [TransactionType](#class-transactiontype)*

An Asset Freeze transaction

#### TransactionType.ApplicationCall *: [TransactionType](#class-transactiontype)*

An Application Call transaction

### *class* Account

<div class="api-signature">

Account(value: str | [Bytes](#class-bytes) = ..., /)

</div>

Bases: `algopy._BytesConvertible`

An Account on the Algorand network.

Note: must be an available resource to access properties other than `bytes`

### Initialization

If `value` is a string, it should be a 58 character base32 string,
ie a base32 string-encoded 32 bytes public key + 4 bytes checksum.
If `value` is a Bytes, it’s length checked to be 32 bytes - to avoid this
check, use `Address.from_bytes(...)` instead.
Defaults to the zero-address.

#### Account.\_\_eq_\_

<div class="api-signature">

Account.\_\_eq_\_(other: [Account](#class-account) | str) → bool

</div>

Account equality is determined by the address of another `Account` or `str`

#### Account.\_\_ne_\_

<div class="api-signature">

Account.\_\_ne_\_(other: [Account](#class-account) | str) → bool

</div>

Account equality is determined by the address of another `Account` or `str`

#### Account.\_\_bool_\_

<div class="api-signature">

Account.\_\_bool_\_() → bool

</div>

Returns `True` if not equal to the zero-address

#### *property* Account.balance *: [UInt64](#class-uint64)*

Account balance in microalgos

:::note
Account must be an available resource
:::

#### *property* Account.min_balance *: [UInt64](#class-uint64)*

Minimum required balance for account, in microalgos

:::note
Account must be an available resource
:::

#### *property* Account.auth_address *: [Account](#class-account)*

Address the account is rekeyed to

:::note
Account must be an available resource
:::

#### *property* Account.total_num_uint *: [UInt64](#class-uint64)*

The total number of uint64 values allocated by this account in Global and Local States.

:::note
Account must be an available resource
:::

#### *property* Account.total_num_byte_slice *: [UInt64](#class-uint64)*

The total number of byte array values allocated by this account in Global and Local States.

:::note
Account must be an available resource
:::

#### *property* Account.total_extra_app_pages *: [UInt64](#class-uint64)*

The number of extra app code pages used by this account.

:::note
Account must be an available resource
:::

#### *property* Account.total_apps_created *: [UInt64](#class-uint64)*

The number of existing apps created by this account.

:::note
Account must be an available resource
:::

#### *property* Account.total_apps_opted_in *: [UInt64](#class-uint64)*

The number of apps this account is opted into.

:::note
Account must be an available resource
:::

#### *property* Account.total_assets_created *: [UInt64](#class-uint64)*

The number of existing ASAs created by this account.

:::note
Account must be an available resource
:::

#### *property* Account.total_assets *: [UInt64](#class-uint64)*

The numbers of ASAs held by this account (including ASAs this account created).

:::note
Account must be an available resource
:::

#### *property* Account.total_boxes *: [UInt64](#class-uint64)*

The number of existing boxes created by this account’s app.

:::note
Account must be an available resource
:::

#### *property* Account.total_box_bytes *: [UInt64](#class-uint64)*

The total number of bytes used by this account’s app’s box keys and values.

:::note
Account must be an available resource
:::

#### Account.is_opted_in

<div class="api-signature">

Account.is_opted_in(asset_or_app: [Asset](#class-asset) | [Application](#class-application), /) → bool

</div>

Returns true if this account is opted in to the specified Asset or Application.

:::note
Account and Asset/Application must be an available resource
:::

#### Account.validate

<div class="api-signature">

Account.validate() → None

</div>

Performs validation to ensure the value is well-formed, errors if it is not

#### *classmethod* Account.from_bytes

<div class="api-signature">

Account.from_bytes(value: [FixedBytes](#class-fixedbytes) | [Bytes](#class-bytes) | bytes, /) → Self

</div>

Construct an instance from the underlying bytes (no validation)

#### *property* Account.bytes *: [Bytes](#class-bytes)*

Get the underlying Bytes

### *class* Asset

<div class="api-signature">

Asset(asset_id: [UInt64](#class-uint64) | int = 0, /)

</div>

An Asset on the Algorand network.

### Initialization

Initialized with the id of an asset. Defaults to zero (an invalid ID).

#### *property* Asset.id *: [UInt64](#class-uint64)*

Returns the id of the Asset

#### Asset.\_\_eq_\_

<div class="api-signature">

Asset.\_\_eq_\_(other: [Asset](#class-asset)) → bool

</div>

Asset equality is determined by the equality of an Asset’s id

#### Asset.\_\_ne_\_

<div class="api-signature">

Asset.\_\_ne_\_(other: [Asset](#class-asset)) → bool

</div>

Asset equality is determined by the equality of an Asset’s id

#### Asset.\_\_bool_\_

<div class="api-signature">

Asset.\_\_bool_\_() → bool

</div>

Returns `True` if `asset_id` is not `0`

#### *property* Asset.total *: [UInt64](#class-uint64)*

Total number of units of this asset

:::note
Asset must be an available resource
:::

#### *property* Asset.decimals *: [UInt64](#class-uint64)*

See AssetParams.Decimals

:::note
Asset must be an available resource
:::

#### *property* Asset.default_frozen *: bool*

Frozen by default or not

:::note
Asset must be an available resource
:::

#### *property* Asset.unit_name *: [Bytes](#class-bytes)*

Asset unit name

:::note
Asset must be an available resource
:::

#### *property* Asset.name *: [Bytes](#class-bytes)*

Asset name

:::note
Asset must be an available resource
:::

#### *property* Asset.url *: [Bytes](#class-bytes)*

URL with additional info about the asset

:::note
Asset must be an available resource
:::

#### *property* Asset.metadata_hash *: [Bytes](#class-bytes)*

Arbitrary commitment

:::note
Asset must be an available resource
:::

#### *property* Asset.manager *: [Account](#class-account)*

Manager address

:::note
Asset must be an available resource
:::

#### *property* Asset.reserve *: [Account](#class-account)*

Reserve address

:::note
Asset must be an available resource
:::

#### *property* Asset.freeze *: [Account](#class-account)*

Freeze address

:::note
Asset must be an available resource
:::

#### *property* Asset.clawback *: [Account](#class-account)*

Clawback address

:::note
Asset must be an available resource
:::

#### *property* Asset.creator *: [Account](#class-account)*

Creator address

:::note
Asset must be an available resource
:::

#### Asset.balance

<div class="api-signature">

Asset.balance(account: [Account](#class-account), /) → [UInt64](#class-uint64)

</div>

Amount of the asset unit held by this account. Fails if the account has not
opted in to the asset.

:::note
Asset and supplied Account must be an available resource
:::

#### Asset.frozen

<div class="api-signature">

Asset.frozen(account: [Account](#class-account), /) → bool

</div>

Is the asset frozen or not. Fails if the account has not
opted in to the asset.

:::note
Asset and supplied Account must be an available resource
:::

### *class* Application

<div class="api-signature">

Application(application_id: [UInt64](#class-uint64) | int = 0, /)

</div>

An Application on the Algorand network.

### Initialization

Initialized with the id of an application. Defaults to zero (an invalid ID).

#### *property* Application.id *: [UInt64](#class-uint64)*

Returns the id of the application

#### Application.\_\_eq_\_

<div class="api-signature">

Application.\_\_eq_\_(other: [Application](#class-application)) → bool

</div>

Application equality is determined by the equality of an Application’s id

#### Application.\_\_ne_\_

<div class="api-signature">

Application.\_\_ne_\_(other: [Application](#class-application)) → bool

</div>

Application equality is determined by the equality of an Application’s id

#### Application.\_\_bool_\_

<div class="api-signature">

Application.\_\_bool_\_() → bool

</div>

Returns `True` if `application_id` is not `0`

#### *property* Application.approval_program *: [Bytes](#class-bytes)*

Bytecode of Approval Program

:::note
Application must be an available resource
:::

#### *property* Application.clear_state_program *: [Bytes](#class-bytes)*

Bytecode of Clear State Program

:::note
Application must be an available resource
:::

#### *property* Application.global_num_uint *: [UInt64](#class-uint64)*

Number of uint64 values allowed in Global State

:::note
Application must be an available resource
:::

#### *property* Application.global_num_bytes *: [UInt64](#class-uint64)*

Number of byte array values allowed in Global State

:::note
Application must be an available resource
:::

#### *property* Application.local_num_uint *: [UInt64](#class-uint64)*

Number of uint64 values allowed in Local State

:::note
Application must be an available resource
:::

#### *property* Application.local_num_bytes *: [UInt64](#class-uint64)*

Number of byte array values allowed in Local State

:::note
Application must be an available resource
:::

#### *property* Application.extra_program_pages *: [UInt64](#class-uint64)*

Number of Extra Program Pages of code space

:::note
Application must be an available resource
:::

#### *property* Application.creator *: [Account](#class-account)*

Creator address

:::note
Application must be an available resource
:::

#### *property* Application.address *: [Account](#class-account)*

Address for which this application has authority

:::note
Application must be an available resource
:::

#### *property* Application.version *: [UInt64](#class-uint64)*

Version of the app, incremented each time the approval or clear program changes

:::note
Application must be an available resource
:::

### *class* Box

<div class="api-signature">

Box(type_: type[_TValue], /, \*, key: bytes | str | [Bytes](#class-bytes) | [String](#class-string) = ...)

</div>

Bases: `typing.Generic`[`algopy._TValue`]

Box abstracts the reading and writing of a single value to a single box.
The box size will be reconfigured dynamically to fit the size of the value being assigned to
it.

#### Box.\_\_bool_\_

<div class="api-signature">

Box.\_\_bool_\_() → bool

</div>

Returns True if the box exists, regardless of the truthiness of the contents
of the box

#### Box.create

<div class="api-signature">

Box.create(\*, size: [UInt64](#class-uint64) | int = ...) → bool

</div>

Creates the box with the specified size setting all bits to zero.
If size is not specified and the type is a fixed size, then the storage size of the type
will be used.
Fails if the box already exists with a different size.
Fails if the specified size is greater than the max box size (32,768)
Fails if size is omitted and the type is not fixed size.

Returns True if the box was created, False if the box already existed

#### *property* Box.key *: [Bytes](#class-bytes)*

Provides access to the raw storage key

#### *property* Box.value *: _TValue*

Retrieve the contents of the box. Fails if the box has not been created.

#### Box.get

<div class="api-signature">

Box.get(\*, default: _TValue) → _TValue

</div>

Retrieve the contents of the box, or return the default value if the box has not been
created.

* **Parameters:**
  * **default** – The default value to return if the box has not been created

#### Box.maybe

<div class="api-signature">

Box.maybe() → tuple[algopy._TValue, bool]

</div>

Retrieve the contents of the box if it exists, and return a boolean indicating if the box
exists.

#### *property* Box.length *: [UInt64](#class-uint64)*

Get the length of this Box. Fails if the box does not exist

#### *property* Box.ref *: [BoxRef](#class-boxref)*

Provides a BoxRef for this box

#### Box.extract

<div class="api-signature">

Box.extract(start_index: [UInt64](#class-uint64) | int, length: [UInt64](#class-uint64) | int) → [Bytes](#class-bytes)

</div>

Extract a slice of bytes from the box.

Fails if the box does not exist, or if `start_index + length > len(box)`

* **Parameters:**
  * **start_index** – The offset to start extracting bytes from
  * **length** – The number of bytes to extract

#### Box.resize

<div class="api-signature">

Box.resize(new_size: [UInt64](#class-uint64) | int) → None

</div>

Resizes the box the specified `new_size`. Truncating existing data if the new value is
shorter or padding with zero bytes if it is longer.

* **Parameters:**
  * **new_size** – The new size of the box

#### Box.replace

<div class="api-signature">

Box.replace(start_index: [UInt64](#class-uint64) | int, value: [Bytes](#class-bytes) | bytes) → None

</div>

Write `value` to the box starting at `start_index`. Fails if the box does not exist,
or if `start_index + len(value) > len(box)`

* **Parameters:**
  * **start_index** – The offset to start writing bytes from
  * **value** – The bytes to be written

#### Box.splice

<div class="api-signature">

Box.splice(start_index: [UInt64](#class-uint64) | int, length: [UInt64](#class-uint64) | int, value: [Bytes](#class-bytes) | bytes) → None

</div>

set box to contain its previous bytes up to index `start_index`, followed by `bytes`,
followed by the original bytes of the box that began at index `start_index + length`

**Important: This op does not resize the box**
If the new value is longer than the box size, it will be truncated.
If the new value is shorter than the box size, it will be padded with zero bytes

* **Parameters:**
  * **start_index** – The index to start inserting `value`
  * **length** – The number of bytes after `start_index` to omit from the new value
  * **value** – The `value` to be inserted.

### *class* BoxRef

<div class="api-signature">

BoxRef(/, \*, key: bytes | str | Bytes | String = ...)

</div>

BoxRef abstracts the reading and writing of boxes containing raw binary data. The size is
configured manually, and can be set to values larger than what the AVM can handle in a single
value.

#### BoxRef.\_\_bool_\_

<div class="api-signature">

BoxRef.\_\_bool_\_() → bool

</div>

Returns True if the box has a value set, regardless of the truthiness of that value

#### *property* BoxRef.key *: [Bytes](#class-bytes)*

Provides access to the raw storage key

#### BoxRef.create

<div class="api-signature">

BoxRef.create(\*, size: [UInt64](#class-uint64) | int) → bool

</div>

Creates a box with the specified size, setting all bits to zero. Fails if the box already
exists with a different size. Fails if the specified size is greater than the max box size
(32,768)

Returns True if the box was created, False if the box already existed

#### BoxRef.delete

<div class="api-signature">

BoxRef.delete() → bool

</div>

Deletes the box if it exists and returns a value indicating if the box existed

#### BoxRef.extract

<div class="api-signature">

BoxRef.extract(start_index: [UInt64](#class-uint64) | int, length: [UInt64](#class-uint64) | int) → [Bytes](#class-bytes)

</div>

Extract a slice of bytes from the box.

Fails if the box does not exist, or if `start_index + length > len(box)`

* **Parameters:**
  * **start_index** – The offset to start extracting bytes from
  * **length** – The number of bytes to extract

#### BoxRef.resize

<div class="api-signature">

BoxRef.resize(new_size: [UInt64](#class-uint64) | int) → None

</div>

Resizes the box the specified `new_size`. Truncating existing data if the new value is
shorter or padding with zero bytes if it is longer.

* **Parameters:**
  * **new_size** – The new size of the box

#### BoxRef.replace

<div class="api-signature">

BoxRef.replace(start_index: [UInt64](#class-uint64) | int, value: [Bytes](#class-bytes) | bytes) → None

</div>

Write `value` to the box starting at `start_index`. Fails if the box does not exist,
or if `start_index + len(value) > len(box)`

* **Parameters:**
  * **start_index** – The offset to start writing bytes from
  * **value** – The bytes to be written

#### BoxRef.splice

<div class="api-signature">

BoxRef.splice(start_index: [UInt64](#class-uint64) | int, length: [UInt64](#class-uint64) | int, value: [Bytes](#class-bytes) | bytes) → None

</div>

set box to contain its previous bytes up to index `start_index`, followed by `bytes`,
followed by the original bytes of the box that began at index `start_index + length`

**Important: This op does not resize the box**
If the new value is longer than the box size, it will be truncated.
If the new value is shorter than the box size, it will be padded with zero bytes

* **Parameters:**
  * **start_index** – The index to start inserting `value`
  * **length** – The number of bytes after `start_index` to omit from the new value
  * **value** – The `value` to be inserted.

#### BoxRef.get

<div class="api-signature">

BoxRef.get(\*, default: [Bytes](#class-bytes) | bytes) → [Bytes](#class-bytes)

</div>

Retrieve the contents of the box, or return the default value if the box has not been
created.

* **Parameters:**
  * **default** – The default value to return if the box has not been created

#### BoxRef.put

<div class="api-signature">

BoxRef.put(value: [Bytes](#class-bytes) | bytes) → None

</div>

Replaces the contents of box with value. Fails if box exists and len(box) != len(value).
Creates box if it does not exist

* **Parameters:**
  * **value** – The value to write to the box

#### BoxRef.maybe

<div class="api-signature">

BoxRef.maybe() → tuple[[Bytes](#class-bytes), bool]

</div>

Retrieve the contents of the box if it exists, and return a boolean indicating if the box
exists.

#### *property* BoxRef.length *: [UInt64](#class-uint64)*

Get the length of this Box. Fails if the box does not exist

### *class* BoxMap

<div class="api-signature">

BoxMap(key_type: type[_TKey], value_type: type[_TValue], /, \*, key_prefix: bytes | str | [Bytes](#class-bytes) | [String](#class-string) = ...)

</div>

Bases: `typing.Generic`[`algopy._TKey`, `algopy._TValue`]

BoxMap abstracts the reading and writing of a set of boxes using a common key and content type.
Each composite key (prefix + key) still needs to be made available to the application via the
`boxes` property of the Transaction.

### Initialization

Declare a box map.

* **Parameters:**
  * **key_type** – The type of the keys
  * **value_type** – The type of the values
  * **key_prefix** – The value used as a prefix to key data, can be empty.
    When the BoxMap is being assigned to a member variable,
    this argument is optional and defaults to the member variable name,
    and if a custom value is supplied it must be static.

#### *property* BoxMap.key_prefix *: [Bytes](#class-bytes)*

Provides access to the raw storage key-prefix

#### BoxMap.\_\_getitem_\_

<div class="api-signature">

BoxMap.\_\_getitem_\_(key: _TKey) → _TValue

</div>

Retrieve the contents of a keyed box. Fails if the box for the key has not been created.

#### BoxMap.\_\_setitem_\_

<div class="api-signature">

BoxMap.\_\_setitem_\_(key: _TKey, value: _TValue) → None

</div>

Write \_value_ to a keyed box. Creates the box if it does not exist

#### BoxMap.\_\_delitem_\_

<div class="api-signature">

BoxMap.\_\_delitem_\_(key: _TKey) → None

</div>

Deletes a keyed box

#### BoxMap.\_\_contains_\_

<div class="api-signature">

BoxMap.\_\_contains_\_(key: _TKey) → bool

</div>

Returns True if a box with the specified key exists in the map, regardless of the
truthiness of the contents of the box

#### BoxMap.get

<div class="api-signature">

BoxMap.get(key: _TKey, \*, default: _TValue) → _TValue

</div>

Retrieve the contents of a keyed box, or return the default value if the box has not been
created.

* **Parameters:**
  * **key** – The key of the box to get
  * **default** – The default value to return if the box has not been created.

#### BoxMap.maybe

<div class="api-signature">

BoxMap.maybe(key: _TKey) → tuple[algopy._TValue, bool]

</div>

Retrieve the contents of a keyed box if it exists, and return a boolean indicating if the
box exists.

* **Parameters:**
  * **key** – The key of the box to get

#### BoxMap.length

<div class="api-signature">

BoxMap.length(key: _TKey) → [UInt64](#class-uint64)

</div>

Get the length of an item in this BoxMap. Fails if the box does not exist

* **Parameters:**
  * **key** – The key of the box to get

#### BoxMap.box

<div class="api-signature">

BoxMap.box(key: _TKey) → [Box](#class-box)[_TValue]

</div>

Returns a Box holding the box value at key

### *class* CompiledContract

Bases: `typing.NamedTuple`

Provides compiled programs and state allocation values for a Contract.
Create by calling [`compile_contract`](#compile_contract).

#### CompiledContract.approval_program *: tuple[[Bytes](#class-bytes), [Bytes](#class-bytes), [Bytes](#class-bytes), [Bytes](#class-bytes)]*

Approval program pages for a contract, after template variables have been replaced
and compiled to AVM bytecode.
Note that each element in the tuple holds up to two program pages.
Trailing pages not needed are left empty.

#### CompiledContract.clear_state_program *: tuple[[Bytes](#class-bytes), [Bytes](#class-bytes), [Bytes](#class-bytes), [Bytes](#class-bytes)]*

Clear state program pages for a contract, after template variables have been replaced
and compiled to AVM bytecode.
Note that each element in the tuple holds up to two program pages.
Trailing pages not needed are left empty.

#### CompiledContract.extra_program_pages *: [UInt64](#class-uint64)*

By default, provides extra program pages required based on approval and clear state program
size, can be overridden when calling compile_contract

#### CompiledContract.global_uints *: [UInt64](#class-uint64)*

By default, provides global num uints based on contract state totals, can be overridden
when calling compile_contract

#### CompiledContract.global_bytes *: [UInt64](#class-uint64)*

By default, provides global num bytes based on contract state totals, can be overridden
when calling compile_contract

#### CompiledContract.local_uints *: [UInt64](#class-uint64)*

By default, provides local num uints based on contract state totals, can be overridden
when calling compile_contract

#### CompiledContract.local_bytes *: [UInt64](#class-uint64)*

By default, provides local num bytes based on contract state totals, can be overridden
when calling compile_contract

### *class* CompiledLogicSig

Bases: `typing.NamedTuple`

Provides account for a Logic Signature.
Create by calling [`compile_logicsig`](#compile_logicsig).

#### CompiledLogicSig.account *: [Account](#class-account)*

Address of a logic sig program, after template variables have been replaced and compiled
to AVM bytecode

### compile_contract

<div class="api-signature">

compile_contract(contract: type[[Contract](#class-contract)], /, \*, extra_program_pages: [UInt64](#class-uint64) | int = ..., global_uints: [UInt64](#class-uint64) | int = ..., global_bytes: [UInt64](#class-uint64) | int = ..., local_uints: [UInt64](#class-uint64) | int = ..., local_bytes: [UInt64](#class-uint64) | int = ..., template_vars: Mapping[str, object] = ..., template_vars_prefix: str = ...) → [CompiledContract](#class-compiledcontract)

</div>

Returns the compiled data for the specified contract

* **Parameters:**
  * **contract** – Algorand Python Contract to compile
  * **extra_program_pages** – Number of extra program pages, defaults to minimum required for contract
  * **global_uints** – Number of global uint64s, defaults to value defined for contract
  * **global_bytes** – Number of global bytes, defaults to value defined for contract
  * **local_uints** – Number of local uint64s, defaults to value defined for contract
  * **local_bytes** – Number of local bytes, defaults to value defined for contract
  * **template_vars** – Template variables to substitute into the contract,
    key should be without the prefix, must evaluate to a compile time constant
    and match the type of the template var declaration
  * **template_vars_prefix** – Prefix to add to provided template vars,
    defaults to the prefix supplied on command line (which defaults to `TMPL_`)

### compile_logicsig

<div class="api-signature">

compile_logicsig(logicsig: [LogicSig](#class-logicsig), /, \*, template_vars: Mapping[str, object] = ..., template_vars_prefix: str = ...) → [CompiledLogicSig](#class-compiledlogicsig)

</div>

Returns the Account for the specified logic signature

* **Parameters:**
  * **logicsig** – Algorand Python Logic Signature to compile
  * **template_vars** – Template variables to substitute into the logic signature,
    key should be without the prefix, must evaluate to a compile time constant
    and match the type of the template var declaration
  * **template_vars_prefix** – Prefix to add to provided template vars,
    defaults to the prefix supplied on command line (which defaults to `TMPL_`)

### *class* StateTotals

<div class="api-signature">

StateTotals(\*, global_uints: int = ..., global_bytes: int = ..., local_uints: int = ..., local_bytes: int = ...)

</div>

Options class to manually define the total amount of global and local state contract will use,
used by [`Contract.__init_subclass__`](#class-contract).

This is not required when all state is assigned to `self.`, but is required if a
contract dynamically interacts with state via `AppGlobal.get_bytes` etc, or if you want
to reserve additional state storage for future contract updates, since the Algorand protocol
doesn’t allow increasing them after creation.

### Initialization

Specify the totals for both global and local, and for each type. Any arguments not
specified default to their automatically calculated values.

Values are validated against the known totals assigned through `self.`, a warning is
produced if the total specified is insufficient to accommodate all `self.` state values
at once.

### *class* Contract

Bases: `abc.ABC`

Base class for an Algorand Smart Contract

#### *classmethod* Contract.\_\_init_subclass_\_

<div class="api-signature">

Contract.\_\_init_subclass_\_(\*, name: str = ..., scratch_slots: [urange](#class-urange) | tuple[int | [urange](#class-urange), ...] | list[int | [urange](#class-urange)] = ..., state_totals: [StateTotals](#class-statetotals) = ..., avm_version: int = ..., autosalt: bool = ...)

</div>

When declaring a Contract subclass, options and configuration are passed in
the base class list:

```python
class MyContract(algopy.Contract, name="CustomName"):
    ...
```

* **Parameters:**
  * **name** – 

    Will affect the output TEAL file name if there are multiple non-abstract contracts
    in the same file.

    If the contract is a subclass of algopy.ARC4Contract, `name` will also be used as the
    contract name in the ARC-32 application.json, instead of the class name.
  * **scratch_slots** – 

    Allows you to mark a slot ID or range of slot IDs as “off limits” to Puya.
    These slot ID(s) will never be written to or otherwise manipulating by the compiler itself.
    This is particularly useful in combination with `algopy.op.gload_bytes` / `algopy.op.gload_uint64`
    which lets a contract in a group transaction read from the scratch slots of another contract
    that occurs earlier in the transaction group.

    In the case of inheritance, scratch slots reserved become cumulative. It is not an error
    to have overlapping ranges or values either, so if a base class contract reserves slots
    0-5 inclusive and the derived contract reserves 5-10 inclusive, then within the derived
    contract all slots 0-10 will be marked as reserved.
  * **state_totals** – 

    Allows defining what values should be used for global and local uint and bytes storage
    values when creating a contract. Used when outputting ARC-32 application.json schemas.

    If let unspecified, the totals will be determined by the compiler based on state
    variables assigned to `self`.

    This setting is not inherited, and only applies to the exact `Contract` it is specified
    on. If a base class does specify this setting, and a derived class does not, a warning
    will be emitted for the derived class. To resolve this warning, `state_totals` must be
    specified. Note that it is valid to not provide any arguments to the `StateTotals`
    constructor, like so `state_totals=StateTotals()`, in which case all values will be
    automatically calculated.
  * **avm_version** – Determines which AVM version to use, this affects what operations are supported.
    Defaults to value provided supplied on command line (which defaults to current mainnet version)
  * **autosalt** – Controls whether the assembler adds an off-curve salt to the program. Contracts are not
    salted by default, since a contract’s program hash is never used as a spendable logicsig
    address (on AVM v>13 a matching `#pragma autosalt false` is emitted). Set `True` to force
    salting (on any version) or `False` to be explicit.

#### *abstract* Contract.approval_program() → [UInt64](#class-uint64) | bool

Represents the program called for all transactions
where `OnCompletion` != `ClearState`

#### *abstract* Contract.clear_state_program() → [UInt64](#class-uint64) | bool

Represents the program called when `OnCompletion` == `ClearState`

### subroutine

<div class="api-signature">

subroutine(\*, inline: bool | Literal[auto] = 'auto') → Callable[[collections.abc.Callable[algopy._P, _R]], Callable[algopy._P, _R]]

</div>

Decorator to indicate functions or methods that can be called by a Smart Contract

Inlining can be controlled with the decorator argument `inline`.
When unspecified it defaults to auto, which allows the optimizer to decide whether to inline
or not. Setting `inline=True` forces inlining, and `inline=False` ensures the function will
never be inlined.

### *class* ImmutableFixedArray

<div class="api-signature">

ImmutableFixedArray(values: Iterable[_TArrayItem])

</div>

Bases: `collections.abc.Reversible`[`algopy._TArrayItem`], [`algopy.BytesBacked`](#class-bytesbacked)

An immutable fixed length Array of the specified type and length

#### *classmethod* ImmutableFixedArray.full

<div class="api-signature">

ImmutableFixedArray.full(item: _TArrayItem) → Self

</div>

Initializes a new array, filled with copies of the specified value

#### ImmutableFixedArray.\_\_iter_\_

<div class="api-signature">

ImmutableFixedArray.\_\_iter_\_() → Iterator[_TArrayItem]

</div>

Returns an iterator for the items in the array

#### ImmutableFixedArray.\_\_reversed_\_

<div class="api-signature">

ImmutableFixedArray.\_\_reversed_\_() → Iterator[_TArrayItem]

</div>

Returns an iterator for the items in the array, in reverse order

#### *property* ImmutableFixedArray.length *: [UInt64](#class-uint64)*

Returns the (compile-time) length of the array

#### ImmutableFixedArray.\_\_getitem_\_

<div class="api-signature">

ImmutableFixedArray.\_\_getitem_\_(index: [UInt64](#class-uint64) | int) → _TArrayItem

</div>

Gets the item of the array at the provided index

#### ImmutableFixedArray.replace

<div class="api-signature">

ImmutableFixedArray.replace(index: [UInt64](#class-uint64) | int, value: _TArrayItem) → Self

</div>

Returns a copy of the array with the item at the specified index replaced with the specified value

#### ImmutableFixedArray.copy

<div class="api-signature">

ImmutableFixedArray.copy() → Self

</div>

Create a copy of this array

#### ImmutableFixedArray.validate

<div class="api-signature">

ImmutableFixedArray.validate() → None

</div>

Performs validation to ensure the value is well-formed, errors if it is not

### *class* FixedArray

<div class="api-signature">

FixedArray(values: Iterable[_TArrayItem])

</div>

Bases: `collections.abc.Reversible`[`algopy._TArrayItem`], [`algopy.BytesBacked`](#class-bytesbacked)

A fixed length Array of the specified type and length

#### *classmethod* FixedArray.full

<div class="api-signature">

FixedArray.full(item: _TArrayItem) → Self

</div>

Initializes a new array, filled with copies of the specified value

#### FixedArray.\_\_iter_\_

<div class="api-signature">

FixedArray.\_\_iter_\_() → Iterator[_TArrayItem]

</div>

Returns an iterator for the items in the array

#### FixedArray.\_\_reversed_\_

<div class="api-signature">

FixedArray.\_\_reversed_\_() → Iterator[_TArrayItem]

</div>

Returns an iterator for the items in the array, in reverse order

#### *property* FixedArray.length *: [UInt64](#class-uint64)*

Returns the (compile-time) length of the array

#### FixedArray.\_\_getitem_\_

<div class="api-signature">

FixedArray.\_\_getitem_\_(index: [UInt64](#class-uint64) | int) → _TArrayItem

</div>

Gets the item of the array at the provided index

#### FixedArray.\_\_setitem_\_

<div class="api-signature">

FixedArray.\_\_setitem_\_(index: [UInt64](#class-uint64) | int, value: _TArrayItem) → _TArrayItem

</div>

Sets the item of the array at the specified index to provided value

#### FixedArray.replace

<div class="api-signature">

FixedArray.replace(index: [UInt64](#class-uint64) | int, value: _TArrayItem) → Self

</div>

Returns a copy of the array with the item at the specified index replaced with the specified value

#### FixedArray.copy

<div class="api-signature">

FixedArray.copy() → Self

</div>

Create a copy of this array

#### FixedArray.freeze

<div class="api-signature">

FixedArray.freeze() → [ImmutableFixedArray](#class-immutablefixedarray)[algopy._TArrayItem, _TArrayLength]

</div>

Returns an immutable copy of this array

#### FixedArray.validate

<div class="api-signature">

FixedArray.validate() → None

</div>

Performs validation to ensure the value is well-formed, errors if it is not

### *class* ImmutableArray

Bases: `collections.abc.Reversible`[`algopy._TArrayItem`], [`algopy.BytesBacked`](#class-bytesbacked)

An immutable array that supports fixed and dynamically sized immutable elements.
Modifications are done by returning a new copy of the array with the modifications applied.

Example:

```python
arr = ImmutableArray[UInt64]()

arr = arr.append(UInt64(42))
element = arr[0]
assert element == 42
arr = arr.pop()
```

#### ImmutableArray.\_\_iter_\_

<div class="api-signature">

ImmutableArray.\_\_iter_\_() → Iterator[_TArrayItem]

</div>

Returns an iterator for the items in the array

#### ImmutableArray.\_\_reversed_\_

<div class="api-signature">

ImmutableArray.\_\_reversed_\_() → Iterator[_TArrayItem]

</div>

Returns an iterator for the items in the array, in reverse order

#### *property* ImmutableArray.length *: [UInt64](#class-uint64)*

Returns the current length of the array

#### ImmutableArray.\_\_getitem_\_

<div class="api-signature">

ImmutableArray.\_\_getitem_\_(index: [UInt64](#class-uint64) | int) → _TArrayItem

</div>

Gets the item of the array at provided index

#### ImmutableArray.replace

<div class="api-signature">

ImmutableArray.replace(index: [UInt64](#class-uint64) | int, value: _TArrayItem) → Self

</div>

Returns a copy of the array with the item at specified index replaced with the specified value

#### ImmutableArray.append

<div class="api-signature">

ImmutableArray.append(item: _TArrayItem, /) → Self

</div>

Return a copy of the array with a another value appended to the end

#### ImmutableArray.\_\_add_\_

<div class="api-signature">

ImmutableArray.\_\_add_\_(other: Iterable[_TArrayItem], /) → Self

</div>

Return a copy of this array extended with the contents of another array

#### ImmutableArray.pop

<div class="api-signature">

ImmutableArray.pop() → Self

</div>

Return a copy of this array with the last item removed

#### ImmutableArray.\_\_bool_\_

<div class="api-signature">

ImmutableArray.\_\_bool_\_() → bool

</div>

Returns `True` if not an empty array

#### ImmutableArray.validate

<div class="api-signature">

ImmutableArray.validate() → None

</div>

Performs validation to ensure the value is well-formed, errors if it is not

### *class* ReferenceArray

Bases: `collections.abc.Reversible`[`algopy._TArrayItem`]

A mutable array that supports fixed sized immutable elements. All references to this array
will see any updates made to it.

These arrays may use scratch slots if required. If a contract also needs to use scratch slots
for other purposes then they should be reserved using the `scratch_slots` parameter
in [`algopy.Contract`](#class-contract),
[`algopy.arc4.ARC4Contract`](/docs/algorand-python/python/latest/api/algopy/algopyarc4/#class-arc4contract) or [`algopy.logicsig`](#logicsig)

### Initialization

Initializes a new array with items provided

#### ReferenceArray.\_\_iter_\_

<div class="api-signature">

ReferenceArray.\_\_iter_\_() → Iterator[_TArrayItem]

</div>

Returns an iterator for the items in the array

#### ReferenceArray.\_\_reversed_\_

<div class="api-signature">

ReferenceArray.\_\_reversed_\_() → Iterator[_TArrayItem]

</div>

Returns an iterator for the items in the array, in reverse order

#### *property* ReferenceArray.length *: [UInt64](#class-uint64)*

Returns the current length of the array

#### ReferenceArray.\_\_getitem_\_

<div class="api-signature">

ReferenceArray.\_\_getitem_\_(index: [UInt64](#class-uint64) | int) → _TArrayItem

</div>

Gets the item of the array at provided index

#### ReferenceArray.\_\_setitem_\_

<div class="api-signature">

ReferenceArray.\_\_setitem_\_(index: [UInt64](#class-uint64) | int, value: _TArrayItem) → _TArrayItem

</div>

Sets the item of the array at specified index to provided value

#### ReferenceArray.append

<div class="api-signature">

ReferenceArray.append(item: _TArrayItem, /) → None

</div>

Append an item to this array

#### ReferenceArray.extend

<div class="api-signature">

ReferenceArray.extend(other: Iterable[_TArrayItem], /) → None

</div>

Extend this array with the contents of another array

#### ReferenceArray.pop

<div class="api-signature">

ReferenceArray.pop() → _TArrayItem

</div>

Remove and return the last item of this array

#### ReferenceArray.copy

<div class="api-signature">

ReferenceArray.copy() → Self

</div>

Create a copy of this array

#### ReferenceArray.freeze

<div class="api-signature">

ReferenceArray.freeze() → [ImmutableArray](#class-immutablearray)[_TArrayItem]

</div>

Returns an immutable copy of this array

#### ReferenceArray.\_\_bool_\_

<div class="api-signature">

ReferenceArray.\_\_bool_\_() → bool

</div>

Returns `True` if not an empty array

### *class* Array

Bases: `collections.abc.Reversible`[`algopy._TArrayItem`], [`algopy.BytesBacked`](#class-bytesbacked)

A dynamically sized Array of the specified type

#### Array.\_\_iter_\_

<div class="api-signature">

Array.\_\_iter_\_() → Iterator[_TArrayItem]

</div>

Returns an iterator for the items in the array

#### Array.\_\_reversed_\_

<div class="api-signature">

Array.\_\_reversed_\_() → Iterator[_TArrayItem]

</div>

Returns an iterator for the items in the array, in reverse order

#### *property* Array.length *: [UInt64](#class-uint64)*

Returns the current length of the array

#### Array.\_\_getitem_\_

<div class="api-signature">

Array.\_\_getitem_\_(index: [UInt64](#class-uint64) | int) → _TArrayItem

</div>

Gets the item of the array at provided index

#### Array.append

<div class="api-signature">

Array.append(item: _TArrayItem, /) → None

</div>

Append an item to this array

#### Array.extend

<div class="api-signature">

Array.extend(other: Iterable[_TArrayItem], /) → None

</div>

Extend this array with the contents of another array

#### Array.\_\_setitem_\_

<div class="api-signature">

Array.\_\_setitem_\_(index: [UInt64](#class-uint64) | int, value: _TArrayItem) → _TArrayItem

</div>

Sets the item of the array at specified index to provided value

#### Array.\_\_add_\_

<div class="api-signature">

Array.\_\_add_\_(other: Iterable[_TArrayItem]) → [Array](#class-array)[_TArrayItem]

</div>

Concat two arrays together, returning a new array

#### Array.pop

<div class="api-signature">

Array.pop() → _TArrayItem

</div>

Remove and return the last item of this array

#### Array.copy

<div class="api-signature">

Array.copy() → Self

</div>

Create a copy of this array

#### Array.freeze

<div class="api-signature">

Array.freeze() → [ImmutableArray](#class-immutablearray)[_TArrayItem]

</div>

Returns an immutable copy of this array

#### Array.\_\_bool_\_

<div class="api-signature">

Array.\_\_bool_\_() → bool

</div>

Returns `True` if not an empty array

#### Array.validate

<div class="api-signature">

Array.validate() → None

</div>

Performs validation to ensure the value is well-formed, errors if it is not

### *class* Struct

Bases: [`algopy.BytesBacked`](#class-bytesbacked)

Base class for Struct types

#### *classmethod* Struct.\_\_init_subclass_\_

<div class="api-signature">

Struct.\_\_init_subclass_\_(\*, frozen: bool = False, kw_only: bool = False)

</div>

#### Struct.copy

<div class="api-signature">

Struct.copy() → Self

</div>

Create a copy of this struct

#### Struct.validate

<div class="api-signature">

Struct.validate() → None

</div>

Performs validation to ensure the value is well-formed, errors if it is not

### zero_bytes

<div class="api-signature">

zero_bytes(typ: type[T]) → T

</div>

Initializes a new value of the specified type, based on it’s zero bytes representation.

Only works for fixed size types that are bytes encoded.

### *class* LocalState

<div class="api-signature">

LocalState(type_: type[_TState], /, \*, key: [String](#class-string) | [Bytes](#class-bytes) | bytes | str = ..., description: str = '')

</div>

Bases: `typing.Generic`[`algopy._TState`]

Local state associated with the application and an account

### Initialization

Declare the local state key and it’s associated type

```python
self.names = LocalState(algopy.Bytes)
```

#### *property* LocalState.key *: [Bytes](#class-bytes)*

Provides access to the raw storage key

#### LocalState.\_\_getitem_\_

<div class="api-signature">

LocalState.\_\_getitem_\_(account: [Account](#class-account) | [UInt64](#class-uint64) | int) → _TState

</div>

Data can be accessed by an `Account` reference or foreign account index

```python
account_name = self.names[account]
```

#### LocalState.\_\_setitem_\_

<div class="api-signature">

LocalState.\_\_setitem_\_(account: [Account](#class-account) | [UInt64](#class-uint64) | int, value: _TState) → None

</div>

Data can be stored by using an `Account` reference or foreign account index

```python
self.names[account] = account_name
```

#### LocalState.\_\_delitem_\_

<div class="api-signature">

LocalState.\_\_delitem_\_(account: [Account](#class-account) | [UInt64](#class-uint64) | int) → None

</div>

Data can be removed by using an `Account` reference or foreign account index

```python
del self.names[account]
```

#### LocalState.\_\_contains_\_

<div class="api-signature">

LocalState.\_\_contains_\_(account: [Account](#class-account) | [UInt64](#class-uint64) | int) → bool

</div>

Can test if data exists by using an `Account` reference or foreign account index

```python
assert account in self.names
```

#### LocalState.get

<div class="api-signature">

LocalState.get(account: [Account](#class-account) | [UInt64](#class-uint64) | int, default: _TState) → _TState

</div>

Can retrieve value using an `Account` reference or foreign account index,
and a fallback default value.

```python
name = self.names.get(account, Bytes(b"no name")
```

#### LocalState.maybe

<div class="api-signature">

LocalState.maybe(account: [Account](#class-account) | [UInt64](#class-uint64) | int) → tuple[algopy._TState, bool]

</div>

Can retrieve value, and a bool indicating if the value was present
using an `Account` reference or foreign account index.

```python
name, name_exists = self.names.maybe(account)
if not name_exists:
    name = Bytes(b"no name")
```

### *class* GlobalState

Bases: `typing.Generic`[`algopy._TState`]

Global state associated with the application, the key will be the name of the member, this
is assigned to

:::note
The `GlobalState` class provides a richer API that in addition to storing and retrieving
values, can test if a value is set or unset it. However if this extra functionality is not
needed then it is simpler to just store the data without the GlobalState proxy
e.g. `self.some_variable = UInt64(0)`
:::

### Initialization

Declare the global state key and its type without initializing its value

Declare the global state key and initialize its value

#### *property* GlobalState.key *: [Bytes](#class-bytes)*

Provides access to the raw storage key

#### *property* GlobalState.value *: _TState*

Returns the value or and error if the value is not set

```python
name = self.name.value
```

#### GlobalState.\_\_bool_\_

<div class="api-signature">

GlobalState.\_\_bool_\_() → bool

</div>

Returns `True` if the key has a value set, regardless of the truthiness of that value

#### GlobalState.get

<div class="api-signature">

GlobalState.get(default: _TState) → _TState

</div>

Returns the value or `default` if no value is set

```python
name = self.name.get(Bytes(b"no name")
```

#### GlobalState.maybe

<div class="api-signature">

GlobalState.maybe() → tuple[algopy._TState, bool]

</div>

Returns the value, and a bool

```python
name, name_exists = self.name.maybe()
if not name_exists:
    name = Bytes(b"no name")
```

### *class* GlobalMap

<div class="api-signature">

GlobalMap(key_type: type[_TKey], value_type: type[_TValue], /, \*, key_prefix: bytes | str | [Bytes](#class-bytes) | [String](#class-string) = ...)

</div>

Bases: `typing.Generic`[`algopy._TKey`, `algopy._TValue`]

GlobalMap abstracts the reading and writing of a set of global state values using a
common key and content type.
Adequate space must be allocated for the application on creation (see algopy.StateTotals).

### Initialization

Declare a global map.

* **Parameters:**
  * **key_type** – The type of the keys
  * **value_type** – The type of the values
  * **key_prefix** – The value used as a prefix to key data, can be empty.
    When the GlobalMap is being assigned to a member variable,
    this argument is optional and defaults to the member variable name,
    and if a custom value is supplied it must be static.

#### *property* GlobalMap.key_prefix *: [Bytes](#class-bytes)*

Provides access to the raw storage key-prefix.

#### GlobalMap.\_\_getitem_\_

<div class="api-signature">

GlobalMap.\_\_getitem_\_(key: _TKey) → _TValue

</div>

Retrieve the value associated with key. Fails if the key has not been defined.

```python
value = self.map[key]
```

#### GlobalMap.\_\_setitem_\_

<div class="api-signature">

GlobalMap.\_\_setitem_\_(key: _TKey, value: _TValue) → None

</div>

Write value to global state.

```python
self.map[key] = value
```

#### GlobalMap.\_\_delitem_\_

<div class="api-signature">

GlobalMap.\_\_delitem_\_(key: _TKey) → None

</div>

Deletes a global state value.

```python
del self.map[key]
```

#### GlobalMap.\_\_contains_\_

<div class="api-signature">

GlobalMap.\_\_contains_\_(key: _TKey) → bool

</div>

Returns True if a specified key exists in the map, regardless of the
truthiness of the contents of the value.

```python
assert key in self.map
```

#### GlobalMap.get

<div class="api-signature">

GlobalMap.get(key: _TKey, \*, default: _TValue) → _TValue

</div>

Retrieve the contents, or return the default value if the key is not present.

* **Parameters:**
  * **key** – The key to get
  * **default** – The default value to return if the key is not present.

#### GlobalMap.maybe

<div class="api-signature">

GlobalMap.maybe(key: _TKey) → tuple[algopy._TValue, bool]

</div>

Retrieve the contents if it exists, and return a boolean indicating if the
key was present.

* **Parameters:**
  * **key** – The key to get

#### GlobalMap.state

<div class="api-signature">

GlobalMap.state(key: _TKey) → [GlobalState](#class-globalstate)[_TValue]

</div>

Returns a GlobalState for the value at key.

### *class* LocalMap

<div class="api-signature">

LocalMap(key_type: type[_TKey], value_type: type[_TValue], /, \*, key_prefix: bytes | str | [Bytes](#class-bytes) | [String](#class-string) = ...)

</div>

Bases: `typing.Generic`[`algopy._TKey`, `algopy._TValue`]

LocalMap abstracts the reading and writing of a set of local state values using a
common key and content type, associated with a specific account.
Adequate space must be allocated for the application on creation (see algopy.StateTotals).

### Initialization

Declare a local map.

* **Parameters:**
  * **key_type** – The type of the keys
  * **value_type** – The type of the values
  * **key_prefix** – The value used as a prefix to key data, can be empty.
    When the LocalMap is being assigned to a member variable,
    this argument is optional and defaults to the member variable name,
    and if a custom value is supplied it must be static.

#### *property* LocalMap.key_prefix *: [Bytes](#class-bytes)*

Provides access to the raw storage key-prefix.

#### LocalMap.\_\_getitem_\_

<div class="api-signature">

LocalMap.\_\_getitem_\_(account_and_key: tuple[[Account](#class-account) | [UInt64](#class-uint64) | int, _TKey]) → _TValue

</div>

Retrieve the value associated with account and key.
Fails if the key has not been defined.

```python
value = self.map[account, key]
```

#### LocalMap.\_\_setitem_\_

<div class="api-signature">

LocalMap.\_\_setitem_\_(account_and_key: tuple[[Account](#class-account) | [UInt64](#class-uint64) | int, _TKey], value: _TValue) → None

</div>

Write value to local state for the given account and key.

```python
self.map[account, key] = value
```

#### LocalMap.\_\_delitem_\_

<div class="api-signature">

LocalMap.\_\_delitem_\_(account_and_key: tuple[[Account](#class-account) | [UInt64](#class-uint64) | int, _TKey]) → None

</div>

Deletes a local state value for the given account and key.

```python
del self.map[account, key]
```

#### LocalMap.\_\_contains_\_

<div class="api-signature">

LocalMap.\_\_contains_\_(account_and_key: tuple[[Account](#class-account) | [UInt64](#class-uint64) | int, _TKey]) → bool

</div>

Returns True if a specified key exists in the map for the given account,
regardless of the truthiness of the contents of the value.

```python
assert (account, key) in self.map
```

#### LocalMap.get

<div class="api-signature">

LocalMap.get(account: [Account](#class-account) | [UInt64](#class-uint64) | int, key: _TKey, \*, default: _TValue) → _TValue

</div>

Retrieve the contents, or return the default value if the key is not present
for the given account.

* **Parameters:**
  * **account** – The account reference or foreign account index
  * **key** – The key to get
  * **default** – The default value to return if the key is not present.

#### LocalMap.maybe

<div class="api-signature">

LocalMap.maybe(account: [Account](#class-account) | [UInt64](#class-uint64) | int, key: _TKey) → tuple[algopy._TValue, bool]

</div>

Retrieve the contents if it exists for the given account, and return a boolean
indicating if the key was present.

* **Parameters:**
  * **account** – The account reference or foreign account index
  * **key** – The key to get

#### LocalMap.state

<div class="api-signature">

LocalMap.state(key: _TKey) → [LocalState](#class-localstate)[_TValue]

</div>

Returns a LocalState for the value at key.
The returned LocalState still requires an account to access its value.

```python
state = self.map.state(key)
value = state[account]
```

### *class* urange

Bases: `collections.abc.Reversible`[[`algopy.UInt64`](#class-uint64)]

Produces a sequence of UInt64 from start (inclusive) to stop (exclusive) by step.

- urange(4) produces 0, 1, 2, 3
- urange(i, j) produces i, i+1, i+2, …, j-1.
- urange(i, j, 2) produces i, i+2, i+4, …, i+2n where n is the largest value where i+2n < j

#### urange.\_\_iter_\_

<div class="api-signature">

urange.\_\_iter_\_() → Iterator[[UInt64](#class-uint64)]

</div>

#### urange.\_\_reversed_\_

<div class="api-signature">

urange.\_\_reversed_\_() → Iterator[[UInt64](#class-uint64)]

</div>

### *class* uenumerate

<div class="api-signature">

uenumerate(iterable: Iterable[_T])

</div>

Bases: `collections.abc.Reversible`[`tuple`[[`algopy.UInt64`](#class-uint64), `algopy._T`]]

Yields pairs containing a count (from zero) and a value yielded by the iterable argument.

enumerate is useful for obtaining an indexed list:

```
(0, seq[0]), (1, seq[1]), (2, seq[2]), ...
```

enumerate((a, b, c)) produces (0, a), (1, b), (2, c)

#### uenumerate.\_\_iter_\_

<div class="api-signature">

uenumerate.\_\_iter_\_() → Iterator[tuple[[UInt64](#class-uint64), _T]]

</div>

#### uenumerate.\_\_reversed_\_

<div class="api-signature">

uenumerate.\_\_reversed_\_() → Iterator[tuple[[UInt64](#class-uint64), _T]]

</div>

### *class* OpUpFeeSource

<div class="api-signature">

OpUpFeeSource(value: int = 0, /)

</div>

Bases: [`algopy.UInt64`](#class-uint64)

Defines the source of fees for the OpUp utility.

### Initialization

A UInt64 can be initialized with a Python int literal, or an int variable
declared at the module level

#### OpUpFeeSource.GroupCredit *: [OpUpFeeSource](#class-opupfeesource)*

Only the excess fee (credit) on the outer group should be used (set inner_tx.fee=0)

#### OpUpFeeSource.AppAccount *: [OpUpFeeSource](#class-opupfeesource)*

The app’s account will cover all fees (set inner_tx.fee=Global.min_tx_fee())

#### OpUpFeeSource.Any *: [OpUpFeeSource](#class-opupfeesource)*

First the excess will be used, remaining fees will be taken from the app account

### ensure_budget

<div class="api-signature">

ensure_budget(required_budget: [UInt64](#class-uint64) | int, fee_source: [OpUpFeeSource](#class-opupfeesource) = ...) → None

</div>

Ensure the available op code budget is greater than or equal to required_budget

### log

<div class="api-signature">

log(\*args: object, sep: [String](#class-string) | str | [Bytes](#class-bytes) | bytes = '') → None

</div>

Concatenates and logs supplied args as a single bytes value.

UInt64 args are converted to bytes and each argument is separated by `sep`.
Literal `str` values will be encoded as UTF8.

### size_of

<div class="api-signature">

size_of(type_or_expression: type | object, /) → [UInt64](#class-uint64)

</div>

Returns the number of bytes required to store a statically sized type,
given as a type object or an expression of that type.

### logged_assert

<div class="api-signature">

logged_assert(condition: bool = None, /, error_code: typing.LiteralString, error_message: typing.LiteralString | None = None, prefix: typing.Literal[AER, ERR] = 'ERR', \*, desc: typing.LiteralString | None = None) → None

</div>

Asserts that a condition is true, logging a formatted error message before failing
if the condition is false.

The logged output follows the format `{prefix}:{error_code}` or
`{prefix}:{error_code}:{error_message}` and is compatible with ARC-56 and ARC-32 clients.

Note this increases the generated bytecode, so keeping `error_code` and `error_message`
short is recommended.

* **Parameters:**
  * **condition** – The condition to assert; if false, logs an error and fails.
  * **error_code** – An alphanumeric error code. Must not contain `:`.
  * **error_message** – Optional message appended after the code. Must not contain `:`.
  * **prefix** – Error prefix, either `"AER"` or `"ERR"`.
  * **desc** – Optional plain description of the failure, used as the error message in the
    ARC-56 source info instead of the logged output. Does not affect the logged output.

### logged_err

<div class="api-signature">

logged_err(error_code: LiteralString, error_message: LiteralString | None = None, prefix: Literal[AER, ERR] = 'ERR', \*, desc: LiteralString | None = None) → None

</div>

Logs a formatted error message and immediately fails the transaction.

Note this is equivalent to `logged_assert(False, error_code, error_message, prefix)`.
This function increases the generated bytecode, so keeping `error_code` and `error_message`
short is recommended.

The logged output follows the ARC-65 format `{prefix}:{error_code}` or
`{prefix}:{error_code}:{error_message}` and is compatible with ARC-56 and ARC-32 clients.

* **Parameters:**
  * **error_code** – An alphanumeric error code. Must not contain `:`.
  * **error_message** – Optional message appended after the code. Must not contain `:`.
  * **prefix** – Error prefix, either `"AER"` or `"ERR"`.
  * **desc** – Optional plain description of the failure, used as the error message in the
    ARC-56 source info instead of the logged output. Does not affect the logged output.

### TemplateVar

Template variables can be used to represent a placeholder for a deploy-time provided value.

### *class* LogicSig

A logic signature

### logicsig

<div class="api-signature">

logicsig(\*, name: str = ..., avm_version: int = ..., autosalt: bool = ..., scratch_slots: [urange](#class-urange) | tuple[int | [urange](#class-urange), ...] | list[int | [urange](#class-urange)] = (), validate_encoding: Literal[unsafe_disabled, args] = ...) → Callable[[collections.abc.Callable[algopy._P, bool | [UInt64](#class-uint64)]], [LogicSig](#class-logicsig)]

</div>

Decorator to indicate a function is a logic signature

* **Parameters:**
  * **name** – The name used for the logic signature in compiler outputs (e.g. the output TEAL file name).
    Defaults to the decorated function’s name.
  * **avm_version** – Determines which AVM version to use, this affects what operations are supported.
    Defaults to value provided supplied on command line (which defaults to current mainnet version)
  * **autosalt** – Controls whether the assembler adds an off-curve salt so the logicsig address cannot decode
    to a valid public key.
    Logicsigs are salted by default on any AVM version. Set `False` to disable it. A matching
    `#pragma autosalt` is emitted to the TEAL output.
  * **scratch_slots** – Allows you to mark a slot ID or range of slot IDs as “off limits” to Puya.
    These slot ID(s) will never be written to or otherwise manipulated by the compiler itself.
    This is particularly useful in combination with `algopy.op.gload_bytes` / `algopy.op.gload_uint64`
    which lets a contract in a group transaction read from the scratch slots of a logic signature
    that occurs earlier in the transaction group.
  * **validate_encoding** – Whether to validate that the logic signature’s arguments are correctly ABI-encoded when they
    are read (via the `arg` opcode). `"args"` inserts validation; `"unsafe_disabled"` skips it to
    save opcodes when the arguments are trusted. Defaults to the value supplied on the command line.


</div>