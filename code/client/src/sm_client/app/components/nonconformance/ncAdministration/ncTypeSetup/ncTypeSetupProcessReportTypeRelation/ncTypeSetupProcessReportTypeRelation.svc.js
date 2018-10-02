// LINT_TAG DFB7C4013F3A595F7ED01A71A510EA84EFF39FBA443DE000F4888AF673AEF824
'use strict';
import $log from 'hlog';

class ncTypeSetupProcessReportTypeRelationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getNcTypeToNcProcessReportType(request){
        return this.dataService.getNcTypeToNcProcessReportType( request ).then( result => result.data );
    }

    createUpdateDeleteNcTypeToNcProcReportType(request){
        return this.dataService.createUpdateDeleteNcTypeToNcProcReportType( request ).then( result => result.data );
    }

    static factory (dataService) {
        return new ncTypeSetupProcessReportTypeRelationService(dataService);
    }
}

ncTypeSetupProcessReportTypeRelationService.factory.$inject = ['dataService'];
export default ncTypeSetupProcessReportTypeRelationService;