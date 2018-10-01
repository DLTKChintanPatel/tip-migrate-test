// LINT_TAG CC74C2DEB512F6062FF9992ECCA9161C8BC813324ABA0328E4042F653EE21503
'use strict';

class ncReportsParetoService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getNcTypeList ( modLinkFrom, typeSrClass ) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit,
            "modLinkFrom":  modLinkFrom,
            "typeSrClass":  typeSrClass ? typeSrClass : "",
        };
        return this.dataService.getNcTypeList( request ).then( result => result.data );
    }

    static factory (dataService) {
        return new ncReportsParetoService(dataService);
    }
}

ncReportsParetoService.factory.$inject = ['dataService'];
export default ncReportsParetoService;