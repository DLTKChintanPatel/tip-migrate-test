// LINT_TAG 36C362BE707CB9D84313362C405A41D0BFA4BC9D312681EBF0DA4ABF33EC97CC
'use strict';
import $log from 'hlog';

class ipMaintenanceSerialService {
    constructor ( dataService ) {
        $log.info( "ipMaintenanceSerialService" );
        this.dataService = dataService;
    }

    getIpMaintenanceSerialColumns ( lang ) {
        return [
            {
                "alignment": "center",
                "dataField": '',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": "center",
                "dataField": '',
                "caption":   lang.DISPOSITION_STATUS
            },
        ];
    }

    static factory ( dataService ) {
        return new ipMaintenanceSerialService( dataService );
    }
}

ipMaintenanceSerialService.factory.$inject = [ 'dataService' ];
export default ipMaintenanceSerialService;
