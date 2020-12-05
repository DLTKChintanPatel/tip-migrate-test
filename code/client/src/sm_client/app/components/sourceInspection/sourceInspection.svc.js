// LINT_TAG 4AC11BD666A6F86FF4ECEA67544E480AD6AD2E3B3CE5FA3F2C3ECCD20CF47709
'use strict';
import $log from 'hlog';
import lodash from 'lodash';

class SourceInspectionService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    setSICreateData(params) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "supplier":     params.supplier,
            "businessUnit": userData.businessUnit,
            "siteCode":     params.siteCode,
            "whoModified":  userData.loginId,
            "inspOrigin":   "S",
            "poNumber":     params.poNumber,
            "dueDate":      params.dueDate,
            "lineNumber":   params.lineNumber,
            "partNumber":   params.partNumber,
            "partRevision": params.partRevision,
            "lotQty":       params.lotQty,
            "manufacturer": params.manufacturer,
            "isSerialized": params.isSerialized,
            "whoResp":      params.whoResp,
            "releaseNum":   params.releaseNum,
            "overrideWarn": params.overrideWarn
        };

        return this.dataService.setSICreate(request).then(result => result.data);
    }

    getSiIdentificationData(params, lockRecord) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "risn":                     params.risn,
            "supplier":                 params.supplier,
            "siteCode":                 params.siteCode,
            "businessUnit":             userData.businessUnit,
            "masterBusinessUnit":       userData.masterBusinessUnit,
            "lotQty":                   params.lotQty,
            "whoModified":              userData.loginId,
            "poNumber":                 params.poNumber,
            "poLine":                   params.lineNumber,
            "partNumber":               params.partNumber,
            //"partRevision": params.partRevision,
            "manufacturer":             params.manufacturer,
            "inspStatus":               params.inspStatus,
            "allowRiUseCriteriaStatus": userData.consolidatedSecurityGroup.allowRiUseCriteriaStatus,
            "securityGroups":           userData.securityGroups,
            "lockRecord":               lockRecord
            //"serials":  ["AK2001","AK2002"] //TODO Need to update

        };

        return this.dataService.getSiIdentiData(request).then(result => result.data);
    }

    getSIRecordData(requestData) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "supplier":           requestData.supplier,
            "businessUnit":       userData.businessUnit,
            "masterBusinessUnit": userData.masterBusinessUnit,
            "poNumber":           requestData.poNumber,
            "poLine":             requestData.poLineNumber,
            "releaseNum":         requestData.releaseNum,
            "siteCode":           requestData.siteCode,
            "reqPoLineNumSi":     requestData.reqPoLineNumSi
        };

        return this.dataService.getSIRecord(request).then(result => result.data);
    }

    validateSupplier(params) {
        return this.dataService.getSupplierName(params).then(result => result.data);
    }

    validatePO ( params ) {
        return this.dataService.validatePO( params ).then( result => result.data );
    }

    lockAudit(request) {
        return this.dataService.lockAudit(request).then(result => result.data);
    }

    unlockAudit(request) {
        return this.dataService.unlockAudit(request).then(result => result.data);
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SourceInspectionService(dataService);
    }
}

SourceInspectionService.factory.$inject = [ 'dataService' ];
export default SourceInspectionService;
