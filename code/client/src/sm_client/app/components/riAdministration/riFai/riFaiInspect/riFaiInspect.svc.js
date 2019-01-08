// LINT_TAG EC343E72C646980F260AE1EC4863F6F1890AA4022C1EEA4B624C1F153B265A4E
'use strict';
import $log from 'hlog';

class riFaiInspectService {
    constructor ( dataService ) {
        $log.info( "riFaiInspectService" );
        this.dataService = dataService;
    }

    getMemoText ( request ) {
        return this.dataService.getMemo( request ).then( result => result.data );
    }

    riFaiSaveUpdate( params ) {
        return this.dataService.riFaiSaveUpdate( params ).then( result => result.data );
    }

    getFaiTraceListColumns ( lang ) {
        return [
            {
                "alignment": "center",
                "dataField": 'serialNum',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'qtySn',
                "caption":   lang.QUANTITY
            },
            {
                "alignment": "center",
                "dataField": 'dateCode',
                "caption":   lang.DATE_CODE
            },
            {
                "alignment": "center",
                "dataField": 'heatCode',
                "caption":   lang.HEAT_CODE
            },
            {
                "alignment": "center",
                "dataField": 'lotCode',
                "caption":   lang.LOT_CODE
            },
            {
                "alignment": "center",
                "dataField": 'traceCode',
                "caption":   lang.TRACE_CODE
            },
            {
                "alignment": "center",
                "dataField": 'storedUid',
                "caption":   lang.STORED_UID
            },
            {
                "alignment": "center",
                "dataField": 'concatenatedUid',
                "caption":   lang.CONCATENATED_UID,
            },
        ];
    }

    static factory ( dataService ) {
        return new riFaiInspectService( dataService );
    }
}

riFaiInspectService.factory.$inject = [ 'dataService' ];
export default riFaiInspectService;
