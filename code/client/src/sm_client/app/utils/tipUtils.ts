export function getVariMessage(vari, keyFori18nTranslation) {
    /** Trim the key first and then
     * if it exists in property file return value  else return key
     **/
    let translatedi18nPropertyValue = "";
    if (keyFori18nTranslation) {
        translatedi18nPropertyValue = keyFori18nTranslation.trim();
        if (vari[0][translatedi18nPropertyValue]) {
            translatedi18nPropertyValue = vari[0][translatedi18nPropertyValue];
        }
    }
    return translatedi18nPropertyValue;
}

export function getRestrictSupplierParamInfoObj(self, supplier, siteCode, supplierRestricted, includeInternalContact, forceCloseWhenNoData) {
    let supplierParamObj: any = {};
    if (!supplierRestricted) {
        return supplierParamObj;
    }
    supplierParamObj.supplier = supplier;
    supplierParamObj.siteCode = siteCode;
    supplierParamObj.includeInternalContact = includeInternalContact;
    supplierParamObj.forceCloseOperationWhenNoData = forceCloseWhenNoData;
    return supplierParamObj;
}

// FOR SFE
export function buildfailedOpCode(currRec) {
    let rec = {
        "stepOrder":         currRec.stepOrder,
        "stepOrderDesc":     currRec.stepOrderDesc,
        "operationCode":     currRec.operationCode,
        "operationCodeDesc": currRec.operationCodeDesc,
        "stepOrderSub":      currRec.stepOrderSub,
        "serialList":        []
    };
    return rec;
}

export function tfToBoolean(value: string|boolean): boolean {
    return typeof value == "boolean" ? value : value === "T";
}

export function booleanToTf(value: string|boolean): string {
    return typeof value == "boolean" ? (value ? "T" : "F" ): value;
}
