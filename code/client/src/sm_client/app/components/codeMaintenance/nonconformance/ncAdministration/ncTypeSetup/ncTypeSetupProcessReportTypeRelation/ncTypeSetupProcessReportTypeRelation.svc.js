// LINT_TAG 76EEBBA27F56544B3C3B704EAB5281B50EBACA88A7074CD18B0FE31D5239F1F3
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