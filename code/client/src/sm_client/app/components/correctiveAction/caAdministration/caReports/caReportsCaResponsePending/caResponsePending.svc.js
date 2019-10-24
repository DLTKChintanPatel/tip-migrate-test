// LINT_TAG 4764072E38C8B41A57777DE0CBCB844F30AD25D678F4E47EBE5CCEE6F74B0095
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
