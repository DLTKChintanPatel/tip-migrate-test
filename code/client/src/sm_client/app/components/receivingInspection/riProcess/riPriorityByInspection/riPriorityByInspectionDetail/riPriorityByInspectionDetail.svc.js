// LINT_TAG 27A395B3024A9BD1B91E215A531B5F0616DDF0F60B2BDE5ECBB848683EBA885A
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
