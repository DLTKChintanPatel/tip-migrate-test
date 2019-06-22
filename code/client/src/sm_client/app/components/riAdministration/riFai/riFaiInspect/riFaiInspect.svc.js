// LINT_TAG C3A14BC4786AB35DA2FA2C556C994F4D640F4BA047B29E830C77932588667893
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
