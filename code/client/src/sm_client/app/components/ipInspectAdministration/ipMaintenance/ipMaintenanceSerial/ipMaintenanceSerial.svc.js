// LINT_TAG C28AFA8943A1C69AFFCE111725C75E09B56BF4346364F967340CA86F04FC488F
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
