// LINT_TAG 6428EE677E3F2011B8DBBD8390641C66440B94E57AE5D84972CC53DB178A5951
'use strict';

class currentBusinessUnitService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getLoginIdData(params) {
        return this.dataService.getLoginIdData(params).then(result => result.data);
    }

    getMemoText (request) {
        return this.dataService.getMemo( request ).then(result => result.data);
    }

    static factory (dataService) {
        return new currentBusinessUnitService(dataService);
    }
}

currentBusinessUnitService.factory.$inject = [ 'dataService' ];
export default currentBusinessUnitService;
