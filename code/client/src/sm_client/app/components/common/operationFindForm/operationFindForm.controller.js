// LINT_TAG 87E017973C831C279A31CCEDE34EC6731A338EE97AFCAEC8568CD34FA2545ADB
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';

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
        this.vari = this.dataService.returnLanguage();
        ffo = this;
    }

    setup () {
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
            item = {
                "id":   "N",
                "name": this.vari[0].NORMAL_MANUFACTURING
            };
            this.methodTypes.push( item );

            this.setupDone = true;
        }
    }

    findOperation () {
        $log.info( "findOperation" );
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
                "launchExternalType":     this.findForm.launchExternalType,
                "reworkStep":             this.findForm.reworkStep == true ? 'T' : (this.findForm.reworkStep == false ? 'F' : this.findForm.reworkStep),
                "opControlInspection":    this.findForm.opControlInspection == true ? 'T' : (this.findForm.opControlInspection == false ? 'F' : this.findForm.opControlInspection),
                "opControlManufacturing": this.findForm.opControlManufacturing == true ? 'T' : (this.findForm.opControlManufacturing == false ? 'F' : this.findForm.opControlManufacturing),
                "opControlOsp":           this.findForm.opControlOsp == true ? 'T' : (this.findForm.opControlOsp == false ? 'F' : this.findForm.opControlOsp),
                "appliesTo":              lookupParams.appliesTo,
                "useFactoryToOperation":  (lookupParams.useFactoryToOperation && lookupParams.useFactoryToOperation == "T") ? "T" : "F",
                "factory":                (lookupParams.factory) ? lookupParams.factory : "",
                "filterOpcodeFindForm":   (lookupParams.filterOpcodeFindForm && lookupParams.filterOpcodeFindForm == "T") ? "T" : "F",
                "workOrder":              (lookupParams.workOrder) ? lookupParams.workOrder : "",
                "onlyLBURecord":          lookupParams.onlyLBURecord
            };

            this.dataService.findOperationList(params).then(data => {
                if (data.data.message) {
                    parentScope.warningMessage = data.data.message;
                    angular.element('#OperationQuery').modal('hide');
                    angular.element('#warningMess').modal('show');
                } else {
                    this.operationListGridData = data.data.operationList;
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
            this.operationRowData = e.data;
            this.isOKDisabled = false;
        };
        return gridConfig;
    }

    getOperationListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'operationDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'launchExternalType',
                "caption":   lang.OPERATION_METHOD
            },
            {
                "alignment": 'center',
                "dataField": 'reworkStep',
                "caption":   lang.REWORK_STEP
            },
            {
                "alignment": 'center',
                "dataField": 'opControlInspection',
                "caption":   lang.INSPECTION
            },
            {
                "alignment": 'center',
                "dataField": 'opControlManufacturing',
                "caption":   lang.MANUFACTURING
            },
            {
                "alignment": 'center',
                "dataField": 'opControlOsp',
                "caption":   lang.OSP
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToIp',
                "caption":   lang.APPLIES_TO_IP
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToRouting',
                "caption":   lang.APPLIES_TO_SN
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToSpc',
                "caption":   lang.APPLIES_TO_SPC
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToNc',
                "caption":   lang.APPLIES_TO_NC
            },
            {
                "alignment": 'center',
                "dataField": 'useAsDevhistRec',
                "caption":   lang.USE_AS_HIST_FOR_IPSN
            }
        ];
        return columns;
    }

    clickOperationOkFunction () {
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
        this.operationRowData = {};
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
    // angular.element( '#OperationFind' ).modal( 'show' );
    // ffo.timeout(() => {
    angular.element('#ffoQueryTab').trigger('click');
    // });
}

export default OperationFindFormController;
