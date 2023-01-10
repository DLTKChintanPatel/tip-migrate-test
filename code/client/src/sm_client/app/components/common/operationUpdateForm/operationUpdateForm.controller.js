// LINT_TAG CF58F43FF073C88191E456278C37961B144211B50B783FA9C981299478CC4A0C
'use strict';
import $log from 'hlog';
import Enums from './../enums';
import GridController from './../../grid/grid.controller';
import { getToolBarConfig, initGridStateStoring } from './../../grid/grid.controller';
var parentScope = {};
var lrmc;

//Possible module types [AM,CA,CH,DM,GT,IP,NC,RI,SN,TM]

class OperationUpdateFormController {
    constructor ( $stateParams, $state, $q, $scope, dataService ) {
        this.name = 'operationUpdateForm';
        this.dataService = dataService;
        this.scope = $scope;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.enums = new Enums();
        this.routeCodeTemplateListGridContainer = this.enums.ROUTE_CODE_TEMPLATE_CONTAINER;
        this.routeCodeTemplateListGenericName = this.enums.ROUTE_CODE_TEMPLATE_GENERIC_NAME;
        this.routeCodeTemplateListGridData = [];
        this.openWorkOrderListGridContainer = this.enums.OPEN_WORK_ORDER_CONTAINER;
        this.openWorkOrderListGenericName = this.enums.OPEN_WORK_ORDER_GENERIC_NAME;
        this.openWorkOrderListGridData = [];
        this.routeCodeTemplateListGridCanEdit = true;
        this.openWorkOrderListGridCanEdit = true;
        this.isFromMfgPlan = false;
        lrmc = this;
        $log.info("twopane constructor: lrmc = " + lrmc);
    }

    getRouteCodeRemplateAndOpenWOWaitingOperationRouting () {
        let params = {
            "operationCode": this.operationCode,
            "businessUnit":  this.businessUnit
        };
        this.dataService.getRouteCodeRemplateAndOpenWOWaitingOperationRouting( params ).then( data =>{
            if ( data.data.message ) {
                this.warningMessage = data.data.message;
                angular.element( "#operationUpdateFormWarningModal" ).modal( "show" );
            } else {
                if ( data.data.openWOWaitingOperationRoutingList && !isFromMfgPlan) {
                    this.openWorkOrderListGridData = data.data.openWOWaitingOperationRoutingList;
                } else {
                    this.openWorkOrderListGridData = [];
                }
                if ( data.data.routeCodeTemplateList ) {
                    this.routeCodeTemplateListGridData = data.data.routeCodeTemplateList;
                } else {
                    this.routeCodeTemplateListGridData = [];
                }

                if ( this.openWorkOrderListGridData.length > 0 || this.routeCodeTemplateListGridData.length > 0 ) {
                    angular.element( "#updateOperationCodeModal" ).modal( "show" );
                    // let self = this
                    // setTimeout(function(){
                    this.openWorkOrderListGridConfig = this.getOpenWorkOrderGridConfig( this );
                    this.routeCodeTemplateListGridConfig = this.getRouteCodeGridConfig( this );
                    // }, 1000);
                }
            }
        } );
    }

    getOpenWorkOrderGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getOpenWoListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
            // 'editing.allowUpdating': 'vm.gridcanedit',
            // 'editing.allowAdding': false,
        };
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.openWorkOrderListGridCanEdit
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
            e.cancel = true;
            if ( e.data.updated == "F" || e.data.updated == false ) {
                e.cancel = false;
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };
        gridConfig.stateStoring = initGridStateStoring( this.parentScope, self.openWorkOrderListGridContainer, self.openWorkOrderListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this.parentScope, self.openWorkOrderListGridContainer, self.openWorkOrderListGenericName, this.parentScope.gridConfigList, self.vari[0] );
        };
        return gridConfig;
    }

    getRouteCodeGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getRouteCodeListGridColumns( this.vari[0] );
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
            // 'editing.allowUpdating': 'vm.gridcanedit',
            // 'editing.allowAdding': false,
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.routeCodeTemplateListGridCanEdit
        };
        gridConfig.height = 300;
        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
            e.cancel = true;
            if ( e.data.updated == "F" || e.data.updated == false ) {
                e.cancel = false;
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };
        gridConfig.stateStoring = initGridStateStoring( this.parentScope, self.routeCodeTemplateListGridContainer, self.routeCodeTemplateListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this.parentScope, self.routeCodeTemplateListGridContainer, self.routeCodeTemplateListGenericName, this.parentScope.gridConfigList, self.vari[0] );
        };
        return gridConfig;
    }

    getOpenWoListGridColumns(lang) {
        let columns = [
            {
                "alignment":          'center',
                "dataField":          'selected',
                "caption":            lang.SELECTED,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.selected == 'T' || data.selected == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue);
                },
                "allowEditing": true
            },
            {
                "alignment":          'center',
                "dataField":          'updated',
                "caption":            lang.UPDATED,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.updated == 'T' || data.updated == true) ? true : false;
                    return cellvalue;
                },
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'workOrder',
                "caption":      lang.WORK_ORDER,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'partNumber',
                "caption":      lang.PART_NUMBER,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'routeRev',
                "caption":      lang.ROUTE_REVISION,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'stepOrder',
                "caption":      lang.STEP_ORDER,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'stepOrderDesc',
                "caption":      lang.STEP_ORDER_DESC,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'stepOrderSub',
                "caption":      lang.STEP_ORDER_SUB,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'operationCode',
                "caption":      lang.OPERATION_CODE,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'launchExternalType',
                "caption":      lang.LAUNCH_EXTERNAL_TYPE,
                "allowEditing": false
            },
            {
                "alignment":          'center',
                "dataField":          'opControlInspection',
                "caption":            lang.OP_CONTROL_INSPECTION,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlInspection == 'T' || data.opControlInspection == true) ? true : false;
                    return cellvalue;
                },
                "allowEditing": false
            },
            {
                "alignment":          'center',
                "dataField":          'opControlManufacturing',
                "caption":            lang.OP_CONTROL_MANUFACTURING,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlManufacturing == 'T' || data.opControlManufacturing == true) ? true : false;
                    return cellvalue;
                },
                "allowEditing": false
            },
            {
                "alignment":          'center',
                "dataField":          'opControlOsp',
                "caption":            lang.OP_CONTROL_OSP,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlOsp == 'T' || data.opControlOsp == true) ? true : false;
                    return cellvalue;
                },
                "allowEditing": false
            },
            {
                "alignment":          'center',
                "dataField":          'reworkStep',
                "caption":            lang.REWORK_STEP,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.reworkStep == 'T' || data.reworkStep == true) ? true : false;
                    return cellvalue;
                },
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'opcodeRevision',
                "caption":      lang.OPERATION_CODE_REVISION,
                "allowEditing": false,
                "visible":      false
            }
        ];
        return columns;
    }

    getRouteCodeListGridColumns(lang) {
        let columns = [
            {
                "alignment":          'center',
                "dataField":          'selected',
                "caption":            lang.SELECTED,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.selected == 'T' || data.selected == true) ? true : false;
                    return cellvalue;
                },
                "allowEditing": true
            },
            {
                "alignment":          'center',
                "dataField":          'updated',
                "caption":            lang.UPDATED,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.updated == 'T' || data.updated == true) ? true : false;
                    return cellvalue;
                },
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'routeCode',
                "caption":      lang.ROUTE_CODE,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'routeDesc',
                "caption":      lang.ROUTE_DESC,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'routeRev',
                "caption":      lang.ROUTE_REVISION,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'routeNumber',
                "caption":      lang.ROUTE_NUMBER,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'stepOrder',
                "caption":      lang.STEP_ORDER,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'stepOrderDesc',
                "caption":      lang.STEP_ORDER_DESC,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'stepOrderSub',
                "caption":      lang.STEP_ORDER_SUB,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'operationCode',
                "caption":      lang.OPERATION_CODE,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'launchExternalType',
                "caption":      lang.LAUNCH_EXTERNAL_TYPE,
                "allowEditing": false
            },
            {
                "alignment":          'center',
                "dataField":          'opControlInspection',
                "caption":            lang.OP_CONTROL_INSPECTION,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlInspection == 'T' || data.opControlInspection == true) ? true : false;
                    return cellvalue;
                },
                "allowEditing": false
            },
            {
                "alignment":          'center',
                "dataField":          'opControlManufacturing',
                "caption":            lang.OP_CONTROL_MANUFACTURING,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlManufacturing == 'T' || data.opControlManufacturing == true) ? true : false;
                    return cellvalue;
                },
                "allowEditing": false
            },
            {
                "alignment":          'center',
                "dataField":          'opControlOsp',
                "caption":            lang.OP_CONTROL_OSP,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlOsp == 'T' || data.opControlOsp == true) ? true : false;
                    return cellvalue;
                },
                "allowEditing": false
            },
            {
                "alignment":          'center',
                "dataField":          'reworkStep',
                "caption":            lang.REWORK_STEP,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.reworkStep == 'T' || data.reworkStep == true) ? true : false;
                    return cellvalue;
                },
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'planNumber',
                "caption":      lang.PLAN_NUMBER,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'planRevision',
                "caption":      lang.PLAN_REVISION,
                "allowEditing": false
            },

        ];
        return columns;
    }

    //Route Code Template updating

    routeCodeTemplateSelectAll () {
        this.routeCodeTemplateListGridData.forEach( function ( obj ) {
            obj.selected = "T";
        } );
    }

    routeCodeTemplateUnselectAll () {
        this.routeCodeTemplateListGridData.forEach( function ( obj ) {
            if ( obj.updated == "F" || obj.updated == false ) {
                obj.selected = "F";
            }
        } );
    }

    updateRouteCodeTemplateList () {
        let params = {
            "routeCodeTemplateList": [],
            "operationRecord":       this.operationRecord
        };
        let arrayOfSelectedRowIndexes = [];
        for ( let i = 0; i < this.routeCodeTemplateListGridData.length;i++ ) {
            if ( this.routeCodeTemplateListGridData[i].selected == "T" || this.routeCodeTemplateListGridData[i].selected == true ) {
                params.routeCodeTemplateList.push( this.routeCodeTemplateListGridData[i] );
                arrayOfSelectedRowIndexes.push( i );
            }
        }
        let numberOfSelectedRecords = params.routeCodeTemplateList.length;
        if ( numberOfSelectedRecords > 0 ) {
            this.dataService.updateRouteCodeTemplateList( params ).then( data =>{
                if ( data.data.message ) {
                    angular.element( "#updateOperationCodeModal" ).modal( "hide" );
                    this.warningMessage = data.data.message;
                    angular.element( "#operationUpdateFormWarningModal" ).modal( "show" );
                } else {
                    if ( data.data.routeCodeTemplateList ) {
                        this.routeCodeTemplateListGridData = data.data.routeCodeTemplateList;
                        this.routeCodeOrOpenWOUpdated = true;
                        for ( let i = 0 ;i < arrayOfSelectedRowIndexes.length;i++ ) {
                            this.routeCodeTemplateListGridData[arrayOfSelectedRowIndexes[i]].selected = "T";
                            this.routeCodeTemplateListGridData[arrayOfSelectedRowIndexes[i]].updated = "T";
                        }
                    }
                }
            } );
        } else {
            angular.element( "#updateOperationCodeModal" ).modal( "hide" );
            this.warningMessage = this.vari[0].NO_DATA_SELECTED_TO_UPDATE;
            angular.element( "#operationUpdateFormWarningModal" ).modal( "show" );
        }
    }

    //Open WO updating

    openWOSelectAll () {
        this.openWorkOrderListGridData.forEach( function ( obj ) {
            obj.selected = "T";
        } );
    }

    openWOUnselectAll () {
        this.openWorkOrderListGridData.forEach( function ( obj ) {
            if ( obj.updated == "F" || obj.updated == false ) {
                obj.selected = "F";
            }
        } );
    }

    updateOpenWOWithOperationRoutingRecords () {
        let params = {
            "openWOWaitingOperationRoutingList": [],
            "operationRecord":                   this.operationRecord
        };
        let arrayOfSelectedRowIndexes = [];
        for ( let i = 0; i < this.openWorkOrderListGridData.length;i++ ) {
            if ( ( this.openWorkOrderListGridData[i].selected == "T" || this.openWorkOrderListGridData[i].selected == true ) && ( this.openWorkOrderListGridData[i].updated == "F" || this.openWorkOrderListGridData[i].selected == false ) ) {
                params.openWOWaitingOperationRoutingList.push( this.openWorkOrderListGridData[i] );
                arrayOfSelectedRowIndexes.push( i );
            }
        }
        let numberOfSelectedRecords = params.openWOWaitingOperationRoutingList.length;
        if ( numberOfSelectedRecords > 0 ) {
            this.dataService.updateOpenWOWithOperationRoutingRecords( params ).then( data =>{
                if ( data.data.message ) {
                    angular.element( "#updateOperationCodeModal" ).modal( "hide" );
                    this.warningMessage = data.data.message;
                    angular.element( "#operationUpdateFormWarningModal" ).modal( "show" );
                } else {
                    if ( data.data.openWOWaitingOperationRoutingList ) {
                        this.openWorkOrderListGridData = data.data.openWOWaitingOperationRoutingList;
                        this.routeCodeOrOpenWOUpdated = true;
                        for ( let i = 0 ;i < arrayOfSelectedRowIndexes.length;i++ ) {
                            this.openWorkOrderListGridData[arrayOfSelectedRowIndexes[i]].selected = "T";
                            this.openWorkOrderListGridData[arrayOfSelectedRowIndexes[i]].updated = "T";
                        }
                    }
                }
            } );
        } else {
            angular.element( "#updateOperationCodeModal" ).modal( "hide" );
            this.warningMessage = this.vari[0].NO_DATA_SELECTED_TO_UPDATE;
            angular.element( "#operationUpdateFormWarningModal" ).modal( "show" );
        }
    }

    clickOkUpdateOperationCodeModal () {
        if ( !this.routeCodeOrOpenWOUpdated ) {
            this.warningMessage = this.vari[0].NO_CHANGES_HAVE_BEEN_APPLIED_DO_YOU_WISH_TO_LEAVE;
            angular.element( "#updateOperationCodeModal" ).modal( "hide" );
            angular.element( "#operationCodeNoChangesWarningModal" ).modal( "show" );
        } else {
            angular.element("#updateOperationCodeModal").modal("hide");
        }
    }

    noChangesWarningModalClickNo () {
        angular.element( "#operationCodeNoChangesWarningModal" ).modal( "hide" );
        angular.element( "#updateOperationCodeModal" ).modal( "show" );
    }

    warningModalClickOk () {
        if ( this.warningMessage == this.vari[0].NO_DATA_SELECTED_TO_UPDATE ) {
            angular.element( "#operationCodeNoChangesWarningModal" ).modal( "hide" );
            angular.element( "#updateOperationCodeModal" ).modal( "show" );
        }
    }

    setup ( params, pageScope ) {
        this.parentScope = pageScope;
        this.routeCodeOrOpenWOUpdated = false;
        this.operationCode = params.operationRecord.operationCode;
        this.businessUnit = params.operationRecord.businessUnit;
        this.operationRecord = params.operationRecord;
        // this.itemOneTitle = params.itemOneTitle;
        // this.itemOne = params.itemOne;
        // this.itemTwoTitle = params.itemTwoTitle;
        // this.itemTwo = params.itemTwo;
        // this.leftTitle = params.leftTitle;
        // this.leftItems = params.leftItems;
        // this.rightTitle = params.rightTitle;
        // this.rightItems = params.rightItems;
        // this.minLeft = params.minLeft;
        // this.minRight = params.minRight;
        // this.twoPaneCaller = params.twoPaneCaller;
    }

    // sendResult () {
    //     this.parentScope.twoPaneDone.call ( this.parentScope );
    // 	this.parentScope.twoPaneLeftItems = this.leftItems;
    //     this.parentScope.twoPaneRightItems = this.rightItems;
    //     this.parentScope.twoPaneCaller = this.twoPaneCaller;
    //     this.parentScope.twoPaneDone.call ( this.parentScope );
    //     angular.element( "#operationUpdateForm" ).modal( "hide" );
    // }
}

export function openOperationUpdateForm ( pageScope, params ) {
    this.isFromMfgPlan = params.isFromMfgPlan;
    parentScope = pageScope;
    lrmc.setup( params, pageScope );
    lrmc.getRouteCodeRemplateAndOpenWOWaitingOperationRouting();
}

export default OperationUpdateFormController;