# StructuredClone()

creates a deep clone of a value using the **structured clone algorithm**. The method allows **transferable objects** in the original value to be transferred rather than cloned to the new object.

This API is also accessible in web workers (`WorkerGlobalScope`).

# Usage

- Cloning an object
- Transferring an object

# Structured Clone Algorithm

The algorithm that is used inside the API.

- `Function` objects cannot be duplicated.
- DOM node cannot be duplicated.
- Property descriptors, setters, getters, and similar metadata-like features are not duplicated. For example, if an object is marked readonly with a property descriptor, it will be read/write in the duplicate, since that's the default.
- The prototype chain is not walked or duplicated.
- Class private elements are not duplicated.

# Transfered Object

Transferred objects are detached from the original object and attached to the new object; they are no longer accessible in the original object.

# Structured Clone Algorithm

# Source

- [structured clone](https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone)
- [worker structured clone](https://developer.mozilla.org/en-US/docs/Web/API/WorkerGlobalScope/structuredClone)
- [structured clone algorithm](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Structured_clone_algorithm)
- [deep copy](https://developer.mozilla.org/en-US/docs/Glossary/Deep_copy)

# Also

- https://github.com/ungap/structured-clone
- https://github.com/zloirock/core-js#commonjs-api
