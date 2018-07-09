'use strict';
import $log from 'hlog';

class tcDetailService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getSnSetup() {
        return this.dataService.getSnSetup().then(result => result.data);                    
    }

    getTraceableConfig ( params ) {
        return this.dataService.getTraceableConfig( params ).then( result => result.data );
    }

    getDrillUpTraceableConfig( params ) {
        return this.dataService.getDrillUpTraceableConfig( params ).then( result => result.data);
    }

    getTcLowerAudit ( params ) {
        return this.dataService.getTcLowerAudit( params ).then( result => result.data );
    }

    getMemoText ( request ) {
        return this.dataService.getMemo( request ).then( result => result.data );
    }

    getTcManageIndentureList ( request ) {
        return this.dataService.getTcManageIndentureList( request ).then( result => result.data );
    }

    getPartData ( params ) {
        return this.dataService.getItemMaster( params ).then ( data => data.data );
    }

    updateTcLowerLevel ( params ) {
        return this.dataService.updateTcLowerLevel( params ).then( result => result.data );
    }

    tcUlCompletionValidation(params){
        return this.dataService.tcUlCompletionValidation( params ).then( result => result.data );
    }

    completeTraceableConfigureation(params){
        return this.dataService.completeTraceableConfigureation( params ).then( result => result.data );
    }

    checkLowerLevelRowInputs(qryParms){
        // $log.info('checkLowerLevelRowInputs()', qryParms);
          return this.dataService.checkLowerLevelRowInputs(qryParms).then(result => result.data);            
    }

    checkTcLlDups(qryParms){
        $log.info('checkTcLlDups()', qryParms);
          return this.dataService.checkTcLlDups(qryParms).then(result => result.data);            
    }

    validateLowerLevel(qryParms){
        $log.info('validateLowerLevel()', qryParms)
        return this.dataService.validateLowerLevel(qryParms).then(result => result.data);
    }

    getLowerLevelGridColumns ( lang, userCanEdit, domain ) {
        $log.info( "getLowerLevelGridColumns: ", userCanEdit );
        let columns = [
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
                "dataField":    'llPartNumber',
                "allowEditing": userCanEdit && domain.snPwadmin.allowLowerConfigInsert == 'T',
                "caption":      lang.LOWER_LEVEL_PART_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'partDesc',
                "allowEditing": false,
                "caption":      lang.DESCRIPTION
            },
            {
                "alignment":    'center',
                "dataField":    'partCriticality',
                "allowEditing": false,
                "caption":      lang.PART_CRITICALITY_CODE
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
                "dataField":    'drawingRev',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeNontraceFields == 'T',
                "caption":      lang.LOWER_LEVEL_DRAWING_REVISION
            },
            {
                "alignment":    'center',
                "dataField":    'drawingNumber',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeNontraceFields == 'T',
                "caption":      lang.LOWER_LEVEL_DRAWING_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'llRefDesignator',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeNontraceFields == 'T',
                "caption":      lang.REFERENCE_DESIGNATOR
            },
            {
                "alignment":    'center',
                "dataField":    'llOrder',
                "allowEditing": false,
                "caption":      lang.DISPLAY_ORDER
            },
            {
                "alignment":    'center',
                "dataField":    'llQuantity',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeNontraceFields == 'T',
                "caption":      lang.QUANTITY
            },
            {
                "alignment":    'center',
                "dataField":    'llQtyType',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeNontraceFields == 'T',
                "caption":      lang.QUANTITY
            },
            {
                "alignment":    'center',
                "dataField":    'totalQuantity',
                "allowEditing": false,
                "caption":      lang.TOTAL_QUANTITY
            },
            {
                "alignment":    'center',
                "dataField":    'lotCode',
                "allowEditing": userCanEdit,
                "caption":      lang.LOT_CODE,
                "lookup": {
                    dataSource: null,
                    allowClearing: true
                }
            },
            {
                "alignment":    'center',
                "dataField":    'dateCode',
                "allowEditing": userCanEdit,
                "caption":      lang.DATE_CODE,
                "lookup": {
                    dataSource: null,
                    allowClearing: true
                }
            },
            {
                "alignment":    'center',
                "dataField":    'receiverNumber',
                "allowEditing": userCanEdit,
                "caption":      lang.RECEIVER_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'heatCode',
                "allowEditing": userCanEdit,
                "caption":      lang.HEAT_CODE,
                "lookup": {
                    dataSource: null,
                    allowClearing: true
                }
            },
            {
                "alignment":    'center',
                "dataField":    'traceCode',
                "allowEditing": userCanEdit,
                "caption":      lang.TRACE_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'workOrder',
                "allowEditing": userCanEdit,
                "caption":      lang.WORK_ORDER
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
                "dataField":    'traceByReceiverNumber',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":      lang.TRACE_BY_RECEIVER_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'traceByHeatCode',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":      lang.TRACE_BY_HEAT_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'traceByTraceCode',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":      lang.TRACE_BY_TRACE_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'traceByWorkOrder',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":      lang.TRACE_BY_WORK_ORDER
            },
            {
                "alignment":    'center',
                "dataField":    'traceByUid',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":      lang.TRACE_BY_UID
            },
            {
                "alignment":    'center',
                "dataField":    'traceByShelfLife',
                "allowEditing": false,
                "caption":      lang.TRACE_BY_SHELF_LIFE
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
                "dataField":    'llComponentFindNumber',
                "allowEditing": false,
                "caption":      lang.COMPONENT_FIND_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'llComponentLnNumber',
                "allowEditing": false,
                "caption":      lang.COMPONENT_LINE_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'llComponentType',
                "allowEditing": false,
                "caption":      lang.COMPONENT_TYPE
            },
            {
                "alignment":    'center',
                "dataField":    'llComponentRelease',
                "allowEditing": false,
                "caption":      lang.COMPONENT_RELEASED
            },
            {
                "alignment":    'center',
                "dataType":     "date",
                "dataField":    'llComponentReleaseDate',
                "allowEditing": false,
                "caption":      lang.COMPONENT_RELEASE_DATE
            },
            {
                "alignment":    'center',
                "dataField":    'llComponentBomConfigId',
                "allowEditing": false,
                "caption":      lang.BOM_CONFIGURATION_ID
            },
            {
                "alignment":    'center',
                "dataField":    'llMakeBuy',
                "allowEditing": false,
                "caption":      lang.MAKE_OR_BUY
            },
            {
                "alignment":    'center',
                "dataType":     "date",
                "dataField":    'llEffectStartDate',
                "allowEditing": false,
                "caption":      lang.COMPONENT_EFFECTIVE_START_DATE
            },
            {
                "alignment":    'center',
                "dataType":     "date",
                "dataField":    'llEffectEndDate',
                "allowEditing": false,
                "caption":      lang.COMPONENT_EFFECTIVE_END_DATE
            },
            {
                "alignment":    'center',
                "dataField":    'storedUid',
                "allowEditing": false,
                "caption":      lang.STORED_UID
            },
            {
                "alignment":    'center',
                "dataField":    'concatenatedUid',
                "allowEditing": false,
                "caption":      lang.CONCATENATED_UID
            },
            {
                "alignment":    'center',
                "dataField":    'lifeCycleDuration',
                "allowEditing": false,
                "caption":      lang.LIFE_CYCLE_DURATION
            },
            {
                "alignment":    'center',
                "dataField":    'timeControlledItem',
                "allowEditing": false,
                "caption":      lang.TIME_CONTROLLED_ITEM
            },
            {
                "alignment":    'center',
                "dataField":    'lineReplaceableUnit',
                "allowEditing": false,
                "caption":      lang.LINE_REPLACEABLE_UNIT
            },
            {
                "alignment":    'center',
                "dataField":    'customerReportable',
                "allowEditing": false,
                "caption":      lang.CUSTOMER_REPORTABLE
            },
            {
                "alignment":    'center',
                "dataField":    'llCustCode',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeNontraceFields == 'T',
                "caption":      lang.CUSTOMER_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'rawUid',
                "allowEditing": false,
                "caption":      lang.RAW_UID
            },
            {
                "alignment":    'center',
                "dataField":    'uidConfirmed',
                "allowEditing": false,
                "caption":      lang.UID_CONFIRMED
            },
            {
                "alignment":    'center',
                "dataType":     "date",
                "dataField":    'dateConfirmed',
                "allowEditing": false,
                "caption":      lang.DATE_UID_CONFIRMED
            },
            {
                "alignment":    'center',
                "dataField":    'whoConfirmed',
                "allowEditing": false,
                "caption":      lang.UID_CONFIRMED_BY
            },
            {
                "alignment":    'center',
                "dataField":    'buildComment',
                "allowEditing": userCanEdit,
                "caption":      lang.BUILD_COMMENT
            },
            {
                "alignment":    'center',
                "dataField":    'componentRev',
                "allowEditing": false,
                "caption":      lang.COMPONENT_REVISION
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "allowEditing": false,
                "caption":      lang.REVISED_BY
            },
            {
                "alignment":    'center',
                "dataType":     "date",
                "dataField":    'dateModified',
                "allowEditing": false,
                "caption":      lang.DATE_REVISED
            },
            {
                "alignment":    'center',
                "dataField":    'qaConfirmed',
                "allowEditing": false,
                "caption":      lang.CONFIRMED
            },
            {
                "alignment":    'center',
                "dataType":     "date",
                "dataField":    'dateQaConfirmed',
                "allowEditing": false,
                "caption":      lang.DATE_CONFIRMED
            },
            {
                "alignment":    'center',
                "dataField":    'whoQaConfirmed',
                "allowEditing": false,
                "caption":      lang.CONFIRMED_BY
            },
            {
                "alignment":    'center',
                "dataField":    'supplier',
                "allowEditing": userCanEdit,
                "caption":      lang.SUPPLIER
            },
            {
                "alignment":    'center',
                "dataField":    'externallyManaged',
                "allowEditing": false,
                "caption":      lang.EXTERNALLY_MANAGED
            },
            {
                "alignment":    'center',
                "dataField":    'faiNumber',
                "allowEditing": userCanEdit,
                "caption":      lang.FAI_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'llPartPlanner',
                "allowEditing": false,
                "caption":      lang.PART_PLANNER
            },
            {
                "alignment":    'center',
                "dataField":    'phantomNextAssembly',
                "allowEditing": false,
                "caption":      lang.PHANTOM_NEXT_ASSEMBLY
            },
            {
                "alignment":    'center',
                "dataField":    'ecpNumber',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeNontraceFields == 'T',
                "caption":      lang.ECP_NUMBER
            },
            {
                "alignment":                 'center',
                "dataField":                 'operationCode',
                "allowEditing":              false,
                "visible":                   false,
                "caption":                   lang.OPERATION_CODE
            }

        ];
        return columns;
    }

    getTccTop () {
        let tccTopView = [
            {
                "id":               "operationCode",
                "elementType":      "searchableinput",
                "displayLabelID":   "OPERATION_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "tccData",
                "bindValue":        "operationCode",
                "ngClickEventName": "openOperationFind"
            },
            {
                "id":               "tccWorkOrder",
                "elementType":      "searchableinput",
                "displayLabelID":   "WORK_ORDER",
                "isVisible":        true,
                "isReadOnly":       true,
                "isRequired":       true,
                "drawRedBorder":    false,
                "dataSourceName":   "tccData",
                "bindValue":        "workOrder",
                "ngClickEventName": "openTccWorkOrderFind",
            },
            {
                "id":               "tccPartNumber",
                "elementType":      "searchableinput",
                "displayLabelID":   "PART_NUMBER",
                "isVisible":        true,
                "isReadOnly":       true,
                "isRequired":       true,
                "drawRedBorder":    false,
                "dataSourceName":   "tccData",
                "bindValue":        "partNumber",
                "ngClickEventName": "openTccPartFind"
            },
            {
                "id":             "tccPartRevision",
                "elementType":    "input",
                "displayLabelID": "PART_REVISION",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     true,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "partRevision"
            },
            {
                "id":             "tccSerialNumber",
                "elementType":    "input",
                "displayLabelID": "SERIAL_NUMBER",
                "isVisible":      false,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "serialNumber"
            }
        ];
        return tccTopView;
    }

    getTccMiddle () {
        let tccMiddleView = [
            {
                "id":             "tccQuantity",
                "elementType":    "number",
                "displayLabelID": "QUANTITY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "quantity"
            },
            {
                "id":             "tccLotCode",
                "elementType":    "input",
                "displayLabelID": "LOT_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "lotCode"
            },
            {
                "id":             "tccDateCode",
                "elementType":    "input",
                "displayLabelID": "DATE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "dateCode"
            },
            {
                "id":             "tccHeatCode",
                "elementType":    "input",
                "displayLabelID": "HEAT_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "heatCode"
            },
            {
                "id":             "tccTraceCode",
                "elementType":    "input",
                "displayLabelID": "TRACE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "traceCode"
            },
            {
                "id":             "tccReceiverNum",
                "elementType":    "input",
                "displayLabelID": "TRACE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "receiverNum"
            }
        ];
        return tccMiddleView;
    }

    getTccBottom () {
        let tccBottomView = [
            {
                "id":             "useTraceBom",
                "elementType":    "uicheckbox",
                "displayLabelID": "USE_TRACE_BOM",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "useTraceBom"
            },
            {
                "id":             "usePickList",
                "elementType":    "uicheckbox",
                "displayLabelID": "USE_WO_PICK_LIST",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "usePickList"
            },
            {
                "id":             "ulComments",
                "elementType":    "textarea",
                "displayLabelID": "UPPER_LEVEL_COMMENTS",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "ulComments"
            }
        ];
        return tccBottomView;
    }

    static factory ( dataService ) {
        return new tcDetailService( dataService );
    }
}

tcDetailService.factory.$inject = [ 'dataService' ];
export default tcDetailService;
