'use strict';
import $log from 'hlog';

class sourceIdentificationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getInitiatedCritData(params){
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "risn": params.risn,
            "supplier": params.supplier,
            "siteCode":params.siteCode,
            "businessUnit": userData.businessUnit,
            "masterBusinessUnit": userData.masterBusinessUnit,
            "whoModified":userData.loginId,
            "poNumber": params.poNumber,
            "poLine": params.lineNumber,
            "releaseNum": params.releaseNum,
            "partNumber": params.partNumber,
            "partRevision": params.partRevision,
            "manufacturer":params.manufacturer,
            "inspStatus": params.inspStatus,
            "lotQty": params.lotQty,
            "allowRiUseCriteriaStatus": userData.consolidatedSecurityGroup.allowRiUseCriteriaStatus,
            //beginningSN
            //endingSN
            "serials":  ["AK2001"] //TODO Need to update
            
        }
        return this.dataService.getInitiatedCritData(request).then(result => result.data);
        
    }

    

      static factory(dataService) {
        return new sourceIdentificationService(dataService);
    }
}

sourceIdentificationService.factory.$inject = ['dataService'];
export default sourceIdentificationService;
