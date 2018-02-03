'use strict';
import $log from 'hlog';

class sourceIdentificationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getInitiatedCritData(params){
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "risn": params.riRecord.risn,
            "supplier": params.riRecord.supplier,
            "siteCode":params.riRecord.siteCode,
            "businessUnit": userData.businessUnit,
            "masterBusinessUnit": userData.masterBusinessUnit,
            "whoModified":userData.loginId,
            "poNumber": params.riRecord.poNumber,
            "poLine": params.riRecord.lineNumber,
            "releaseNum": params.riRecord.releaseNum,
            "partNumber": params.riRecord.partNumber,
            "partRevision": params.riRecord.partRevision,
            "manufacturer":params.riRecord.manufacturer,
            "inspStatus": params.riRecord.inspStatus,
            "lotQty": params.riRecord.lotQty,
            "allowRiUseCriteriaStatus": userData.consolidatedSecurityGroup.allowRiUseCriteriaStatus,
            //beginningSN
            //endingSN
            "serials": params.serials // ["AK2001"] //TODO Need to update

        }
        return this.dataService.getInitiatedCritData(request).then(result => result.data);

    }



      static factory(dataService) {
        return new sourceIdentificationService(dataService);
    }
}

sourceIdentificationService.factory.$inject = ['dataService'];
export default sourceIdentificationService;
