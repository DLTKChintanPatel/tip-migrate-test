// LINT_TAG CEC2F5FDE4E5A5850531BE63BC1049174CF94FFA001AB65D580CF82B7CEF1B73
'use strict';
import $log from 'hlog';
import ReceivingInspectionController from '../receivingInspection.controller';
import GridController from '../../grid/grid.controller';
import lodash from 'lodash';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig,
    updateGridColumns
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

import {
    openLoginIdFindForm
} from '../../common/loginIdFindForm/loginIdFindForm.controller';

import {
    showModelNumberInfoForm
} from '../../common/modelNumberInfoForm/modelNumberInfoForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { openPartGroupFindForm } from '../../common/partGroupFindForm/partGroupFindForm.controller';

import { openRISerialNumberModal } from '../receivingInspectionModals/RISerialNumber/RISerialNumber.controller';
import { openRITraceabilityModal } from '../receivingInspectionModals/RITraceability/RITraceability.controller';
import { openRiAuditTrailModal } from '../receivingInspectionModals/RiAuditTrail/RiAuditTrail.controller';
import { openTraceableElementSelectModal } from '../receivingInspectionModals/riTraceableElementSelect/riTraceableElementSelect.controller';

class ReceivingInspectionIdentificationController extends ReceivingInspectionController {
    constructor(receivingInspectionIdentificationService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $location, $timeout, receivingInspectionService, messageDialogBoxService, riParametersDomain, notificationService) {
        super("receivingInspectionIdentification", receivingInspectionIdentificationService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, !$state.current.name.includes('uiconfiguration'), notificationService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;

        this.fromState = $stateParams.fromState;
        this.receivingInspectionIdentificationService = receivingInspectionIdentificationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.receivingInspectionService = receivingInspectionService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.isFromRiUIConfig = false;
        this.findFormLoaded = {};
        this.savedManufacturer = null;
        if (this.$state.current.name.includes('uiconfiguration')) {
            this.isFromRiUIConfig = true;
            this.domain.clear();
            this.riParametersDomain = riParametersDomain;
            this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);
            this.setLanguageFromUiConfiguration();
        }
        this.editAccessBasedOnModuleSetup = this.domain.allowViewEditInspections || (!this.objectIsEmpty(this.domain.currentSelectedRI)  && this.domain.currentSelectedRI.startedBy == this.userData.loginId);

        this.isFieldsReadOnly = this.domain.isScreenReadOnly || this.objectIsEmpty(this.domain.currentSelectedRI) || this.getInspStatus() == 'W' || !this.editAccessBasedOnModuleSetup || this.domain.readOnlyRiRecord ||
                                (this.domain.currentSelectedRI.inspStatus == "C" && this.domain.riPwAdmin.editClosedInsp == 'F');
        let self = this;
        this.RIIdentDeliveryDateDetailGridContainer = this.enums.RI_IDENT_DELIVERY_DATE_DETAIL_GRID_CONTAINER;
        this.RIIdentDeliveryDateDetailGridConfig = this.listGetDeliveryDateDetailGridConfig(self);

        $scope.$on('RECEIVING_INSPECTION_RECORD_CHANGED', (event, arg) => {
            this.initializeRiIdentificationFields();
        });
        $scope.$on('RECEIVING_INSPECTION_INITIALIZE_LAYOUT', (event, arg) => {
            this.initializeUILayout();
        });
        $scope.$on('CANCEL_RECEIVING_INSPECTION_CHANGES', (event, arg) => {
            this.initializeUILayout();
        });
        $scope.$on('RI_SETUP_LOADED', (event, saved) => {
            this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);
            if (saved) {
                this.saveConfiguration();
            } else {
                this.initializeUILayout();
            }
        });
        $scope.$on('CANCEL_RI_PARAMETERS_CHANGES', () => {
            this.domain.clear();
            this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);
            this.initializeUILayout();
        });
        $scope.$on('CREATE_RI_PARAMETER_REVISION', () => {
            this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);
            this.initializeUILayout();
        });
        $scope.$on('SAVE_RECEIVING_INSPECTION_CHANGES', () => {
            this.transactList = angular.copy(this.domain.modifiedRiIdentRec.transactList);
            this.saveRITransactList(false, false).then(res => {
                this.domain.modifiedRiIdentRec.transactList = res.transactList;
            });
        });
        $scope.$on("UI_CONFIG_LANGUAGE_CHANGED", () => {
            this.setLanguageFromUiConfiguration();
        });

        $scope.$on('CUSTOM_DATE_TIME_MODIFIED', function () {
            self.valueChanged();
        });

        this.initializeUILayout();
        if (!this.objectIsEmpty(this.domain.currentSelectedRI) && this.domain.isIdentificationTabEdited == false) {
            this.initializeRiIdentificationFields();
        }

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("RIIdentificationParentId", displayAdminPane);
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "riParametersDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
        updateGridColumns(this.RIIdentDeliveryDateDetailGridContainer, this.receivingInspectionIdentificationService.getListGridColumns(this.vari[0]), this.timeout);
    }

    initializeRiIdentificationFields() {
        let params = {};
        params.risn = this.domain.currentSelectedRI.risn;
        params.businessUnit = this.userData.businessUnit;
        this.receivingInspectionIdentificationService.getRIIdent(params).then(data => {
            $log.info("getRIIdent results: ", data);
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element('#warningMessRiIdent').modal('show');
            } else {
                this.formatDate(data.riRecord);
                this.domain.riIdentRec = data;
                if (this.domain.riIdentRec.calculatedShelfLifeExpirationDate) {
                    this.domain.riIdentRec.calculatedShelfLifeExpirationDate = new Date(this.domain.riIdentRec.calculatedShelfLifeExpirationDate);
                }
                this.domain.modifiedRiIdentRec = angular.copy(this.domain.riIdentRec);
                getGridInstance(this.RIIdentDeliveryDateDetailGridContainer).refresh();
                getGridInstance(this.RIIdentDeliveryDateDetailGridContainer).repaint();
                this.initializeUILayout();
            }
        });
        this.isFieldsReadOnly = this.domain.isScreenReadOnly || this.objectIsEmpty(this.domain.currentSelectedRI) || this.getInspStatus() == 'W' || this.domain.readOnlyRiRecord ||
                                (this.domain.currentSelectedRI.inspStatus == "C" && this.domain.riPwAdmin.editClosedInsp == 'F');
    }

    formatDate(riRecord) {
        riRecord.dateInsp = riRecord.dateInsp ? new Date(riRecord.dateInsp) : null;
        riRecord.dateCreated = riRecord.dateCreated ? new Date(riRecord.dateCreated) : null;
        riRecord.srcDateInserted = riRecord.srcDateInserted ? new Date(riRecord.srcDateInserted) : null;
    }

    initializeUILayout() {
        this.loadUILayout().then(()=>{
            if (this.domain && this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord) {
                this.formatDate(this.domain.modifiedRiIdentRec.riRecord);
            }
            this.initUISortingOptions();
            this.assignUILayoutDataSources(this.RIDrawerView);
            this.assignUILayoutDataSources(this.criticalView);
            this.assignUILayoutDataSources(this.revisionView);
            let combinedArrayOfAllSection = [ this.RIDrawerView, this.criticalView, this.revisionView ];
            this.domain.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
            //38336 - Need to make whoResp read only for RI and editable for SI
            if (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.inspOrigin === "R" && this.domain.lookUpUIElementById && !this.domain.lookUpUIElementById.whoResp.isReadOnly) {
                this.domain.lookUpUIElementById.whoResp.isReadOnly = true;
            }
            //
            if (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord) {
                this.savedManufacturer = this.domain.modifiedRiIdentRec.riRecord.manufacturer;
            } else {
                this.savedManufacturer = null;
            }
            this.loadCustomElementsData();
            if (this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.risn > 0) {
                //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                this.checkRecordLockStatus(this.domain.modifiedRiIdentRec.riRecord.risn).then( data => {
                    if (!this.objectIsEmpty(data)) {
                        if (data.message) {
                            this.warningMessage = this.getVariMessage(data.message);
                            angular.element('#warningMessRiIdent').modal('show');
                        } else if ( data.isLocked && this.domain.lockedByOther) {
                            //Only two fields are editable in screen
                            this.setScreenViewOnly();
                            if (data.lockedBy != this.userData.loginId) {
                                this.warningMessage = this.generateRecordLockInfoMessage(data);
                                angular.element('#warningMessRiIdent').modal('show');
                            }
                        } else {
                            this.subscribeRecordLockUpdate(this.domain.modifiedRiIdentRec.riRecord);
                        }
                    }
                });
            }
            if (this.isFromRiUIConfig) {
                this.uiConfigSetup(); //Only for Ri Setup
            }
            this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
        });
    }

    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
        this.setTypeCodes();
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
        if (!self.domain.riSetup.riSetupPk) {
            this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);
        }
        if (self.domain.lookUpUIElementById) {
            self.domain.lookUpUIElementById.siteCode.isLocked = self.domain.riSetup.lockSiteCode == 'T' ? true : false;
            self.domain.lookUpUIElementById.poNumber.isLocked = self.domain.riSetup.lockPoFld == 'T' ? true : false;
            self.domain.lookUpUIElementById.lineNumber.isLocked = self.domain.riSetup.lockPoLineFld == 'T' ? true : false;
            self.domain.lookUpUIElementById.wdsProject.isLocked = self.domain.riSetup.lockProjectFld == 'T' ? true : false;
            self.domain.lookUpUIElementById.contract.isLocked = self.domain.riSetup.lockContractFld == 'T' ? true : false;
            self.domain.lookUpUIElementById.partCriticalityCode.isLocked = self.domain.riSetup.lockPartCritCodeFld == 'T' ? true : false;
            self.domain.lookUpUIElementById.partGroup.isLocked = self.domain.riSetup.lockPartGroupFld == 'T' ? true : false;

            self.domain.lookUpUIElementById.supplier.validationType = self.domain.riSetup.supplierValidate;
            self.domain.lookUpUIElementById.poNumber.validationType = self.domain.riSetup.poNumberValidate;
            self.domain.lookUpUIElementById.commRefNum.validationType = self.domain.riSetup.commCodeValidate;
            self.domain.lookUpUIElementById.wdsProject.validationType = self.domain.riSetup.projectValidate;
            self.domain.lookUpUIElementById.contract.validationType = self.domain.riSetup.contractValidate;
            self.domain.lookUpUIElementById.partGroup.validationType = self.domain.riSetup.partGroupValidate;
            self.domain.lookUpUIElementById.hostOrderNumber.validationType = self.domain.riSetup.hostOrderNumValidate;
            self.domain.lookUpUIElementById.factoryCode.validationType = self.domain.riSetup.factoryValidate;
            self.domain.lookUpUIElementById.programCode.validationType = self.domain.riSetup.programValidate;
            self.domain.lookUpUIElementById.location.validationType = self.domain.riSetup.locationValidate;
            self.domain.lookUpUIElementById.warehouse.validationType = self.domain.riSetup.warehouseValidate;
            self.domain.lookUpUIElementById.supplierPartNumber.validationType = self.domain.riSetup.supplierPartNumValidate;
            self.domain.lookUpUIElementById.manufacturer.validationType = self.domain.riSetup.manufactrValidate;
            self.domain.lookUpUIElementById.salesOrderNumber.validationType = self.domain.riSetup.salesOrdNumValidate;
            self.domain.lookUpUIElementById.salesOrderLineNumber.validationType = self.domain.riSetup.salesOrdLineNumValidate;
            self.domain.lookUpUIElementById.mfgProcessRef.validationType = self.domain.riSetup.manProcessRefValidate;
            self.domain.lookUpUIElementById.mfgPartNumber.validationType = self.domain.riSetup.manPartNumValidate;
            self.domain.lookUpUIElementById.partFamily.validationType = self.domain.riSetup.partFamilyValidate;
            self.domain.lookUpUIElementById.partCriticalityCode.validationType = self.domain.riSetup.partCritCodeValidate;

            // applies to SI
            self.domain.lookUpUIElementById.location.appliesToSi = self.domain.riSetup.appliesToSiLoc == 'T' ? true : false;
            self.domain.lookUpUIElementById.manufacturer.appliesToSi = self.domain.riSetup.appliesToSiMan == 'T' ? true : false;
            self.domain.lookUpUIElementById.factoryCode.appliesToSi = self.domain.riSetup.appliesToSiFac == 'T' ? true : false;
            self.domain.lookUpUIElementById.wdsProject.appliesToSi = self.domain.riSetup.appliesToSiProj == 'T' ? true : false;
            self.domain.lookUpUIElementById.supplier.appliesToSi = self.domain.riSetup.appliesToSiSup == 'T' ? true : false;
            self.domain.lookUpUIElementById.poNumber.appliesToSi = self.domain.riSetup.appliesToSiPoNumber == 'T' ? true : false;
            self.domain.lookUpUIElementById.programCode.appliesToSi = self.domain.riSetup.appliesToSiProgram == 'T' ? true : false;
            self.domain.lookUpUIElementById.partFamily.appliesToSi = self.domain.riSetup.appliesToSiPartFamily == 'T' ? true : false;
            self.domain.lookUpUIElementById.contract.appliesToSi = self.domain.riSetup.appliesToSiContract == 'T' ? true : false;
            self.domain.lookUpUIElementById.partCriticalityCode.appliesToSi = self.domain.riSetup.appliesToSiPartCritCode == 'T' ? true : false;
            self.domain.lookUpUIElementById.partGroup.appliesToSi = self.domain.riSetup.appliesToSiPartGroup == 'T' ? true : false;
        }
    }

    updateRiSetup(scope) {
        let self = scope;
        if (!self.isFromRiUIConfig) {
            self.setTypeCodes();
            return;
        }
        self.updateCustomElementValidations(self);
        self.riParametersDomain.recordIsEdited = true;
        self.domain.riSetup.lockSiteCode = self.domain.lookUpUIElementById.siteCode.isLocked ? 'T' : 'F';
        self.domain.riSetup.lockPoFld = self.domain.lookUpUIElementById.poNumber.isLocked ? 'T' : 'F';
        self.domain.riSetup.lockPoLineFld = self.domain.lookUpUIElementById.lineNumber.isLocked ? 'T' : 'F';
        self.domain.riSetup.lockProjectFld = self.domain.lookUpUIElementById.wdsProject.isLocked ? 'T' : 'F';
        self.domain.riSetup.lockContractFld = self.domain.lookUpUIElementById.contract.isLocked ? 'T' : 'F';
        self.domain.riSetup.lockPartCritCodeFld = self.domain.lookUpUIElementById.partCriticalityCode.isLocked ? 'T' : 'F';
        self.domain.riSetup.lockPartGroupFld = self.domain.lookUpUIElementById.partGroup.isLocked ? 'T' : 'F';

        self.domain.riSetup.supplierValidate = self.domain.lookUpUIElementById.supplier.validationType;
        self.domain.riSetup.poNumberValidate = self.domain.lookUpUIElementById.poNumber.validationType;
        self.domain.riSetup.commCodeValidate = self.domain.lookUpUIElementById.commRefNum.validationType;
        self.domain.riSetup.projectValidate = self.domain.lookUpUIElementById.wdsProject.validationType;
        self.domain.riSetup.contractValidate = self.domain.lookUpUIElementById.contract.validationType;
        self.domain.riSetup.partGroupValidate = self.domain.lookUpUIElementById.partGroup.validationType;
        self.domain.riSetup.hostOrderNumValidate = self.domain.lookUpUIElementById.hostOrderNumber.validationType;
        self.domain.riSetup.factoryValidate = self.domain.lookUpUIElementById.factoryCode.validationType;
        self.domain.riSetup.programValidate = self.domain.lookUpUIElementById.programCode.validationType;
        self.domain.riSetup.locationValidate = self.domain.lookUpUIElementById.location.validationType;
        self.domain.riSetup.warehouseValidate = self.domain.lookUpUIElementById.warehouse.validationType;
        self.domain.riSetup.supplierPartNumValidate = self.domain.lookUpUIElementById.supplierPartNumber.validationType;
        self.domain.riSetup.manufactrValidate = self.domain.lookUpUIElementById.manufacturer.validationType;
        self.domain.riSetup.salesOrdNumValidate = self.domain.lookUpUIElementById.salesOrderNumber.validationType;
        self.domain.riSetup.salesOrdLineNumValidate = self.domain.lookUpUIElementById.salesOrderLineNumber.validationType;
        self.domain.riSetup.manProcessRefValidate = self.domain.lookUpUIElementById.mfgProcessRef.validationType;
        self.domain.riSetup.manPartNumValidate = self.domain.lookUpUIElementById.mfgPartNumber.validationType;
        self.domain.riSetup.partFamilyValidate = self.domain.lookUpUIElementById.partFamily.validationType;
        self.domain.riSetup.partCritCodeValidate = self.domain.lookUpUIElementById.partCriticalityCode.validationType;

        // applies to SI
        self.domain.riSetup.appliesToSiLoc = self.domain.lookUpUIElementById.location.appliesToSi ? 'T' : 'F';
        self.domain.riSetup.appliesToSiMan = self.domain.lookUpUIElementById.manufacturer.appliesToSi ? 'T' : 'F';
        self.domain.riSetup.appliesToSiFac = self.domain.lookUpUIElementById.factoryCode.appliesToSi ? 'T' : 'F';
        self.domain.riSetup.appliesToSiProj = self.domain.lookUpUIElementById.wdsProject.appliesToSi ? 'T' : 'F';
        self.domain.riSetup.appliesToSiSup = self.domain.lookUpUIElementById.supplier.appliesToSi ? 'T' : 'F';
        self.domain.riSetup.appliesToSiPoNumber = self.domain.lookUpUIElementById.poNumber.appliesToSi ? 'T' : 'F';
        self.domain.riSetup.appliesToSiProgram = self.domain.lookUpUIElementById.programCode.appliesToSi ? 'T' : 'F';
        self.domain.riSetup.appliesToSiPartFamily = self.domain.lookUpUIElementById.partFamily.appliesToSi ? 'T' : 'F';
        self.domain.riSetup.appliesToSiContract = self.domain.lookUpUIElementById.contract.appliesToSi ? 'T' : 'F';
        self.domain.riSetup.appliesToSiPartCritCode = self.domain.lookUpUIElementById.partCriticalityCode.appliesToSi ? 'T' : 'F';
        self.domain.riSetup.appliesToSiPartGroup = self.domain.lookUpUIElementById.partGroup.appliesToSi ? 'T' : 'F';
    }

    loadUILayout() {
        this.updateSiteCode();
        let self = this;
        this.getDefaultUIConfig();
        if (self.isFromRiUIConfig && self.riParametersDomain.identificationUILayoutChanged) {
            let uiLayoutObj = angular.fromJson(self.riParametersDomain.identificationUILayout);
            self.processUILayoutString(uiLayoutObj);
            return new Promise((resolve, reject) => {
                resolve();
            });
        }
        return this.$q((resolve, reject) => {
            this.loadCustomElements(this.isFieldsReadOnly).then(() => {
                let params = {
                    "loginId":      this.userData.loginId,
                    "screenName":   this.name,
                    "typeCode":     'RI',
                    "typeRev":      this.isFromRiUIConfig ? this.riParametersDomain.currentRiSetupSn : this.domain.riSetup.risetupSn,
                    "businessUnit": this.userData.businessUnit
                };
                super.loadUILayout(params).then(result => {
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
                    resolve([]);
                });
            });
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

        if (this.isFromRiUIConfig && this.riParametersDomain.isScreenReadOnly) {
            this.disableValidationIcons(this.revisionView);
            this.disableValidationIcons(this.criticalView);
            this.disableValidationIcons(this.RIDrawerView);
        }
    }

    saveConfiguration() {
        // this.riParametersDomain.stateController.saveChanges(true).then(success => {
        //     if (success) {
        // this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);

        this.updateRecordsToElementsRelation();

        let RIDrawerView = this.getViewWithoutDataSources(this.RIDrawerView);
        let revisionView = this.getViewWithoutDataSources(this.revisionView);
        let criticalView = this.getViewWithoutDataSources(this.criticalView);

        let uiLayout = { "RIDrawerView": RIDrawerView, "revisionView": revisionView, "criticalView": criticalView };
        let uiLayoutString = angular.toJson(uiLayout); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     'RI',
            "typeRev":      this.isFromRiUIConfig ? this.riParametersDomain.currentRiSetupSn : this.domain.riSetup.risetupSn,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                angular.element('#warningMessRiIdent').modal('show');
            }
            // this.initializeUILayout();
        });
        //     }
        // });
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
        if (this.userData.isWebAdmin == false || !this.isFromRiUIConfig || this.riParametersDomain.recordIsEdited || (this.isFromRiUIConfig && this.riParametersDomain.isScreenReadOnly)) {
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
        self.riParametersDomain.recordIsEdited = true;
    }

    listGetDeliveryDateDetailGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.receivingInspectionIdentificationService.getListGridColumns(self.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.allowColumnReordering = true;
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.grouping = {
            "autoExpandAll": false
        };
        gridConfig.groupPanel = {
            "visible": false
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        return gridConfig;
    }

    getDefaultUIConfig() {
        this.RIDrawerView = [
            {
                "id":                      "wdsProjectDesc",
                "elementType":             "input",
                "displayLabelID":          "PROJECT_DESC",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec",
                "bindValue":               "wdsProjectDesc",
                "maxlength":               60,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PROJECT_DESC"
            },
        ];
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
                "id":                      "partNumber",
                "elementType":             "input",
                "displayLabelID":          "PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "partNumber",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "drilldownClickEventName": "partNumberDrillDownOpen",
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
                "isReadOnly":              this.isFieldsReadOnly,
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
                "id":                       "supplier",
                "elementType":              "input",
                "displayLabelID":           "SUPPLIER",
                "isVisible":                true,
                "isReadOnly":               true,
                "isRequired":               this.domain.riSetup.supplierValidate == 'V',
                "drawRedBorder":            this.domain.drawRedBorderRiIdent['supplier'],
                "dataSourceName":           "domain.modifiedRiIdentRec.riRecord",
                "maxlength":                255,
                "bindValue":                "supplier",
                "ngChangeEventName":        "valueChanged",
                "isLockIconVisible":        false,
                "isRequiredIconVisible":    false,
                "isLookupIconVisible":      true,
                "isNullIconVisible":        true,
                "isValidationIconVisible":  true,
                "isAppliesToSiIconVisible": true,
                "isDrilldown":              true,
                "drilldownClickEventName":  "supplierDrillDownOpen",
                "helpdoc_key":              "SUPPLIER"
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
                "maxlength":               255,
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
                "isReadOnly":              this.isFieldsReadOnly || this.domain.riSetup.lockSiteCode == 'T',
                "isRequired":              this.domain.riSetup.supplierValidate == 'V' && this.userData.businessUnitObj.activateSupplierBySiteCode == 'T',
                "drawRedBorder":           this.domain.drawRedBorderRiIdent['siteCode'],
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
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
                "id":                      "inspPriority",
                "elementType":             "input",
                "displayLabelID":          "PRIORITY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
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
                "id":                       "partCriticalityCode",
                "elementType":              "searchableinput",
                "displayLabelID":           "PART_CRITICALITY_CODE",
                "isVisible":                true,
                "isReadOnly":               this.isFieldsReadOnly || this.domain.riSetup.lockPartCritCodeFld == 'T',
                "isRequired":               this.isRequiredFieldBasedOnValidationTypeAndAppliesToSI('partCritCodeValidate', 'appliesToSiPartCritCode'),
                "drawRedBorder":            this.domain.drawRedBorderRiIdent['partCriticalityCode'],
                "dataSourceName":           "domain.modifiedRiIdentRec.riRecord",
                "maxlength":                15,
                "bindValue":                "partCriticalityCode",
                "ngChangeEventName":        "handlePartCriticalityCodeUpdate",
                "isLockIconVisible":        true,
                "isRequiredIconVisible":    false,
                "isLookupIconVisible":      true,
                "isNullIconVisible":        true,
                "isValidationIconVisible":  true,
                "isAppliesToSiIconVisible": true,
                "ngClickEventName":         "openPartCriticalityFindForm",
                "helpdoc_key":              "PART_CRITICALITY"
            },
            {
                "id":                       "poNumber",
                "elementType":              "input",
                "displayLabelID":           "PO_NUMBER",
                "isVisible":                true,
                "isReadOnly":               this.isFieldsReadOnly || this.domain.riSetup.lockPoFld == 'T',
                "isRequired":               this.domain.riSetup.poNumberValidate == 'V',
                "drawRedBorder":            this.domain.drawRedBorderRiIdent['poNumber'],
                "dataSourceName":           "domain.modifiedRiIdentRec.riRecord",
                "maxlength":                20,
                "bindValue":                "poNumber",
                "ngChangeEventName":        "valueChanged",
                "isLockIconVisible":        true,
                "isRequiredIconVisible":    false,
                "isLookupIconVisible":      true,
                "isNullIconVisible":        true,
                "isValidationIconVisible":  true,
                "isAppliesToSiIconVisible": true,
                "helpdoc_key":              "PO_NUMBER"
            },
            {
                "id":                      "releaseNum",
                "elementType":             "input",
                "displayLabelID":          "RELEASE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly || this.domain.riSetup.lockPoFld == 'T',
                "isRequired":              this.domain.riSetup.poNumberValidate == 'V',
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
                "id":                      "lineNumber",
                "elementType":             "input",
                "displayLabelID":          "PO_LINE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly || this.domain.riSetup.lockPoLineFld == 'T',
                "isRequired":              this.domain.riSetup.poNumberValidate == 'V',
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
                "id":                      "receiverNum",
                "elementType":             "input",
                "displayLabelID":          "RECEIVER_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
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
                "id":                      "enterpriseIdentifier",
                "elementType":             "input",
                "displayLabelID":          "ENTERPRISE_IDENTIFIER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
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
                "id":                      "receiptLine",
                "elementType":             "input",
                "displayLabelID":          "RECEIPT_LINE",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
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
                "id":                      "workOrder",
                "elementType":             "input",
                "displayLabelID":          "WORK_ORDER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "workOrder",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "WORK_ORDER"
            },
            {
                "id":                      "lotQty",
                "elementType":             "input",
                "displayLabelID":          "LOT_QUANTITY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "lotQty",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "LOT_QUANTITY"
            },
            {
                "id":                      "unitOfMeasure",
                "elementType":             "input",
                "displayLabelID":          "UNIT_OF_MEASURE",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "unitOfMeasure",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "UNIT_OF_MEASURE"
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
                "elementType":             "input",
                "displayLabelID":          "COMMODITY_CODE",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "commRefNum",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isDrilldown":             true,
                "drilldownClickEventName": "commRefNumDrillDownOpen",
                "helpdoc_key":             "COMMODITY_CODE"
            },
            {
                "id":                       "wdsProject",
                "elementType":              "searchableinput",
                "displayLabelID":           "PROJECT",
                "isVisible":                true,
                "isReadOnly":               this.isFieldsReadOnly || this.domain.riSetup.lockProjectFld == 'T',
                "isRequired":               this.domain.riSetup.projectValidate == 'V',
                "drawRedBorder":            this.domain.drawRedBorderRiIdent['wdsProject'],
                "dataSourceName":           "domain.modifiedRiIdentRec.riRecord",
                "maxlength":                255,
                "bindValue":                "wdsProject",
                "ngChangeEventName":        "valueChanged",
                "ngBlurEventName":          "getProjectData",
                "isLockIconVisible":        true,
                "isRequiredIconVisible":    false,
                "isLookupIconVisible":      true,
                "isNullIconVisible":        true,
                "isValidationIconVisible":  true,
                "isAppliesToSiIconVisible": true,
                "ngClickEventName":         "openProjectFindForm",
                "helpdoc_key":              "PROJECT_NUMBER"
            },
            {
                "id":                      "autoReceiver",
                "elementType":             "uicheckbox",
                "displayLabelID":          "AUTOMATED_RECEIVER",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly,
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
                "isReadOnly":              this.isFieldsReadOnly,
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
                "id":                       "contract",
                "elementType":              "searchableinput",
                "displayLabelID":           "CONTRACT",
                "isVisible":                true,
                "isReadOnly":               this.isFieldsReadOnly || this.domain.riSetup.lockContractFld == 'T',
                "isRequired":               this.domain.riSetup.contractValidate == 'V',
                "drawRedBorder":            this.domain.drawRedBorderRiIdent['contract'],
                "dataSourceName":           "domain.modifiedRiIdentRec.riRecord",
                "maxlength":                255,
                "bindValue":                "contract",
                "ngChangeEventName":        "valueChanged",
                "isLockIconVisible":        true,
                "isRequiredIconVisible":    false,
                "isLookupIconVisible":      true,
                "isNullIconVisible":        true,
                "isValidationIconVisible":  true,
                "isAppliesToSiIconVisible": true,
                "ngClickEventName":         "openContractFindForm",
                "helpdoc_key":              "CONTRACT"
            },
            {
                "id":                      "dateRec",
                "elementType":             "input",
                "displayLabelID":          "DATE_RECEIVED",
                "isVisible":               true,
                "isReadOnly":              true,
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
            {
                "id":                      "dueDate",
                "elementType":             "input",
                "displayLabelID":          "DATE_MRP_NEEDED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "dueDate",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_MRP_NEEDS"
            },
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
                "id":                      "iitype",
                "elementType":             "input",
                "displayLabelID":          "INSPECTION_TYPE",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "iitype",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "INSPECTION_TYPE"
            },
            {
                "id":                      "dateInsp",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_INSP_STARTED",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly || this.domain.riSetup.alwDtEntOnLot == 'F',
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "dateInsp",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_STARTED"
            },
            {
                "id":                      "startedBy",
                "elementType":             "input",
                "displayLabelID":          "STARTED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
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
            {
                "id":                      "srcDateInserted",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_SOURCE_INSERTED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "srcDateInserted",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_INSERTED"
            },
            {
                "id":                      "srcsn",
                "elementType":             "input",
                "displayLabelID":          "SOURCE_INSPECTION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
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
                "maxlength":               255,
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
                "id":                       "partGroup",
                "elementType":              "searchableinput",
                "displayLabelID":           "PART_GROUP",
                "isVisible":                true,
                "isReadOnly":               this.isFieldsReadOnly || this.domain.riSetup.lockPartGroupFld == 'T',
                "isRequired":               this.isRequiredFieldBasedOnValidationTypeAndAppliesToSI('partGroupValidate', 'appliesToSiPartGroup'),
                "drawRedBorder":            false,
                "dataSourceName":           "domain.modifiedRiIdentRec.riRecord",
                "maxlength":                20,
                "bindValue":                "partGroup",
                "ngChangeEventName":        "valueChanged",
                "isLockIconVisible":        true,
                "isRequiredIconVisible":    false,
                "isLookupIconVisible":      true,
                "isNullIconVisible":        true,
                "isValidationIconVisible":  true,
                "isAppliesToSiIconVisible": true,
                "ngClickEventName":         "openPartGroupFindForm",
                "helpdoc_key":              "PART_GROUP"
            },
            {
                "id":                      "hostOrderNumber",
                "elementType":             "input",
                "displayLabelID":          "HOST_ORDER_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "hostOrderNumber",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             'HOST_ORDER_NUMBER'
            },
            {
                "id":                      "partRevision",
                "elementType":             "input",
                "displayLabelID":          "PART_REVISION",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly || this.domain.riSetup.allowModPartRev == 'F',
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
                "helpdoc_key":             'PART_REVISION'
            },
            {
                "id":                      "currentOperation",
                "elementType":             "input",
                "displayLabelID":          "CURRENT_OPERATION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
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
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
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
                "id":                       "factoryCode",
                "elementType":              "searchableinput",
                "displayLabelID":           "FACTORY_CODE",
                "isVisible":                true,
                "isReadOnly":               this.isFieldsReadOnly,
                "isRequired":               this.domain.riSetup.factoryValidate == 'V',
                "drawRedBorder":            this.domain.drawRedBorderRiIdent['factoryCode'],
                "dataSourceName":           "domain.modifiedRiIdentRec.riRecord",
                "maxlength":                255,
                "bindValue":                "factoryCode",
                "ngChangeEventName":        "valueChanged",
                "isLockIconVisible":        false,
                "isRequiredIconVisible":    false,
                "isLookupIconVisible":      true,
                "isNullIconVisible":        true,
                "isValidationIconVisible":  true,
                "isAppliesToSiIconVisible": true,
                "ngClickEventName":         "openFactoryFindForm",
                "helpdoc_key":              "FACTORY_CODE"
            },
            {
                "id":                       "programCode",
                "elementType":              "searchableinput",
                "displayLabelID":           "PROGRAM_CODE",
                "isVisible":                true,
                "isReadOnly":               this.isFieldsReadOnly,
                "isRequired":               this.domain.riSetup.programValidate == 'V',
                "drawRedBorder":            this.domain.drawRedBorderRiIdent['programCode'],
                "dataSourceName":           "domain.modifiedRiIdentRec.riRecord",
                "maxlength":                255,
                "bindValue":                "programCode",
                "ngChangeEventName":        "valueChanged",
                "isLockIconVisible":        false,
                "isRequiredIconVisible":    false,
                "isLookupIconVisible":      true,
                "isNullIconVisible":        true,
                "isValidationIconVisible":  true,
                "isAppliesToSiIconVisible": true,
                "ngClickEventName":         "openProgramFindForm",
                "helpdoc_key":              "PROGRAM_CODE"
            },
            {
                "id":                       "location",
                "elementType":              "searchableinput",
                "displayLabelID":           "LOCATION_CODE",
                "isVisible":                true,
                "isReadOnly":               this.isFieldsReadOnly,
                "isRequired":               this.domain.riSetup.locationValidate == 'V',
                "drawRedBorder":            this.domain.drawRedBorderRiIdent['location'],
                "dataSourceName":           "domain.modifiedRiIdentRec.riRecord",
                "maxlength":                255,
                "bindValue":                "location",
                "ngChangeEventName":        "valueChanged",
                "isLockIconVisible":        false,
                "isRequiredIconVisible":    false,
                "isLookupIconVisible":      true,
                "isNullIconVisible":        true,
                "isValidationIconVisible":  true,
                "isAppliesToSiIconVisible": true,
                "ngClickEventName":         "openLocationFindForm",
                "helpdoc_key":              "LOCATION_CODE"
            },
            {
                "id":                      "partBuyer",
                "elementType":             "input",
                "displayLabelID":          "BUYER",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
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
                "isReadOnly":              this.isFieldsReadOnly,
                "isRequired":              this.domain.riSetup.warehouseValidate == 'V',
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
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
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
                "isReadOnly":              this.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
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
                "isReadOnly":              this.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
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
                "elementType":             "input",
                "displayLabelID":          "SUPPLIER_PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "supplierPartNumber",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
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
                "id":                       "manufacturer",
                "elementType":              "input",
                "displayLabelID":           "MANUFACTURER",
                "isVisible":                true,
                "isReadOnly":               this.isFieldsReadOnly,
                "isRequired":               this.domain.riSetup.manufactrValidate == 'V',
                "drawRedBorder":            this.domain.drawRedBorderRiIdent['manufacturer'],
                "dataSourceName":           "domain.modifiedRiIdentRec.riRecord",
                "maxlength":                255,
                "bindValue":                "manufacturer",
                "ngChangeEventName":        "manufacturerChanged",
                "isLockIconVisible":        false,
                "isRequiredIconVisible":    false,
                "isLookupIconVisible":      true,
                "isNullIconVisible":        true,
                "isValidationIconVisible":  true,
                "isDrilldown":              true,
                "isAppliesToSiIconVisible": true,
                "drilldownClickEventName":  "manufacturerDrillDownOpen",
                "helpdoc_key":              "MANUFACTURER"

            },
            {
                "id":                      "salesOrderNumber",
                "elementType":             "input",
                "displayLabelID":          "SALES_ORDER_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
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
                "isReadOnly":              this.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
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
                "isReadOnly":              this.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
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
                "elementType":             "input",
                "displayLabelID":          "MANUFACTURER_PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "mfgPartNumber",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "MANUFACTURING_PART_NUMBER"
            },
            {
                "id":                      "customerNumber",
                "elementType":             "input",
                "displayLabelID":          "CUSTOMER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "customerNumber",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "drilldownClickEventName": "customerNumberDrillDownOpen",
                "helpdoc_key":             "CUSTOMER"
            },
            {
                "id":                       "partFamily",
                "elementType":              "input",
                "displayLabelID":           "PART_FAMILY",
                "isVisible":                true,
                "isReadOnly":               true,
                "isRequired":               this.domain.riSetup.partFamilyValidate == 'V',
                "drawRedBorder":            this.domain.drawRedBorderRiIdent['partFamily'],
                "dataSourceName":           "domain.modifiedRiIdentRec.riRecord",
                "maxlength":                255,
                "bindValue":                "partFamily",
                "ngChangeEventName":        "valueChanged",
                "isLockIconVisible":        false,
                "isRequiredIconVisible":    false,
                "isLookupIconVisible":      true,
                "isNullIconVisible":        true,
                "isValidationIconVisible":  true,
                "isAppliesToSiIconVisible": true,
                "helpdoc_key":              "PART_FAMILY"
            },
            {
                "id":                       "dateSourceInspDue",
                "elementType":              "input",
                "displayLabelID":           "DATE_SOURCE_INSPECTION_DUE",
                "isVisible":                true,
                "isReadOnly":               true,
                "isRequired":               false,
                "drawRedBorder":            false,
                "dataSourceName":           "domain.modifiedRiIdentRec.riRecord",
                "maxlength":                255,
                "bindValue":                "dateSourceInspDue",
                "ngChangeEventName":        "valueChanged",
                "isLockIconVisible":        false,
                "isRequiredIconVisible":    false,
                "isLookupIconVisible":      true,
                "isNullIconVisible":        true,
                "isValidationIconVisible":  true,
                "isAppliesToSiIconVisible": true,
                "helpdoc_key":              "DATE_DUE"
            },
            {
                "id":                      "whoResp",
                "elementType":             "searchableinput",
                "displayLabelID":          "ASSIGNED_TO",
                "isVisible":               true,
                "isReadOnly":              this.isFieldsReadOnly,
                "isRequired":              false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "whoResp",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "ngClickEventName":        "openLoginIdForm",
                "helpdoc_key":             "ASSIGNED_TO"
            },
            {
                "id":                      "modelNumber",
                "elementType":             "input",
                "displayLabelID":          "END_USE_PART_MODEL_NUM",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec",
                "maxlength":               255,
                "bindValue":               "modelNumber",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "drilldownClickEventName": "modelNumberDrillDownOpen",
                "helpdoc_key":             "END_USE_PART_MODEL_NUMBER"
            },
            {
                "id":                      "inspRequired",
                "elementType":             "uicheckbox",
                "displayLabelID":          "INSPECTION_REQUIRED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "maxlength":               255,
                "bindValue":               "inspRequired",
                "ngChangeEventName":       "valueChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
            },
        ];
        if (this.isFromRiUIConfig && this.riParametersDomain) {
            [ ...this.revisionView, ...this.criticalView ].forEach(element => {
                if (element) {
                    element.localizationServiceName = "riParametersDomain.localizationService";
                    element.labelEditEnabled = this.userData.isWebAdmin && !this.riParametersDomain.recordIsEdited;
                }
            });
        }
    }

    valueChanged() {
        this.domain.isIdentificationTabEdited = true;
        if (this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.risn && this.domain.lockedSn != this.domain.modifiedRiIdentRec.riRecord.risn) {
            super.lockRecord(this.domain.modifiedRiIdentRec.riRecord.risn);
        }
        super.valueChanged();
    }

    manufacturerChanged () {
        if (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.transactList) {
            this.domain.modifiedRiIdentRec.transactList.forEach(transact => {
                if (!transact.manufacturer || transact.manufacturer == this.savedManufacturer) {
                    transact.manufacturer = this.domain.modifiedRiIdentRec.riRecord.manufacturer;
                }
            });
        }
        this.savedManufacturer = this.domain.modifiedRiIdentRec.riRecord.manufacturer;
        this.valueChanged();
    }

    // find form section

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

    openPartCriticalityFindForm() {
        this.findFormLoaded.tippartcriticalityfindform = true;
        this.timeout(() => {
            openPartCriticalityFindForm(this);
        }, 0);
    }

    partCriticalityFindFormGridClickOK(rowData) {
        this.domain.modifiedRiIdentRec.riRecord.partCriticalityCode = rowData.partCriticalityCode;
        this.domain.modifiedRiIdentRec.partCriticalityDesc = rowData.description;
        this.valueChanged();
    }

    openProjectFindForm() {
        this.findFormLoaded.tipprojectfindform = true;
        this.timeout(() => {
            angular.element('#projectQuery').modal('show');
            openProjectFindForm(this);
        }, 0);
    }
    projectFindFormGridClickOK(rowData) {
        this.domain.modifiedRiIdentRec.riRecord.wdsProject = rowData[0].project;
        this.domain.modifiedRiIdentRec.wdsProjectDesc = rowData[0].projectDesc;
        this.domain.modifiedRiIdentRec.riRecord.contract = rowData[0].contract;
        this.domain.modifiedRiIdentRec.riRecord.priority = rowData[0].priorityRating;
        this.valueChanged();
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
                        this.domain.modifiedRiIdentRec.wdsProjectDesc = projectList[0].projectDesc;
                    } else {
                        this.domain.modifiedRiIdentRec.riRecord.priority = '';
                        this.domain.modifiedRiIdentRec.wdsProjectDesc = '';
                        this.domain.modifiedRiIdentRec.riRecord.contract = '';
                    }
                }
            });
        }
    }

    openContractFindForm() {
        this.findFormLoaded.tipcontractfindform = true;
        this.timeout(() => {
            angular.element('#contractQuery').modal('show');
            openContractFindForm(this);
        }, 0);
    }
    contractFindFormGridClickOK(rowData) {
        this.domain.modifiedRiIdentRec.riRecord.contract = rowData[0].contract;
        this.valueChanged();
        angular.element('#contractQuery').modal('hide');
    }

    openFactoryFindForm() {
        this.findFormLoaded.tipfactoryfindform = true;
        this.timeout(() => {
            openFactoryFindForm(this);
        }, 0);
    }
    factoryFindFormGridClickOK(rowData) {
        this.domain.modifiedRiIdentRec.riRecord.factoryCode = rowData[0].factoryCode;
        this.valueChanged();
        angular.element('#factoryQuery').modal('hide');
    }

    openProgramFindForm() {
        this.findFormLoaded.tipprogramfindform = true;
        let params = {};
        let riRecord = lodash.get(this, 'domain.modifiedRiIdentRec.riRecord');

        if (!this.isNullOrEmpty(riRecord)) {
            params = {
                "useProjectToProgram":  riRecord.wdsProject ? this.domain.riSetup.useProjectToProgram : "F",
                "project":             riRecord.wdsProject ? riRecord.wdsProject : null
            };
        }

        this.timeout(() => {
            angular.element('#programQuery').modal('show');
            openProgramFindForm(this, params);
        }, 0);
    }
    programFindFormGridClickOK(rowData) {
        this.domain.modifiedRiIdentRec.riRecord.programCode = rowData[0].programCode;
        this.valueChanged();
    }

    openWarehouseFindForm() {
        this.findFormLoaded.tipwarehousefindform = true;
        this.timeout(() => {
            angular.element('#warehouseQuery').modal('show');
            openWarehouseFindForm(this);
        }, 0);
    }
    warehouseFindFormGridClickOK(rowData) {
        this.domain.modifiedRiIdentRec.riRecord.warehouse = rowData.warehouse;
        this.valueChanged();
        angular.element('#warehouseQuery').modal('hide');
    }

    openLocationFindForm() {
        this.findFormLoaded.tiplocationfindform = true;
        this.timeout(() => {
            angular.element('#locationQuery').modal('show');
            openLocationFindForm(this);
        }, 0);
    }
    locationFindFormGridClickOK(rowData) {
        this.domain.modifiedRiIdentRec.riRecord.location = rowData[0].locateCode;
        this.valueChanged();
        angular.element('#locationQuery').modal('hide');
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

    openZoomMemoForm ( element ) {
        this.zoomElement = element;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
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

    modelNumberDrillDownOpen() {
        if (this.domain.modifiedRiIdentRec.modelNumber == null) {
            return;
        }
        let params = {
            "modelNumber":  this.domain.modifiedRiIdentRec.modelNumber,
            "businessUnit": this.domain.modifiedRiIdentRec.riRecord.businessUnit
        };
        this.dataService.getModelNumberInfo(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element('#warningMessRiIdent').modal('show');
            } else {
                showModelNumberInfoForm(data.data);
            }
        });
    }

    showInfoDrilldownFrom(fieldData, caption, type, fieldData2) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue":  fieldData,
                "drilldownValue2": fieldData2,
                "businessUnit":    this.domain.modifiedRiIdentRec.riRecord.businessUnit,
                "drilldownType":   type
            };
            this.findFormLoaded.tipinfodrilldownform = true;
            this.timeout(() => {
                showInfoDrilldown(this, caption, params);
            }, 0);
        }
    }

    // Other modals

    openAddOrRemoveSerialModal() {
        if (this.domain.modifiedRiIdentRec.riRecord.lotQty != this.domain.modifiedRiIdentRec.riRecord.qtyOpen) {
            this.warningMessage = this.vari[0].TRACEABILITY_CANNOT_BE_ADDED_AFTER_RI_DISPOSITIONS;
            angular.element('#warningMessRiIdent').modal('show');
        } else {
            this.lockRecord(this.domain.modifiedRiIdentRec.riRecord.risn).then(data => {
                if (this.domain.lockedSn == this.domain.modifiedRiIdentRec.riRecord.risn && !this.domain.lockedByOther) {
                    this.openModalBasedOnTraceableElement();
                } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                    this.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        }
    }

    openModalBasedOnTraceableElement() {
        let uniqueTraceableElementList = this.getUniqueTraceableElementList();
        if (uniqueTraceableElementList.length > 0) {
            this.takeConfirmationToOpenTraceableElementSelectModal().then(confirm => {
                if (confirm) {
                    this.findFormLoaded.riserialnumbermodal = true;
                    this.findFormLoaded.riTraceableElementSelectModal = true;
                    this.timeout(() => {
                        openTraceableElementSelectModal(this, uniqueTraceableElementList);
                    }, 0);
                } else {
                    this.unlockRecord(this.domain.lockedSn);
                }
            });
        } else {
            this.findFormLoaded.riserialnumbermodal = true;
            this.timeout(() => {
                openRISerialNumberModal({ "parentscope":          this,
                    "saveevent":            'updateSerialList',
                    "confirmModalYesEvent": 'reinspectRecord',
                    "confirmModalNoEvent":  "",
                    "warningModalOkEvent":  "reinspectRecord" });
            }, 0);
        }
    }

    cancelSerialModal() {
        this.unlockRecord(this.domain.lockedSn);
        angular.element('#riserialnumber').modal('hide');
        this.findFormLoaded.riTraceableElementSelectModal = false;
        this.findFormLoaded.riserialnumbermodal = false;
    }

    updateSerialList(data) {
        this.transactList = angular.copy(data);
        this.saveRITransactList(true, true).then(res => {
            if (res.yes) {
                this.reinspectRecord();
            }
            this.domain.modifiedRiIdentRec.transactList = res.transactList;
            this.domain.modifiedRiIdentRec.riRecord.isSerialized = (data.length) ? 'T' : 'F';
            this.domain.modifiedRiIdentRec.riRecord.isLotSerial = (data.length) ? 'T' : 'F';
            angular.element('#riserialnumber').modal('hide');
            this.findFormLoaded.riTraceableElementSelectModal = false;
            this.findFormLoaded.riserialnumbermodal = false;
        }).catch(err => {
            if (err == this.enums.MESSAGE_DIALOG_BOX.NO) {
                angular.element('#riserialnumber').modal('hide');
                this.findFormLoaded.riTraceableElementSelectModal = false;
                this.findFormLoaded.riserialnumbermodal = false;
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

    openRITraceabilityModal() {
        if (this.domain.modifiedRiIdentRec.riRecord.lotQty != this.domain.modifiedRiIdentRec.riRecord.qtyOpen) {
            this.warningMessage = this.vari[0].TRACEABILITY_CANNOT_BE_ADDED_AFTER_RI_DISPOSITIONS;
            angular.element('#warningMessRiIdent').modal('show');
        } else {
            this.lockRecord(this.domain.modifiedRiIdentRec.riRecord.risn).then(data => {
                if (this.domain.lockedSn == this.domain.modifiedRiIdentRec.riRecord.risn && !this.domain.lockedByOther) {
                    this.findFormLoaded.ritraceabilitymodal = true;
                    this.timeout(() => {
                        openRITraceabilityModal(false, { "parentscope": this, "saveevent": 'updateTransactList' });
                    }, 0);
                } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                    this.messageDialogBoxService.show("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        }
    }

    cancelTraceableModal() {
        this.unlockRecord(this.domain.lockedSn);
        angular.element('#riTraceabilityModal').modal('hide');
    }

    canAddOrRemoveTraceability() {
        //nontraceable button should always be avaliable
        return (!this.domain.isScreenReadOnly && !this.domain.lockedByOther && this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.inspStatus != "W" && ((this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.isSerialized == 'T') && this.domain.currentSelectedRI.inspStatus != "C" ? (this.domain.modifiedRiIdentRec.transactList && this.domain.modifiedRiIdentRec.transactList.length) : true));
    }

    canAddOrRemoveSerial() {
        return !this.domain.isScreenReadOnly && !this.domain.lockedByOther && this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.inspStatus != "W" && this.domain.currentSelectedRI.inspStatus != "C" ;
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
                if (this.domain.modifiedRiIdentRec.riRecord.siteCodeList && this.domain.modifiedRiIdentRec.riRecord.siteCode && this.domain.modifiedRiIdentRec.riRecord.siteCodeList.indexOf(this.domain.modifiedRiIdentRec.riRecord.siteCode) < 0) {
                    this.domain.modifiedRiIdentRec.riRecord.siteCode = "";
                }
                this.domain.modifiedRiIdentRec.riRecord.siteCodeList.sort();
            });
        }
    }

    viewAuditTrail() {
        if (this.domain.modifiedRiIdentRec.riRecord) {
            let params = {
                "risn":         this.domain.modifiedRiIdentRec.riRecord.risn,
                "receiverNum":  this.domain.modifiedRiIdentRec.riRecord.receiverNum,
                "businessUnit": this.domain.modifiedRiIdentRec.riRecord.businessUnit
            };
            this.findFormLoaded.riaudittrailmodal = true;
            this.timeout(() => {
                openRiAuditTrailModal(params);
            }, 0);
        }
    }

    setScreenViewOnly() {
        this.isFieldsReadOnly = true;
        let combinedArrayOfAllSection = [ this.RIDrawerView, this.criticalView, this.revisionView ];
        super.setScreenViewOnly(combinedArrayOfAllSection);
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.revisionView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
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

    isRequiredFieldBasedOnValidationTypeAndAppliesToSI(validationTypeName, appliesToSiName) {
        let inspOrigin = lodash.get(this, 'domain.modifiedRiIdentRec.riRecord.inspOrigin');
        return this.domain.riSetup[validationTypeName] == 'V'
            && (inspOrigin == 'R' || (inspOrigin == 'S' && this.domain.riSetup[appliesToSiName] == 'T'));
    }
}

export default ReceivingInspectionIdentificationController;
