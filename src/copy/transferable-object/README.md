# Definition

Are objects that own resources that can be transferred from one context to another, ensuring that the resources are only available in one context at a time. They are detached from the original object and attached to the new object; they are no longer accessible in the original object.

The mechanism used to transfer an object's resources depends on the object. Maybe with zero-copy operation or with copying the associated resource and then deleting it from the old context.

## Example

Like: Transferable objects are used to share resources that can only be safely exposed to a single JS thread at a time.

- `ArrayBuffer`: A transferable object that owns a block of memory. When such a buffer is transferred between threads, the associated memory resource is detached from the original buffer and attached to the buffer object created in the new thread (with zero-copy operation).
- Note: Typed arrays like `Int32Array` and `Uint8Array`, are serializable, but not transferable. However their underlying buffer is an `ArrayBuffer`, which is a transferable object.

## Important Transferable Objects

- `ArrayBuffer`
- `AudioData`
- `ImageBitmap`
- `MessagePort`
- `OffscreenCanvas`
- `VideoFrame`
- `ReadableStream`
- `TransformStream`

# Refs

- [transferable objects](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Transferable_objects)
