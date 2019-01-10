// LINT_TAG 970B62F0407104A35BC511E97F958118E1E5116FAD1D7B35A9ED25D17B6E8504
'use strict';
import $log from 'hlog';
import ReceivingInspectionController from '../riMaintenance.controller'
import GridController from '../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../grid/grid.controller';

import {
    openPartCriticalityFindForm
} from '../../common/partCriticalityFindForm/partCriticalityFindForm.controller';
import {
    openProjectFindForm
} from '../../common/projectFindForm/projectFindForm.controller';
import {
    openContractFindForm
} from '../../common/contractFindForm/contractFindForm.controller';
import {
    openFactoryFindForm
} from '../../common/factoryFindForm/factoryFindForm.controller';
import {
    openProgramFindForm
} from '../../common/programFindForm/programFindForm.controller';
import {
    openWarehouseFindForm
} from '../../common/warehouseFindForm/warehouseFindForm.controller';
import {
    openLocationFindForm
} from '../../common/locationFindForm/locationFindForm.controller';
import {
    showInfoDrilldown
} from '../../common/infoDrilldownForm/infoDrilldownForm.controller';

import {openRISerialNumberModal} from '../../receivingInspection/receivingInspectionModals/RISerialNumber/RISerialNumber.controller';
import {openRITraceabilityModal} from '../../receivingInspection/receivingInspectionModals/RITraceability/RITraceability.controller';
class ReceivingInspectionDateDetailController extends ReceivingInspectionController {
    constructor(riMaintenanceDateDetailService, dataService, $state, riMaintenanceDomain, $stateParams, $q, $scope, $location, $timeout, riMaintenanceService, messageDialogBoxService, riParametersDomain) {
        super("riMaintenanceDateDetail", riMaintenanceDateDetailService, dataService, $state, riMaintenanceDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.riMaintenanceDateDetailService = riMaintenanceDateDetailService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riMaintenanceService = riMaintenanceService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.isFromRiUIConfig = false;
        if (this.$state.current.name.includes('uiconfiguration')) {
            this.isFromRiUIConfig = true;
            this.domain.clear();
            this.riParametersDomain = riParametersDomain;
            this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);
        }
        this.editAccessBasedOnModuleSetup = this.domain.allowViewEditInspections || (!this.objectIsEmpty(this.domain.currentSelectedRI)  && this.domain.currentSelectedRI.startedBy == this.userData.loginId);

        this.isFieldsReadOnly = this.domain.isScreenReadOnly || this.objectIsEmpty(this.domain.currentSelectedRI) || this.domain.currentSelectedRI.inspStatus == 'W' || !this.editAccessBasedOnModuleSetup;

        let self = this;
        this.RIIdentDeliveryDateDetailGridConfig = this.listGetDeliveryDateDetailGridConfig(self);

        $scope.$on('RI_MAINTENANCE_RECORD_CHANGED', (event, arg) => {
            this.initializeRiDateDetailFields();
        });
        $scope.$on('RI_MAINTENANCE_INITIALIZE_LAYOUT', (event, arg) => {
            this.initializeUILayout();
        });
        $scope.$on('CANCEL_RI_MAINTENANCE_CHANGES', (event, arg) => {
            this.initializeUILayout();
        });
        $scope.$on('RI_SETUP_LOADED', () => {
            this.initializeUILayout();
        });
        $scope.$on('CANCEL_RI_PARAMETERS_CHANGES', () => {
            this.initializeUILayout();
            this.domain.clear();
            this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);
        });
        $scope.$on('CREATE_RI_PARAMETER_REVISION', () => {
            this.initializeUILayout();
        });
        this.initializeUILayout();
        if (!this.objectIsEmpty(this.domain.currentSelectedRI) && this.domain.isDateDetailTabEdited == false) {
            this.initializeRiDateDetailFields();
        }
        
        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("RIDateDetailParentId", displayAdminPane);

        if(stateParams.focusId) {
            setTimeout(() => { $(`#${stateParams.focusId}`).focus(); }, 500);
        }
    }

    initializeRiDateDetailFields() {
        let params = {};
        params.risn = this.domain.currentSelectedRI.risn;
        params.businessUnit = this.userData.businessUnit;
        this.riMaintenanceDateDetailService.getRIIdent(params).then(data => {
            $log.info("getRIIdent results: ", data);
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element('#warningMessRiIdent').modal('show');
            } else {
                data.riRecord.dateInsp = new Date(data.riRecord.dateInsp);
                this.domain.riIdentRec = data;
                this.domain.modifiedRiIdentRec = angular.copy(this.domain.riIdentRec);
                this.initializeUILayout();
            }
        });
        this.isFieldsReadOnly = this.domain.isScreenReadOnly || this.objectIsEmpty(this.domain.currentSelectedRI) || this.domain.currentSelectedRI.inspStatus == 'W';
    }

    initializeUILayout() {
        this.loadUILayout().then(()=>{
            this.initUISortingOptions();
            this.assignUILayoutDataSources(this.RIDrawerView);
            this.assignUILayoutDataSources(this.criticalView);
            let combinedArrayOfAllSection = [this.RIDrawerView,  this.criticalView];
            this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
            if (this.isFromRiUIConfig) {
                this.uiConfigSetup(); //Only for Ri Setup
            } else {
                this.enableDisableFields();
            }
        });
    }

    enableDisableFields() {
        this.lookUpUIElementById.dateSourceInspDue.isReadOnly = this.domain.modifiedRiIdentRec.riRecord.inspOrigin !== 'S';
    }

    loadUILayout() {
        this.siteCodeList = this.domain.modifiedRiIdentRec.riRecord? this.getSiteCode(this.domain.modifiedRiIdentRec.riRecord.supplier): [];
        let self = this;
        this.getDefaultUIConfig();
        if (self.isFromRiUIConfig && self.riParametersDomain.datedetailUILayoutChanged) {
            let uiLayoutObj = angular.fromJson(self.riParametersDomain.datedetailUILayout);
            self.processUILayoutString(uiLayoutObj);
            return new Promise((resolve, reject) => {resolve();});
        }
        let params = {
            "loginId": this.userData.loginId,
            "screenName": this.name,
            "typeCode": 'RI',
            "typeRev": this.isFromRiUIConfig ? this.riParametersDomain.currentRiSetupSn : this.domain.riSetup.risetupSn,
            "businessUnit": this.userData.businessUnit
        };
        return super.loadUILayout(params).then(result => {
            if (result && angular.isString(result.layoutObject)) {
                let uiLayoutObj = angular.fromJson(result.layoutObject);
                this.domain.uiLayout = result;
                if (uiLayoutObj) {
                    $log.info("Loading custom layout from server");
                    this.processUILayoutString(uiLayoutObj);
                }
            } else {
                if (result && result.message) {
                    $log.warn("Error from server on uiLoad: ", result.message);
                }
            }
        });
    }

    processUILayoutString(uiLayoutObj) {
        let allSavedElements = super.createAndLoadLookUpMap([uiLayoutObj.RIDrawerView, uiLayoutObj.criticalView, uiLayoutObj.criticalView]);
        let allDefaultElements = super.createAndLoadLookUpMap([this.RIDrawerView, this.criticalView, this.criticalView]);
        if (uiLayoutObj.RIDrawerView) {
            this.RIDrawerView = this.mergeUiLayout(uiLayoutObj.RIDrawerView, this.RIDrawerView, allSavedElements, allDefaultElements);
        }
        if (uiLayoutObj.criticalView) {
            this.criticalView = this.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements);
        } 
    }

    initUISortingOptions() {
        let self = this;
        this.sortableOptionsRIDrawer = {
            "connectWith": '#RIDateDetailParentId .tipitem',
            'ui-floating': true,
            "helper": 'clone',
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.RIDrawerView.map(function (i) {
                        return i.id;
                    })
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if(this.updating){
                    self.updateRIDateDetail(self);
                }
                this.updating = false;
            }
        };
        this.sortableOptionsRevisionView = {
            "connectWith": '#RIDateDetailParentId .tipitem',
            'ui-floating': true,
            "helper": 'clone',
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.criticalView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                        }
                        return i.id;
                    })
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if(this.updating){
                    self.updateRIDateDetail(self);
                }
                this.updating = false;
            }
        };
        if (this.userData.isWebAdmin == false || !this.isFromRiUIConfig || !this.riParametersDomain.recordIsEdited) {
            this.sortableOptionsRIDrawer = {
                "disabled": true,
            };
            this.sortableOptionsRevisionView = {
                "disabled": true,
            };
        }
    }

    updateRIDateDetail(self) {
        console.log('updateRiIdentifciation');
        let RIDrawerView = this.getViewWithoutDataSources(this.RIDrawerView);
        let criticalView = this.getViewWithoutDataSources(this.criticalView);

        let uiLayout = {
            "RIDrawerView": RIDrawerView,
            "criticalView": criticalView,
        };
        let uiLayoutString = angular.toJson(uiLayout);
        self.riParametersDomain.datedetailUILayout = uiLayoutString;
        self.riParametersDomain.datedetailUILayoutChanged = true;
    }

    listGetDeliveryDateDetailGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.riMaintenanceDateDetailService.getListGridColumns(self.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.allowColumnReordering = true;
        gridConfig.export = {
            enabled: false
        };
        gridConfig.grouping = {
            "autoExpandAll": false
        };
        gridConfig.groupPanel = {
            "visible": false
        };
        gridConfig.scrolling = {
            mode: 'infinite'
        }
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            dataSource: 'this.results',
        };
        return gridConfig;
    }

    getDefaultUIConfig() {
        this.RIDrawerView = [];
        this.criticalView = [
            {
                "id": "dateRec",
                "elementType": "date",
                "displayLabelID": "DATE_RECEIVED",
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": true,
                "drawRedBorder": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "dateRec",
                "ngChangeEventName": "valueChanged",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "isDrilldown": true,
            },
            {
                "id": "dateInsp",
                "elementType": "date",
                "displayLabelID": "DATE_INSPECTION_STARTED",
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "dateInsp",
                "ngChangeEventName": "valueChanged",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "isDrilldown": true,
            },
            {
                "id": "dueDate",
                "elementType": "date",
                "displayLabelID": "DATE_MRP_NEEDED",
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": true,
                "drawRedBorder": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "dueDate",
                "ngChangeEventName": "valueChanged",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "isDrilldown": true,
            },
            {
                "id": "dateCompleted",
                "elementType": "date",
                "displayLabelID": "DATE_INSPECTION_COMPLETED",
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "dateCompleted",
                "ngChangeEventName": "valueChanged",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "isDrilldown": true,
            },
            {
                "id": "srcDateInserted",
                "elementType": "date",
                "displayLabelID": "DATE_SOURCE_INSERTED",
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "srcDateInserted",
                "ngChangeEventName": "valueChanged",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "isDrilldown": true,
            },
            {
                "id": "srcDateInserted",
                "elementType": "date",
                "displayLabelID": "DATE_SOURCE_INSERTED",
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "srcDateInserted",
                "ngChangeEventName": "valueChanged",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "isDrilldown": true,
            },
            {
                "id": "dateSourceInspDue",
                "elementType": "date",
                "displayLabelID": "DATE_SOURCE_INSPECTION_DUE",
                "isVisible": true,
                "isReadOnly": false,
                "isRequired": false,
                "drawRedBorder": false,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "dateSourceInspDue",
                "ngChangeEventName": "valueChanged",
                "isLockIconVisible": false,
                "isRequiredIconVisible": false,
                "isLookupIconVisible": false,
                "isNullIconVisible": false,
                "isValidationIconVisible": false,
                "isDrilldown": true,
            },
        ]
    }

    valueChanged() {
        this.domain.isDateDetailTabEdited = true;
        super.valueChanged();
    }

    // Other modals

    // Change size based on Admin UI Pan open/close
    handleAdminUIPaneOpenClose(parentId, panShowHide) {
        $("#openCloseAdminPaneAnchor").click(function () {
            if (panShowHide) {
                panShowHide = false
                $("#" + parentId).css("width", "100%");
            }
            else {
                panShowHide = true
                $("#" + parentId).css("width", "100%").css("width", "-=240px");
            }
        })
    }
}

export default ReceivingInspectionDateDetailController;
