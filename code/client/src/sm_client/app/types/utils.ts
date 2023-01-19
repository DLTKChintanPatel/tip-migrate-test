export type KeysByType<T, K> = {[P in keyof T]: T[P] extends K ? P : never }[keyof T]
export type PickKeysByType<T, K> = Pick<T, KeysByType<T, K>>
export type DropDownObjectType = {
    "id": string,
    "name": any
}
