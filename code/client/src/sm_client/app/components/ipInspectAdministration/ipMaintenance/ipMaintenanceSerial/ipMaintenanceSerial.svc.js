// LINT_TAG E3CB94B0D69FC6FFAB83812DA4ABF3074DE44F17F5B591AB9D8E14DC3FE35151
'use strict';
import $log from 'hlog';

class ipMaintenanceSerialService {
    constructor ( dataService ) {
        $log.info( "ipMaintenanceSerialService" );
        this.dataService = dataService;
    }

    getSerialColumn ( lang ) {
        return [
            {
                "alignment": "center",
                "dataField": 'serialNum',
                "caption":   lang.SERIAL_NUMBER
            }
        ];
    }

    getIpMaintenanceSerialColumns ( lang ) {
        return [
            {
                "alignment": "center",
                "dataField": 'serialNum',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'mrpStatus',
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
