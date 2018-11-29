// LINT_TAG 9AED99AE379964360FB74D8BEE8B7E5001EBF2E0DF758A31C125136841AD2DD1
'use strict';

class riMaintainLocByInspectionDetailService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getRiMaintainLocByInspList( params ) {
        return this.dataService.getRiMaintainLocByInspList( params ).then( result => result.data );
    }

    updateRiRecordLocation( params ) {
        return this.dataService.updateRiRecordLocation( params ).then( result => result.data );
    }

    static factory ( dataService ) {
        return new riMaintainLocByInspectionDetailService( dataService );
    }
}

riMaintainLocByInspectionDetailService.factory.$inject = [ 'dataService' ];
export default riMaintainLocByInspectionDetailService;
