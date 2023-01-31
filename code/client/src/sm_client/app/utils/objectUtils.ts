export function isNullOrEmpty(field: any) {
    return (field == null || field == '' || (field == 0 && typeof field !== "string"));
}

export function isNullOrEmptyString(field: any) {
    return field == null || field == "";
}

export function objectIsEmpty(obj: any) {
    return (!obj || Object.keys(obj).length <= 0);
}

export function isNullOrEmptyZeroAsNotNull(field: any) {
    return field == undefined || field == null || field === "";
}

export function isNullOrUndefined(field) {
    return (field == null || field == undefined);
}

export function isObjectNullOrEmpty(obj: any) {
    return objectIsEmpty(obj) || obj == null
}

export function copyProperties(fromItem: any, toItem: any, propertiesToIgnore?: string[]): any {
  const fromKeys  = Object.keys(fromItem);
  const toKeys = Object.keys(toItem);
  propertiesToIgnore = propertiesToIgnore ? propertiesToIgnore : [];

  if (fromKeys.length > 0 && toKeys.length > 0) {
    toKeys.forEach(key => {
      if (fromKeys.includes(key) && !propertiesToIgnore.includes(key)) {
        toItem[key] = fromItem[key];
      }
    });
  }
  return toItem;
}