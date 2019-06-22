// LINT_TAG 28A266C982CC3F5B3AEEF78D549115EA4977ADB1E1B372F767618F7816E454A8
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
