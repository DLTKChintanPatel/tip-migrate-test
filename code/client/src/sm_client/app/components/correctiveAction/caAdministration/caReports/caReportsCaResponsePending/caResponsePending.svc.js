// LINT_TAG D0FB9069868F077D9066C1DEF22821209F1AD8671AF82207F6889EE0E3606C1F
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
