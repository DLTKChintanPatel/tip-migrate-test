// LINT_TAG E560220D332183C12A7CCB23940111C9DE82666979409EA027472A3C1B6CDD9F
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
