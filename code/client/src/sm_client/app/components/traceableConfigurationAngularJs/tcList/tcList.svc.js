// LINT_TAG 32A936D37E760869D30F109857A812100AD0AF47A61E672E9888F708C841E386
'use strict';

class documentViewerQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getTcSetup ( params ) {
        return this.dataService.getTcSetup( params ).then( result => result.data );
    }

    getTraceableConfigList ( params ) {
        return this.dataService.getTraceableConfigList( params ).then( result => result.data );
    }

    queryTraceableList ( params ) {
        return this.dataService.queryTraceableList( params ).then( result => result.data );
    }

    getValidationResultForUpplorLevel (params ) {
        return this.dataService.getValidationResultForUpplorLevel(params).then( result => result.data );
    }

    getTcListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'ulSerialNumber',
                "caption":   lang.UPPER_LEVEL_SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'ulLotCode',
                "caption":   lang.LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'ulOperation',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment":          'center',
                "dataField":          'isConfigComplete',
                "dataType":           "boolean",
                "caption":            lang.CONFIGURATION_COMPLETE,
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.isConfigComplete == 'T' || data.isConfigComplete == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue );
                },
            },
            {
                "alignment":          'center',
                "dataField":          'deviceApproved',
                "dataType":           "boolean",
                "caption":            lang.DEVICE_APPROVED,
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.deviceApproved == 'T' || data.deviceApproved == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue );
                },
            },
            {
                "alignment": 'center',
                "dataType":  "date",
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'ulPartNumber',
                "caption":   lang.UPPER_LEVEL_PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDescription',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'partCriticality',
                "caption":   lang.PART_CRITICALITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'ulPartRev',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.UPPER_LEVEL_WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'ulReceiverNumber',
                "caption":   lang.UPPER_LEVEL_RECEIVER_NUMBER
            },
            {
                "alignment":          'center',
                "dataType":           "boolean",
                "dataField":          'externallyManaged',
                "caption":            lang.EXTERNALLY_MANAGED,
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.externallyManaged == 'T' || data.externallyManaged == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue );
                },
            },
            {
                "alignment": 'center',
                "dataField": 'customerSerialNumber',
                "caption":   lang.CUSTOMER_SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'ulRev',
                "caption":   lang.CONFIGURATION_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'ulQuantity',
                "caption":   lang.QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'ulDateCode',
                "dataType":  'date',
                "caption":   lang.DATE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'ulHeatCode',
                "caption":   lang.HEAT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'ulTraceCode',
                "caption":   lang.TRACE_CODE
            },
            {
                "alignment": 'center',
                "dataType":  "date",
                "dataField": 'configEffDate',
                "caption":   lang.DATE_CONFIGURATION_EFFECTIVE
            },
            {
                "alignment": 'center',
                "dataField": 'storedUid',
                "caption":   lang.STORED_UID
            },
            {
                "alignment": 'center',
                "dataField": 'concatenatedUid',
                "caption":   lang.CONCATENATED_UID
            },
            {
                "alignment": 'center',
                "dataField": 'drawingRev',
                "caption":   lang.DRAWING_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'drawingNumber',
                "caption":   lang.DRAWING_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'systemVersion',
                "caption":   lang.SYSTEM_VERSION
            },
            {
                "alignment": 'center',
                "dataField": 'systemRevision',
                "caption":   lang.SYSTEM_REVISION
            },
            {
                "alignment":          'center',
                "dataType":           "boolean",
                "dataField":          'lineReplaceableUnit',
                "caption":            lang.LINE_REPLACEMENT_UNIT,
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.lineReplaceableUnit == 'T' || data.lineReplaceableUnit == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue );
                },
            },
            {
                "alignment":          'center',
                "dataType":           "boolean",
                "dataField":          'customerReportable',
                "caption":            lang.CUSTOMER_REPORTABLE,
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.customerReportable == 'T' || data.customerReportable == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue );
                },
            },
            {
                "alignment": 'center',
                "dataField": 'ulPartPlanner',
                "caption":   lang.PART_PLANNER
            },
            {
                "alignment": 'center',
                "dataField": 'inventoryItemNumber',
                "caption":   lang.UPPER_LEVEL_INVENTORY_ITEM_NUMBER
            }
        ];
        return columns;
    }

    getTcCompletionApprovalGridColumns(lang, self) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'ulSerialNumber',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'ulLotCode',
                "caption":   lang.LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'inventoryItemNumber',
                "caption":   lang.INVENTORY_ITEM_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment":    'center',
                "dataField":    'ulPartNumber',
                "caption":      lang.PART_NUMBER,
                "cellTemplate": (container, options) => {
                    container.append(options.data.ulPartNumber);
                    if (options.data.ulPartNumber) {
                        $('<i/>')
                            .addClass('glyphicon glyphicon-info-sign pull-right')
                            .attr('style', 'cursor: pointer')
                            .click(function () {
                                //Do something with options.data;
                                let params = {
                                    "serialNum":  options.data.ulSerialNumber,
                                    "partNumber": options.data.ulPartNumber,
                                    "ulsn":       options.data.ulsn
                                };
                                let navigateToState = 'app.traceableconfiguration.tcdetail';
                                if (self.$state.current.name.includes('shopfloorexecution')) {
                                    navigateToState = 'app.shopfloorexecution.sfetraceableconfiguration.sfetcdetail';
                                }
                                self.domain.navigatingFromTcCompletionApprovalModal = true;
                                angular.element('#tcCompletionApprovalModal').modal('hide');
                                self.$state.go(navigateToState, params);
                            })
                            .appendTo(container);
                    }
                }
            },
            {
                "alignment":          'center',
                "dataField":          'isConfigComplete',
                "dataType":           "boolean",
                "caption":            lang.CONFIGURATION_COMPLETE,
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.isConfigComplete == 'T' || data.isConfigComplete == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue );
                },
            },
            {
                "alignment":          'center',
                "dataField":          'deviceApproved',
                "dataType":           "boolean",
                "caption":            lang.DEVICE_APPROVED,
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.deviceApproved == 'T' || data.deviceApproved == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue );
                },
            },
            {
                "alignment": 'center',
                "dataField": 'passFail',
                "caption":   lang.PASS_FAIL
            }
        ];
        return columns;
    }

    getTcCompletionApprovalRecords (params) {
        return this.dataService.getTcCompletionApprovalRecords(params).then( result => result.data );
    }

    massApproveTc (params) {
        return this.dataService.massApproveTc(params).then( result => result.data );
    }

    massCompleteTc (params) {
        return this.dataService.massCompleteTc(params).then( result => result.data );
    }

    getLowerLevelListByUlsnList (params ) {
        return this.dataService.getLowerLevelListByUlsnList(params).then( result => result.data );
    }

    static factory ( dataService ) {
        return new documentViewerQueryService( dataService );
    }
}

documentViewerQueryService.factory.$inject = [ 'dataService' ];
export default documentViewerQueryService;
