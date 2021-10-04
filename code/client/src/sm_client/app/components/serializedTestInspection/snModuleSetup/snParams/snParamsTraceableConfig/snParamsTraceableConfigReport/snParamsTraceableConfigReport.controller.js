// LINT_TAG 28D3CC3321688F5D2C1B90FD51FA4838D5067943BFDE3D533A4341AAE223B376
'use strict';
import $log from 'hlog';
import SnParamsController from '../../snParams.controller';
import GridController from './../../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from './../../../../../grid/grid.controller';

class SnParamsTraceableConfigReportController extends SnParamsController {
    constructor(snParamsTraceableConfigReportService, dataService, $state, snparamsdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('snParamsTraceableConfigReport', dataService, snparamsdomain, snParamsTraceableConfigReportService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = snparamsdomain;
        this.snParamsTraceableConfigReportService = snParamsTraceableConfigReportService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;

        this.snTraceTemplateContainer = 'gridListContainer';
        this.snTraceTemplateConfig = this.getListGridConfigs(this);

        // set a timeout
        setTimeout(() => {
            this.setGridLayout();
        }, 500);

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("snParamsTraceableConfig tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event, arg) {
            self.setGridLayout();
        });
    }

    setGridLayout() {
        if (this.domain.selectedListRow && this.domain.selectedListRow.traceReportConfigString) {
            let dataGrid = getGridInstance( this.snTraceTemplateContainer );
            dataGrid.state(JSON.parse(this.domain.selectedListRow.traceReportConfigString));
        }
    }

    saveGridState() {
        let dataGrid = getGridInstance( this.snTraceTemplateContainer );
        this.dataChanged();
        this.domain.selectedListRow.traceReportConfigString = JSON.stringify(dataGrid.state());
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getIndentureGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.allowColumnReordering = this.domain.setScreenAccess();
        gridConfig.columnChooser = {
            "visible":        this.domain.setScreenAccess(),
            "enabled":        this.domain.setScreenAccess(),
            "height":         550,
            "width":          400,
            "mode":           'select',
            "emptyPanelText": 'A place to hide the columns'
        };
        gridConfig.onOptionChanged = function(e) {
            if (e.name === "columns" && e.previousValue != null) {
                setTimeout(() => {
                    self.saveGridState();
                }, 500);
            }
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };
        return gridConfig;
    }

    getIndentureGridColumns(lang) {
        let columns = [
            {
                "dataField": "partNumber",
                "caption":   lang.PART_NUMBER,
                "alignment": "center",
            },
            {
                "dataField": "serialNumber",
                "caption":   lang.SERIAL_NUMBER,
                "alignment": "center",
            },
            {
                "dataField": "partDesc",
                "caption":   lang.PART_DESCRIPTION,
                "alignment": "center",
            },
            {
                "dataField": "ncnumber",
                "caption":   lang.NCNUMBER,
                "alignment": "center",
            },
            {
                "dataField": "ncStatus",
                "caption":   lang.NC_STATUS,
                "alignment": "center",
            },
            {
                "alignment": 'center',
                "dataField": 'dateNcClosed',
                "caption":   lang.DATE_NC_CLOSED
            },
            {
                "alignment":          'center',
                "dataField":          'externallyManaged',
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
                "alignment": 'center',
                "dataField": 'partCriticality',
                "caption":   lang.PART_CRITICALITY_CODE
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
                "dataField":          'isConfigComplete',
                "caption":            lang.UPPER_LEVEL_CONFIGURATION_COMPLETE,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.isConfigComplete == 'T' || data.isConfigComplete == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'deviceApproved',
                "caption":            lang.UPPER_LEVEL_DEVICE_APPROVED,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.deviceApproved == 'T' || data.deviceApproved == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'workOrder',
                "caption":            lang.UPPER_LEVEL_WORK_ORDER,
                "calculateCellValue": function(data) {
                    return data.ulsn ? data.workOrder : '';
                }
            },
            {
                "alignment": 'center',
                "dataField": 'ulReceiverNumber',
                "caption":   lang.UPPER_LEVEL_RECEIVER_NUMBER
            },
            {
                "alignment":          'center',
                "dataField":          'lineReplaceableUnit',
                "caption":            lang.UPPER_LEVEL_LINE_REPLACEABLE_UNIT,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.lineReplaceableUnit == 'T' || data.lineReplaceableUnit == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'customerReportable',
                "caption":            lang.UPPER_LEVEL_CUSTOMER_REPORTABLE,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.customerReportable == 'T' || data.customerReportable == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'ulOperation',
                "caption":   lang.UPPER_LEVEL_OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'ulPartRev',
                "caption":   lang.UPPER_LEVEL_PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'ulPartPlanner',
                "caption":   lang.PART_PLANNER
            },
            {
                "alignment": 'center',
                "dataField": 'llDesignRevision',
                "caption":   lang.LOWER_LEVEL_DESIGN_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'llPartRevision',
                "caption":   lang.LOWER_LEVEL_BUILD_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'llOrder',
                "caption":   lang.LOWER_LEVEL_DISPLAY_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'llRefDesignator',
                "caption":   lang.LOWER_LEVEL_REFERENCE_DESIGNATOR
            },
            {
                "alignment": 'center',
                "dataField": 'receiverNumber',
                "caption":   lang.LOWER_LEVEL_RECEIVER_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang.LOWER_LEVEL_LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   lang.LOWER_LEVEL_DATE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   lang.LOWER_LEVEL_HEAT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'traceCode',
                "caption":   lang.LOWER_LEVEL_TRACE_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'storedUid',
                "caption":   lang.LOWER_LEVEL_STORED_UID
            },
            {
                "alignment": 'center',
                "dataField": 'concatenatedUid',
                "caption":   lang.LOWER_LEVEL_CONCATENATED_UID
            },
            {
                "alignment": 'center',
                "dataField": 'rawUid',
                "caption":   lang.LOWER_LEVEL_RAW_UID
            },
            {
                "alignment": 'center',
                "dataField": 'llCustCode',
                "caption":   lang.LOWER_LEVEL_CUSTOMER_CODE
            },
            {
                "alignment":          'center',
                "dataField":          'traceBySerialNumber',
                "caption":            lang.TRACE_BY_SERIAL_NUMBER,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceBySerialNumber == 'T' || data.traceBySerialNumber == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByLotCode',
                "dataType":           'boolean',
                "caption":            lang.TRACE_BY_LOT_CODE,
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByLotCode == 'T' || data.traceByLotCode == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByDateCode',
                "caption":            lang.TRACE_BY_DATE_CODE,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByDateCode == 'T' || data.traceByDateCode == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByReceiverNumber',
                "caption":            lang.TRACE_BY_RECEIVER_NUMBER,
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByReceiverNumber == 'T' || data.traceByReceiverNumber == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByHeatCode',
                "caption":            lang.TRACE_BY_HEAT_CODE,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByHeatCode == 'T' || data.traceByHeatCode == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByTraceCode',
                "caption":            lang.TRACE_BY_TRACE_CODE,
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByTraceCode == 'T' || data.traceByTraceCode == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByWorkOrder',
                "caption":            lang.TRACE_BY_WORK_ORDER,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByWorkOrder == 'T' || data.traceByWorkOrder == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByUid',
                "caption":            lang.TRACE_BY_UID,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByUid == 'T' || data.traceByUid == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByShelfLife',
                "caption":            lang.TRACE_BY_SHELF_LIFE,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.traceByShelfLife == 'T' || data.traceByShelfLife == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'timeControlledItem',
                "caption":            lang.TIME_CONTROLLED_ITEM,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.timeControlledItem == 'T' || data.timeControlledItem == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'lifeCycleDuration',
                "caption":   lang.LIFE_CYCLE_DURATION
            },
            {
                "alignment":          'center',
                "dataField":          'uidConfirmed',
                "caption":            lang.UID_CONFIRMED,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.uidConfirmed == 'T' || data.uidConfirmed == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment": 'center',
                "dataType":  "date",
                "dataField": 'dateConfirmed',
                "caption":   lang.DATE_UID_CONFIRMED
            },
            {
                "alignment": 'center',
                "dataField": 'whoConfirmed',
                "caption":   lang.UID_CONFIRMED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'llQtyType',
                "caption":   lang.QUANTITY_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentFindNumber',
                "caption":   lang.COMPONENT_FIND_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentType',
                "caption":   lang.COMPONENT_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'llMakeBuy',
                "caption":   lang.MAKE_OR_BUY
            },
            {
                "alignment":          'center',
                "dataField":          'llComponentRelease',
                "caption":            lang.COMPONENT_RELEASED,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.llComponentRelease == 'T' || data.llComponentRelease == true ) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentBomConfigId',
                "caption":   lang.BOM_CONFIGURATION_ID
            },
            {
                "alignment": 'center',
                "dataType":  "date",
                "dataField": 'llEffectStartDate',
                "caption":   lang.COMPONENT_EFFECTIVE_START_DATE
            },
            {
                "alignment": 'center',
                "dataType":  "date",
                "dataField": 'llEffectEndDate',
                "caption":   lang.COMPONENT_EFFECTIVE_END_DATE
            },
            {
                "alignment": 'center',
                "dataType":  "date",
                "dataField": 'llComponentReleaseDate',
                "caption":   lang.COMPONENT_RELEASE_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'llQuantity',
                "caption":   lang.QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentLnNumber',
                "caption":   lang.COMPONENT_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'softwareRequired',
                "caption":   lang.SOFTWARE_REQUIRED
            },
            {
                "alignment": 'center',
                "dataField": 'softwareType',
                "caption":   lang.SOFTWARE_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'softwareCscName',
                "caption":   lang.SOFTWARE_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'softwareVersion',
                "caption":   lang.SOFTWARE_VERSION
            },
            {
                "alignment": 'center',
                "dataField": 'itemType',
                "caption":   lang.ITEM_TYPE
            },
            {
                "alignment":    'center',
                "dataField":    'drawingRev',
                "allowEditing": false,
                "caption":      lang.LOWER_LEVEL_DRAWING_REVISION
            },
            {
                "alignment":    'center',
                "dataField":    'drawingNumber',
                "allowEditing": false,
                "caption":      lang.LOWER_LEVEL_DRAWING_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataType":  "date",
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'qaConfirmed',
                "caption":   lang.CONFIRMED
            },
            {
                "alignment": 'center',
                "dataType":  "date",
                "dataField": 'dateQaConfirmed',
                "caption":   lang.DATE_CONFIRMED
            },
            {
                "alignment": 'center',
                "dataField": 'whoQaConfirmed',
                "caption":   lang.CONFIRMED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'faiNumber',
                "caption":   lang.FAI_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'llPartPlanner',
                "caption":   lang.PART_PLANNER
            },
            {
                "alignment": 'center',
                "dataField": 'phantomNextAssembly',
                "caption":   lang.PHANTOM_NEXT_ASSEMBLY
            },
            {
                "alignment": 'center',
                "dataField": 'ecpNumber',
                "caption":   lang.ECP_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'inventoryItemNumber',
                "caption":   lang.UPPER_LEVEL_INVENTORY_ITEM_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'llInventoryItemNumber',
                "caption":   lang.LOWER_LEVEL_INVENTORY_ITEM_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'llWorkOrder',
                "caption":   lang.LOWER_LEVEL_WORK_ORDER
            }
        ];
        return columns;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.selectedListRow) {
                    if (this.domain.dataChanged && (!super.getGoingToState().includes("snparams") || super.getGoingToState().includes("snparamsuiconfig"))) {
                        event.preventDefault();
                        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                        angular.element( '#snParamsTcWarningModal' ).modal( 'show' );
                    }
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default SnParamsTraceableConfigReportController;
