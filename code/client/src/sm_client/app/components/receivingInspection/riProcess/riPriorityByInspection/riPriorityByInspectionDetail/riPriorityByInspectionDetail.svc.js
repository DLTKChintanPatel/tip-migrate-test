// LINT_TAG 4B943B0F3575A8D456396AA8E41083AA6ABDFA1EFDFA7D051F4F7FB28BDF4CDA
'use strict';

class riPriorityByInspectionDetailService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getRiPriorityByInspList( params ) {
        return this.dataService.getRiPriorityByInspList( params ).then( result => result.data );
    }

    updateRiRecordPriority( params ) {
        return this.dataService.updateRiRecordPriority( params ).then( result => result.data );
    }

    static factory ( dataService ) {
        return new riPriorityByInspectionDetailService( dataService );
    }
}

riPriorityByInspectionDetailService.factory.$inject = [ 'dataService' ];
export default riPriorityByInspectionDetailService;
