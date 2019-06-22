// LINT_TAG F1B2C9697232107F09BCA19C921CF48DDE21A68563EFE1689A02517BBC04B6C7
'use strict';
import $log from 'hlog';

class ipMaintenanceIdentService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveIPInspectDTO ( params ) {
        return this.dataService.updateIpRecord( params ).then( data => data.data );
    }

    static factory ( dataService ) {
        return new ipMaintenanceIdentService( dataService );
    }
}

ipMaintenanceIdentService.factory.$inject = [ 'dataService' ];
export default ipMaintenanceIdentService;
