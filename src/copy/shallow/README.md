# Definition

A copy whose properties share the same **references**. It copies references to nested objects.

Two objects `o1` and `o2` are shallow copies if (it's like deep copy):

- They are not the same object (`o1 !== o2`).
- The properties of `o1` and `o2` have the same names in the same order. (condition of structural equivalent)
- The values of their properties are equal. (condition of structural equivalent)
- Their prototype chains are equal. (condition of structural equivalent)

For shallow copies, only the top-level properties are copied, not the values of nested objects.

# Ways of shallow copy creation

- spread syntax
- `concat()`
- `slice()`
- `from()`
- `assign()`

# Refs

- [shallow copy](https://developer.mozilla.org/en-US/docs/Glossary/Shallow_copy)

