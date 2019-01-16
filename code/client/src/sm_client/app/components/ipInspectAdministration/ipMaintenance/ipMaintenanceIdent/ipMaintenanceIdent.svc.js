// LINT_TAG 5EC2C8CBEFEB492B386260184C80BDD084538C54B4336140322B26D04EBA3A82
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
