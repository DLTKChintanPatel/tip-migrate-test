'use strict';
import $log from 'hlog';

class tcDetailService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    filterTraceableConfiguration ( params ) {
        return this.dataService.filterTraceableConfiguration( params ).then( result => result.data );
    }

    getPartData ( params ) {
        return this.dataService.getItemMaster( params ).then ( data => data.data );
    }

    updateTcLowerLevel ( params ) {
        return this.dataService.updateTcLowerLevel( params ).then( result => result.data );
    }

    getTcManageIndentureList ( request ) {
        return this.dataService.getTcManageIndentureList( request ).then( result => result.data );
    }

    getLowerLevelGridColumns ( lang, userCanEdit, domain ) {
        $log.info( "getLowerLevelGridColumns: ", userCanEdit );
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'ulSerialNumber',
                "allowEditing": false,
                "caption":      lang.UPPER_LEVEL_SERIAL_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'llPartNumber',
                "allowEditing": userCanEdit && domain.snPwadmin.allowLowerConfigInsert == 'T',
                "caption":      lang.LOWER_LEVEL_PART_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'llSerialNumber',
                "allowEditing": userCanEdit,
                "caption":      lang.LOWER_LEVEL_SERIAL_NUMBER,
                "lookup": {
                    dataSource: null,
                    allowClearing: true
                }
            },
            {
                "alignment":    'center',
                "dataField":    'llRefDesignator',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeNontraceFields == 'T',
                "caption":      lang.REFERENCE_DESIGNATOR
            },
            {
                "alignment":    'center',
                "dataField":    'llQuantity',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeNontraceFields == 'T',
                "caption":      lang.QUANTITY
            },
            {
                "alignment":    'center',
                "dataField":    'llDesignRevision',
                "allowEditing": userCanEdit && domain.snPwadmin.allowEditDesignRev == 'T',
                "caption":      lang.LOWER_LEVEL_DESIGN_REVISION
            },
            {
                "alignment":    'center',
                "dataField":    'llPartRevision',
                "allowEditing": userCanEdit,
                "caption":      lang.LOWER_LEVEL_BUILD_REVISION
            },
            {
                "alignment":    'center',
                "dataField":    'allowRevDifference',
                "allowEditing": userCanEdit && domain.snPwadmin.allowEditRevDiffInConfig == 'T',
                "caption":      lang.ALLOW_REVISION_DIFFERENCE,
                "visible":      domain.snSetup.activateRevDeffCheck == 'T'
            },
            {
                "alignment":    'center',
                "dataField":    'lotCode',
                "allowEditing": userCanEdit,
                "caption":      lang.LOWER_LEVEL_LOT_CODE,
                "lookup": {
                    dataSource: null,
                    allowClearing: true
                }
            },
            {
                "alignment":    'center',
                "dataField":    'dateCode',
                "allowEditing": userCanEdit,
                "caption":      lang.LOWER_LEVEL_DATE_CODE,
                "lookup": {
                    dataSource: null,
                    allowClearing: true
                }
            },
            {
                "alignment":    'center',
                "dataField":    'heatCode',
                "allowEditing": userCanEdit,
                "caption":      lang.LOWER_LEVEL_HEAT_CODE,
                "lookup": {
                    dataSource: null,
                    allowClearing: true
                }
            },
            {
                "alignment":    'center',
                "dataField":    'traceCode',
                "allowEditing": userCanEdit,
                "caption":      lang.LOWER_LEVEL_TRACE_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'receiverNumber',
                "allowEditing": userCanEdit,
                "caption":      lang.LOWER_LEVEL_RECEIVER_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'workOrder',
                "allowEditing": userCanEdit,
                "caption":      lang.LOWER_LEVEL_WORK_ORDER
            },
            {
                "alignment":    'center',
                "dataField":    'traceBySerialNumber',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":      lang.TRACE_BY_SERIAL_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'traceByLotCode',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":      lang.TRACE_BY_LOT_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'traceByDateCode',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":      lang.TRACE_BY_DATE_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'traceByHeatCode',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":      lang.TRACE_BY_HEAT_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'traceByReceiverNumber',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":      lang.TRACE_BY_RECEIVER_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'traceByWorkOrder',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":      lang.TRACE_BY_WORK_ORDER
            },
            {
                "alignment":    'center',
                "dataField":    'traceByTraceCode',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":      lang.TRACE_BY_TRACE_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'traceByUid',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":      lang.TRACE_BY_UID
            },
            {
                "alignment":    'center',
                "dataField":    'llUlsn',
                "allowEditing": false,
                "caption":      lang.LL_ULSN
            },
            {
                "alignment":    'center',
                "dataField":    'llsn',
                "allowEditing": false,
                "caption":      lang.LLSN
            },
            {
                "alignment":    'center',
                "dataField":    'softwareRequired',
                "allowEditing": false,
                "caption":      lang.SOFTWARE_REQUIRED
            },
            {
                "alignment":    'center',
                "dataField":    'softwareType',
                "allowEditing": false,
                "caption":      lang.SOFTWARE_TYPE
            },
            {
                "alignment":    'center',
                "dataField":    'softwareCscName',
                "allowEditing": userCanEdit,
                "caption":      lang.SOFTWARE_NAME
            },
            {
                "alignment":    'center',
                "dataField":    'softwareVersion',
                "allowEditing": userCanEdit,
                "caption":      lang.SOFTWARE_VERSION
            },
            {
                "alignment":    'center',
                "dataField":    'itemType',
                "allowEditing": false,
                "caption":      lang.ITEM_TYPE
            },
            {
                "alignment":    'center',
                "dataField":    'ulRev',
                "allowEditing": false,
                "caption":      lang.REVISION
            }
        ];
        for(let i = 0; i < columns.length; i++) {
            columns[i].visibleIndex = i + 1;
        }
        return columns;
    }

    static factory ( dataService ) {
        return new tcDetailService( dataService );
    }
}

tcDetailService.factory.$inject = [ 'dataService' ];
export default tcDetailService;
