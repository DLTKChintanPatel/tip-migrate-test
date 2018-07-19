'use strict';
import $log from 'hlog';

class AuditListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    // TODO remove this call
    getAuditListData() {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "suppliers": userData.suppliers,
            "businessUnit": userData.businessUnit
        }
        return this.dataService.getAuditList(request).then(result => result.data);
    }
    
    static factory(dataService) {
        return new AuditListService(dataService);
    }
}

AuditListService.factory.$inject = ['dataService'];
export default AuditListService;


