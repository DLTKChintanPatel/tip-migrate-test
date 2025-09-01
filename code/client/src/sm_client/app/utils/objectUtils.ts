import { listNullOrEmpty } from "./listUtils";

export function isNullOrEmpty(field: any): boolean {
    return (field == null || field == '' || (field == 0 && typeof field !== "string"));
}

export function isNullOrEmptyString(field: any): boolean {
    return field == null || field == "";
}

export function objectIsEmpty(obj: any): boolean {
    return (!obj || Object.keys(obj).length <= 0);
}

export function isNullOrEmptyZeroAsNotNull(field: any): boolean {
    return field == undefined || field == null || field === "";
}

export function isNullOrUndefined(field: any): boolean {
    return (field == null || field == undefined);
}

export function isObjectNullOrEmpty(obj: any): boolean {
    return objectIsEmpty(obj) || obj == null;
}

export function copyProperties(fromItem: any, toItem: any, propertiesToIgnore?: string[]): any {
  if (!listNullOrEmpty(propertiesToIgnore)) {
    propertiesToIgnore.forEach(property => delete fromItem[property]);
  }
  toItem = Object.assign(toItem, fromItem);
  return toItem;
}

export function isNullOrUndefinedOrOnlySpaces(field: string): boolean {
    return !field || !field.trim();
}

export function isMapNullOrUndefinedOrEmpty(map: Map<any, any>): boolean {
    return map === null || map === undefined || map.size === 0;
}

// This method converts url that has multiple parameters separated by '&' to Json object. 
// For example it will convert 'state=app.nonconformance.ncidentification&ncsn=532&businessUnit=PRD' to
// businessUnit: "PRD"
// ncsn: "532"
// state: "app.nonconformance.ncidentification"
export function getJsonObjFromUrl(url: string): any {
    const params = new URLSearchParams(url);
    // Initialize an empty object to store the parsed data
    const parsedObject: any = {};
    params.forEach((value, key) => {
        const decodedValue = decodeURIComponent(value);
            parsedObject[key] = decodedValue;
    });
    console.log(parsedObject);
    return parsedObject;
}

export function getShallowCopiedPropertiesWithRefIntact(a: any, b: any): any {
	for (const key in a) {
		if (b.hasOwnProperty(key)) {
			a[key] = b[key];
		}
	}

	return a;
}