// LINT_TAG FCD4956ED90D35A39DFCF8AE7587B3F2FFA64E5400905328AA78B6CA6E4AA610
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
