// LINT_TAG C388D3F0174C0EA7C0E774C79905FDCB33811CD30CCB0ADD802641A229ED213D
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import RiMaintenanceController from '../riMaintenance.controller';
import GridController from '../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../grid/grid.controller';

import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openPartCriticalityFindForm } from '../../common/partCriticalityFindForm/partCriticalityFindForm.controller';
import { openProjectFindForm } from '../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../common/contractFindForm/contractFindForm.controller';
import { openFactoryFindForm } from '../../common/factoryFindForm/factoryFindForm.controller';
import { openProgramFindForm } from '../../common/programFindForm/programFindForm.controller';
import { openWarehouseFindForm } from '../../common/warehouseFindForm/warehouseFindForm.controller';
import { openLocationFindForm } from '../../common/locationFindForm/locationFindForm.controller';
import { showInfoDrilldown } from '../../common/infoDrilldownForm/infoDrilldownForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { openPoNumberFindForm } from '../../common/poNumberFindForm/poNumberFindForm.controller';
import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';
import { openCommodityFindForm } from '../../common/commodityFindForm/commodityFindForm.controller';
import { openPartFamilyFindForm } from '../../common/partFamilyFindForm/partFamilyFindForm.controller';
import { openCustomerFindForm } from '../../common/customerFindForm/customerFindForm.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import { openAlternatePartFindForm } from '../../common/alternatePartFindForm/alternatePartFindForm.controller';
import { openPartGroupFindForm } from '../../common/partGroupFindForm/partGroupFindForm.controller';
import { openManufacturerFindForm } from '../../common/manufacturerFindForm/manufacturerFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { openRiAuditTrailModal } from '../../receivingInspection/receivingInspectionModals/RiAuditTrail/RiAuditTrail.controller';

class RiMaintenanceIdentificationController extends RiMaintenanceController {
    constructor(riMaintenanceIdentificationService, dataService, $state, riMaintenanceDomain, $stateParams, $q, $scope, $location, $timeout, riMaintenanceService, messageDialogBoxService, riParametersDomain) {
        super("riMaintenanceIdentification", riMaintenanceIdentificationService, dataService, $state, riMaintenanceDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.riMaintenanceIdentificationService = riMaintenanceIdentificationService;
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

        this.domain.isFieldsReadOnly = !this.domain.recordNew && (this.domain.isScreenReadOnly || this.objectIsEmpty(this.domain.riIdentRec.riRecord) || this.domain.riIdentRec.riRecord.inspStatus != 'W' || !this.editAccessBasedOnModuleSetup);

        let self = this;

        $scope.$on('RI_MAINTENANCE_RECORD_CHANGED', (event, arg) => {
            this.initializeRiIdentificationFields();
        });
        $scope.$on('RI_MAINTENANCE_INITIALIZE_LAYOUT', (event, arg) => {
            this.initializeUILayout();
        });
        $scope.$on('CANCEL_RI_MAINTENANCE_CHANGES', (event, arg) => {
            this.initializeUILayout();
            this.loadRiComment();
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
        $scope.$on('SAVE_RI_MAINTENANCE_CHANGES', () => {
            this.initializeUILayout();
        });
        this.initializeUILayout();

        if ($stateParams.createNewRecord && $stateParams.createInspOrigin) {
            this.actuallyCreateNewRecord($stateParams.createInspOrigin);
        }

        if (this.domain.recordNew || !this.objectIsEmpty(this.domain.currentSelectedRI)) {
            this.initializeRiIdentificationFields();
        }

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("RIIdentificationParentId", displayAdminPane);

        if ($stateParams.focusId) {
            setTimeout(() => {
                $(`#${$stateParams.focusId}`).focus();
            }, 500);
        }

        this.findFormLoaded = {
            "infoDrillDown": true
        };
    }

    initializeRiIdentificationFields() {
        this.domain.isFieldsReadOnly = !this.domain.recordNew && (this.domain.isScreenReadOnly || this.domain.isRecordInactive());
        this.initializeUILayout();
    }

    actuallyCreateNewRecord(createInspOrigin) {
        this.domain.modifiedRiIdentRec = {
            "riRecord": {
                "inspOrigin":         createInspOrigin,
                "inspStatus":         'W',
                "isSerialized":       'F',
                "lotQty":             0,
                "qtyOpen":            0,
                "qtyAccepted":        0,
                "qtyRejected":        0,
                "qtyScrap":           0,
                "qtyMrb":             0,
                "qtyDestroyed":       0,
                "qtyStocked":         0,
                "fromHost":           'F',
                "inspBy":             '',
                "country":            '',
                "countryOfMelt":      '',
                "unitOfMeasure":      '',
                // poUnitCode: 0, // No field found
                "timeSpent":          0,
                "srcFullyReceived":   'F',
                "auditCommentsMtsn":  0,
                "dateRec":            null,
                "dateInsp":           null,
                "dateCompleted":      null,
                "dateDue":            null,
                "rstatus":            'A',
                "serializedDateCd":   'F',
                "reinspect":          'F',
                "attachmentGrp":      0,
                "usedInZ14Samp":      'F',
                "usedInAutoSamp":     'F',
                "autoReceiver":       'F',
                "revision":           0,
                "isKeyDataModified":  'F',
                "hasInspectorAttach": 'F',
                "isLotControlled":    'F',
                "isLotSerial":        'F',
                "purchDetailViewed":  'F',
                "purchAttachmentGrp": 0,
                "usedIn1916Samp":     'F',
                "snPattern":          '',
                "customerNumber":     this.userData.restrictCustomer ? this.userData.restrictCustomer : null,
                "inspRequired":       'T',
                "businessUnit":       this.userData.businessUnit
            },
            "trace": {
                "serialFromHost":    false,
                "lotFromHost":       false,
                "dateFromHost":      false,
                "heatFromHost":      false,
                "traceFromHost":     false,
                "systemLotFromHost": false
            }
        };
        this.domain.recordNew = true;
        this.valueChanged();
    }

    initializeUILayout() {
        this.loadUILayout().then(()=>{
            this.initUISortingOptions();
            this.assignUILayoutDataSources(this.RIDrawerView);
            this.assignUILayoutDataSources(this.criticalView);
            this.assignUILayoutDataSources(this.revisionView);
            let combinedArrayOfAllSection = [ this.RIDrawerView, this.criticalView, this.revisionView ];
            this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
            this.validateSupplierAndGetSiteCodes();
            if (this.isFromRiUIConfig) {
                this.uiConfigSetup(); //Only for Ri Setup
            } else {
                this.enableDisableFields();
            }
        });
    }

    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
        this.setTypeCodes();
    }

    setElementState(element, isLocked) {
        this.lookUpUIElementById[element].isReadOnly = isLocked == 'T' ? true : false;
    }

    enableDisableFields() {
        //The RI Maintenance screen fields should not be disabled.
        //This is used for supervisor override and correction.
        /*
         console.log(this.domain.riSetup);
        this.setElementState('siteCode', this.domain.riSetup.lockSiteCode);
        this.setElementState('poNumber', this.domain.riSetup.lockPoFld);
        this.setElementState('lineNumber', this.domain.riSetup.lockPoLineFld);
        this.setElementState('wdsProject', this.domain.riSetup.lockProjectFld);
        this.setElementState('contract', this.domain.riSetup.lockContractFld);
        */

        //TWJ-5875 -- inspection required needs to be set to read only on status C
        this.lookUpUIElementById['inspRequired'].isReadOnly = this.domain.isFieldsReadOnly || this.domain.modifiedRiIdentRec.riRecord.inspStatus == "C";
    }

    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.RIDrawerView, this.criticalView, this.revisionView ];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.RIDrawerView, this.criticalView, this.revisionView ];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateRiSetup);
    }

    setTypeCodes() {
        let self = this;
        self.lookUpUIElementById.siteCode.isLocked = self.domain.riSetup.lockSiteCode == 'T' ? true : false;
        self.lookUpUIElementById.poNumber.isLocked = self.domain.riSetup.lockPoFld == 'T' ? true : false;
        self.lookUpUIElementById.lineNumber.isLocked = self.domain.riSetup.lockPoLineFld == 'T' ? true : false;
        self.lookUpUIElementById.wdsProject.isLocked = self.domain.riSetup.lockProjectFld == 'T' ? true : false;
        self.lookUpUIElementById.contract.isLocked = self.domain.riSetup.lockContractFld == 'T' ? true : false;
        self.lookUpUIElementById.partCriticalityCode.isLocked = self.domain.riSetup.lockPartCritCodeFld == 'T' ? true : false;
        self.lookUpUIElementById.partGroup.isLocked = self.domain.riSetup.lockPartGroupFld == 'T' ? true : false;

        self.lookUpUIElementById.supplier.validationType = self.domain.riSetup.supplierValidate;
        self.lookUpUIElementById.poNumber.validationType = self.domain.riSetup.poNumberValidate;
        self.lookUpUIElementById.commRefNum.validationType = self.domain.riSetup.commCodeValidate;
        self.lookUpUIElementById.wdsProject.validationType = self.domain.riSetup.projectValidate;
        self.lookUpUIElementById.contract.validationType = self.domain.riSetup.contractValidate;
        self.lookUpUIElementById.partGroup.validationType = self.domain.riSetup.partGroupValidate;
        self.lookUpUIElementById.hostOrderNumber.validationType = self.domain.riSetup.hostOrderNumValidate;
        self.lookUpUIElementById.factoryCode.validationType = self.domain.riSetup.factoryValidate;
        self.lookUpUIElementById.programCode.validationType = self.domain.riSetup.programValidate;
        self.lookUpUIElementById.location.validationType = self.domain.riSetup.locationValidate;
        self.lookUpUIElementById.warehouse.validationType = self.domain.riSetup.warehouseValidate;
        self.lookUpUIElementById.supplierPartNumber.validationType = self.domain.riSetup.supplierPartNumValidate;
        self.lookUpUIElementById.manufacturer.validationType = self.domain.riSetup.manufactrValidate;
        self.lookUpUIElementById.salesOrderNumber.validationType = self.domain.riSetup.salesOrdNumValidate;
        self.lookUpUIElementById.salesOrderLineNumber.validationType = self.domain.riSetup.salesOrdLineNumValidate;
        self.lookUpUIElementById.mfgProcessRef.validationType = self.domain.riSetup.manProcessRefValidate;
        self.lookUpUIElementById.mfgPartNumber.validationType = self.domain.riSetup.manPartNumValidate;
        self.lookUpUIElementById.partFamily.validationType = self.domain.riSetup.partFamilyValidate;
        self.lookUpUIElementById.partCriticalityCode.validationType = self.domain.riSetup.partCritCodeValidate;
    }

    updateRiSetup(scope) {
        let self = scope;
        if (!self.isFromRiUIConfig || !self.riParametersDomain.recordIsEdited) {
            self.setTypeCodes();
            return;
        }
        self.domain.riSetup.lockSiteCode = self.lookUpUIElementById.siteCode.isLocked ? 'T' : 'F';
        self.domain.riSetup.lockPoFld = self.lookUpUIElementById.poNumber.isLocked ? 'T' : 'F';
        self.domain.riSetup.lockPoLineFld = self.lookUpUIElementById.lineNumber.isLocked ? 'T' : 'F';
        self.domain.riSetup.lockProjectFld = self.lookUpUIElementById.wdsProject.isLocked ? 'T' : 'F';
        self.domain.riSetup.lockContractFld = self.lookUpUIElementById.contract.isLocked ? 'T' : 'F';
        self.domain.riSetup.lockPartCritCodeFld = self.lookUpUIElementById.partCriticalityCode.isLocked ? 'T' : 'F';
        self.domain.riSetup.lockPartGroupFld = self.lookUpUIElementById.partGroup.isLocked ? 'T' : 'F';

        self.domain.riSetup.supplierValidate = self.lookUpUIElementById.supplier.validationType;
        self.domain.riSetup.poNumberValidate = self.lookUpUIElementById.poNumber.validationType;
        self.domain.riSetup.commCodeValidate = self.lookUpUIElementById.commRefNum.validationType;
        self.domain.riSetup.projectValidate = self.lookUpUIElementById.wdsProject.validationType;
        self.domain.riSetup.contractValidate = self.lookUpUIElementById.contract.validationType;
        self.domain.riSetup.partGroupValidate = self.lookUpUIElementById.partGroup.validationType;
        self.domain.riSetup.hostOrderNumValidate = self.lookUpUIElementById.hostOrderNumber.validationType;
        self.domain.riSetup.factoryValidate = self.lookUpUIElementById.factoryCode.validationType;
        self.domain.riSetup.programValidate = self.lookUpUIElementById.programCode.validationType;
        self.domain.riSetup.locationValidate = self.lookUpUIElementById.location.validationType;
        self.domain.riSetup.warehouseValidate = self.lookUpUIElementById.warehouse.validationType;
        self.domain.riSetup.supplierPartNumValidate = self.lookUpUIElementById.supplierPartNumber.validationType;
        self.domain.riSetup.manufactrValidate = self.lookUpUIElementById.manufacturer.validationType;
        self.domain.riSetup.salesOrdNumValidate = self.lookUpUIElementById.salesOrderNumber.validationType;
        self.domain.riSetup.salesOrdLineNumValidate = self.lookUpUIElementById.salesOrderLineNumber.validationType;
        self.domain.riSetup.manProcessRefValidate = self.lookUpUIElementById.mfgProcessRef.validationType;
        self.domain.riSetup.manPartNumValidate = self.lookUpUIElementById.mfgPartNumber.validationType;
        self.domain.riSetup.partFamilyValidate = self.lookUpUIElementById.partFamily.validationType;
        self.domain.riSetup.partCritCodeValidate = self.lookUpUIElementById.partCriticalityCode.validationType;
    }

    loadUILayout() {
        if (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord) {
            this.domain.modifiedRiIdentRec.riRecord.siteCodeList = this.getSiteCode(this.domain.modifiedRiIdentRec.riRecord.supplier);
        }
        let self = this;
        this.getDefaultUIConfig();
        if (self.isFromRiUIConfig && self.riParametersDomain.identificationUILayoutChanged) {
            let uiLayoutObj = angular.fromJson(self.riParametersDomain.identificationUILayout);
            self.processUILayoutString(uiLayoutObj);
            return new Promise((resolve, reject) => {
                resolve();
            });
        }
        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     'RI',
            "typeRev":      this.isFromRiUIConfig ? this.riParametersDomain.currentRiSetupSn : this.domain.riSetup.risetupSn,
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
        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.RIDrawerView, uiLayoutObj.revisionView, uiLayoutObj.criticalView ]);
        let allDefaultElements = super.createAndLoadLookUpMap([ this.RIDrawerView, this.revisionView, this.criticalView ]);
        if (uiLayoutObj.RIDrawerView) {
            this.RIDrawerView = this.mergeUiLayout(uiLayoutObj.RIDrawerView, this.RIDrawerView, allSavedElements, allDefaultElements);
        }
        if (uiLayoutObj.revisionView) {
            this.revisionView = this.mergeUiLayout(uiLayoutObj.revisionView, this.revisionView, allSavedElements, allDefaultElements);
        }
        if (uiLayoutObj.criticalView) {
            this.criticalView = this.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements);
        }
    }

    initUISortingOptions() {
        let self = this;
        this.sortableOptionsRIDrawer = {
            "connectWith": '#RIIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.RIDrawerView.map(function (i) {
                        return i.id;
                    });
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    self.updateRIIdentification(self);
                }
                this.updating = false;
            }
        };
        this.sortableOptionsCriticalView = {
            "connectWith": '#RIIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.criticalView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    self.updateRIIdentification(self);
                }
                this.updating = false;
            }
        };
        this.sortableOptionsRevisionView = {
            "connectWith": '#RIIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.revisionView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    self.updateRIIdentification(self);
                }
                this.updating = false;
            }
        };
        if (this.userData.isWebAdmin == false || !this.isFromRiUIConfig || !this.riParametersDomain.recordIsEdited) {
            this.sortableOptionsRIDrawer = {
                "disabled": true,
            };
            this.sortableOptionsCriticalView = {
                "disabled": true,
            };
            this.sortableOptionsRevisionView = {
                "disabled": true,
            };
        }
    }

    updateRIIdentification(self) {
        console.log('updateRiIdentifciation');
        let RIDrawerView = this.getViewWithoutDataSources(this.RIDrawerView);
        let revisionView = this.getViewWithoutDataSources(this.revisionView);
        let criticalView = this.getViewWithoutDataSources(this.criticalView);

        let uiLayout = {
            "RIDrawerView": RIDrawerView,
            "revisionView": revisionView,
            "criticalView": criticalView,
        };
        let uiLayoutString = angular.toJson(uiLayout);
        self.riParametersDomain.identificationUILayout = uiLayoutString;
        self.riParametersDomain.identificationUILayoutChanged = true;
    }

    getDefaultUIConfig() {
        this.RIDrawerView = [];
        this.revisionView = [
            {
                "id":                      "whoModified",
                "elementType":             "input",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "whoModified",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "drilldownClickEventName": "whoModifiedDrillDownOpen",
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":                      "revision",
                "elementType":             "input",
                "displayLabelID":          "REVISION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "revision",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "REVISION"
            },
            {
                "id":                      "dateModified",
                "elementType":             "input",
                "displayLabelID":          "DATE_REVISED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "dateModified",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_REVISED_OR_DATE_REVIEWED"
            },
        ];
        this.criticalView = [
            {
                "id":                      "receiverNum",
                "elementType":             "input",
                "displayLabelID":          "RECEIVER_NUMBER",
                "isVisible":               true,
                "isReadOnly":              !this.domain.recordNew ? true : (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.inspOrigin === "R") ? false : true,
                "isRequired":              true,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               50,
                "bindValue":               "receiverNum",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RECEIVER_NUMBER"
            },
            {
                "id":                      "risn",
                "elementType":             "input",
                "displayLabelID":          "SEQUENCE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "risn",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SEQUENCE_NUMBER"
            },
            {
                "id":                      "inspPriority",
                "elementType":             "input",
                "displayLabelID":          "PRIORITY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               1,
                "bindValue":               "inspPriority",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PRIORITY"
            },
            {
                "id":                      "enterpriseIdentifier",
                "elementType":             "input",
                "displayLabelID":          "ENTERPRISE_IDENTIFIER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               10,
                "bindValue":               "enterpriseIdentifier",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ENTERPRISE_IDENTIFIER"
            },

            {
                "id":                      "partNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              true,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               50,
                "bindValue":               "partNumber",
                "ngChangeEventName":       "handlePartNumberUpdate",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "drilldownClickEventName": "partNumberDrillDownOpen",
                "ngClickEventName":        "openPartFind",
                "helpdoc_key":             "PART_NUMBER"
            },
            {
                "id":                      "partDesc",
                "elementType":             "input",
                "displayLabelID":          "PART_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec",
                "maxlength":               255,
                "bindValue":               "partDesc",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PART_DESCRIPTION"
            },
            {
                "id":                      "partIsOnHold",
                "elementType":             "uicheckbox",
                "displayLabelID":          "ON_HOLD",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec",
                "maxlength":               255,
                "bindValue":               "partIsOnHold",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ON_HOLD_CHKBX"
            },
            {
                "id":                      "partCriticalityCode",
                "elementType":             "searchableinput",
                "displayLabelID":          "PART_CRITICALITY_CODE",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              this.isRequiredFieldBasedOnValidationTypeAndAppliesToSI('partCritCodeValidate', 'appliesToSiPartCritCode'),
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['partCriticalityCode'],
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               15,
                "bindValue":               "partCriticalityCode",
                "ngChangeEventName":       "handlePartCriticalityCodeUpdate",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "ngClickEventName":        "openPartCriticalityFindForm",
                "helpdoc_key":             "PART_CRITICALITY"
            },
            {
                "id":                      "supplier",
                "elementType":             "searchableinput",
                "displayLabelID":          "SUPPLIER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              true, // this.domain.riSetup.supplierValidate == 'V',
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['supplier'],
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               30,
                "bindValue":               "supplier",
                "ngChangeEventName":       "supplierEditUpdated",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isDrilldown":             true,
                "ngClickEventName":        "openRiSupplierFindForm",
                "drilldownClickEventName": "supplierDrillDownOpen",
                "helpdoc_key":             "SUPPLIER"
            },
            {
                "id":                      "vname",
                "elementType":             "input",
                "displayLabelID":          "SUPPLIER_NAME",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec",
                "maxlength":               80,
                "bindValue":               "vname",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "NAME"
            },
            {
                "id":                      "siteCode",
                "elementType":             "dropdown",
                "displayLabelID":          "SITE_CODE",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly, // || this.domain.riSetup.lockSiteCode == 'T',
                "isRequired":              false, // this.domain.riSetup.supplierValidate == 'V' && this.userData.businessUnitObj.activateSupplierBySiteCode == 'T',
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['siteCode'],
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               15,
                "bindValue":               "siteCode",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "dropdownselection":       'siteCodeList',
                "helpdoc_key":             "SITE_CODE"
            },
            {
                "id":                      "unitOfMeasure",
                "elementType":             "input",
                "displayLabelID":          "UNIT_OF_MEASURE",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               4,
                "bindValue":               "unitOfMeasure",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpodc_key":             "UNIT_OF_MEASURE"
            },

            {
                "id":                      "poNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "PO_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly, // || this.domain.riSetup.lockPoFld == 'T',
                "isRequired":              false, // this.domain.riSetup.poNumberValidate == 'V',
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['poNumber'],
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               20,
                "bindValue":               "poNumber",
                "ngClickEventName":        "insertPoNumber",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "PO_NUMBER"
            },
            {
                "id":                      "lineNumber",
                "elementType":             "input",
                "displayLabelID":          "PO_LINE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly, // || this.domain.riSetup.lockPoLineFld == 'T',
                "isRequired":              false, // this.domain.riSetup.poNumberValidate == 'V',
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               10,
                "bindValue":               "lineNumber",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PO_LINE_NUMBER"
            },
            {
                "id":                      "releaseNum",
                "elementType":             "number",
                "displayLabelID":          "RELEASE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly, // || this.domain.riSetup.lockPoFld == 'T',
                "isRequired":              false, // this.domain.riSetup.poNumberValidate == 'V',
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               10,
                "bindValue":               "releaseNum",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RELEASE_NUMBER"
            },
            {
                "id":                      "receiptLine",
                "elementType":             "number",
                "displayLabelID":          "RECEIPT_LINE",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "integerLen":              10,
                "floatLen":                0,
                "bindValue":               "receiptLine",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RECEIPT_LINE"
            },
            {
                "id":                      "lotQty",
                "elementType":             "number",
                "displayLabelID":          "LOT_QUANTITY",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly || (!this.domain.recordNew && this.domain.riPwAdmin.editQtysOnMaint != 'T'),
                "isRequired":              true,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "numMinValue":             0,
                "maxlength":               255,
                "bindValue":               "lotQty",
                "ngChangeEventName":       "lotQtyChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "LOT_QUANTITY"
            },
            {
                "id":                      "partCriticalityDesc",
                "elementType":             "input",
                "displayLabelID":          "PART_CRITICALITY_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec",
                "maxlength":               255,
                "bindValue":               "partCriticalityDesc",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DESCRIPTION"
            },

            {
                "id":                      "workOrder",
                "elementType":             "searchableinput",
                "displayLabelID":          "WORK_ORDER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               50,
                "bindValue":               "workOrder",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "ngClickEventName":        "openWorkOrderFindForm",
                "helpdoc_key":             "WORK_ORDER"
            },

            {
                "id":                      "qtyOpen",
                "elementType":             "number",
                "displayLabelID":          "QUANTITY_OPEN",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly || (!this.domain.recordNew && this.domain.riPwAdmin.editQtysOnMaint != 'T'),
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "numMinValue":             0,
                "maxlength":               255,
                "bindValue":               "qtyOpen",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "QUANTITY_OPEN_GLOBAL"
            },
            {
                "id":                      "qtyAccepted",
                "elementType":             "number",
                "displayLabelID":          "QUANTITY_ACCEPTED",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly || (!this.domain.recordNew && this.domain.riPwAdmin.editQtysOnMaint != 'T'),
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "numMinValue":             0,
                "maxlength":               255,
                "bindValue":               "qtyAccepted",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "QUANTITY_ACCEPTED"
            },
            {
                "id":                      "qtyRejected",
                "elementType":             "number",
                "displayLabelID":          "QUANTITY_RTV",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly || (!this.domain.recordNew && this.domain.riPwAdmin.editQtysOnMaint != 'T'),
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "numMinValue":             0,
                "maxlength":               255,
                "bindValue":               "qtyRejected",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "QUANTITY_RTV"
            },
            {
                "id":                      "qtyMrb",
                "elementType":             "number",
                "displayLabelID":          "QUANTITY_NCR",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly || (!this.domain.recordNew && this.domain.riPwAdmin.editQtysOnMaint != 'T'),
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "numMinValue":             0,
                "maxlength":               255,
                "bindValue":               "qtyMrb",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "QUANTITY_NCR"
            },
            {
                "id":                      "qtyScrap",
                "elementType":             "number",
                "displayLabelID":          "QUANTITY_SCRAPPED",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly || (!this.domain.recordNew && this.domain.riPwAdmin.editQtysOnMaint != 'T'),
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "numMinValue":             0,
                "maxlength":               255,
                "bindValue":               "qtyScrap",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "QUANTITY_SCRAPPED"
            },
            {
                "id":                      "qtyDestroyed",
                "elementType":             "number",
                "displayLabelID":          "QUANTITY_DESTROYED_IN_TEST",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly || (!this.domain.recordNew && this.domain.riPwAdmin.editQtysOnMaint != 'T'),
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "numMinValue":             0,
                "maxlength":               255,
                "bindValue":               "qtyDestroyed",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "QUANTITY_DESTROYED"
            },
            {
                "id":                      "qtyStocked",
                "elementType":             "number",
                "displayLabelID":          "QUANTITY_STOCKED",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly || (!this.domain.recordNew && this.domain.riPwAdmin.editQtysOnMaint != 'T'),
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "numMinValue":             0,
                "maxlength":               255,
                "bindValue":               "qtyStocked",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "QUANTITY_STOCKED"
            },
            {
                "id":                      "srcFullyReceived",
                "elementType":             "checkbox",
                "displayLabelID":          "TOTAL_RECEIPT_QUANTITY_HAS_BEEN_RECEIVED",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly || (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord ? this.domain.modifiedRiIdentRec.riRecord.inspOrigin !== 'S' : true),
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "bindValue":               "srcFullyReceived",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "TOTAL_RECEIPT_QTY"
            },
            {
                "id":                      "srcRmainQtyAcpt",
                "elementType":             "number",
                "displayLabelID":          "REMAINING_QUANTITY_ACCEPTED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "srcRmainQtyAcpt",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "QUANTITY_ACCEPTED"
            },
            {
                "id":                      "stepOrder",
                "elementType":             "input",
                "displayLabelID":          "OPERATION_STEP_ORDER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "stepOrder",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "OPERATION_STEP_ORDER"
            },
            {
                "id":                      "stepOrderDesc",
                "elementType":             "input",
                "displayLabelID":          "STEP_ORDER_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "stepOrderDesc",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DESCRIPTION"
            },
            {
                "id":                      "commRefNum",
                "elementType":             "searchableinput",
                "displayLabelID":          "COMMODITY_CODE",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               81,
                "bindValue":               "commRefNum",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isDrilldown":             true,
                "drilldownClickEventName": "commRefNumDrillDownOpen",
                "ngClickEventName":        "openCommodityFindForm",
                "helpdoc_key":             "COMMODITY_CODE"
            },
            {
                "id":                      "wdsProject",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROJECT",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly, // || this.domain.riSetup.lockProjectFld == 'T',
                "isRequired":              false, // this.domain.riSetup.projectValidate == 'V',
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['wdsProject'],
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               50,
                "bindValue":               "wdsProject",
                "ngChangeEventName":       "valueChanged",
                "ngBlurEventName":          "getProjectData",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "ngClickEventName":        "openProjectFindForm",
                "helpdoc_key":             "PROJECT_NUMBER"
            },
            {
                "id":                      "wdsProjectDesc",
                "elementType":             "input",
                "displayLabelID":          "PROJECT_DESC",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "bindValue":               "wdsProjectDesc",
                "maxlength":               60,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PROJECT_DESC"
            },
            {
                "id":                      "autoReceiver",
                "elementType":             "uicheckbox",
                "displayLabelID":          "AUTOMATED_RECEIVER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "autoReceiver",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "AUTOMATED_RECEIVER"
            },
            {
                "id":                      "reinspect",
                "elementType":             "uicheckbox",
                "displayLabelID":          "REINSPECTION",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "reinspect",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "REINSPECTION_CB"
            },
            {
                "id":                      "contract",
                "elementType":             "searchableinput",
                "displayLabelID":          "CONTRACT",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly, // || this.domain.riSetup.lockContractFld == 'T',
                "isRequired":              false, // this.domain.riSetup.contractValidate == 'V',
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['contract'],
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               130,
                "bindValue":               "contract",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "ngClickEventName":        "openContractFindForm",
                "helpdoc_key":             "CONTRACT"
            },
            {
                "id":                      "dateRec",
                "elementType":             "date",
                "displayLabelID":          "DATE_RECEIVED",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly ? true : (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.inspOrigin === "R") ? false : true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "dateRec",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_RECEIVED"
            },
            // {
            //     "id": "dueDate",
            //     "elementType": "date",
            //     "displayLabelID": "DATE_MRP_NEEDED",
            //     "isVisible": true,
            //     "isReadOnly": true,
            //     "isRequired": false,
            //     "drawRedBorder": false,
            //     "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
            //     "maxlength": 255,
            //     "bindValue": "dueDate",
            //     "ngChangeEventName": "valueChanged",
            //     "isLockIconVisible": false,
            //     "isRequiredIconVisible": false,
            //     "isLookupIconVisible": false,
            //     "isNullIconVisible": false,
            //     "isValidationIconVisible": false
            // },
            {
                "id":                      "inspOrigin",
                "elementType":             "input",
                "displayLabelID":          "INSPECTION_ORIGIN",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "inspOrigin",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "INSPECTION_ORIGIN"
            },
            {
                "id":                      "inspStatus",
                "elementType":             "input",
                "displayLabelID":          "INSPECTION_STATUS",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "inspStatus",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "INSPECTION_STATUS"
            },
            {
                "id":                      "fromHost",
                "elementType":             "checkbox",
                "displayLabelID":          "FROM_HOST",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "fromHost",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "FROM_HOST"
            },
            {
                "id":                      "inspBy",
                "elementType":             "input",
                "displayLabelID":          "INSPECTED_BY",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               8,
                "bindValue":               "inspBy",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "INSPECTED_BY"
            },
            {
                "id":                      "country",
                "elementType":             "input",
                "displayLabelID":          "COUNTRY",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               3,
                "bindValue":               "country",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COUNTRY"
            },
            {
                "id":                      "countryOfMelt",
                "elementType":             "input",
                "displayLabelID":          "COUNTRY_OF_MELT",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               3,
                "bindValue":               "countryOfMelt",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COUNTRY_OF_MELT"
            },
            {
                "id":                      "iitype",
                "elementType":             "input",
                "displayLabelID":          "INSPECTION_TYPE",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               1,
                "bindValue":               "iitype",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "INSPECTION_TYPE"
            },
            // {
            //     "id": "dateInsp",
            //     "elementType": "date",
            //     "displayLabelID": "DATE_INSPECTION_STARTED",
            //     "isVisible": true,
            //     "isReadOnly": this.domain.isFieldsReadOnly, // || this.domain.riSetup.alwDtEntOnLot == 'F',
            //     "isRequired": false,
            //     "drawRedBorder": false,
            //     "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
            //     "maxlength": 255,
            //     "bindValue": "dateInsp",
            //     "ngChangeEventName": "valueChanged",
            //     "isLockIconVisible": false,
            //     "isRequiredIconVisible": false,
            //     "isLookupIconVisible": false,
            //     "isNullIconVisible": false,
            //     "isValidationIconVisible": false
            // },
            {
                "id":                      "startedBy",
                "elementType":             "input",
                "displayLabelID":          "STARTED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               8,
                "bindValue":               "startedBy",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "drilldownClickEventName": "startedByDrillDownOpen",
                "helpdoc_key":             "STARTED_BY"
            },
            // {
            //     "id": "dateSourceInspDue",
            //     "elementType": "date",
            //     "displayLabelID": "DATE_SOURCE_INSERTED",
            //     "isVisible": true,
            //     "isReadOnly": true,
            //     "isRequired": false,
            //     "drawRedBorder": false,
            //     "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
            //     "maxlength": 255,
            //     "bindValue": "dateSourceInspDue",
            //     "ngChangeEventName": "valueChanged",
            //     "isLockIconVisible": false,
            //     "isRequiredIconVisible": false,
            //     "isLookupIconVisible": false,
            //     "isNullIconVisible": false,
            //     "isValidationIconVisible": false
            // },
            {
                "id":                      "srcsn",
                "elementType":             "number",
                "displayLabelID":          "SOURCE_INSPECTION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "integerLen":              10,
                "floatLen":                0,
                "bindValue":               "srcsn",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SOURCE_INSPECTION"
            },
            {
                "id":                      "hostOrganization",
                "elementType":             "input",
                "displayLabelID":          "HOST_ORGANIZATION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               10,
                "bindValue":               "hostOrganization",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "HOST_ORGANIZATION"
            },
            {
                "id":                      "partGroup",
                "elementType":             "searchableinput",
                "displayLabelID":          "PART_GROUP",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              this.isRequiredFieldBasedOnValidationTypeAndAppliesToSI('partGroupValidate', 'appliesToSiPartGroup'),
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['partGroup'],
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               20,
                "bindValue":               "partGroup",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "ngClickEventName":        'openPartGroupFindForm',
                "helpdoc_key":             "PART_GROUP"
            },
            {
                "id":                      "hostOrderNumber",
                "elementType":             "input",
                "displayLabelID":          "HOST_ORDER_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               50,
                "bindValue":               "hostOrderNumber",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "HOST_ORDER_NUMBER"
            },
            {
                "id":                      "partRevision",
                "elementType":             "input",
                "displayLabelID":          "PART_REVISION",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly, // || this.domain.riSetup.allowModPartRev == 'F',
                "isRequired":              false,
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['partRevision'],
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               20,
                "bindValue":               "partRevision",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PART_REVISION"
            },
            {
                "id":                      "currentOperation",
                "elementType":             "input",
                "displayLabelID":          "CURRENT_OPERATION",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               20,
                "bindValue":               "currentOperation",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CURRENT_OPERATION"
            },
            {
                "id":                      "currentOperDesc",
                "elementType":             "input",
                "displayLabelID":          "CURRENT_OPERATION_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               30,
                "bindValue":               "currentOperDesc",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DESCRIPTION"
            },
            {
                "id":                      "factoryCode",
                "elementType":             "searchableinput",
                "displayLabelID":          "FACTORY_CODE",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false, // this.domain.riSetup.factoryValidate == 'V',
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['factoryCode'],
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               10,
                "bindValue":               "factoryCode",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "ngClickEventName":        "openFactoryFindForm",
                "helpdoc_key":             "FACTORY_CODE"
            },
            {
                "id":                      "programCode",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROGRAM_CODE",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false, // this.domain.riSetup.programValidate == 'V',
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['programCode'],
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               20,
                "bindValue":               "programCode",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "ngClickEventName":        "openProgramFindForm",
                "helpdoc_key":             "PROGRAM_CODE"
            },
            {
                "id":                      "location",
                "elementType":             "searchableinput",
                "displayLabelID":          "LOCATION_CODE",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false, // this.domain.riSetup.locationValidate == 'V',
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['location'],
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               60,
                "bindValue":               "location",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "ngClickEventName":        "openLocationFindForm",
                "helpdoc_key":             "LOCATION_CODE"
            },
            {
                "id":                      "partBuyer",
                "elementType":             "input",
                "displayLabelID":          "BUYER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               12,
                "bindValue":               "partBuyer",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "drilldownClickEventName": "partBuyerDrillDownOpen",
                "helpdoc_key":             "BUYER"
            },
            {
                "id":                      "warehouse",
                "elementType":             "searchableinput",
                "displayLabelID":          "WAREHOUSE",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false, // this.domain.riSetup.warehouseValidate == 'V',
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['warehouse'],
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               8,
                "bindValue":               "warehouse",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "ngClickEventName":        "openWarehouseFindForm",
                "helpdoc_key":             "WAREHOUSE"
            },
            {
                "id":                      "issuingAgencyCode",
                "elementType":             "input",
                "displayLabelID":          "ISSUING_AGENCY_CODE",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               3,
                "bindValue":               "issuingAgencyCode",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ISSUING_AGENCY_CODE"
            },
            {
                "id":                      "dateCreated",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_CREATED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "dateCreated",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_CREATED"
            },
            {
                "id":                      "timeSpent",
                "elementType":             "number",
                "displayLabelID":          "TIME_SPENT",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "integerLen":              10,
                "floatLen":                0,
                "bindValue":               "timeSpent",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "TIME_SPENT"
            },
            {
                "id":                      "contractHeader",
                "elementType":             "input",
                "displayLabelID":          "PO_CONTRACT_HEADER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec",
                "maxlength":               255,
                "bindValue":               "contractHeader",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CONTRACT_HEADER"
            },
            {
                "id":                      "contractLineItem",
                "elementType":             "input",
                "displayLabelID":          "PO_CONTRACT_LINE_ITEM",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec",
                "maxlength":               255,
                "bindValue":               "contractLineItem",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CONTRACT_LINE_NUMBER"
            },
            {
                "id":                      "drawingNumber",
                "elementType":             "input",
                "displayLabelID":          "DRAWING_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               30,
                "bindValue":               "drawingNumber",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DRAWING_NUMBER"
            },
            {
                "id":                      "drawingRev",
                "elementType":             "input",
                "displayLabelID":          "DRAWING_REVISION",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               10,
                "bindValue":               "drawingRev",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DRAWING_REVISION"
            },
            {
                "id":                      "supplierPartNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "SUPPLIER_PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               50,
                "bindValue":               "supplierPartNumber",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "ngClickEventName":        'openSupPartFindForm',
                "helpdoc_key":             "SUPPLIER_PART_NUMBER"
            },
            {
                "id":                      "priorityRating",
                "elementType":             "input",
                "displayLabelID":          "PO_PRIORITY_RATING",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec",
                "maxlength":               255,
                "bindValue":               "priorityRating",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PRIORITY_RATING"
            },
            {
                "id":                      "manufacturer",
                "elementType":             "searchableinput",
                "displayLabelID":          "MANUFACTURER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false, // this.domain.riSetup.manufactrValidate == 'V',
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['manufacturer'],
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               25,
                "bindValue":               "manufacturer",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isDrilldown":             true,
                "ngClickEventName":        'openManufacturerFindForm',
                "drilldownClickEventName": "manufacturerDrillDownOpen",
                "helpdoc_key":             "MANUFACTURER"
            },
            {
                "id":                      "salesOrderNumber",
                "elementType":             "input",
                "displayLabelID":          "SALES_ORDER_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               20,
                "bindValue":               "salesOrderNumber",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "SALES_ORDER_NUMBER"
            },
            {
                "id":                      "salesOrderLineNumber",
                "elementType":             "input",
                "displayLabelID":          "SALES_ORDER_LINE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               10,
                "bindValue":               "salesOrderLineNumber",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "SALES_ORDER_LINE_ITEM"
            },
            {
                "id":                      "mfgProcessRef",
                "elementType":             "input",
                "displayLabelID":          "MANUFACTURER_PROCESS_REF",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               32,
                "bindValue":               "mfgProcessRef",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "MANUFACTURING_PROCESS_REF"
            },
            {
                "id":                      "mfgPartNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "MANUFACTURER_PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               50,
                "bindValue":               "mfgPartNumber",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "ngClickEventName":        'openMfgPartFindForm',
                "helpdoc_key":             "MANUFACTURING_PART_NUMBER"
            },
            {
                "id":                      "customerNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "CUSTOMER",
                "isVisible":               true,
                "isReadOnly":              this.userData.restrictCustomer || this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               30,
                "bindValue":               "customerNumber",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "drilldownClickEventName": "customerNumberDrillDownOpen",
                "ngClickEventName":        "openCustomerFindForm",
                "helpdoc_key":             "CUSTOMER_NUM"
            },
            {
                "id":                      "whoResp",
                "elementType":             "searchableinput",
                "displayLabelID":          "ASSIGNED_TO",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly ? true : (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.inspOrigin === "R") ? true : false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               8,
                "bindValue":               "whoResp",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "ngClickEventName":        "openLoginIdForm",
                "helpdoc_key":             'ASSIGNED_TO'
            },
            {
                "id":                      "partFamily",
                "elementType":             "searchableinput",
                "displayLabelID":          "PART_FAMILY",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false, // this.domain.riSetup.partFamilyValidate,
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['partFamily'],
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               50,
                "bindValue":               "partFamily",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "ngClickEventName":        "openPartFamilyFindForm",
                "helpdoc_key":             "PART_FAMILY"
            },
            {
                "id":                      "riComment",
                "elementType":             "textarea",
                "displayLabelID":          "RI_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              this.domain.riSetup.forceRiMaintCmnts == "T",
                "drawRedBorder":           false,
                "maxlength":               '255',
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "bindValue":               "riComment",
                "ngChangeEventName":       "valueChanged",
                "zoomMemoEventName":       "openZoomMemoForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMENTS_GLOBAL"
            },
            {
                "id":                      "inspRequired",
                "elementType":             "uicheckbox",
                "displayLabelID":          "INSPECTION_REQUIRED",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "inspRequired",
                "ngChangeEventName":       "inspectionRequiredChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
            },
        ];
    }

    inspectionRequiredChanged() {
        if (this.domain.modifiedRiIdentRec.riRecord.inspStatus == 'S') {
            this.domain.modifiedRiIdentRec.riRecord.inspRequired = "F";
            this.messageDialogBoxService.show(this.getVariMessage('SETTING_INSPECTION_REQUIRED_PREVENT_WARNING'), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.valueChanged();
        }
    }

    supplierEditUpdated() {
        this.updateSiteCode();
        this.valueChanged();
    }

    lotQtyChanged () {
        this.domain.modifiedRiIdentRec.riRecord.qtyOpen = this.domain.modifiedRiIdentRec.riRecord.lotQty;
        this.valueChanged();
    }

    valueChanged() {
        this.domain.isIdentificationTabEdited = true;
        super.valueChanged();
    }

    updateSiteCode() {
        if (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord) {
            this.domain.modifiedRiIdentRec.riRecord.siteCodeList = [];
            this.validateSupplierAndGetSiteCodes();
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.supplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.domain.modifiedRiIdentRec.riRecord.supplier
            };
            this.dataService.getSupplierName(params).then(data => {
                this.domain.modifiedRiIdentRec.riRecord.siteCodeList = data.data.siteCodeList ? data.data.siteCodeList : [];
                if (this.domain.modifiedRiIdentRec.riRecord.siteCodeList.length === 1) {
                    this.domain.modifiedRiIdentRec.riRecord.siteCode = this.domain.modifiedRiIdentRec.riRecord.siteCodeList[0];
                } else if (this.domain.modifiedRiIdentRec.riRecord.siteCodeList && this.domain.modifiedRiIdentRec.riRecord.siteCode && this.domain.modifiedRiIdentRec.riRecord.siteCodeList.indexOf(this.domain.modifiedRiIdentRec.riRecord.siteCode) < 0) {
                    this.domain.modifiedRiIdentRec.riRecord.siteCode = "";
                }
                this.domain.modifiedRiIdentRec.vname = data.data.supplierName;
                this.domain.modifiedRiIdentRec.riRecord.siteCodeList.sort();
            });
        }
    }

    openRiSupplierFindForm() {
        this.findFormLoaded.supplier = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            if (!this.domain.isFieldsReadOnly) {
                angular.element('#supplierQuery').modal('show');
                openSupplierFindForm(this);
            }
        }, 0);
    }

    supplierFindFormGridClickOK(supplierRowData) {
        //To differentiate incase of mutiple supplier fields, set a flag anf then assign the value
        if (supplierRowData && supplierRowData.supplierNumber) {
            this.domain.modifiedRiIdentRec.riRecord.supplier = supplierRowData.supplierNumber;
            this.domain.modifiedRiIdentRec.vname = supplierRowData.vName;
            this.domain.modifiedRiIdentRec.riRecord.siteCode = supplierRowData.siteCode;
            this.valueChanged();
        }
    }

    insertPoNumber() {
        this.findFormLoaded.poNumber = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#poNumberQuery').modal('show');
            openPoNumberFindForm(this, true);
        }, 0);
    }

    poNumberFindFormGridClickOK(selectedRow) {
        angular.element('#poNumberQuery').modal('hide');
        this.domain.modifiedRiIdentRec.riRecord.poNumber = selectedRow[0].poNumber;
        this.domain.modifiedRiIdentRec.riRecord.lineNumber = selectedRow[0].poLine;
        this.domain.modifiedRiIdentRec.riRecord.releaseNum = selectedRow[0].releaseNum;
        this.domain.modifiedRiIdentRec.riRecord.partNumber = selectedRow[0].partNumber;
        this.domain.modifiedRiIdentRec.riRecord.supplier = selectedRow[0].supplier;
        this.domain.modifiedRiIdentRec.vname = selectedRow[0].vName;
        this.updateSiteCode();
        this.valueChanged();
    }

    handlePartNumberUpdate () {
        this.valueChanged();
        if (this.domain.modifiedRiIdentRec.riRecord.partNumber) {
            let params = {
                "partNumber":   this.domain.modifiedRiIdentRec.riRecord.partNumber,
                "businessUnit": this.domain.modifiedRiIdentRec.riRecord.businessUnit
            };
            this.riMaintenanceIdentificationService.getItemMaster(params, true).then(data => {
                if (!data.message && data.itemMaster) {
                    this.domain.modifiedRiIdentRec.partDesc = data.itemMaster.partDesc;
                    this.domain.modifiedRiIdentRec.riRecord.commRefNum = data.itemMaster.commRefNum;
                    this.domain.modifiedRiIdentRec.riRecord.partBuyer = data.itemMaster.partBuyer;
                    this.domain.modifiedRiIdentRec.riRecord.partGroup = data.itemMaster.partGroup;
                    this.domain.modifiedRiIdentRec.riRecord.factoryCode = data.itemMaster.factoryCode;
                    this.domain.modifiedRiIdentRec.riRecord.partRevision = data.itemMaster.partRevision;
                    this.domain.modifiedRiIdentRec.riRecord.unitOfMeasure = data.itemMaster.unitOfMeasure;
                    this.domain.modifiedRiIdentRec.riRecord.partFamily = data.itemMaster.partFamily;
                    this.domain.modifiedRiIdentRec.riRecord.country = data.itemMaster.countryCode;
                    this.domain.modifiedRiIdentRec.riRecord.drawingNumber = data.itemMaster.drawingNumber;
                    this.domain.modifiedRiIdentRec.riRecord.partIsOnHold = data.itemMaster.partIsOnHold;
                    this.domain.modifiedRiIdentRec.riRecord.hostOrganization = data.itemMaster.hostOrganization;
                    this.domain.modifiedRiIdentRec.riRecord.snPattern = data.itemMaster.patterNumber;
                    this.populatePartCritCodeFromAssociatedItemMaster(data.itemMaster.partCriticalityCode);
                } else {
                    this.domain.modifiedRiIdentRec.partDesc = null;
                    this.domain.modifiedRiIdentRec.riRecord.partGroup = null;
                    this.populatePartCritCodeFromAssociatedItemMaster(null);
                }
            });
        } else {
            this.domain.modifiedRiIdentRec.partDesc = null;
            this.domain.modifiedRiIdentRec.riRecord.partGroup = null;
            this.populatePartCritCodeFromAssociatedItemMaster(null);
        }
    }

    handlePartCriticalityCodeUpdate () {
        this.valueChanged();
        if (this.domain.modifiedRiIdentRec.riRecord.partCriticalityCode) {
            let params = {
                "partCriticalityCode": this.domain.modifiedRiIdentRec.riRecord.partCriticalityCode,
                "description":         null,
                "businessUnit":        this.domain.modifiedRiIdentRec.riRecord.businessUnit
            };
            this.dataService.findPartCriticality(params, true).then(data => {
                if (!data.data.message && data.data.partCriticalityList && data.data.partCriticalityList.length > 0) {
                    this.domain.modifiedRiIdentRec.partCriticalityDesc = data.data.partCriticalityList[0].description;
                } else {
                    this.domain.modifiedRiIdentRec.partCriticalityDesc = null;
                }
            });
        } else {
            this.domain.modifiedRiIdentRec.partCriticalityDesc = null;
        }
    }

    populatePartCritCodeFromAssociatedItemMaster(partCriticalityCode) {
        this.domain.modifiedRiIdentRec.riRecord.partCriticalityCode = partCriticalityCode;
        this.handlePartCriticalityCodeUpdate();
    }

    // find form section

    openPartFind () {
        this.findFormLoaded.partNumber = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openPartNumberFindForm( this, true );
        }, 0);
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (rowData && rowData.length > 0 && rowData[0] && rowData[0].partNumber) {
            this.domain.modifiedRiIdentRec.riRecord.partNumber = rowData[0].partNumber;
            this.handlePartNumberUpdate();
        }
    }

    openPartCriticalityFindForm() {
        this.findFormLoaded.partCriticality = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openPartCriticalityFindForm(this);
        }, 0);
    }

    partCriticalityFindFormGridClickOK(rowData) {
        if (rowData && rowData.partCriticalityCode) {
            this.domain.modifiedRiIdentRec.riRecord.partCriticalityCode = rowData.partCriticalityCode;
            this.domain.modifiedRiIdentRec.partCriticalityDesc = rowData.description;
            this.valueChanged();
        }
    }

    openProjectFindForm() {
        this.findFormLoaded.project = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#projectQuery').modal('show');
            openProjectFindForm(this);
        }, 0);
    }
    projectFindFormGridClickOK(rowData) {
        if (rowData && rowData.length > 0 && rowData[0] && rowData[0].project) {
            this.domain.modifiedRiIdentRec.riRecord.wdsProject = rowData[0].project;
            this.domain.modifiedRiIdentRec.riRecord.wdsProjectDesc = rowData[0].projectDesc;
            this.domain.modifiedRiIdentRec.riRecord.contract = rowData[0].contract;
            this.domain.modifiedRiIdentRec.riRecord.priorityRating = rowData[0].priorityRating;
            this.valueChanged();
        }
        angular.element('#projectQuery').modal('hide');
    }

    getProjectData() {
        if (!this.isNullOrEmpty(this.domain.modifiedRiIdentRec.riRecord.wdsProject)) {
            let params = {
                "project":      this.domain.modifiedRiIdentRec.riRecord.wdsProject,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getProjectList(params).then(data => {
                if (data.data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let projectList = data.data.projectList;
                    if (projectList && projectList.length > 0) {
                        if (projectList[0].contract) {
                            this.domain.modifiedRiIdentRec.riRecord.contract = projectList[0].contract;
                        }
                        this.domain.modifiedRiIdentRec.riRecord.priority = projectList[0].priorityRating;
                        this.domain.modifiedRiIdentRec.riRecord.wdsProjectDesc = projectList[0].projectDesc;
                    } else {
                        this.domain.modifiedRiIdentRec.riRecord.priority = '';
                        this.domain.modifiedRiIdentRec.riRecord.wdsProjectDesc = '';
                        this.domain.modifiedRiIdentRec.riRecord.contract = '';
                    }
                }
            });
        }
    }

    openContractFindForm() {
        this.findFormLoaded.contract = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#contractQuery').modal('show');
            openContractFindForm(this);
        }, 0);
    }
    contractFindFormGridClickOK(rowData) {
        if (rowData && rowData.length > 0 && rowData[0] && rowData[0].contract) {
            this.domain.modifiedRiIdentRec.riRecord.contract = rowData[0].contract;
            this.valueChanged();
        }
        angular.element('#contractQuery').modal('hide');
    }

    openFactoryFindForm() {
        this.findFormLoaded.factory = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openFactoryFindForm(this);
        }, 0);
    }
    factoryFindFormGridClickOK(rowData) {
        if (rowData && rowData.length > 0 && rowData[0] && rowData[0].factoryCode) {
            this.domain.modifiedRiIdentRec.riRecord.factoryCode = rowData[0].factoryCode;
            this.valueChanged();
        }
        angular.element('#factoryQuery').modal('hide');
    }

    openProgramFindForm() {
        this.findFormLoaded.program = true;
        let params = {};
        let riRecord = lodash.get(this, 'domain.modifiedRiIdentRec.riRecord');

        if (!this.isNullOrEmpty(riRecord)) {
            params = {
                "useProjectToProgram": riRecord.wdsProject ? "T" : "F",
                "project":             riRecord.wdsProject ? riRecord.wdsProject : null
            };
        }
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#programQuery').modal('show');
            openProgramFindForm(this, params);
        }, 0);
    }
    programFindFormGridClickOK(rowData) {
        if (rowData && rowData.length > 0 && rowData[0] && rowData[0].programCode) {
            this.domain.modifiedRiIdentRec.riRecord.programCode = rowData[0].programCode;
            this.valueChanged();
        }
    }

    openWarehouseFindForm() {
        this.findFormLoaded.warehouse = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#warehouseQuery').modal('show');
            openWarehouseFindForm(this);
        }, 0);
    }
    warehouseFindFormGridClickOK(rowData) {
        if (rowData && rowData.warehouse) {
            this.domain.modifiedRiIdentRec.riRecord.warehouse = rowData.warehouse;
            this.valueChanged();
        }
        angular.element('#warehouseQuery').modal('hide');
    }

    openLoginIdForm() {
        this.findFormLoaded.loginId = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#loginIdQuery').modal('show');
            openLoginIdFindForm(this);
        }, 0);
    }
    loginIdFindFormGridClickOK(rows) {
        if (rows && rows.length > 0) {
            this.domain.modifiedRiIdentRec.riRecord.whoResp = rows[0].loginId;
            this.valueChanged();
        }
        angular.element('#loginIdQuery').modal('hide');
    }

    openLocationFindForm() {
        this.findFormLoaded.location = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#locationQuery').modal('show');
            openLocationFindForm(this);
        }, 0);
    }
    locationFindFormGridClickOK(rowData) {
        if (rowData && rowData.length > 0 && rowData[0] && rowData[0].locateCode) {
            this.domain.modifiedRiIdentRec.riRecord.location = rowData[0].locateCode;
            this.valueChanged();
        }
        angular.element('#locationQuery').modal('hide');
    }

    openWorkOrderFindForm() {
        this.findFormLoaded.workOrder = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#WorkOrderFind').modal('show');
            openWorkOrderFindForm(this);
        }, 0);
    }

    selectWorkOrderFind(rowData) {
        angular.element('#WorkOrderFind').modal('hide');
        if (rowData && rowData.workOrder) {
            this.domain.modifiedRiIdentRec.riRecord.workOrder = rowData.workOrder;
            this.valueChanged();
        }
    }

    openCommodityFindForm() {
        this.findFormLoaded.commodity = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#commodityQuery').modal('show');
            openCommodityFindForm(this, false);
        }, 0);
    }

    commodityFindFormGridClickOK(selectedRows) {
        angular.element('#commodityQuery').modal('hide');
        if (selectedRows && selectedRows.length > 0 && selectedRows[0] && selectedRows[0].commRefNum) {
            this.domain.modifiedRiIdentRec.riRecord.commRefNum = selectedRows[0].commRefNum;
            this.valueChanged();
        }
    }

    openPartFamilyFindForm() {
        this.findFormLoaded.partFamily = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#partFamilyQuery').modal('show');
            openPartFamilyFindForm(this);
        }, 0);
    }
    partFamilyFindFormGridClickOK(data) {
        angular.element('#partFamilyQuery').modal('hide');
        if (data && data.length > 0 && data[0] && data[0].partFamily) {
            this.domain.modifiedRiIdentRec.riRecord.partFamily = data[0].partFamily;
            this.valueChanged();
        }
    }

    openCustomerFindForm() {
        this.findFormLoaded.customer = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element("#customerQuery").modal("show");
            openCustomerFindForm(this);
        }, 0);
    }

    customerFindFormGridClickOK(selectedRow) {
        angular.element("#customerQuery").modal("hide");
        if (selectedRow && selectedRow[0] && selectedRow[0].customer) {
            this.domain.modifiedRiIdentRec.riRecord.customerNumber = selectedRow[0].customer;
            this.valueChanged();
        }
    }

    openSupPartFindForm() {
        this.findFormLoaded.alternatePart = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.focusId = 'supplierPartNumber';
            angular.element('#alternatePartQuery').modal('show');
            openAlternatePartFindForm(this, this.domain.modifiedRiIdentRec.riRecord.partNumber);
        }, 0);
    }

    openMfgPartFindForm() {
        this.findFormLoaded.alternatePart = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.focusId = 'mfgPartNumber';
            angular.element('#alternatePartQuery').modal('show');
            openAlternatePartFindForm(this, this.domain.modifiedRiIdentRec.riRecord.partNumber);
        }, 0);
    }

    alternatePartGridClickOK(selectedRow) {
        angular.element('#alternatePartQuery').modal('hide');
        angular.element( '#productTabId' ).trigger( 'click' );
        if (selectedRow) {
            if (this.focusId == 'supplierPartNumber' && selectedRow.supplierPartNumber) {
                this.domain.modifiedRiIdentRec.riRecord.supplierPartNumber = selectedRow.supplierPartNumber;
                this.valueChanged();
            } else if (this.focusId == 'mfgPartNumber' && selectedRow.mfgPartNumber) {
                this.domain.modifiedRiIdentRec.riRecord.mfgPartNumber = selectedRow.mfgPartNumber;
                this.valueChanged();
            }
        }
    }

    openPartGroupFindForm() {
        this.findFormLoaded.partgroup = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#partGroupQuery').modal('show');
            openPartGroupFindForm(this);
        }, 0);
    }

    partGroupFindFormGridClickOK(selectedRow) {
        angular.element('#partGroupQuery').modal('hide');
        if (selectedRow && selectedRow[0] && selectedRow[0].partGroup) {
            this.domain.modifiedRiIdentRec.riRecord.partGroup = selectedRow[0].partGroup;
            this.valueChanged();
        }
    }

    openManufacturerFindForm(data) {
        this.findFormLoaded.manufacturer = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#manufacturerQuery').modal('show');
            openManufacturerFindForm(this);
        }, 0);
    }

    manufacturerFindFormGridClickOK(data) {
        angular.element('#manufacturerQuery').modal('hide');
        if (data && data.length > 0 && data[0].manufacturer) {
            this.domain.modifiedRiIdentRec.riRecord.manufacturer = data[0].manufacturer;
            this.valueChanged();
        }
    }

    // Info Drill Down / Spy Glass

    whoModifiedDrillDownOpen() {
        this.showInfoDrilldownFrom(this.domain.modifiedRiIdentRec.riRecord.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    partNumberDrillDownOpen() {
        // TODO: replace UNKNOWN with the correct value
        this.showInfoDrilldownFrom(this.domain.modifiedRiIdentRec.riRecord.partNumber, this.vari[0].PART_NUMBER, this.enums.INFO_DRILLDOWN_TYPE.PARTNUMBER);
    }

    supplierDrillDownOpen() {
        // TODO: replace UNKNOWN with the correct value
        this.showInfoDrilldownFrom(this.domain.modifiedRiIdentRec.riRecord.supplier, this.vari[0].SUPPLIER, this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER, this.domain.modifiedRiIdentRec.riRecord.siteCode);
    }

    commRefNumDrillDownOpen() {
        // TODO: replace UNKNOWN with the correct value
        this.showInfoDrilldownFrom(this.domain.modifiedRiIdentRec.riRecord.commRefNum, this.vari[0].COMMODITY_CODE, this.enums.INFO_DRILLDOWN_TYPE.COMMODITY);
    }

    startedByDrillDownOpen() {
        this.showInfoDrilldownFrom(this.domain.modifiedRiIdentRec.riRecord.startedBy, this.vari[0].STARTED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    partBuyerDrillDownOpen() {
        this.showInfoDrilldownFrom(this.domain.modifiedRiIdentRec.riRecord.partBuyer, this.vari[0].BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
    }

    manufacturerDrillDownOpen() {
        // TODO: replace UNKNOWN with the correct value
        this.showInfoDrilldownFrom(this.domain.modifiedRiIdentRec.riRecord.manufacturer, this.vari[0].MANUFACTURER, this.enums.INFO_DRILLDOWN_TYPE.MANUFACTURER);
    }

    customerNumberDrillDownOpen() {
        // TODO: replace UNKNOWN with the correct value
        this.showInfoDrilldownFrom(this.domain.modifiedRiIdentRec.riRecord.customerNumber, this.vari[0].CUSTOMER, this.enums.INFO_DRILLDOWN_TYPE.CUSTOMER);
    }

    showInfoDrilldownFrom(fieldData, caption, type, fieldData2) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue":  fieldData,
                "drilldownValue2": fieldData2,
                "businessUnit":    this.domain.modifiedRiIdentRec.riRecord.businessUnit,
                "drilldownType":   type
            };
            showInfoDrilldown(this, caption, params);
        }
    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show");
        openZoomMemoForm(this);
    }

    updateSerialList(data) {
        this.transactList = angular.copy(data);
        this.saveRITransactList(true).then(res => {
            if (res.yes) {
                this.reinspectRecord();
            }
            this.domain.modifiedRiIdentRec.transactList = res.transactList;
            this.domain.modifiedRiIdentRec.riRecord.isSerialized = (data.length) ? 'T' : 'F';
            this.domain.modifiedRiIdentRec.riRecord.isLotSerial = (data.length) ? 'T' : 'F';
            angular.element('#rimaintenanceserialnumber').modal('hide');
        }).catch(err => {
            if (err == this.enums.MESSAGE_DIALOG_BOX.NO) {
                angular.element('#rimaintenanceserialnumber').modal('hide');
            } else if (err == this.enums.MESSAGE_DIALOG_BOX.OK) {
                this.reinspectRecord();
            }
        });
    }

    reinspectRecord() {
        this.domain.modifiedRiIdentRec.riRecord.reinspect = 'T';
        this.criticalView.forEach(obj => {
            if (obj.bindValue == 'reinspect') obj.isReadOnly = true;
        });
        this.assignUILayoutDataSources(this.criticalView);
    }

    updateTransactList(data) {
        this.transactList = angular.copy(data);
        this.saveRITransactList(false).then(res => {
            this.domain.modifiedRiIdentRec.transactList = res.transactList;
            this.domain.modifiedRiIdentRec.riRecord.isLotControlled = (data.length) ? 'T' : 'F';
            angular.element('#riTraceabilityModal').modal('hide');
        }).catch(err => {
            if (err == this.enums.MESSAGE_DIALOG_BOX.NO) {
                angular.element('#riTraceabilityModal').modal('hide');
            } else if (err == this.enums.MESSAGE_DIALOG_BOX.OK) {
                angular.element('#riTraceabilityModal').modal('hide');
            }
        });
    }

    // Change size based on Admin UI Pan open/close
    handleAdminUIPaneOpenClose(parentId, panShowHide) {
        $("#openCloseAdminPaneAnchor").click(function () {
            if (panShowHide) {
                panShowHide = false;
                $("#" + parentId).css("width", "100%");
            } else {
                panShowHide = true;
                $("#" + parentId).css("width", "100%").css("width", "-=240px");
            }
        });
    }

    viewAuditTrail() {
        if (this.domain.modifiedRiIdentRec.riRecord && !this.domain.recordNew) {
            let params = {
                "risn":         this.domain.modifiedRiIdentRec.riRecord.risn,
                "receiverNum":  this.domain.modifiedRiIdentRec.riRecord.receiverNum,
                "businessUnit": this.domain.modifiedRiIdentRec.riRecord.businessUnit
            };
            openRiAuditTrailModal(params);
        }
    }

    isRequiredFieldBasedOnValidationTypeAndAppliesToSI(validationTypeName, appliesToSiName) {
        let inspOrigin = lodash.get(this, 'domain.modifiedRiIdentRec.riRecord.inspOrigin');
        return this.domain.riSetup[validationTypeName] == 'V'
            && (inspOrigin == 'R' || (inspOrigin == 'S' && this.domain.riSetup[appliesToSiName] == 'T'));
    }
}

export default RiMaintenanceIdentificationController;
