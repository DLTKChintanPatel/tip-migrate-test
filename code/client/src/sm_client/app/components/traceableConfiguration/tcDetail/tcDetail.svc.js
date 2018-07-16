'use strict';
import $log from 'hlog';

class tcDetailService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    filterTraceableConfiguration ( params ) {
        return this.dataService.filterTraceableConfiguration( params ).then( result => result.data );
    }

    getSnSetup () {
        return this.dataService.getSnSetup().then( result => result.data );
    }

    getTraceableConfig ( params ) {
        return this.dataService.getTraceableConfig( params ).then( result => result.data );
    }

    getDrillUpTraceableConfig ( params ) {
        return this.dataService.getDrillUpTraceableConfig( params ).then( result => result.data );
    }
    
    getTcLowerLevelAudit ( params ) {
        return this.dataService.getTcLowerLevelAudit( params ).then( result => result.data );
    }

    getTcUpperLevelAudit ( params ) {
        return this.dataService.getTcUpperLevelAudit( params ).then( result => result.data );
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

    tcUlCompletionValidation ( params ) {
        return this.dataService.tcUlCompletionValidation( params ).then( result => result.data );
    }

    completeTraceableConfigureation ( params ) {
        return this.dataService.completeTraceableConfigureation( params ).then( result => result.data );
    }

    checkLowerLevelRowInputs ( qryParms ) {
        // $log.info('checkLowerLevelRowInputs()', qryParms);
        return this.dataService.checkLowerLevelRowInputs( qryParms ).then( result => result.data );
    }

    checkTcLlDups ( qryParms ) {
        $log.info( 'checkTcLlDups()', qryParms );
        return this.dataService.checkTcLlDups( qryParms ).then( result => result.data );
    }

    validateLowerLevel ( qryParms ) {
        $log.info( 'validateLowerLevel()', qryParms );
        return this.dataService.validateLowerLevel( qryParms ).then( result => result.data );
    }

    getLowerLevelGridColumns ( lang, userCanEdit, domain, isMassDataEntry ) {
        $log.info( "getLowerLevelGridColumns: ", userCanEdit );
        let massDataEntryActivation = isMassDataEntry ? true : false;
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'ulSerialNumber',
                "allowEditing": false,
                "visible":      massDataEntryActivation,
                "caption":      lang.UPPER_LEVEL_SERIAL_NUMBER //MDA
            },
            {
                "alignment":    'center',
                "dataField":    'llSerialNumber',
                "allowEditing": userCanEdit,
                "caption":      lang.LOWER_LEVEL_SERIAL_NUMBER,
                "lookup":       {
                    "dataSource":    null,
                    "allowClearing": true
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
                "visible":      !massDataEntryActivation,
                "caption":      lang.DESCRIPTION
            },
            {
                "alignment":    'center',
                "dataField":    'partCriticality',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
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
                "alignment":          'center',
                "dataField":          'allowRevDifference',
                "allowEditing":       userCanEdit && domain.snPwadmin.allowEditRevDiffInConfig == 'T',
                "caption":            lang.ALLOW_REVISION_DIFFERENCE,
                "visible":            domain.snSetup.activateRevDeffCheck == 'T',
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.allowRevDifference == 'T' || data.allowRevDifference == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue );
                }
            },
            {
                "alignment":    'center',
                "dataField":    'drawingRev',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeNontraceFields == 'T',
                "visible":      !massDataEntryActivation,
                "caption":      lang.LOWER_LEVEL_DRAWING_REVISION
            },
            {
                "alignment":    'center',
                "dataField":    'drawingNumber',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeNontraceFields == 'T',
                "visible":      !massDataEntryActivation,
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
                "visible":      !massDataEntryActivation,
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
                "visible":      !massDataEntryActivation,
                "caption":      lang.QUANTITY_TYPE
            },
            {
                "alignment":    'center',
                "dataField":    'totalQuantity',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang.TOTAL_QUANTITY
            },
            {
                "alignment":    'center',
                "dataField":    'lotCode',
                "allowEditing": userCanEdit,
                "caption":      !massDataEntryActivation ? lang.LOT_CODE : lang.LOWER_LEVEL_LOT_CODE,
                "lookup":       {
                    "dataSource":    null,
                    "allowClearing": true
                }
            },
            {
                "alignment":    'center',
                "dataField":    'dateCode',
                "allowEditing": userCanEdit,
                "caption":      !massDataEntryActivation ? lang.DATE_CODE : lang.LOWER_LEVEL_DATE_CODE,
                "lookup":       {
                    "dataSource":    null,
                    "allowClearing": true
                }
            },
            {
                "alignment":    'center',
                "dataField":    'receiverNumber',
                "allowEditing": userCanEdit,
                "caption":      !massDataEntryActivation ? lang.RECEIVER_NUMBER : lang.LOWER_LEVEL_RECEIVER_NUMBER,
            },
            {
                "alignment":    'center',
                "dataField":    'heatCode',
                "allowEditing": userCanEdit,
                "caption":      !massDataEntryActivation ? lang.HEAT_CODE : lang.LOWER_LEVEL_HEAT_CODE,
                "lookup":       {
                    "dataSource":    null,
                    "allowClearing": true
                }
            },
            {
                "alignment":    'center',
                "dataField":    'traceCode',
                "allowEditing": userCanEdit,
                "caption":      !massDataEntryActivation ? lang.TRACE_CODE : lang.LOWER_LEVEL_TRACE_CODE,
            },
            {
                "alignment":    'center',
                "dataField":    'workOrder',
                "allowEditing": userCanEdit,
                "caption":      lang.WORK_ORDER
            },
            {
                "alignment":          'center',
                "dataField":          'traceBySerialNumber',
                "allowEditing":       userCanEdit && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":            lang.TRACE_BY_SERIAL_NUMBER,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceBySerialNumber == 'T' || data.traceBySerialNumber == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue );
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByLotCode',
                "dataType":           'boolean',
                "allowEditing":       userCanEdit && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":            lang.TRACE_BY_LOT_CODE,
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByLotCode == 'T' || data.traceByLotCode == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue );
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByDateCode',
                "allowEditing":       userCanEdit && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":            lang.TRACE_BY_DATE_CODE,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByDateCode == 'T' || data.traceByDateCode == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue );
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByReceiverNumber',
                "allowEditing":       userCanEdit && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":            lang.TRACE_BY_RECEIVER_NUMBER,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByReceiverNumber == 'T' || data.traceByReceiverNumber == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue );
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByHeatCode',
                "allowEditing":       userCanEdit && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":            lang.TRACE_BY_HEAT_CODE,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByHeatCode == 'T' || data.traceByHeatCode == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue );
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByTraceCode',
                "allowEditing":       userCanEdit && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":            lang.TRACE_BY_TRACE_CODE,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByTraceCode == 'T' || data.traceByTraceCode == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue );
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByWorkOrder',
                "allowEditing":       userCanEdit && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":            lang.TRACE_BY_WORK_ORDER,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByWorkOrder == 'T' || data.traceByWorkOrder == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue );
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByUid',
                "allowEditing":       userCanEdit && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":            lang.TRACE_BY_UID,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByUid == 'T' || data.traceByUid == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue );
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByShelfLife',
                "allowEditing":       false,
                "visible":            !massDataEntryActivation,
                "caption":            lang.TRACE_BY_SHELF_LIFE,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByShelfLife == 'T' || data.traceByShelfLife == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue );
                }
            },
            {
                "alignment":    'center',
                "dataField":    'llUlsn',
                "allowEditing": false,
                "visible":      massDataEntryActivation,
                "caption":      lang.LL_ULSN //MDA
            },
            {
                "alignment":    'center',
                "dataField":    'llsn',
                "allowEditing": false,
                "visible":      massDataEntryActivation,
                "caption":      lang.LLSN //MDA
            },
            {
                "alignment":          'center',
                "dataField":          'softwareRequired',
                "allowEditing":       false,
                "caption":            lang.SOFTWARE_REQUIRED,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.softwareRequired == 'T' || data.softwareRequired == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue );
                }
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
                "visible":      !massDataEntryActivation,
                "caption":      lang.COMPONENT_FIND_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'llComponentLnNumber',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang.COMPONENT_LINE_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'llComponentType',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang.COMPONENT_TYPE
            },
            {
                "alignment":          'center',
                "dataField":          'llComponentRelease',
                "allowEditing":       false,
                "visible":            !massDataEntryActivation,
                "caption":            lang.COMPONENT_RELEASED,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.llComponentRelease == 'T' || data.llComponentRelease == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue );
                }
            },
            {
                "alignment":    'center',
                "dataType":     "date",
                "dataField":    'llComponentReleaseDate',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang.COMPONENT_RELEASE_DATE
            },
            {
                "alignment":    'center',
                "dataField":    'llComponentBomConfigId',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang.BOM_CONFIGURATION_ID
            },
            {
                "alignment":    'center',
                "dataField":    'llMakeBuy',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang.MAKE_OR_BUY
            },
            {
                "alignment":    'center',
                "dataType":     "date",
                "dataField":    'llEffectStartDate',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang.COMPONENT_EFFECTIVE_START_DATE
            },
            {
                "alignment":    'center',
                "dataType":     "date",
                "dataField":    'llEffectEndDate',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang.COMPONENT_EFFECTIVE_END_DATE
            },
            {
                "alignment":    'center',
                "dataField":    'storedUid',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang.STORED_UID
            },
            {
                "alignment":    'center',
                "dataField":    'concatenatedUid',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang.CONCATENATED_UID
            },
            {
                "alignment":    'center',
                "dataField":    'lifeCycleDuration',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang.LIFE_CYCLE_DURATION
            },
            {
                "alignment":          'center',
                "dataField":          'timeControlledItem',
                "allowEditing":       false,
                "visible":            !massDataEntryActivation,
                "caption":            lang.TIME_CONTROLLED_ITEM,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.timeControlledItem == 'T' || data.timeControlledItem == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue );
                }
            },
            {
                "alignment":          'center',
                "dataField":          'lineReplaceableUnit',
                "allowEditing":       false,
                "visible":            !massDataEntryActivation,
                "caption":            lang.LINE_REPLACEABLE_UNIT,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.lineReplaceableUnit == 'T' || data.lineReplaceableUnit == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue );
                }
            },
            {
                "alignment":          'center',
                "dataField":          'customerReportable',
                "allowEditing":       false,
                "visible":            !massDataEntryActivation,
                "caption":            lang.CUSTOMER_REPORTABLE,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.customerReportable == 'T' || data.customerReportable == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue );
                }
            },
            {
                "alignment":    'center',
                "dataField":    'llCustCode',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeNontraceFields == 'T',
                "visible":      !massDataEntryActivation,
                "caption":      lang.CUSTOMER_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'rawUid',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang.RAW_UID
            },
            {
                "alignment":          'center',
                "dataField":          'uidConfirmed',
                "allowEditing":       false,
                "visible":            !massDataEntryActivation,
                "caption":            lang.UID_CONFIRMED,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.uidConfirmed == 'T' || data.uidConfirmed == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue );
                }
            },
            {
                "alignment":    'center',
                "dataType":     "date",
                "dataField":    'dateConfirmed',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang.DATE_UID_CONFIRMED
            },
            {
                "alignment":    'center',
                "dataField":    'whoConfirmed',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang.UID_CONFIRMED_BY
            },
            {
                "alignment":    'center',
                "dataField":    'buildComment',
                "allowEditing": userCanEdit,
                "visible":      !massDataEntryActivation,
                "caption":      lang.BUILD_COMMENT
            },
            {
                "alignment":    'center',
                "dataField":    'componentRev',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang.COMPONENT_REVISION
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang.REVISED_BY
            },
            {
                "alignment":    'center',
                "dataType":     "date",
                "dataField":    'dateModified',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang.DATE_REVISED
            },
            {
                "alignment":    'center',
                "dataField":    'qaConfirmed',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang.CONFIRMED
            },
            {
                "alignment":    'center',
                "dataType":     "date",
                "dataField":    'dateQaConfirmed',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang.DATE_CONFIRMED
            },
            {
                "alignment":    'center',
                "dataField":    'whoQaConfirmed',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang.CONFIRMED_BY
            },
            {
                "alignment":    'center',
                "dataField":    'supplier',
                "allowEditing": userCanEdit,
                "visible":      !massDataEntryActivation,
                "caption":      lang.SUPPLIER
            },
            {
                "alignment":          'center',
                "dataField":          'externallyManaged',
                "allowEditing":       false,
                "visible":            !massDataEntryActivation,
                "caption":            lang.EXTERNALLY_MANAGED,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.externallyManaged == 'T' || data.externallyManaged == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue );
                }
            },
            {
                "alignment":    'center',
                "dataField":    'faiNumber',
                "allowEditing": userCanEdit,
                "visible":      !massDataEntryActivation,
                "caption":      lang.FAI_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'llPartPlanner',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang.PART_PLANNER
            },
            {
                "alignment":    'center',
                "dataField":    'phantomNextAssembly',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang.PHANTOM_NEXT_ASSEMBLY
            },
            {
                "alignment":    'center',
                "dataField":    'ecpNumber',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeNontraceFields == 'T',
                "visible":      !massDataEntryActivation,
                "caption":      lang.ECP_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'operationCode',
                "allowEditing": false,
                "visible":      false,
                "caption":      lang.OPERATION_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'ulRev',
                "allowEditing": false,
                "visible":      massDataEntryActivation,
                "caption":      lang.REVISION //MDA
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

getUpperLevelGridColumns ( lang, userCanEdit, domain ) {
        $log.info( "getUpperLevelGridColumns: ", userCanEdit );
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'ulRev',
                "allowEditing": userCanEdit,
                "caption":      lang.UL_REV,
                "lookup": {
                    dataSource: null,
                    allowClearing: true
                }
            },
            {
                "alignment":    'center',
                "dataField":    'ulPartNumber',
                "allowEditing": userCanEdit,
                "caption":      lang.UL_PART_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'ulOperation',
                "allowEditing": false,
                "caption":      lang.UL_OPERATION
            },
            {
                "alignment":    'center',
                "dataField":    'ulPartRev',
                "allowEditing": false,
                "caption":      lang.UL_PART_REV
            },
            {
                "alignment":    'center',
                "dataField":    'ulBomRev',
                "allowEditing": userCanEdit,
                "caption":      lang.UL_BOM_REV
            },
            {
                "alignment":    'center',
                "dataField":    'ulQuantity',
                "allowEditing": userCanEdit,
                "caption":      lang.UL_QUANTITY
            }]}
            
            
            
    getLowerLevelAuditGridColumns ( lang, userCanEdit, domain ) {
        $log.info( "getLowerLevelAuditGridColumns: ", userCanEdit );
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'llSerialNumber',
                "allowEditing": false,
                "caption":      lang.LOWER_LEVEL_SERIAL_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'llPartNumber',
                "allowEditing": userCanEdit && domain.snPwadmin.allowLowerConfigInsert == 'T',
                "caption":      lang.LOWER_LEVEL_PART_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'llDesignRevision',
                "allowEditing": false,
                "caption":      lang.LOWER_LEVEL_DESIGN_REVISION
            }          

        ];
        return columns;
    }
    
    static factory ( dataService ) {
        return new tcDetailService( dataService );
    }
}

tcDetailService.factory.$inject = [ 'dataService' ];
export default tcDetailService;
