// LINT_TAG E4F6C5EAA627F7A4D4CD8AF98D5D4FAA54B9DB52F2D715376E3F82E501A7AB55
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { openMfgPlanFindForm } from '../../common/mfgPlanFindForm/mfgPlanFindForm.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetRowIndexByKey } from '../../grid/grid.controller';
import { initializeFindFormSaveQuery, clearSavedQuery } from '../findFormSaveQuery/findFormSaveQuery.controller';

var parentScope = {};
var lookupParams = {};
var ffo;
var multiSelect = false;

class OperationFindFormController extends ComponentController {
    constructor ( $stateParams, $state, $q, $scope, dataService, $timeout ) {
        super( 'OperationFindFormController', dataService, $state, $q, $scope );
        // this.name = 'operationFindForm';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.scope = $scope;
        this.operationListGridContainer = 'operationListGridContainer';
        this.methodTypes = [];
        this.setupDone = false;
        this.isOKDisabled = true;
        this.findForm = {};
        this.disableAllAppliesToFields = false;
        this.vari = this.dataService.returnLanguage();
        ffo = this;
        this.initialize();
    }

    initialize() {
        $('#OperationFind').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#OperationFind').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#OperationFind').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
    }

    setup () {
        initializeFindFormSaveQuery(this, "findForm");
        this.userData = this.dataService.getUser().getUserData();
        if (!this.vari) {
            this.vari = this.dataService.returnLanguage();
        }
        this.findForm = {};
        this.operationListGridData = [];
        if ( !this.setupDone ) {
            this.operationListGridConfig = this.getOperationListGridConfig();

            this.isOKDisabled = true;
            this.ocMRU = this.dataService.getMRUList( "operationMRU" );

            let item = {
                "id":   "I",
                "name": this.vari[0].IP_INSPECTION
            };
            this.methodTypes.push( item );
            item = {
                "id":   "S",
                "name": this.vari[0].SIMPLE_PF_INSPECT
            };
            this.methodTypes.push( item );
            if (!(lookupParams.filterByOpMethod && lookupParams.filterByOpMethod.length > 0)) {
                item = {
                    "id":   "N",
                    "name": this.vari[0].NORMAL_MANUFACTURING
                };
                this.methodTypes.push( item );
                item = {
                    "id":   "P",
                    "name": this.vari[0].PARENT_OPERATION
                };
                this.methodTypes.push( item );
            }
            item = {
                "id":   null,
                "name": ""
            };
            this.setupDone = true;
        }

        this.setAppliesToCheckbox();
        this.findForm.operationCode = null;
        this.findForm.operationDesc = null;
        this.findForm.planNumber = lookupParams.planNumber;
        this.findForm.launchExternalType = null;
        this.findForm.reworkStep = undefined;
        this.findForm.opControlInspection = undefined;
        this.findForm.opControlManufacturing = undefined;
        this.findForm.opControlOsp = undefined;
        this.fixedPlanNumber = lookupParams.fixedPlanNumber;
        this.disableAllAppliesToFields = lookupParams.disableAllAppliesToFields && lookupParams.disableAllAppliesToFields == "T" ? true : false;
        if (lookupParams.allowGrpOpCompletion) {
            this.findForm.allowGrpOpCompletion = lookupParams.allowGrpOpCompletion;
        }
    }

    setAppliesToCheckbox() {
        if (lookupParams.appliesTo && lookupParams.appliesTo.length > 0) {
            this.fixedAppliesTo = true;
            this.findForm.appliesToIp = lookupParams.appliesTo.indexOf("APPLIES_TO_IP") != -1 ? true : undefined;
            this.findForm.appliesToRouting = lookupParams.appliesTo.indexOf("APPLIES_TO_ROUTING") != -1 ? true : undefined;
            // TWJ-2061 All applies to need to be set to ignore with the exception of the "Traceable Configuration" that needs to be set to 'F' when not launched as described below
            this.findForm.appliesToTc = lookupParams.appliesTo.indexOf("APPLIES_TO_TC") != -1 ? true : false;
            this.findForm.appliesToNc = lookupParams.appliesTo.indexOf("APPLIES_TO_NC") != -1 ? true : undefined;
            this.findForm.appliesToMfg = lookupParams.appliesTo.indexOf("APPLIES_TO_MFG") != -1 ? true : undefined;
        } else if (!lookupParams.unsetAll && lookupParams.disableAllAppliesToFields != 'T') {
            this.fixedAppliesTo = undefined;
            this.findForm.appliesToIp = false;
            this.findForm.appliesToRouting = false;
            this.findForm.appliesToTc = false;
            this.findForm.appliesToNc = false;
            this.findForm.appliesToMfg = false;
        } else {
            this.fixedAppliesTo = undefined;
            this.findForm.appliesToIp = undefined;
            this.findForm.appliesToRouting = undefined;
            // TWJ-2061 All applies to need to be set to ignore with the exception of the "Traceable Configuration" that needs to be set to 'F' when not launched as described below
            this.findForm.appliesToTc = false;
            this.findForm.appliesToNc = undefined;
            this.findForm.appliesToMfg = undefined;
        }
    }

    findOperation(e) {
        $log.info("findOperation: ", e);
        this.timeout(() => {
            angular.element('#ffoResultTab').trigger('click');

            this.operationListGridData = [];

            if (this.findForm.operationCode) {
                this.dataService.addMRUEntry("operationMRU", this.findForm.operationCode);
            }

            let params = {
                "businessUnit":           this.dataService.getUser().getUserData().businessUnit,
                "operationCode":          this.findForm.operationCode,
                "operationDesc":          this.findForm.operationDesc,
                "planNumber":             this.findForm.planNumber,
                "commonOperation":        this.findForm.commonOperation == true ? 'T' : (this.findForm.commonOperation == false ? 'F' : this.findForm.commonOperation),
                "launchExternalType":     this.findForm.launchExternalType,
                "reworkStep":             this.findForm.reworkStep == true ? 'T' : (this.findForm.reworkStep == false ? 'F' : this.findForm.reworkStep),
                "opControlInspection":    this.findForm.opControlInspection == true ? 'T' : (this.findForm.opControlInspection == false ? 'F' : this.findForm.opControlInspection),
                "opControlManufacturing": this.findForm.opControlManufacturing == true ? 'T' : (this.findForm.opControlManufacturing == false ? 'F' : this.findForm.opControlManufacturing),
                "opControlOsp":           this.findForm.opControlOsp == true ? 'T' : (this.findForm.opControlOsp == false ? 'F' : this.findForm.opControlOsp),
                "appliesToIp":            this.findForm.appliesToIp == true ? 'T' : (this.findForm.appliesToIp == false ? 'F' : this.findForm.appliesToIp),
                "appliesToRouting":       this.findForm.appliesToRouting == true ? 'T' : (this.findForm.appliesToRouting == false ? 'F' : this.findForm.appliesToRouting),
                "appliesToNc":            this.findForm.appliesToNc == true ? 'T' : (this.findForm.appliesToNc == false ? 'F' : this.findForm.appliesToNc),
                "appliesToTc":            this.findForm.appliesToTc == true ? 'T' : (this.findForm.appliesToTc == false ? 'F' : this.findForm.appliesToTc),
                "appliesToMfg":           this.findForm.appliesToMfg == true ? 'T' : (this.findForm.appliesToMfg == false ? 'F' : this.findForm.appliesToMfg),
                // "appliesTo":              lookupParams.appliesTo,
                "useFactoryToOperation":  (lookupParams.useFactoryToOperation && lookupParams.useFactoryToOperation == "T") ? "T" : "F",
                "factory":                (lookupParams.factory) ? lookupParams.factory : "",
                "filterOpcodeFindForm":   (lookupParams.filterOpcodeFindForm && lookupParams.filterOpcodeFindForm == "T") ? "T" : "F",
                "workOrder":              (lookupParams.workOrder) ? lookupParams.workOrder : "",
                "onlyLBURecord":          lookupParams.onlyLBURecord,
                "nonUniqueOpcode":        lookupParams.nonUniqueOpcode,
                "allowGrpOpCompletion":   this.findForm.allowGrpOpCompletion
                // "nullPlanNumber":         lookupParams.nullPlanNumber
                // "rStatus":                "A"
            };

            this.dataService.findOperationList(params).then(data => {
                if (data.data.message) {
                    parentScope.warningMessage = data.data.message;
                    angular.element('#OperationQuery').modal('hide');
                    angular.element('#warningMess').modal('show');
                } else {
                    this.operationListGridData = data.data.operationList;
                    if (lookupParams.filterByOpMethod && lookupParams.filterByOpMethod.length > 0) {
                        this.operationListGridData = this.operationListGridData.filter(item => {
                            return lookupParams.filterByOpMethod.includes(item.launchExternalType);
                        });
                    }
                    if (!this.operationListGridData || !(this.operationListGridData.length > 0)) {
                        this.isOKDisabled = true;
                    }
                }
            });
        }, 0);
    }

    getOperationListGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getOperationListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.height = 320;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            if ( multiSelect ) {
                getGridInstance( this.operationListGridContainer ).option( 'selection.mode', 'multiple' );
            } else {
                getGridInstance( this.operationListGridContainer ).option( 'selection.mode', 'single' );
            }
            var dataGrid = getGridInstance( this.operationListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.operationRowData = e.component.getSelectedRowsData( 0 )[0];
                this.isOKDisabled = false;
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.operationRowData = e.data;
                this.isOKDisabled = false;
                if (gridDoubleClick(e)) {
                    this.timeout(() => {
                        this.clickOperationOkFunction();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    getOperationListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "dataType":  'string',
                "caption":   lang.OPERATION_CODE,
                "minWidth":  '100'
            },
            {
                "alignment": 'center',
                "dataField": 'operationDesc',
                "dataType":  'string',
                "caption":   lang.DESCRIPTION,
                "minWidth":  '100'
            },
            {
                "alignment": 'center',
                "dataField": 'planNumber',
                "dataType":  'number',
                "caption":   lang.PLAN_NUMBER,
                "minWidth":  '100'
            },
            {
                "alignment": 'center',
                "dataField": 'planRevision',
                "dataType":  'number',
                "caption":   lang.PLAN_REVISION,
                "minWidth":  '100'
            },
            {
                "alignment": 'center',
                "dataField": 'altOperation',
                "dataType":  'string',
                "caption":   lang.ALTERNATE,
                "minWidth":  '100'
            },
            {
                "alignment": 'center',
                "dataField": 'launchExternalType',
                "dataType":  'string',
                "caption":   lang.OPERATION_METHOD,
                "minWidth":  '100'
            },
            {
                "alignment":          'center',
                "dataField":          'commonOperation',
                "caption":            lang.COMMON_OPERATION,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.commonOperation == 'T' || data.commonOperation == true) ? true : false;
                    return cellvalue;
                },
                "minWidth": '100'
            },
            {
                "alignment":          'center',
                "dataField":          'reworkStep',
                "caption":            lang.REWORK_STEP,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.reworkStep == 'T' || data.reworkStep == true) ? true : false;
                    return cellvalue;
                },
                "minWidth": '100'
            },
            {
                "alignment":          'center',
                "dataField":          'opControlInspection',
                "caption":            lang.INSPECTION,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlInspection == 'T' || data.opControlInspection == true) ? true : false;
                    return cellvalue;
                },
                "minWidth": '100'
            },
            {
                "alignment":          'center',
                "dataField":          'opControlManufacturing',
                "caption":            lang.MANUFACTURING,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlManufacturing == 'T' || data.opControlManufacturing == true) ? true : false;
                    return cellvalue;
                },
                "minWidth": '100'
            },
            {
                "alignment":          'center',
                "dataField":          'opControlOsp',
                "caption":            lang.OSP,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlOsp == 'T' || data.opControlOsp == true) ? true : false;
                    return cellvalue;
                },
                "minWidth": '100'
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToIp',
                "caption":            lang.APPLIES_TO_IP,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToIp == 'T' || data.appliesToIp == true) ? true : false;
                    return cellvalue;
                },
                "minWidth": '100'
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToRouting',
                "caption":            lang.APPLIES_TO_SERIALIZED_TEST_INSPECTION,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToRouting == 'T' || data.appliesToRouting == true) ? true : false;
                    return cellvalue;
                },
                "minWidth": '100'
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToTc',
                "caption":            lang.APPLIES_TO_TRACEABLE_CONFIGURATION,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToTc == 'T' || data.appliesToTc == true) ? true : false;
                    return cellvalue;
                },
                "minWidth": '100'
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToNc',
                "caption":            lang.APPLIES_TO_NC_IDENTIFICATION,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToNc == 'T' || data.appliesToNc == true) ? true : false;
                    return cellvalue;
                },
                "minWidth": '100'
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToMfg',
                "caption":            lang.APPLIES_TO_MFG,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToMfg == 'T' || data.appliesToMfg == true) ? true : false;
                    return cellvalue;
                },
                "minWidth": '100'
            },
            {
                "alignment":          'center',
                "dataField":          'useAsDevhistRec',
                "caption":            lang.USE_AS_HIST_FOR_IPSN,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.useAsDevhistRec == 'T' || data.useAsDevhistRec == true) ? true : false;
                    return cellvalue;
                },
                "minWidth": '100'
            }
        ];
        return columns;
    }

    clickOperationOkFunction() {
        $log.info( "clickOperationOkFunction" );
        let dataGrid = getGridInstance( this.operationListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        angular.element( '#OperationFind' ).modal( 'hide' );
        if ( selectedRows && selectedRows.length > 0 ) {
            parentScope.selectOperationFind( selectedRows );
        }
    }

    operationGridClickCancel () {
        angular.element( '#OperationFind' ).modal( 'hide' );
        this.clearFields();
    }

    clearFields () {
        $log.info( "clearFields" );
        this.findForm = {};
        this.setAppliesToCheckbox();
        this.findForm.planNumber = lookupParams.planNumber;
        if (lookupParams.allowGrpOpCompletion) {
            this.findForm.allowGrpOpCompletion = lookupParams.allowGrpOpCompletion;
        }
        this.operationRowData = {};
        clearSavedQuery();
    }

    openMfgPlanFindForm () {
        openMfgPlanFindForm(this);
    }

    mfgPlanFindFormGridClickOK (rowData) {
        if (rowData) {
            this.findForm.planNumber = rowData.planNumber;
        }
    }
}

export function openOperationFindForm ( pageScope, params,  selectionModeMultiple ) {
    $log.info( "openOperationFindForm" );
    parentScope = pageScope;
    lookupParams = params;
    ffo.setup();

    if ( selectionModeMultiple ) {
        if ( selectionModeMultiple == true ) {
            multiSelect = true;
        } else {
            multiSelect = false;
        }
    } else {
        multiSelect = false;
    }

    // ffo.lang = parentScope.vari[0];
    // ffo.setup();
    // ffo.appliesTo = applyModules;
    angular.element( '#OperationFind' ).modal( 'show' );
    // ffo.timeout(() => {
    angular.element('#ffoQueryTab').trigger('click');
    // });
}

export default OperationFindFormController;
