# Definition

A copy whose properties do not share the same references. In contrast with shallow copy. Any changes made to the deep copy do not affect the source object.

Two objects `o1` and `o2` are **structurally equivalent** if their observed behaviors are the same. These behaviors include:

- The properties of `o1` and `o2` have the same names in the same order.
- The values of their properties are structurally equivalent.
- Their prototype chains are structurally equivalent.

So if three conditions of above exist and `o1 !== o2`, two objects are deep copy of together.

# Ways of deep copy creation

- `JSON.stringify()` & `JSON.parse()` (for serializable object).
- `structuredClone()` (for serializable object).

Note: Non-serializable Objects: functions (with closures), symbols, DOM, recursive data,...

# Refs

- [deep copy](https://developer.mozilla.org/en-US/docs/Glossary/Deep_copy)
