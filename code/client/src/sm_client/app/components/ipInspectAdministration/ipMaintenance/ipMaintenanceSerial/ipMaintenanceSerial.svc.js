// LINT_TAG 360674F417650ABF6EB27042671F9F2B8D1518930EA59FAD4930EBB06D8780ED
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
