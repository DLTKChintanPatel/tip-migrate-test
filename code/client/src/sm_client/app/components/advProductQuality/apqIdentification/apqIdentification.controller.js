// LINT_TAG 1637CF759BED12470FF1DC433EA26974801153026A3AA9BB3DEFDEF8B3699B30
'use strict';
import $log from 'hlog';
import GridController, { getGridInstance, gridDeleteRow, gridGetRowIndexByKey, gridGetSelectedRowsData,
    gridSaveEditData, gridSelectRows, gridSelectRowsByIndexes } from '../../grid/grid.controller';
import AdvProductQualityController from '../advProductQuality.controller';
import { openAlternatePartFindForm } from '../../common/alternatePartFindForm/alternatePartFindForm.controller';
import { openContractFindForm } from '../../common/contractFindForm/contractFindForm.controller';
import { openCustomerFindForm } from '../../common/customerFindForm/customerFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openPoNumberFindForm } from '../../common/poNumberFindForm/poNumberFindForm.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import { openProductGroupFindForm } from '../../common/productGroupFindForm/productGroupFindForm.controller';
import { openProductSubGroupFindForm } from '../../common/productSubGroupFindForm/productSubGroupFindForm.controller';
import { openProgramFindForm } from '../../common/programFindForm/programFindForm.controller';
import { openProjectFindForm } from '../../common/projectFindForm/projectFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { showInfoDrilldown } from '../../common/infoDrilldownForm/infoDrilldownForm.controller';

class ApqIdentificationController extends AdvProductQualityController {
    constructor(apqIdentificationService, dataService, $state, advProductQualityDomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService) {
        super('apqIdentification', dataService, advProductQualityDomain, apqIdentificationService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.state = $state;
        this.fromState = $stateParams.fromState;
        this.scope = $scope;
        this.parentScope = $scope.$parent.$parent.vm;
        this.compile = $compile;
        this.location = $location;
        this.apqIdentificationService = apqIdentificationService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.isFromUIConfig = false;
        this.findFormLoaded = {};
        this.apqRecord = {};
        this.initializeUILayout();
    }

    initializeUILayout() {
        this.loadUILayout().then(() => {
            this.initUISortingOptions();
            this.assignUILayoutDataSources(this.adminDrawerView);
            this.assignUILayoutDataSources(this.criticalView);
            this.assignUILayoutDataSources(this.partView);
            this.assignUILayoutDataSources(this.standardView);
            this.lookUpUIElementById = super.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
            this.enableDisableField();
            // this.loadCustomElementsData();
            if (this.isFromUIConfig) {
                this.uiConfigSetup();
            }
        });
    }

    getCombinedArrayOfAllSection() {
        return [ this.adminDrawerView, this.criticalView, this.partView, this.standardView ];
    }

    /** Disable and enable field based on APQ type */
    enableDisableField() {
        if (this.domain.apqType) {
            this.setElementState("apqSummary");
            this.setElementState("apqPo", this.domain.apqType.lockPoFld, this.domain.apqType.poNumberValidate);
            this.setElementState("apqLn", this.domain.apqType.lockPoLineFld, this.domain.apqType.poNumberValidate);
            this.setElementState("apqSupplier", this.domain.apqType.lockSupplierFld, this.domain.apqType.snValidate);
            this.setElementState("siteCode", this.domain.apqType.lockSiteCode, this.domain.apqType.poNumberValidate);
            this.setElementState("apqPn", this.domain.apqType.lockPnFld, this.domain.apqType.pnValidate);
            this.setElementState("apqContract", this.domain.apqType.lockContractFld, this.domain.apqType.contractValidate);
            this.setElementState("apqProject", this.domain.apqType.lockProjectFld, this.domain.apqType.projectValidate);
            this.setElementState("apqProgramcode", this.domain.apqType.lockProgramFld, this.domain.apqType.programValidate);
            this.setElementState("planner", this.domain.apqType.lockPlannerFld, this.domain.apqType.poNumberValidate);
            this.setElementState("apqBuyer", this.domain.apqType.lockBuyerFld, this.domain.apqType.poNumberValidate);
            this.setElementState("customerNumber", this.domain.apqType.lockCustomerNumber, this.domain.apqType.customerNumberValidate);
        }
    }

    setElementState(element, readOnlyValue, validateValue) {
        let uiElement = this.lookUpUIElementById[element];
        if (!uiElement) {
            return;
        }
        uiElement.isReadOnly = (readOnlyValue == 'T');
        uiElement.validationType = validateValue;
        uiElement.isRequired = validateValue == 'V';
    }

    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
        this.setTypeCodes();
    }

    activateTypeCodeSetup() {
        super.activateTypeCodeSetup(this.getCombinedArrayOfAllSection());
    }

    assignTypeCodeChangeEvent() {
        super.assignTypeCodeChangeEvent(this.getCombinedArrayOfAllSection(), this.updateRiSetup);
    }

    // updateRiSetup(scope) {
    //     let self = scope;
    //     if (self.userData.isWebAdmin) {
    //         self.updateCustomElementsValidations(self);
    //         self.caType.contractValidate = self.lookUpUIElementById.apqContract.validationType;
    //         self.caType.customerNumberValidate = self.lookUpUIElementById.customerNumber.validationType;
    //         self.caType.factryCdValidate = self.lookUpUIElementById.caFactoryCode.validationType;
    //         self.caType.locationValidate = self.lookUpUIElementById.caLocation.validationType;
    //         self.caType.lockBuyerFld = self.lookUpUIElementById.apqBuyer.isLocked ? "T" : "F";
    //         self.caType.lockContractFld = self.lookUpUIElementById.apqContract.isLocked ? "T" : "F";
    //         self.caType.lockCustomerNumber = self.lookUpUIElementById.customerNumber.isLocked ? "T" : "F";
    //         self.caType.lockLocationFld = self.lookUpUIElementById.caLocation.isLocked ? "T" : "F";
    //         self.caType.lockPlannerFld = self.lookUpUIElementById.planner.isLocked ? "T" : "F";
    //         self.caType.lockPnFld = self.lookUpUIElementById.apqPn.isLocked ? "T" : "F";
    //         self.caType.lockPoFld = self.lookUpUIElementById.apqPo.isLocked ? "T" : "F";
    //         self.caType.lockPoLineFld = self.lookUpUIElementById.apqLn.isLocked ? "T" : "F";
    //         self.caType.lockProgramFld = self.lookUpUIElementById.apqProgramcode.isLocked ? "T" : "F";
    //         self.caType.lockProjectFld = self.lookUpUIElementById.apqProject.isLocked ? "T" : "F";
    //         self.caType.lockSiteCode = self.lookUpUIElementById.siteCode.isLocked ? "T" : "F";
    //         self.caType.lockSupplierFld = self.lookUpUIElementById.apqSupplier.isLocked ? "T" : "F";
    //         self.caType.lockWorkCntrFld = self.lookUpUIElementById.workCenter.isLocked ? "T" : "F";
    //         self.caType.lockWorkSupervisorFld = self.lookUpUIElementById.workSupervisor.isLocked ? "T" : "F";
    //         self.caType.forceCaSummary = self.lookUpUIElementById.caSummary.forceRequired ? "T" : "F";
    //         self.caType.pnValidate = self.lookUpUIElementById.apqPn.validationType;
    //         self.caType.programValidate = self.lookUpUIElementById.apqProgramcode.validationType;
    //         self.caType.projectValidate = self.lookUpUIElementById.apqProject.validationType;
    //         self.caType.snValidate = self.lookUpUIElementById.apqSupplier.validationType;
    //         self.caType.validateFracasIdentifier = self.lookUpUIElementById.fracasIdentifier.validationType;
    //         self.caType.wcValidate = self.lookUpUIElementById.workCenter.validationType;
    //         self.caType.workSupervisorValidate = self.lookUpUIElementById.workSupervisor.validationType;
    //         self.caType.dateSubmitToCustValidate = self.lookUpUIElementById.dateSubmitToCust.validationType;
    //         self.caType.forceCaDateIdentified = self.lookUpUIElementById.dateIdentified.forceRequired ? "T" : "F";
    //         self.caType.forceLotQty = self.lookUpUIElementById.caLotQty.forceRequired ? "T" : "F";
    //         self.caType.forceInspectQty = self.lookUpUIElementById.caQtyInsp.forceRequired ? "T" : "F";
    //         self.caType.forceNcQty = self.lookUpUIElementById.caQtyNc.forceRequired ? "T" : "F";
    //         self.caType.poNumberValidate = self.lookUpUIElementById.apqPo.validationType;
    //         self.caType.ownerValidate = self.lookUpUIElementById.owner.validationType;
    //         self.caTypeDomain.recordEdited = true;
    //         self.caTypeDomain.saveDataDisable = false;
    //         if (self.caType.poNumberValidate === 'V') {
    //             self.lookUpUIElementById.apqPo.isRequired = true;
    //             self.lookUpUIElementById.apqLn.isRequired = true;
    //             self.lookUpUIElementById.releaseNum.isRequired = true;
    //         } else {
    //             self.lookUpUIElementById.apqPo.isRequired = false;
    //             self.lookUpUIElementById.apqLn.isRequired = false;
    //             self.lookUpUIElementById.releaseNum.isRequired = false;
    //         }
    //     }
    // }

    loadUILayout() {
        let self = this;
        this.defaultUiFields();
        return new Promise((resolve, reject) => {
            resolve();
            // this.loadCustomElements().then(() => {
            //     let params = {
            //         "loginId":      this.userData.loginId,
            //         "screenName":   this.name,
            //         "typeCode":     'RI',
            //         "typeRev":      this.isFromUIConfig ? this.riParametersDomain.currentRiSetupSn : this.domain.riSetup.risetupSn,
            //         "businessUnit": this.userData.businessUnit
            //     };
            //     super.loadUILayout(params).then(result => {
            //         if (result && angular.isString(result.layoutObject)) {
            //             let uiLayoutObj = angular.fromJson(result.layoutObject);
            //             this.domain.uiLayout = result;
            //             if (uiLayoutObj) {
            //                 $log.info("Loading custom layout from server");
            //                 this.processUILayoutString(uiLayoutObj);
            //             }
            //         } else {
            //             if (result && result.message) {
            //                 $log.warn("Error from server on uiLoad: ", result.message);
            //             }
            //         }
            //         resolve([]);
            //     });
            // });
        });
    }

    processUILayoutString(uiLayoutObj) {
        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.adminDrawerView, uiLayoutObj.partView, uiLayoutObj.criticalView, uiLayoutObj.standardView ]);
        let allDefaultElements = super.createAndLoadLookUpMap([ this.adminDrawerView, this.partView, this.criticalView, this.standardView ]);
        let viewList = [ 'adminDrawerView', 'partView', 'criticalView', 'standardView' ];
        viewList.forEach(item => {
            this.mergeUiLayout(item, allSavedElements, allDefaultElements);
        });
    }

    mergeUiLayout(viewName, allSavedElements, allDefaultElements) {
        if (uiLayoutObj[viewName]) {
            this[viewName] = super.mergeUiLayout(uiLayoutObj[viewName], this[viewName], allSavedElements, allDefaultElements);
        }
    }

    // saveConfiguration() {
    //     // this.riParametersDomain.stateController.saveChanges(true).then(success => {
    //     //     if (success) {
    //     // this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);

    //     this.updateRecordsToElementsRelation();

    //     let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);
    //     let partView = this.getViewWithoutDataSources(this.partView);
    //     let criticalView = this.getViewWithoutDataSources(this.criticalView);

    //     let uiLayout = { "adminDrawerView": adminDrawerView, "partView": partView, "criticalView": criticalView };
    //     let uiLayoutString = angular.toJson(uiLayout); //Angular toJson strips out any $$ properties.

    //     let params = {
    //         "loginId":      this.userData.loginId,
    //         "screenName":   this.name,
    //         "typeCode":     'RI',
    //         "typeRev":      this.isFromUIConfig ? this.riParametersDomain.currentRiSetupSn : this.domain.riSetup.risetupSn,
    //         "businessUnit": this.userData.businessUnit,
    //         "layoutObject": uiLayoutString
    //     };
    //     $log.info("UI Layout save obj:", params);
    //     super.saveUILayout(params).then(result => {
    //         if (result.message) {
    //             this.warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
    //             angular.element('#warningMessRiIdent').modal('show');
    //         }
    //         this.initializeUILayout();
    //     });
    //     //     }
    //     // });
    // }

    getSortableOptionsProperties(viewName) {
        return {
            "connectWith": '#APQIdentificationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this[viewName].map(function (i) {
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
                    this.updateApqIdentification(this);
                }
                this.updating = false;
            }
        };
    }

    disableSortableOptions() {
        this.sortableOptionsAdminDrawer = {
            "disabled": true
        };
        this.sortableOptionsCriticalView = {
            "disabled": true
        };
        this.sortableOptionsPartView = {
            "disabled": true
        };
        this.sortableOptionsStandardView = {
            "disabled": true
        };
    }

    initUISortingOptions() {
        this.sortableOptionsAdminDrawer = this.getSortableOptionsProperties('adminDrawerView');
        this.sortableOptionsCriticalView = this.getSortableOptionsProperties('criticalView');
        this.sortableOptionsPartView = this.getSortableOptionsProperties('partView');
        this.sortableOptionsStandardView = this.getSortableOptionsProperties('standardView');
        if (!this.isWebAdminAndFromUiConfig() || this.riParametersDomain.recordIsEdited) {
            this.disableSortableOptions();
        }
    }

    updateApqIdentification(self) {
        console.log('updateApqIdentification');
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);
        let partView = this.getViewWithoutDataSources(this.partView);
        let criticalView = this.getViewWithoutDataSources(this.criticalView);

        let uiLayout = {
            "adminDrawerView": adminDrawerView,
            "partView":        partView,
            "criticalView":    criticalView,
        };
        let uiLayoutString = angular.toJson(uiLayout);
        self.riParametersDomain.identificationUILayout = uiLayoutString;
        self.riParametersDomain.identificationUILayoutChanged = true;
        self.riParametersDomain.recordIsEdited = true;
    }

    defaultUiFields() {
        this.adminDrawerView = [];
        this.criticalView = [
            {
                "id":                      "apqSummary",
                "elementType":             "textareaForTextSummary",
                "displayLabelID":          "APQ_SUMMARY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              true,
                "drawRedBorder":           false,
                "maxlength":               '255',
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqSummary",
                "ngChangeEventName":       "dataModified",
                "zoomMemoEventName":       "openZoomMemoForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isSummaryElement":        true
            },
            {
                "id":                      "apqPo",
                "elementType":             "searchableinput",
                "displayLabelID":          "PO_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqPo",
                "ngBlurEventName":         "lookUpPO",
                "ngChangeEventName":       "updateReleaseNum",
                "ngClickEventName":        "openPoNumberFindForm",
                "maxlength":               20,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true

            },
            {
                "id":                      "apqLn",
                "elementType":             "number",
                "displayLabelID":          "PO_LINE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqLn",
                "ngBlurEventName":         "lookUpPO",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "releaseNum",
                "elementType":             "number",
                "displayLabelID":          "RELEASE_NUM",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "releaseNum",
                "ngBlurEventName":         "lookUpPO",
                "ngChangeEventName":       "dataModified",
                "minimum":                 0,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "apqSupPn",
                "elementType":             "searchableinput",
                "displayLabelID":          "SUPPLIER_PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqSupPn",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openSupPartFindForm",
                "maxlength":               50,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "apqSupplier",
                "elementType":             this.userData.restrictSupplier ? "dropdown" : "searchableinput",
                "displayLabelID":          "SUPPLIER",
                "isVisible":               true,
                "isRequired":              true,
                "isReadOnly":              false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqSupplier",
                "dropdownselection":       "supplierList",
                "ngChangeEventName":       "onSupplierChange",
                "ngClickEventName":        "openSupplierFindForm",
                "maxlength":               30,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isDrilldown":             true,
                "drilldownClickEventName": "supplierDrillDownOpen"
            },
            {
                "id":                      "siteCode",
                "elementType":             "dropdown",
                "displayLabelID":          "SITE_CODE",
                "isVisible":               true,
                "isRequired":              true,
                "isReadOnly":              false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "siteCode",
                "dropdownselection":       "siteCodeList",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "apqDateCreat",
                "elementType":             "date",
                "displayLabelID":          "DATE_CREATED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqDateCreat",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "mfgPartNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "MFG_PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "mfgPartNumber",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openMfgPartFindForm",
                "maxlength":               50,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            }
        ];
        this.partView = [
            {
                "id":                      "apqPn",
                "elementType":             "searchableinput",
                "displayLabelID":          "PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqPn",
                "ngClickEventName":        "openPartNumberFindForm",
                "ngChangeEventName":       "dataModified",
                "ngBlurEventName":         "lookupPartNumber",
                "maxlength":               50,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isDrilldown":             true,
                "drilldownClickEventName": "partNumberDrillDownOpen"
            },
            {
                "id":                      "partDescription",
                "elementType":             "input",
                "displayLabelID":          "PART_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "partDescription",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "apqPnRev",
                "elementType":             "input",
                "displayLabelID":          "PART_REVISION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqPnRev",
                "maxlength":               20,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "apqCommodity",
                "elementType":             "input",
                "displayLabelID":          "COMMODITY_CODE",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqCommodity",
                "maxlength":               81,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "apqModelNumber",
                "elementType":             "input",
                "displayLabelID":          "APQ_MODEL_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqModelNumber",
                "maxlength":               50,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "apqPartCriticality",
                "elementType":             "dropdown",
                "displayLabelID":          "PART_CRITICALITY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "dropdownselection":       "partCriticalityList",
                "bindValue":               "apqPartCriticality",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "apqMslLevel",
                "elementType":             "input",
                "displayLabelID":          "MOISTURE_SENSITIVITY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqMslLevel",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "productGroup",
                "elementType":             "searchableinput",
                "displayLabelID":          "PRODUCT_GROUP",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "productGroup",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openProductGroupFindForm",
                "maxlength":               16,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
            },
            {
                "id":                      "productSubgroup",
                "elementType":             "searchableinput",
                "displayLabelID":          "PRODUCT_SUB_GROUP",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "productSubgroup",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openProductSubGroupFindForm",
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "alternate",
                "elementType":             "searchableinput",
                "displayLabelID":          "ALTERNATE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "alternate",
                "ngChangeEventName":       "dataModified",
                "maxlength":               40,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            }
        ];
        this.standardView = [
            {
                "id":                      "apqContract",
                "elementType":             "searchableinput",
                "displayLabelID":          "CONTRACT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqContract",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openContractFindForm",
                "maxlength":               130,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true
            },
            {
                "id":                      "apqProject",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROJECT",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqProject",
                "ngClickEventName":        "projectFindForm",
                "ngChangeEventName":       "dataModified",
                "maxlength":               50,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true
            },
            {
                "id":                      "apqPriority",
                "elementType":             "input",
                "displayLabelID":          "PRIORITY_RATING",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqPriority",
                "ngChangeEventName":       "dataModified",
                "maxlength":               30,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "apqProgramcode",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROGRAM_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqProgramcode",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openProgramFindForm",
                "maxlength":               20,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true
            },
            {
                "id":                      "apqDrawNum",
                "elementType":             "input",
                "displayLabelID":          "DRAWING_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqDrawNum",
                "ngChangeEventName":       "dataModified",
                "maxlength":               20,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "apqDrawRev",
                "elementType":             "input",
                "displayLabelID":          "DRAWING_REVISION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqDrawRev",
                "ngChangeEventName":       "dataModified",
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "planner",
                "elementType":             "input",
                "displayLabelID":          "PLANNER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "planner",
                "ngChangeEventName":       "dataModified",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownPlanner",
                "maxlength":               12,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "apqBuyer",
                "elementType":             "input",
                "displayLabelID":          "BUYER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqBuyer",
                "ngChangeEventName":       "dataModified",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownBuyer",
                "maxlength":               13,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "apqInspector",
                "elementType":             "input",
                "displayLabelID":          "AUTHOR",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqInspector",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownApqInspector",
                "ngChangeEventName":       "dataModified",
                "maxlength":               8,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "whoModified",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "whoModified",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownWhoModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "dateModified",
                "elementType":             "date",
                "displayLabelID":          "DATE_REVISED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "dateModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "customerNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "CUSTOMER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSourceName":          "apqRecord",
                "bindValue":               "customerNumber",
                "ngClickEventName":        "openCustomerFindForm",
                "ngChangeEventName":       "dataModified",
                "maxlength":               30,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true
            },
            {
                "id":                      "salesOrderNumber",
                "elementType":             "input",
                "displayLabelID":          "SALES_ORDER_NUM",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "salesOrderNumber",
                "ngChangeEventName":       "dataModified",
                "maxlength":               20,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "salesOrderLineNumber",
                "elementType":             "input",
                "displayLabelID":          "SALES_ORDER_LINE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "salesOrderLineNumber",
                "ngChangeEventName":       "dataModified",
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            }
        ];
        // if (this.isViewOnlyUIConfig()) {
        //     this.disableValidationIcons(this.adminDrawerView);
        //     this.disableValidationIcons(this.criticalView);
        //     this.disableValidationIcons(this.partView);
        //     this.disableValidationIcons(this.standardView);
        // }
    }

    openPoNumberFindForm() {
        this.findFormLoaded.poNumber = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#poNumberQuery').modal('show');
            openPoNumberFindForm(this, true);
        }, 0);
    }

    poNumberFindFormGridClickOK(selectedRow) {
        angular.element('#poNumberQuery').modal('hide');
        if (this.apqRecord) {
            this.apqRecord.apqPo = selectedRow[0].poNumber;
            this.apqRecord.apqLn = selectedRow[0].poLine;
            this.apqRecord.releaseNum = selectedRow[0].releaseNum;
            this.apqRecord.apqPn = selectedRow[0].partNumber;
            this.loadPartNumberDetails(this.apqRecord.apqPn);
            // this.updateSiteCode();
            this.dataModified();
            this.focusId = "apqPo";
            this.doFocus();
        }
    }
    openSupPartFindForm() {
        this.findFormLoaded.alternatePart = true;
        setTimeout(() => {
            this.focusId = 'apqSupPn';
            angular.element('#alternatePartQuery').modal('show');
            openAlternatePartFindForm(this, this.apqRecord.apqPn, this.identScope);
        }, 0);
    }

    openMfgPartFindForm() {
        this.findFormLoaded.alternatePart = true;
        setTimeout(() => {
            this.focusId = 'mfgPartNumber';
            angular.element('#alternatePartQuery').modal('show');
            openAlternatePartFindForm(this, this.apqRecord.apqPn);
        }, 0);
    }

    alternatePartGridClickOK(selectedRow) {
        angular.element('#alternatePartQuery').modal('hide');
        if (this.apqRecord) {
            if (this.focusId == 'apqSupPn') {
                this.apqRecord.apqSupPn = selectedRow.supplierPartNumber;
                this.dataModified();
                this.focusId = "apqSupPn";
                this.doFocus();
            } else if (this.focusId == 'mfgPartNumber') {
                this.apqRecord.mfgPartNumber = selectedRow.mfgPartNumber;
                this.dataModified();
                this.focusId = "mfgPartNumber";
                this.doFocus();
            }
        }
    }

    openPartNumberFindForm() {
        this.findFormLoaded.partNumber = true;
        setTimeout(() => {
            openPartNumberFindForm(this, true);
        }, 0);
    }

    partNumberFindFormGridClickOK(selectedRow) {
        angular.element('#partNumberQuery').modal('hide');
        if (selectedRow && selectedRow.length > 0 && selectedRow[0]) {
            this.partInfoFromItemMaster(selectedRow[0]);
        }
        this.dataModified();
        this.focusId = "apqPn";
        this.doFocus();
    }

    partInfoFromItemMaster(rec) {
        if (this.apqRecord) {
            this.apqRecord.apqPn = rec.partNumber;
            this.apqRecord.partDescription = rec.partDesc;
            this.apqRecord.apqPnRev = rec.partRevision;
            this.apqRecord.apqCommodity = rec.commRefNum;
            this.apqRecord.apqModelNumber = rec.modelNumber;
            this.apqRecord.apqPartCriticality = rec.partCriticalityCode;
            this.apqRecord.apqMslLevel = rec.apqMslLevel;
            this.apqRecord.productGroup = rec.partGroup;
            this.apqRecord.productSubgroup = rec.productSubgroup;
            this.apqRecord.apqDrawNum = rec.drawingNumber;
            this.apqRecord.planner = rec.partPlanner;
            this.apqRecord.apqBuyer = rec.partBuyer;
        }
    }

    openProductGroupFindForm() {
        this.findFormLoaded.productGroup = true;
        setTimeout(() => {
            angular.element('#productGroupQuery').modal('show');
            openProductGroupFindForm(this);
        }, 0);
    }

    productGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productGroupQuery').modal('hide');
        if (this.apqRecord) {
            this.apqRecord.productGroup = selectedRow[0].productGroup;
            this.dataModified();
            this.focusId = "productGroup";
            this.doFocus();
        }
    }

    openProductSubGroupFindForm() {
        this.findFormLoaded.productSubGroup = true;
        setTimeout(() => {
            angular.element('#productSubGroupQuery').modal('show');
            openProductSubGroupFindForm(this);
        }, 0);
    }

    productSubGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productSubGroupQuery').modal('hide');
        if (this.apqRecord) {
            this.apqRecord.productSubgroup = selectedRow[0].productSubgroup;
            this.dataModified();
            this.focusId = "productSubgroup";
            this.doFocus();
        }
    }
    openContractFindForm() {
        this.findFormLoaded.contract = true;
        setTimeout(() => {
            angular.element('#contractQuery').modal('show');
            openContractFindForm(this);
        }, 0);
    }

    contractFindFormGridClickOK(selectedRow) {
        angular.element('#contractQuery').modal('hide');
        if (this.apqRecord) {
            this.apqRecord.apqContract = selectedRow[0].contract;
            if (selectedRow[0].project) {
                this.apqRecord.apqProject = selectedRow[0].project;
            }
            this.dataModified();
            this.focusId = "apqContract";
            this.doFocus();
        }
    }

    projectFindForm() {
        this.findFormLoaded.project = true;
        setTimeout(() => {
            angular.element('#projectQuery').modal('show');
            openProjectFindForm(this);
        }, 0);
    }

    projectFindFormGridClickOK(projectRowData) {
        angular.element('#projectQuery').modal('hide');
        if (this.apqRecord) {
            this.apqRecord.apqProject = projectRowData[0].project;
            this.apqRecord.apqPriority = projectRowData[0].priorityRating;
            if (projectRowData[0].contract) {
                this.apqRecord.apqContract = projectRowData[0].contract;
            }
            this.dataModified();
            this.focusId = "apqProject";
            this.doFocus();
        }
    }

    openProgramFindForm() {
        let findFormParams = {};
        findFormParams.moduleType = "APQ";
        findFormParams.useContractToProgram = "F";
        findFormParams.contract = "";
        // findFormParams.useProjectToProgram = this.caType.useProjectToProgram; //TODO: set from apqType
        findFormParams.project = this.apqRecord.apqProject ? this.apqRecord.apqProject : '';
        this.findFormLoaded.program = true;
        setTimeout(() => {
            angular.element('#programQuery').modal('show');
            openProgramFindForm(this, findFormParams);
        }, 0);
    }

    programFindFormGridClickOK(programRowData) {
        angular.element('#programQuery').modal('hide');
        if (this.apqRecord) {
            this.apqRecord.apqProgramcode = programRowData[0].programCode;
            this.dataModified();
            this.focusId = "apqProgramcode";
            this.doFocus();
        }
    }

    openCustomerFindForm() {
        this.findFormLoaded.customer = true;
        setTimeout(() => {
            angular.element('#customerQuery').modal('show');
            openCustomerFindForm(this);
        }, 0);
    }

    customerFindFormGridClickOK(selectedRow) {
        angular.element('#customerQuery').modal('hide');
        if (this.apqRecord) {
            this.apqRecord.customerNumber = selectedRow[0].customer;
            this.dataModified();
            this.focusId = "customerNumber";
            this.doFocus();
        }
    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show");
        openZoomMemoForm(this);
    }

    openLoginIdFindForm() {
        this.findFormLoaded.workSupervisor = true;
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this);
    }

    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        if (this.findFormLoaded.workSupervisor) {
            this.apqRecord.workSupervisor = rows[0].loginId;
            this.findFormLoaded.workSupervisor = false;
        } else if (this.findFormLoaded.owner) {
            this.apqRecord.owner = rows[0].loginId;
            this.findFormLoaded.owner = false;
            this.isOwnerValid = true;
        }
        this.dataModified();
    }

    loadPartNumberDetails(partNumber) {
        if (partNumber) {
            let params = {
                "partNumber":   partNumber,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getItemMaster(params).then(data => {
                if (data.data.itemMaster) {
                    this.partInfoFromItemMaster(data.data.itemMaster);
                }
            });
        }
    }

    openSupplierFindForm() {
        this.findFormLoaded.supplier = true;
        setTimeout(() => {
            angular.element('#supplierQuery').modal('show');
            openSupplierFindForm(this);
        }, 0);
    }

    supplierFindFormGridClickOK(supplierRowData) {
        if (this.apqRecord) {
            this.apqRecord.apqSupplier = supplierRowData.supplierNumber;
            this.apqRecord.siteCode = supplierRowData.siteCode;
            this.focusId = "apqSupplier";
            this.doFocus();
            this.dataModified();
        }
    }

    lookupPartNumber () {
        if (this.apqRecord && this.apqRecord.apqPn) {
            let params = {
                "partNumber":   this.apqRecord.apqPn,
                "businessUnit": this.userData.businessUnit
            };
            this.caIdentificationService.getItemMaster(params).then(data => {
                if (data.itemMaster) {
                    this.partInfoFromItemMaster(data.itemMaster);
                }
                this.dataModified();
            });
        } else {
            this.partInfoFromItemMaster({});
        }
    }

    drilldownSupervisor() {
        if (this.apqRecord) {
            this.viewInfoDrilldown(this.apqRecord.workSupervisor, this.vari[0].WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }
    }

    drilldownBuyer() {
        this.viewInfoDrilldown(this.apqRecord.apqBuyer, this.vari[0].PART_BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
    }

    drilldownPlanner() {
        this.viewInfoDrilldown(this.apqRecord.planner, this.vari[0].PART_PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
    }

    supplierDrillDownOpen() {
        this.showInfoDrilldownFrom(this.apqRecord.apqSupplier, this.vari[0].SUPPLIER, this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER, this.apqRecord.siteCode);
    }

    partNumberDrillDownOpen() {
        this.viewInfoDrilldown(this.apqRecord.apqPn, this.vari[0].PART_NUMBER, this.enums.INFO_DRILLDOWN_TYPE.PARTNUMBER);
    }

    ownerDrillDownOpen() {
        this.viewInfoDrilldown(this.apqRecord.owner, this.vari[0].OWNER, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    //Author
    drilldownApqInspector() {
        this.findFormLoaded.infoDrillDown = true;
        this.viewInfoDrilldown(this.apqRecord.apqInspector, this.vari[0].AUTHOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    drilldownWhoModified() {
        this.findFormLoaded.infoDrillDown = true;
        this.viewInfoDrilldown(this.apqRecord.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    showInfoDrilldownFrom(fieldData, caption, type, fieldData2) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue":  fieldData,
                "drilldownValue2": fieldData2,
                "businessUnit":    this.userData.businessUnit,
                "drilldownType":   type
            };
            this.findFormLoaded.infoDrillDown = true;
            this.timeout(() => {
                showInfoDrilldown(this, caption, params);
            }, 0);
        }
    }
}

export default ApqIdentificationController;
