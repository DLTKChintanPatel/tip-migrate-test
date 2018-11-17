// LINT_TAG 79334A5CA566811747AE6D75408F063EECA26A193E04DCE80E3EFA795E707942
'use strict';

class caReportsParetoService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getCaTypeCurrentList () {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit
        };
        return this.dataService.getCaTypeCurrentList( request ).then( result => result.data );
    }

    static factory (dataService) {
        return new caReportsParetoService(dataService);
    }
}

caReportsParetoService.factory.$inject = ['dataService'];
export default caReportsParetoService;
