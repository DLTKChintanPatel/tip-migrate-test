// LINT_TAG F60FABC36BA72A1F1D26405FC8328D33CC758A21E8B064AE112495191D14B87E
'use strict';

class caResponsePendingService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCaTypeCurrentList() {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit
        };
        return this.dataService.getCaTypeCurrentList(request).then(result => result.data);
    }

    static factory(dataService) {
        return new caResponsePendingService(dataService);
    }
}

caResponsePendingService.factory.$inject = [ 'dataService' ];
export default caResponsePendingService;
