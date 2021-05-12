// LINT_TAG 1C9C55FEDCBD294A934997DBB9160BDFBE99D1860FE9D13B1D12CA3A93D5CE5E
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import GridController from '../../grid/grid.controller';
import * as dx from 'DevExpress/dist/js/dx.all';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../grid/grid.controller';
import { openAlternatePartFindForm } from '../../common/alternatePartFindForm/alternatePartFindForm.controller';
import { openComplaintFindForm } from '../../common/complaintFindForm/complaintFindForm.controller';
import { openContractFindForm } from '../../common/contractFindForm/contractFindForm.controller';
import { openCorrectiveActionFindForm } from '../../common/correctiveActionFindForm/correctiveActionFindForm.controller';
import { openCustomerFindForm } from '../../common/customerFindForm/customerFindForm.controller';
import { openNonconformanceFindForm } from '../../common/nonconformanceFindForm/nonconformanceFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openPoNumberFindForm } from '../../common/poNumberFindForm/poNumberFindForm.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import { openProductGroupFindForm } from '../../common/productGroupFindForm/productGroupFindForm.controller';
import { openProductSubGroupFindForm } from '../../common/productSubGroupFindForm/productSubGroupFindForm.controller';
import { openProgramFindForm } from '../../common/programFindForm/programFindForm.controller';
import { openProjectFindForm } from '../../common/projectFindForm/projectFindForm.controller';
import { openFactoryFindForm } from '../../common/factoryFindForm/factoryFindForm.controller';
import { openLocationFindForm } from '../../common/locationFindForm/locationFindForm.controller';
import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';
import { openWorkCenterFindForm } from '../../common/workCenterFind/workCenterFind.controller';
import { openAuditFindForm } from '../../common/auditFindForm/auditFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { showInfoDrilldown } from '../../common/infoDrilldownForm/infoDrilldownForm.controller';
import RiskManagementController from '../riskManagement.controller';

class RskIdentificationController extends RiskManagementController {
    constructor(rskIdentificationService, dataService, $state, riskmanagementdomain, $stateParams, $q, $scope, $location, $timeout, rskTypeDomain, messageDialogBoxService, $compile, nonconformancedomain, complainthandlingdomain, notificationService ) {
        super('rskIdentification', dataService, riskmanagementdomain, rskIdentificationService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService, $compile, notificationService );
        this.stateName = $state.current.name;
        this.state = $state;
        this.stateParams = $stateParams;
        this.location = $location;
        this.rskIdentificationService = rskIdentificationService;
        this.messageDialogBoxService = messageDialogBoxService;
        if (this.stateParams && this.stateParams.amIdentificationParams) {
            this.domain.setAmIdentificationParams(this.stateParams.amIdentificationParams);
        }
        this.complainthandlingdomain = complainthandlingdomain;
        this.nonconformancedomain = nonconformancedomain;
        this.associatedNcLetterListGridContainer = 'associatedNcLetterListGridContainer';
        this.associatedNcLetterListConfigGenericName = 'ncletterlist';
        this.associatedNcLetterListGridData = [];
        //if redirected from a ca-link
        let url = new URL(window.location.href);
        if (url && url.searchParams && url.searchParams.get("rsksn"))  {
            let rsksn = url.searchParams.get("rsksn");
            if (rsksn) {
                this.rsksn = rsksn;
            }
        } else {
            this.rsksn = $stateParams.rsksn;
            if ($stateParams && $stateParams.rskReturnStateCasn) {
                this.domain.rskReturnStateCasn = $stateParams.rskReturnStateCasn;
            }
        }
        this.domain.sName = $state.current.name;

        this.domain.rskReturnState = this.domain.rskReturnState ? this.domain.rskReturnState : $stateParams.rskReturnState;
        this.isFromCaUIConfig = false;
        this.continueWithoutSaving = false;
        this.isPoValid = true;
        this.parentScope = $scope.$parent.$parent.vm;
        this.rskData = {};
        this.rskRecord = {};
        this.supportedModules = [ { "modLinkFrom": 'AM' },
            { "modLinkFrom": 'CA' },
            { "modLinkFrom": 'CH' },
            { "modLinkFrom": 'NC' },
            { "modLinkFrom": 'FME' }
        ];
        this.rskLinkedDocumentGridContainer = this.enums.CA_LINKED_DOCUMENT_GRID_CONTAINER;
        this.rskLinkedDocumentGridGenericName = this.enums.CA_LINKED_DOCUMENT_GRID_GENERIC_NAME;
        this.rskLinkedDocumentGridConfig = null;
        this.rskLinkedDocumentGridData = [];
        this.setIsStatusViewOnly(false);
        this.rsknEditThisStatus = false;
        this.savedDataWarningMsgs = [];
        this.userAcceptedAllWarnings = false;
        this.userAcceptedClientWarnings = false;
        this.domain.setProcessEnabled(false); // cannot process from the Identifcation tab, discrepancy validations don't run if we do

        //child Scope
        this.identScope = $scope;
        this.isOwnerValid = true;

        if (this.$state.current.name.includes('catypeuiconfig')) {
            this.isFromCaUIConfig = true;
            this.domain.clear();
            this.rsksn = null;
            this.rskTypeDomain = rskTypeDomain;
            this.domain.setRskType(this.rskTypeDomain.currentSelectedRecord);
            this.rskType = this.domain.getRskType();

            $scope.$on('CANCEL_CA_TYPE_CHANGES', () => {
                this.$state.go(this.stateName, {}, { "reload": this.stateName });
            });

            $scope.$on('CA_TYPE_RECORD_CHANGED_CHILD', () => {
                this.$state.go( this.stateName, {}, { "reload": this.stateName } );
            });
        }

        if (this.stateParams.isCreateFromOtherMod) {
            this.handleIncomingDataFromOtherModule();
        }

        $scope.$on('tip:logout', () => {
            $log.info("rskIdent tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.defaultContacts = [];

        let self = this;
        $scope.$on('CA_RECORD_CHANGED', function () {
            self.continueWithoutSaving = true;
            self.$state.go(self.stateName, {}, { "reload": self.stateName });
        });

        $scope.$on('CA_RECORD_SAVE', function () {
            self.saveData();
        });

        $scope.$on('SAVE_CONFIGURATION', function () {
            self.saveConfiguration();
        });

        $scope.$on('CA_RECORD_CREATE', function () {
            self.lookUp = {};
            self.rskRecord = {};
            self.domain.setIsCaCreating(true);
            self.rskData = self.domain.getRskData();
            self.rskPwadmin = self.domain.getRskPwadmin() ? self.domain.getRskPwadmin() : self.rskData.rskPwadmin;
            self.rskType = self.rskData.rskTypes ? self.rskData.rskTypes : self.domain.getRskType();
            self.initUISortingOptions();
            self.loadCAIdentificationData();
            self.showCaLinkedDocuments();
            //self.$state.go( 'app.riskmanagement.rskidentification', {}, { "reload": true } );
        });

        setTimeout(() => {

        }, 0);

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("CAIdentificationParentId", displayAdminPane);

        this.activate();
        this.$compile = $compile;
    }

    activate() {
        super.activate();
        this.userData = this.dataService.getUser().getUserData();
        this.loadDataBasedOnPreviousState();
        this.lookUp = {};
        this.rskRecord = {};
        if (this.rsksn) {
            let params = {
                "rsksn":         this.rsksn,
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "isCaViewOnly": true,
            };
            this.rskIdentificationService.getRskData(params)
                .then(data => {
                    if (data.message && data.messageType === 'ERROR') {
                        this.$state.go('error', { "data": data.message });
                    } else {
                        if (data) {
                            // this.domain.setDomainData( data );
                            super.updateDomainData(data, this.parentScope);
                            this.rskData = data;
                            this.rskRecord = this.rskData.rskResults;
                            // super.setHeaderInfo( this.rskRecord, this.parentScope );

                            // this.domain.setRskGridList( [] );
                            this.domain.currentCaRecordIndex = 0;
                            this.domain.setRskRecord(this.rskRecord);
                            // this.domain.currentGridResults = [];

                            this.rskPwadmin = this.domain.getRskPwadmin() ? this.domain.getRskPwadmin() : this.rskData.rskPwadmin;
                            this.rskType = this.rskData.rskTypes ? this.rskData.rskTypes : this.domain.getRskType();
                            this.initUISortingOptions();
                            this.loadCAIdentificationData();
                            this.showCaLinkedDocuments();
                        }
                    }
                });
        } else {
            this.rskData = this.domain.getRskData();
            this.rskRecord = this.rskData.rskResults;
            this.rskPwadmin = this.domain.getRskPwadmin() ? this.domain.getRskPwadmin() : this.rskData.rskPwadmin;
            this.rskType = this.rskData.rskTypes ? this.rskData.rskTypes : this.domain.getRskType();
            if (this.stateParams.isCreateFromOtherMod) {
                this.assignDatafromOtherModToCa();
            }
            super.setHeaderInfo(this.rskRecord, this.parentScope);
            this.initUISortingOptions();
            this.loadCAIdentificationData();
            this.showCaLinkedDocuments();
        }
    }

    loadDataBasedOnPreviousState() {
        if (this.state.previousState.name == "app.auditprocess.auditresult" && !this.stateParams.rsksn) {    //Do not go inside if we have rsksn already
            console.log("Generated Ca Info:", this.stateParams);
            super.updateDomainData(this.stateParams.rskParams, this.parentScope);
            this.insertAssociateDocRec("AM", this.stateParams.rskParams.rskResults.modLinkSn);
            this.domain.isCAFromAM = true;
        } else if (this.state.previousState.name.includes('app.statisticalprocesscontrol') && this.stateParams.rskParams) {
            this.domain.setRskReturnState(this.stateParams.rskReturnState);
            super.updateDomainData(this.stateParams.rskParams, this.parentScope);
        } else if (this.state.previousState.name.includes('app.nonconformance') && this.stateParams.rskParams) {
            this.domain.setRskReturnState(this.stateParams.rskReturnState);
            super.updateDomainData(this.stateParams.rskParams, this.parentScope);
        }
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        let self = this;
        this.sortableOptionsAdminDrawer = {
            "connectWith": '#CAIdentificationParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.adminDrawerView.map(function (i) {
                    return i.id;
                }).join(', ');
                self.updateCaType(self);
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                super.checkValidationType(this.adminDrawerView, this.receiving, this.updateCaType, this);
            }
        };
        this.sortableOptionsCriticalView = {
            "connectWith": '#CAIdentificationParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.criticalView.map(function (i) {
                    return i.id;
                }).join(', ');
                self.updateCaType(self);
            }
        };
        this.sortableOptionsQuantityView = {
            "connectWith": '#CAIdentificationParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.quantityView.map(function (i) {
                    return i.id;
                }).join(', ');
                self.updateCaType(self);
            }
        };
        this.sortableOptionsStandardView = {
            "connectWith": '#CAIdentificationParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.standardView.map(function (i) {
                    return i.id;
                }).join(', ');
                self.updateCaType(self);
            }
        };
        this.sortableOptionsPartView = {
            "connectWith": '#CAIdentificationParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.partView.map(function (i) {
                    return i.id;
                }).join(', ');
                self.updateCaType(self);
            }
        };
        this.sortableOptionsPopupView = {
            "connectWith": '#CAIdentificationParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.popupView.map(function (i) {
                    return i.id;
                }).join(', ');
                self.updateCaType(self);
            }
        };

        //Disable drag and drop when accessType is 'N' or 'V'
        if ( !this.userData.isWebAdmin  || !this.isFromCaUIConfig || this.isViewOnlyUIConfig()) {
            this.sortableOptionsAdminDrawer = {
                "disabled": true
            };
            this.sortableOptionsCriticalView = {
                "disabled": true
            };
            this.sortableOptionsQuantityView = {
                "disabled": true
            };
            this.sortableOptionsStandardView = {
                "disabled": true
            };
            this.sortableOptionsPartView = {
                "disabled": true
            };
            this.sortableOptionsPopupView = {
                "disabled": true
            };
        }
    }

    assignViewDataSources(criticalView, quantityView, standardView, partView, adminDrawerView, popupView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(standardView);
        this.assignUILayoutDataSources(quantityView);
        this.assignUILayoutDataSources(partView);
        this.assignUILayoutDataSources(adminDrawerView);
        this.assignUILayoutDataSources(popupView);
    }

    dataModified() {
        this.userAcceptedAllWarnings = false;
        this.userAcceptedClientWarnings = false;
        this.domain.setIsCaUpdating(true);
        //Lock the record
        if (this.domain.lockedSn != this.rskRecord.rsksn) {
            super.lockCa(this.rskRecord.rsksn);
        }
    }

    defaultUiFields() {
        this.adminDrawerView = [

        ];
        this.popupView = [];
        this.criticalView = [
            {
                "id":                      "rskSummary",
                "elementType":             "textareaForTextSummary",
                "displayLabelID":          "CA_SUMMARY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "maxlength":               '255',
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskSummary",
                "ngChangeEventName":       "dataModified",
                "zoomMemoEventName":       "openZoomMemoForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isSummaryElement":        true,
                "helpdoc_key":             "SUMMARY"
            },
            {
                "id":                      "rskPo",
                "elementType":             "searchableinput",
                "displayLabelID":          "PO_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskPo",
                "ngBlurEventName":         "lookUpPO",
                "ngChangeEventName":       "updateReleaseNum",
                "ngClickEventName":        "insertPoNumber",
                "maxlength":               20,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "PO_NUMBER"
            },
            {
                "id":                      "rskLn",
                "elementType":             "number",
                "displayLabelID":          "PO_LINE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskLn",
                "ngBlurEventName":         "lookUpPO",
                "ngChangeEventName":       "dataModified",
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
                "displayLabelID":          "RELEASE_NUM",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "releaseNum",
                "ngBlurEventName":         "lookUpPO",
                "ngChangeEventName":       "dataModified",
                "minimum":                 0,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RELEASE_NUMBER"
            },
            {
                "id":                      "mfgPartNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "MFG_PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "mfgPartNumber",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openMfgPartFindForm",
                "maxlength":               50,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "MFG_PART_NUMBER"
            },
            {
                "id":                      "rskDateCreat",
                "elementType":             "date",
                "displayLabelID":          "DATE_CREATED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskDateCreat",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_CREATED"
            },
            {
                "id":                      "rskSupPn",
                "elementType":             "searchableinput",
                "displayLabelID":          "SUPPLIER_PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskSupPn",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openSupPartFindForm",
                "maxlength":               50,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SUPPLIER_PART_NUMBER"
            },
            {
                "id":                      "rskSupplier",
                "elementType":             this.userData.restrictSupplier ? "dropdown" : "searchableinput",
                "displayLabelID":          "SUPPLIER",
                "isVisible":               true,
                "isRequired":              true,
                "isReadOnly":              false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskSupplier",
                "dropdownselection":       "supplierList",
                "ngChangeEventName":       "onSupplierChange",
                "ngClickEventName":        "openCaSupplierFindForm",
                "maxlength":               30,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "isDrilldown":             true,
                "drilldownClickEventName": "supplierDrillDownOpen",
                "helpdoc_key":             "SUPPLIER"
            },
            {
                "id":                      "siteCode",
                "elementType":             "dropdown",
                "displayLabelID":          "SITE_CODE",
                "isVisible":               true,
                "isRequired":              true,
                "isReadOnly":              false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "siteCode",
                "dropdownselection":       "siteCodeList",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SITE_CODE"
            },
            {
                "id":                      "rskLocation",
                "elementType":             this.userData.restrictSupplier ? "dropdown" : "searchableinput",
                "displayLabelID":          "LOCATION_CODE",
                "isVisible":               true,
                "isRequired":              true,
                "isReadOnly":              false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskLocation",
                "dropdownselection":       "locationCodeList",
                "ngClickEventName":        "openLocationFindForm",
                "ngChangeEventName":       "dataModified",
                "maxlength":               20,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false, // true,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "LOCATION_CODE"
            },
            {
                "id":                      "workSupervisor",
                "elementType":             "searchableinput",
                "displayLabelID":          "WORK_SUPERVISOR",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "workSupervisor",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openLoginIdFindForm",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownSupervisor",
                "maxlength":               8,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "WORK_SUPERVISOR"
            },
            {
                "id":                      "workCenter",
                "elementType":             "searchableinput",
                "displayLabelID":          "WORK_CENTER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "workCenter",
                "ngChangeEventName":       "changeWorkCenter",
                "ngClickEventName":        "openWorkCenterFindForm",
                "maxlength":               30,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false, // true,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "WORK_CENTER"
            },
            {
                "id":                "workCenterDesc",
                "elementType":       "input",
                "displayLabelID":    "WORK_CENTER_DESCRIPTION",
                "isVisible":         true,
                "drawRedBorder":     false,
                "isReadOnly":        true,
                "dataSourceName":    "rskRecord",
                "bindValue":         "workCenterDesc",
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "WORK_CENTER"
            },
            {
                "id":                      "workOrder",
                "elementType":             "searchableinputwithaddbutton",
                "displayLabelID":          "WORK_ORDER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "workOrder",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openWorkOrderFindForm",
                "ngBlurEventName":         "getWorkOrder",
                "maxlength":               50,
                "isAddButtonEnable":       false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "WORK_ORDER"
            },
        ];
        this.quantityView = [
            {
                "id":                      "rskLotQty",
                "elementType":             "number",
                "displayLabelID":          "LOT_QTY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskLotQty",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "LOT_QUANTITY"
            },
            {
                "id":                      "rskQtyInsp",
                "elementType":             "number",
                "displayLabelID":          "INSPECTED_QTY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskQtyInsp",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "INSPECTION_QUANTITY"
            },
            {
                "id":                      "rskQtyNc",
                "elementType":             "number",
                "displayLabelID":          "NONCONFORMING_QTY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskQtyNc",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "QUANTITY_NONCONFORMING"
            }
        ];
        this.partView = [ {
            "id":                      "rskPn",
            "elementType":             "searchableinput",
            "displayLabelID":          "PART_NUMBER",
            "isVisible":               true,
            "isReadOnly":              true,
            "isRequired":              false,
            "drawRedBorder":           false,
            "dataSourceName":          "rskRecord",
            "bindValue":               "rskPn",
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
            "drilldownClickEventName": "partNumberDrillDownOpen",
            "helpdoc_key":             "PART_NUMBER"
        },
        {
            "id":                      "partDescription",
            "elementType":             "input",
            "displayLabelID":          "PART_DESCRIPTION",
            "isVisible":               true,
            "isReadOnly":              true,
            "isRequired":              false,
            "drawRedBorder":           false,
            "dataSourceName":          "rskRecord",
            "bindValue":               "partDescription",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PART_DESCRIPTION"
        },
        {
            "id":                      "rskPnRev",
            "elementType":             "input",
            "displayLabelID":          "PART_REVISION",
            "isVisible":               true,
            "isReadOnly":              true,
            "isRequired":              false,
            "drawRedBorder":           false,
            "dataSourceName":          "rskRecord",
            "bindValue":               "rskPnRev",
            "maxlength":               20,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PART_REVISION"
        },
        {
            "id":                      "rskCommodity",
            "elementType":             "input",
            "displayLabelID":          "COMMODITY_CODE",
            "isVisible":               true,
            "isReadOnly":              true,
            "isRequired":              false,
            "drawRedBorder":           false,
            "dataSourceName":          "rskRecord",
            "bindValue":               "rskCommodity",
            "maxlength":               81,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "COMMODITY_CODE"
        },
        {
            "id":                      "rskModelNumber",
            "elementType":             "input",
            "displayLabelID":          "CA_MODEL_NUMBER",
            "isVisible":               true,
            "isReadOnly":              true,
            "isRequired":              false,
            "drawRedBorder":           false,
            "dataSourceName":          "rskRecord",
            "bindValue":               "rskModelNumber",
            "maxlength":               50,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "MODEL_NUMBER"
        },
        {
            "id":                      "rskPartCriticality",
            "elementType":             "dropdown",
            "displayLabelID":          "PART_CRITICALITY",
            "isVisible":               true,
            "isReadOnly":              true,
            "isRequired":              false,
            "drawRedBorder":           false,
            "dataSourceName":          "rskRecord",
            "dropdownselection":       "partCriticalityList",
            "bindValue":               "rskPartCriticality",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PART_CRITICALITY"
        },
        {
            "id":                      "mslLevel",
            "elementType":             "input",
            "displayLabelID":          "MOISTURE_SENSITIVITY",
            "isVisible":               true,
            "isReadOnly":              true,
            "isRequired":              false,
            "drawRedBorder":           false,
            "dataSourceName":          "rskRecord",
            "bindValue":               "mslLevel",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "MOISTURE_SENSITIVITY_LVL"
        },
        {
            "id":                      "productGroup",
            "elementType":             "searchableinput",
            "displayLabelID":          "PRODUCT_GROUP",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "rskRecord",
            "bindValue":               "productGroup",
            "ngChangeEventName":       "dataModified",
            "ngClickEventName":        "openProductGroupFindForm",
            "maxlength":               16,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PRODUCT_GROUP"
        },
        {
            "id":                      "productSubgroup",
            "elementType":             "searchableinput",
            "displayLabelID":          "PRODUCT_SUB_GROUP",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "rskRecord",
            "bindValue":               "productSubgroup",
            "ngChangeEventName":       "dataModified",
            "ngClickEventName":        "openProductSubGroupFindForm",
            "maxlength":               10,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PRODUCT_SUB_GROUP"
        },
        {
            "id":                      "rskEndItemSn",
            "elementType":             "input",
            "displayLabelID":          "END_ITEM_SN",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "rskRecord",
            "bindValue":               "rskEndItemSn",
            "ngChangeEventName":       "dataModified",
            "maxlength":               40,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "ENDING_SERIAL_NUMBER"
        },
        {
            "id":                      "partStdCost",
            "elementType":             "number",
            "displayLabelID":          "PART_STANDARD_COST",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "rskRecord",
            "bindValue":               "partStdCost",
            "ngChangeEventName":       "dataModified",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PART_STANDARD_COST"
        },
        {
            "id":                      "workOrderCost",
            "elementType":             "number",
            "displayLabelID":          "WORK_ORDER_COST",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "rskRecord",
            "bindValue":               "workOrderCost",
            "ngChangeEventName":       "dataModified",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false
        },
        ];
        this.standardView = [
            {
                "id":                      "rskDateReq",
                "elementType":             "date",
                "displayLabelID":          "DATE_RESPONSE_DUE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskDateReq",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_RESPONSE"
            },
            {
                "id":                      "rskContract",
                "elementType":             "searchableinput",
                "displayLabelID":          "CONTRACT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskContract",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openContractFindForm",
                "maxlength":               130,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "CONTRACT"
            },
            {
                "id":                      "rskDrawNum",
                "elementType":             "input",
                "displayLabelID":          "DRAWING_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskDrawNum",
                "ngChangeEventName":       "dataModified",
                "maxlength":               20,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DRAWING_NUMBER"
            },
            {
                "id":                      "planner",
                "elementType":             "input",
                "displayLabelID":          "PLANNER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "planner",
                "ngChangeEventName":       "dataModified",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownPlanner",
                "maxlength":               12,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PLANNER"
            },
            {
                "id":                      "rskBuyer",
                "elementType":             "input",
                "displayLabelID":          "BUYER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskBuyer",
                "ngChangeEventName":       "dataModified",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownBuyer",
                "maxlength":               13,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "BUYER"
            },
            {
                "id":                      "dateResponseReceived",
                "elementType":             "date",
                "displayLabelID":          "DATE_RESPONSE_RECEIVED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "dateResponseReceived",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_RESPONSE_RECEIVED"
            },
            {
                "id":                      "rskInspector",
                "elementType":             "input",
                "displayLabelID":          "AUTHOR",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskInspector",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownCaInspector",
                "ngChangeEventName":       "dataModified",
                "maxlength":               8,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "AUTHOR"
            },
            {
                "id":                      "rskDrawRev",
                "elementType":             "input",
                "displayLabelID":          "DRAWING_REVISION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskDrawRev",
                "ngChangeEventName":       "dataModified",
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DRAWING_REVISION"
            },
            {
                "id":                      "rskExtension",
                "elementType":             "date",
                "displayLabelID":          "DATE_EXTENDED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskExtension",
                "ngBlurEventName":         "extensionDateModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_EXTENSION"
            },
            {
                "id":                      "dateIdentified",
                "elementType":             "date",
                "displayLabelID":          "DATE_IDENTIFIED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "dateIdentified",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_IDENTIFIED"
            },
            {
                "id":                      "modLinkFrom",
                "elementType":             "input",
                "displayLabelID":          "MOD_LINK_FROM",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "modLinkFrom",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "LINKED_MODULE"
            },
            {
                "id":                      "modLinkSn",
                "elementType":             "number",
                "displayLabelID":          "MOD_LINK_SN",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "modLinkSn",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SEQUENCE_NUMBER"
            },
            {
                "id":                      "whoModified",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "whoModified",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownWhoModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":                      "dateModified",
                "elementType":             "date",
                "displayLabelID":          "DATE_REVISED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "dateModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":                      "rskFactoryCode",
                "elementType":             (this.rskData.rskTypes && this.rskData.rskTypes.useCaTypeToFactory == "T") ? "dropdown" : "searchableinput",
                "displayLabelID":          "FACTORY_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskFactoryCode",
                "ngChangeEventName":       "dataModified",
                "dropdownselection":       "factoryList",
                "ngClickEventName":        (this.rskData.rskTypes && this.rskData.rskTypes.useCaTypeToFactory == "T") ? null : "openFactoryFindForm",
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false, // true,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "FACTORY_CODE"
            },
            {
                "id":                      "rskProgramcode",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROGRAM_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskProgramcode",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openProgramFindForm",
                "maxlength":               20,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "PROGRAM_CODE"
            },
            {
                "id":                      "rskProject",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROJECT",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskProject",
                "ngClickEventName":        "projectFindForm",
                "ngChangeEventName":       "dataModified",
                "maxlength":               50,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "PROJECT_NUMBER"
            },
            {
                "id":                      "customerCanumber",
                "elementType":             "input",
                "displayLabelID":          "CUSTOMER_CA_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "customerCanumber",
                "ngChangeEventName":       "dataModified",
                "maxlength":               30,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CUSTOMER_CA_NUMBER"
            },
            {
                "id":                      "customerNumber",
                "elementType":             "searchableinput",
                "displayLabelID":          "CUSTOMER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSourceName":          "rskRecord",
                "bindValue":               "customerNumber",
                "ngClickEventName":        "openCustomerFindForm",
                "ngChangeEventName":       "dataModified",
                "maxlength":               30,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "CUSTOMER"
            },
            {
                "id":                      "customerDueDate",
                "elementType":             "date",
                "displayLabelID":          "CUSTOMER_DUE_DATE",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "customerDueDate",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CUSTOMER_DUE_DATE"
            },
            {
                "id":                      "dateSubmitToCust",
                "elementType":             "date",
                "displayLabelID":          "DATE_SUBMITTED_TO_CUSTOMER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "dateSubmitToCust",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_SUBMITTED_TO_THE_CUSTOMER"
            },
            {
                "id":                      "fracasIdentifier",
                "elementType":             "dropdown",
                "displayLabelID":          "FRACAS_IDENTIFIER",
                "isVisible":               this.rskPwadmin.allowFracasReporting == 'T',
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "fracasIdentifier",
                "dropdownselection":       "fracasIdentifierList",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "FRACAS_IDENTIFIER"
            },
            {
                "id":                      "lotNumber",
                "elementType":             "input",
                "displayLabelID":          "LOT_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "lotNumber",
                "ngChangeEventName":       "dataModified",
                "maxlength":               50,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "LOT_CODE"
            },

            {
                "id":                      "salesOrderNumber",
                "elementType":             "input",
                "displayLabelID":          "SALES_ORDER_NUM",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "salesOrderNumber",
                "ngChangeEventName":       "dataModified",
                "maxlength":               20,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SALES_ORDER_NUMBER"
            },
            {
                "id":                      "salesOrderLineNumber",
                "elementType":             "input",
                "displayLabelID":          "SALES_ORDER_LINE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "salesOrderLineNumber",
                "ngChangeEventName":       "dataModified",
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SALES_ORDER_LINE_ITEM"
            },
            {
                "id":                      "rskPriority",
                "elementType":             "input",
                "displayLabelID":          "PRIORITY_RATING",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskPriority",
                "ngChangeEventName":       "dataModified",
                "maxlength":               30,
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PRIORITY_RATING"
            },
            {
                "id":                      "owner",
                "elementType":             "lowercasesearchableinput",
                "displayLabelID":          "OWNER",
                "isVisible":               true,
                "isReadOnly":              this.isFieldReadOnly("editOwnerWoReverse"),
                "dataSourceName":          "rskRecord",
                "bindValue":               "owner",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openOwnerFindForm",
                "isDrilldown":             true,
                "maxlength":               8,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "drilldownClickEventName": "ownerDrillDownOpen",
                "helpdoc_key":             "OWNER"
            }
        ];
    }

    drilldownCaInspector() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.rskRecord.rskInspector, this.vari[0].AUTHOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    drilldownWhoModified() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.rskRecord.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    loadCAIdentificationData() {
        this.bindDataToScreen();
        // if (this.rskRecord && this.rskRecord.rsksn > 0) {
        //     super.lockCa(this.rskRecord.rsksn);
        // }
    }

    processIdentification(path) {
        this.location.path(path);
    }

    /** bindDataToScreen binds the CA information to the UI: Fields, grids and the CA Objective attachment bar. */
    bindDataToScreen() {
        this.rskRecord = this.rskData.rskResults ? this.rskData.rskResults : this.rskRecord;

        this.populateCodes();
        if (this.domain.getIsCaCreating()) {
            this.rskRecord.rskDateCreat = this.dateToFrmtDate(new Date());
            if (this.userData.restrictCustomer) {
                this.rskRecord.customerNumber = this.userData.restrictCustomer;
            }
        }
        this.loadUILayout();
        if (this.userData.restrictSupplier) {
            this.rskRecord.businessUnit = this.userData.businessUnit;
            this.getDefaultContacts();
        }
    }

    navigateToIdentification(params) {
        this.$state.go('app.auditprocess.auditidentification', params);
    }

    populateCodes(lookUpArrayIsReady) {
        if (this.rskRecord) {
            this.rskRecord.supplierList = [];
            this.rskRecord.siteCodeList = [];
            if (this.userData.suppliers) {
                for (var i = 0; i < this.userData.suppliers.length; i++) {
                    this.rskRecord.supplierList.push(this.userData.suppliers[i]);
                }
                // if(this.rskRecord.supplierList.length == 1 && !this.rskRecord.rskSupplier){
                //     this.rskRecord.rskSupplier = this.rskRecord.supplierList[0];
                // }
                if (lookUpArrayIsReady) {
                    //Auto select the supplier if there is only one to select and then lock the field
                    if (this.rskRecord.supplierList.length == 1 && !this.rskRecord.rskSupplier) {
                        this.rskRecord.rskSupplier = this.rskRecord.supplierList[0];
                        this.lookUpUIElementById.rskSupplier.isReadOnly = true;
                    } else {
                        //Auto select default supplier if there is multiple available in list
                        if (this.rskRecord.supplierList.indexOf(this.userData.restrictSupplier) > -1) {
                            this.rskRecord.ncSupplier = this.userData.restrictSupplier;
                        }
                    }
                }
            }
            this.rskRecord.supplierList.sort();

            this.updateFactoryList();
            this.updateSiteCode();
            this.updateLocationCode();
            this.updatefracasIdentifierList();
            this.updatePartCriticalityList();
        }
    }

    updateFactoryList() {
        this.rskRecord.factoryList = [];
        this.domain.factoryListCache = this.domain.factoryListCache ? this.domain.factoryListCache : {};
        if (this.rskType) {
            let params = {
                "rskType":       this.rskType.type,
                "rskTypeRev":    this.rskType.typeRev,
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit,
            };
            let key = JSON.stringify(params);
            if (this.domain.factoryListCache[key]) {
                this.rskRecord.factoryList = this.domain.factoryListCache[key];
            } else {
                this.rskIdentificationService.getRskFactoryCodes(params)
                    .then(data => {
                        let message = data.message;
                        if (message) {
                            if (message.indexOf("exception") >= 0) {
                                this.warningMessage = message;
                            } else {
                                this.warningMessage = this.vari[0][message];
                            }
                            angular.element('#warningMessCaIdent').modal('show');
                        } else {
                            this.rskRecord.factoryList = data.factoryCodes;
                            this.domain.factoryListCache[key] = data.factoryCodes;
                        }
                    });
            }
        }
    }

    updatefracasIdentifierList() {
        let self = this;
        if (this.rskType.validateFracasIdentifier != 'V') {
            this.rskRecord.fracasIdentifierList = [ "" ];
        } else {
            this.rskRecord.fracasIdentifierList = [];
        }

        if (!super.objectIsEmpty(this.rskData) && this.rskData.gfracasIdentifierList) {
            this.rskData.gfracasIdentifierList.forEach(function (code) {
                self.rskRecord.fracasIdentifierList.push(code.fracasIdentifier);
            });
            self.rskRecord.fracasIdentifierList.sort();
        } else {
            let params = {
                "rStatus":      "A",
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getFracasIdentifierList(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    data.data.fracasIdentifierStringList.forEach(function (code) {
                        self.rskRecord.fracasIdentifierList.push(code);
                    });
                }
            });
        }
    }

    updatePartCriticalityList() {
        let self = this;
        this.rskRecord.partCriticalityList = [ "" ];

        if (!super.objectIsEmpty(this.rskData) && this.rskData.gpartCriticalityList) {
            this.rskData.gpartCriticalityList.forEach(function (code) {
                self.rskRecord.partCriticalityList.push(code.partCriticalityCode);
            });
            self.rskRecord.partCriticalityList.sort();
        }
    }

    updateReleaseNum() {
        if (this.rskRecord && this.rskRecord.rskPo) {
            this.rskRecord.releaseNum = 0;
        } else if (this.rskRecord) {
            this.rskRecord.releaseNum = null;
        }
        this.dataModified();
    }

    onSupplierChange() {
        this.updateSiteCode();
        this.dataModified();
    }

    updateSiteCode(lookUpArrayIsReady) {
        if (this.rskRecord) {
            if (this.userData.restrictSupplier) {
                this.rskRecord.siteCodeList = [];
                let caSupplier = this.rskRecord.rskSupplier;
                for (var i in this.userData.supplierSiteCodeMap[caSupplier]) {
                    this.rskRecord.siteCodeList.push(this.userData.supplierSiteCodeMap[caSupplier][i]);
                }
                if (lookUpArrayIsReady) {
                    //Auto select the supplier if there is only one to select and then lock the field
                    if (this.rskRecord.supplierList.length == 1 && this.rskRecord.siteCodeList.length == 1) {
                        this.rskRecord.siteCode = this.rskRecord.siteCodeList[0];
                        this.lookUpUIElementById.siteCode.isReadOnly = true;
                    } else {
                        //Auto select default site code if there is multiple available in list
                        if (this.userData.businessUnitObj.activateSupplierBySiteCode == 'T') {
                            this.rskRecord.siteCode = this.userData.restrictSupplierSite;
                        }
                    }
                }
                //Clear the sitecode on supplier number change
                if (this.rskRecord.siteCodeList && this.rskRecord.siteCode && this.rskRecord.siteCodeList.indexOf(this.rskRecord.siteCode) < 0) {
                    this.rskRecord.siteCode = "";
                }
            } else {
                this.validateSupplierAndGetSiteCodes();
            }
        }
    }

    updateLocationCode() {
        if ( !this.domain.locationCodeList ) {
            let params = {
                "appliesToCa":  "T",
                "businessUnit": this.userData.businessUnit
            };
            this.rskIdentificationService.getLocationCodes(params).then(data => {
                if (data.message) {
                //
                } else {
                    this.rskRecord.locationCodeList = data.locationCodesStringList;
                    this.domain.locationCodeList = data.locationCodesStringList;
                    this.rskRecord.locationCodeList.sort();
                }
            });
        } else {
            this.rskRecord.locationCodeList = this.domain.locationCodeList;
            this.rskRecord.locationCodeList.sort();
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.rskRecord && this.rskRecord.rskSupplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.rskRecord.rskSupplier
            };
            this.rskIdentificationService.validateSupplier(params).then(data => {
                this.rskRecord.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
                if (this.rskRecord.siteCodeList && this.rskRecord.siteCode && this.rskRecord.siteCodeList.indexOf(this.rskRecord.siteCode) < 0) {
                    this.rskRecord.siteCode = "";
                }
            });
        }
    }

    lookUpPO() {
        this.isPoValid = true;
        if (!this.rskData.rskTypes || !this.rskRecord || this.rskType.poNumberValidate === "O" || this.rskType.poNumberValidate === "D") {
            return this.isPoValid;
        }
        console.log('ngblur');
        let params = {
            // supplierNum: this.rskRecord.rskSupplier,
            "businessUnit": this.userData.businessUnit,
            "poNumber":     this.rskRecord.rskPo,
            "poLine":       this.rskRecord.rskLn,
            "releaseNum":   this.rskRecord.releaseNum
        };
        if (params.poNumber && (params.poLine || params.poLine == 0) && (params.releaseNum || params.releaseNum == 0)) {
            return this.rskIdentificationService.validatePO(params)
                .then(data => {
                    let message = data.message;
                    if (message) {
                        if (message.indexOf("exception") >= 0) {
                            this.warningMessage = message;
                            angular.element('#warningMessCaIdent').modal('show');
                            this.poValidationFailure();
                        } else {
                            if (this.rskType.poNumberValidate === 'L') {
                                this.warningMessage = this.vari[0][message] + " " + this.vari[0].WOULD_YOU_LIKE_TO_CONTINUE;
                                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                                    .then(response => {
                                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                            this.poValidationSuccess();
                                        } else {
                                            this.poValidationFailure();
                                            this.isPoValid = true;
                                        }
                                    });
                            } else {
                                this.warningMessage = this.vari[0][message];
                                angular.element('#warningMessCaIdent').modal('show');
                                this.poValidationFailure();
                            }
                        }
                    } else {
                        this.poValidationSuccess();
                    }
                    return data;
                });
        }
    }

    poValidationFailure() {
        if (!this.userData.restrictSupplier) {
            this.rskRecord.rskSupplier = "";
            this.rskRecord.siteCode = "";
            this.lookUpUIElementById.rskSupplier.isReadOnly = false;
            this.lookUpUIElementById.siteCode.isReadOnly = false;
        }
        this.isPoValid = false;
    }

    poValidationSuccess() {
        this.rskRecord.rskPn = data.partNumber;
        this.rskRecord.mfgPartNumber = data.mfgPartNumber;
        this.rskRecord.rskCommodity = data.commRefNum;
        this.rskRecord.rskPnRev = data.partRevision;
        this.rskRecord.partDescription = data.partDesc;
        this.rskRecord.mslLevel = data.mslLevel;
        this.rskRecord.rskBuyer = data.partBuyer;
        this.rskRecord.rskModelNumber = data.modelNumber;
        this.rskRecord.rskPartCriticality = data.partCriticalityCode;
        this.rskRecord.rskSupplier = data.supplier;
        this.rskRecord.siteCode = data.siteCode;
        this.updateSiteCode();
        // data.siteCode? this.rskRecord.siteCodeList = [data.siteCode] : [];
        this.lookUpUIElementById.rskSupplier.isReadOnly = true;
        this.lookUpUIElementById.siteCode.isReadOnly = true;
        this.isPoValid = true;
    }

    updateViews() {
        $log.info('updateViews');
        super.formatDatesUX(this.rskRecord);
        this.populateCodes(this.lookUpUIElementById);
        if (this.rskRecord) {
            this.rskRecordOrig = angular.copy(this.rskRecord);
        }
        this.loadCustomElementsData();
        setTimeout(() => {
            this.assignViewDataSources(this.criticalView, this.quantityView, this.standardView, this.partView, this.adminDrawerView, this.popupView);
        }, 500);
    }

    saveData(cleanup) {
        if (this.validateRequiredFields()) {
            if (this.isPoValid) {
                this.rskRecord.businessUnit = this.rskRecord.businessUnit ? this.rskRecord.businessUnit : this.userData.businessUnit;
                this.rskRecord.rskType = this.rskRecord.rskType ? this.rskRecord.rskType : this.rskData.rskTypes.type;
                this.rskRecord.typeRev = this.rskRecord.typeRev ? this.rskRecord.typeRev : this.rskData.rskTypes.typeRev;
                let coRecordParams = angular.copy(this.rskRecord);
                coRecordParams.correct = angular.copy(this.rskRecord);

                var siteCodeList = angular.copy(this.rskRecord.siteCodeList);
                var locationCodeList = this.rskRecord.locationCodeList;
                super.formatDatesDB(coRecordParams);
                super.formatDatesDB(coRecordParams.correct);

                coRecordParams.loginId = this.userData.loginId;
                coRecordParams.isCaCreating = (coRecordParams.correct && coRecordParams.correct.rsksn) ? false : true;
                coRecordParams.isCaUpdating = coRecordParams.isCaCreating ? false : true;
                coRecordParams.userAcceptedAllWarnings = this.userAcceptedAllWarnings;
                coRecordParams.businessUnit = this.userData.businessUnit;
                coRecordParams.dateExtendedComments = this.dateExtendedComments ? this.dateExtendedComments : "";
                coRecordParams.modLinkNum = this.rskRecord.modLinkNum;
                coRecordParams.initialLinkedDocuments = this.rskLinkedDocumentGridData;
                if (cleanup) {
                    if (!coRecordParams.isCaCreating) {
                        super.saveAndCleanup(coRecordParams, cleanup);
                    }
                } else {
                    this.rskIdentificationService.saveCaIdentification(coRecordParams)
                        .then(data => {
                            $log.info('Received: ', data);
                            let message = data.message;
                            if (message) {
                                this.handleValidationErrors(message);
                                // if ( message.indexOf( "exception" ) >= 0 ) {
                                //     this.warningMessage = message;
                                // } else {
                                //     this.warningMessage = this.vari[0][message];
                                // }
                                // angular.element( '#warningMessCaIdent' ).modal( 'show' );
                            } else {
                                // if (this.state.previousState.name == "app.auditprocess.auditresult" || this.domain.isCAFromAM) {
                                //     this.domain.isCAFromAM = false;
                                //     this.domain.setIsCaCreating(false);
                                //     this.domain.setIsCaUpdating(false);
                                //     this.$state.go('app.auditprocess.auditresult', this.stateParams);
                                // }

                                this.domain.setIsCaCreating(false);
                                this.domain.setIsCaUpdating(false);
                                if (this.rskRecord.rsksn && (this.state.previousState.name != "app.auditprocess.auditresult" && !this.domain.isCAFromAM)) {
                                    this.rskRecord = this.rskData.rskResults = angular.copy(data.rskRecord);
                                    super.setHeaderInfo(this.rskRecord, this.parentScope);
                                    this.rskRecord.siteCodeList = angular.copy(siteCodeList);
                                    this.rskRecord.locationCodeList = locationCodeList;
                                    this.rskData.rskProcessCodes = data.rskProcessCodes;
                                    this.rskData.rskDefectLocation = data.rskDefectLocation;
                                    this.rskData.rskCode = data.rskCode;
                                    this.rskData.rskCauseCodes = data.rskCauseCodes;
                                    this.rskData.riskAssessmentLevels = data.riskAssessmentLevels;
                                    this.rskData.subtierSuppliers = data.subtierSuppliers;
                                    this.rskData.rskCategories = data.rskCategories;
                                    this.domain.setRskRecord(this.rskRecord);
                                    this.domain.setSelectedListRow(this.rskRecord);
                                    this.domain.rskData.rskResults = this.rskRecord;
                                    // this.eraseRedBorders();
                                    // this.saveCustomElementsData();
                                    let dataSegmentSaved = this.saveCustomElementsData();
                                    this.saveCustomDataFromOtherModule = false;
                                    dataSegmentSaved.then(() => {
                                        this.updateViews();
                                    });
                                } else {
                                    this.rskRecord = this.rskData.rskResults = angular.copy(data.rskRecord);
                                    super.setHeaderInfo(this.rskRecord, this.parentScope);
                                    this.rskRecord.siteCodeList = siteCodeList;
                                    this.rskRecord.locationCodeList = locationCodeList;
                                    this.rskData.rskProcessCodes = data.rskProcessCodes;
                                    this.rskData.rskDefectLocation = data.rskDefectLocation;
                                    this.rskData.rskCode = data.rskCode;
                                    this.rskData.rskCauseCodes = data.rskCauseCodes;
                                    this.rskData.riskAssessmentLevels = data.riskAssessmentLevels;
                                    this.rskData.subtierSuppliers = data.subtierSuppliers;
                                    this.rskData.rskCategories = data.rskCategories;
                                    // this.eraseRedBorders();
                                    // this.saveCustomElementsData();
                                    let dataSegmentSaved = this.saveCustomElementsData();
                                    this.saveCustomDataFromOtherModule = false;
                                    dataSegmentSaved.then(() => {
                                        this.updateViews();
                                        this.setIsStatusViewOnly(false);

                                        let CaList = this.domain.getCurrentGridResults();
                                        CaList.push(this.rskRecord);
                                        this.domain.setCurrentGridResults(CaList);
                                        this.domain.allSelectedListRows = [ this.rskRecord ];
                                        this.domain.currentCaRecordIndex = (this.domain.getCurrentGridResults().length - 1);
                                        this.domain.setRskRecord(this.rskRecord);
                                        this.domain.setSelectedListRow(this.rskRecord);
                                        // this.rskLinkedDocumentGridData = data.rskLinkedDocuments;
                                    });
                                }
                                if (this.domain.getRskRecord() && this.domain.getRskRecord().rsksn && !this.domain.lockedByOther) {
                                    this.unlockCa(this.domain.getRskRecord().rsksn);
                                }
                                if (coRecordParams.isCaCreating || this.state.previousState.name == "app.auditprocess.auditresult" || this.domain.isCAFromAM || this.goingToStateWithoutSaving == "app.riskmanagement.rskdiscrepancy") {
                                    this.domain.isCAFromAM = false;
                                    if (this.stateParams.isCreateFromOtherMod) {
                                        this.handleCreatedCaRecordFromNC(this.rskRecord);
                                    } else {
                                        if (this.objectIsEmpty(this.userData.menuAccessMap.CAtsDiscrepancy336) || this.userData.menuAccessMap.CAtsDiscrepancy336 == 'N') {
                                            this.$state.go( this.$state.current.name, {}, { "reload": this.$state.current.name } );
                                        } else {
                                            this.$state.go('app.riskmanagement.rskdiscrepancy');
                                        }
                                    }
                                }

                                // if (this.rskRecord && this.rskRecord.rsksn) {
                                //     this.unlockCa(this.rskRecord.rsksn);
                                // }
                                // this.drawRedBorders();
                            }
                        });
                }
            } else if (this.rskType.poNumberValidate != 'L') {
                this.warningMessage = this.vari[0].PART_NOT_FOUND;
                angular.element('#warningMessCaIdent').modal('show');
            }
        }
        //  else {
        //     this.drawRedBorders();
        // }
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.setIsStatusViewOnly(true);
        setTimeout(() =>{
            // $('#caSummary').attr('contenteditable', false);
            if (this.customDataDivArray) {
                this.customDataDivArray.map(e =>{
                    $("#" + e).attr('contenteditable', false);
                });
            }
        });
        let combinedArrayOfAllSection = [ this.criticalView, this.quantityView, this.standardView, this.partView, this.adminDrawerView, this.popupView ];
        super.setScreenViewOnly(combinedArrayOfAllSection);
        if (this.rskData.message) {
            this.warningMessage = this.rskData.message;
            angular.element('#warningMessCaIdent').modal('show');
        }
    }

    setIsStatusViewOnly(disabled) {
        this.isStatusViewOnly = disabled;
    }

    getIsStatusViewOnly() {
        return this.isStatusViewOnly || super.objectIsEmpty(this.rskRecord);
    }

    applyMenuItemAccess() {
        this.domain.userHasEditAccess = false;
        if (this.isFromCaUIConfig == false) {
            if (super.getUserCanViewPage(this, this.userData.menuAccessMap.CAtsDiscrepancy336) || this.rskRecord.rskStatus != "NEW") {
                if (super.getUserHasEditAccess(this, this.userData.menuAccessMap.CAtsDiscrepancy336)) {
                    this.setIsStatusViewOnly(false);
                    this.domain.userHasEditAccess = true;
                } else {
                    this.setScreenViewOnly();
                }
            } else {
                this.setScreenViewOnly();
                // this.warningMessage = this.vari[0].NOT_AUTHORIZED_CA_NEW;
                // this.$state.go('error', { "data": this.warningMessage });
            }
        } else {
            this.domain.userHasEditAccess = !this.rskTypeDomain.isScreenReadOnly;
        }
    }

    isElementValid(element) {
        $log.info("isElementValid");
        if (element.isRequired &&
            ((element.isCustomElement && this.isNullOrEmpty(this.customElementData[element.bindValue])) ||
                (!element.isCustomElement && element.elementType !== 'number' && this.isNullOrEmpty(this.rskRecord[element.id])) ||
                (
                    !element.isCustomElement && element.elementType == 'number' &&
                    (
                        ((element.minimum == null || element.minimum == undefined) && (this.rskRecord[element.bindValue] <= 0 || this.isNullOrEmpty(this.rskRecord[element.bindValue]))) ||
                        (typeof element.minimum === 'number' && this.rskRecord[element.bindValue] < element.minimum)
                    )))) {
            this.lookUpUIElementById[element.id].drawRedBorder = true;
            this.validData = false;
            if (this.focusId == "") {
                if (element.elementType == 'number') {
                    this.warningMessage = this.vari[0].ENTER_VALID_QUANTITY;
                } else {
                    this.warningMessage = this.vari[0].ENTER_VALID_VARIABLE;
                }
                if (element.isCustomElement) {
                    this.warningMessage = this.warningMessage.replace("%1%", element.label);
                } else {
                    if (element.id == 'customerDueDate') {
                        this.warningMessage = this.getVariMessage("CUSTOMER_DUE_DATE_IS_REQUIRED");
                    } else if (element.id == 'dateSubmitToCust') {
                        this.warningMessage = this.getVariMessage("DATE_SUBMITTED_TO_CUSTOMER_IS_REQUIRED");
                    } else {
                        this.warningMessage = this.warningMessage.replace("%1%", this.vari[0][element.displayLabelID]);
                    }
                }
                this.focusId = element.id;
            }
        } else {
            this.lookUpUIElementById[element.id].drawRedBorder = false;
        }
    }

    validateRequiredFields() {
        this.validData = true;
        this.focusId = "";
        let self = this;
        this.warningMessage = '';
        this.savedDataWarningMsgs = [];

        self.criticalView.forEach(function (element) {
            self.isElementValid(element);
        });

        self.quantityView.forEach(function (element) {
            self.isElementValid(element);
        });

        self.partView.forEach(function (element) {
            self.isElementValid(element);
        });

        self.standardView.forEach(function (element) {
            self.isElementValid(element);
        });

        self.popupView.forEach(function (element) {
            self.isElementValid(element);
        });

        if (!this.validData) {
            angular.element('#warningMessCaIdent').modal('show');
            return false;
        }

        if (this.rskRecord.rskExtension && this.rskRecord.rskDateReq && this.rskRecord.rskExtension.getTime() < this.rskRecord.rskDateReq.getTime()) {
            this.warningMessage = this.vari[0].DATE_RESPONSE_DUE_MUST_BE_LESS_THAN_OR_EQUAL_TO_DATE_EXTENDED;
            angular.element('#warningMessCaIdent').modal('show');
            this.focusId = "rskExtension";
            this.validData = false;
            return false;
        }

        // 40756 - If supplier validation type set to "N" and supplier is not null then a site code is required.
        if ( this.userData && (this.userData.businessUnitObj.activateSupplierBySiteCode == 'T') && self.rskType && ('N' == self.rskType.snValidate)) {
            if ( self.rskRecord.rskSupplier != "" && self.rskRecord.rskSupplier != undefined && (self.rskRecord.siteCode == null || self.rskRecord.siteCode == "")) {
                self.warningMessage = self.vari[0].PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING;
                angular.element('#warningMessCaIdent').modal('show');
                this.validData = false;
                return false;
            }
        }

        if (this.rskRecord.rskSummary && this.rskRecord.rskSummary.length > 255) {
            this.warningMessage = self.vari[0].CA_SUMMARY_IS_TOO_LONG;
            this.focusId = 'caSummary';
            angular.element('#warningMessCaIdent').modal('show');
            this.validData = false;
            return false;
        }

        // now create warning message list for "M" (warning message) types that can be skipped by user
        if (!this.userAcceptedClientWarnings) {
            if (this.rskType.priorityValidate == "O" && this.rskType.priorityRatingValidate == "M" && this.isNullOrEmpty(this.rskRecord.rskPriority)) {
                this.savedDataWarningMsgs.push("rskPriority");
            }
        }

        if (this.savedDataWarningMsgs.length > 0) {
            this.showNextWarningMessage();
            return false;
        } else {
            this.userAcceptedClientWarnings = true;
        }
        return true;
    }

    clickWarningYes() {
        let index = this.savedDataWarningMsgs.indexOf(this.focusId);
        if (index > -1) {
            this.savedDataWarningMsgs.splice(index, 1);
        }

        angular.element('#warningMessYesNoCaIdent').modal('hide');
        this.showNextWarningMessage();
    }

    clickWarningNo() {
        angular.element('#warningMessYesNoCaIdent').modal('hide');
        this.doFocus();
    }

    warningClickOk() {
        this.doFocus();
    }

    showNextWarningMessage() {
        if (this.savedDataWarningMsgs.length) {
            let key = this.savedDataWarningMsgs[0];
            this.focusId = key;
            if (key == 'customerDueDate') {
                this.warningMessage = this.getVariMessage("CUSTOMER_DUE_DATE_HAS_NOT_BEEN_ENTERED_DO_YOU_WISH_TO_CONTINUE");
            } else if (key == 'dateSubmitToCust') {
                this.warningMessage = this.getVariMessage("DATE_SUBMITTED_TO_CUSTOMER_HAS_NOT_BEEN_ENTERED_DO_YOU_WISH_TO_CONTINUE");
            } else {
                this.warningMessage = this.vari[0].YES_NO_VARIABLE;
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0][this.lookUpUIElementById[key].displayLabelID]);
            }
            angular.element('#warningMessYesNoCaIdent').modal('show');
            return false;
        } else {
            if (!this.userAcceptedClientWarnings) {
                this.userAcceptedClientWarnings = true;
            } else {
                this.userAcceptedAllWarnings = true;
            }
            this.saveData();
            return true;
        }
    }

    IsJsonString(str) {
        try {
            JSON.parse(str);
        } catch (e) {
            return false;
        }
        return true;
    }

    handleValidationErrors(message) {
        if (message.indexOf("exception") >= 0 || !this.IsJsonString(message)) {
            this.warningMessage = message;
            angular.element('#warningMessCaIdent').modal('show');
        } else {
            this.warningMessage = '';
            this.focusId = "";
            this.validData = true;
            this.savedDataWarningMsgs = [];
            this.userAcceptedAllWarnings = false;

            let errors = JSON.parse(message);
            let str = "";
            let errorMsg = "";
            let self = this;

            Object.keys(errors).forEach(key => {
                if (errors[key] == 'V' || errors[key] == 'N') {
                    self.validData = false;
                    self.lookUpUIElementById[key].drawRedBorder = true;
                    if (key == 'customerDueDate') {
                        errorMsg += this.getVariMessage("CUSTOMER_DUE_DATE_IS_REQUIRED") + '\n';
                    } else if (key == 'dateSubmitToCust') {
                        errorMsg += this.getVariMessage("DATE_SUBMITTED_TO_CUSTOMER_IS_REQUIRED") + '\n';
                    } else {
                        str = self.vari[0].ENTER_VALID_VARIABLE;
                        errorMsg += str.replace("%1%", self.vari[0][self.lookUpUIElementById[key].displayLabelID]) + '\n';
                    }
                    if (self.focusId == "") {
                        self.focusId = key;
                    }
                } else {
                    self.savedDataWarningMsgs.push(key);
                }
            });

            if (!this.validData) {
                // If there are Errors, user cannot continue.
                this.savedDataWarningMsgs = [];
                this.warningMessage = errorMsg;
                angular.element('#warningMessCaIdent').modal('show');
            } else {
                // If there are Warnings, user must accept them to continue
                if (this.savedDataWarningMsgs != []) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    doFocus() {
        if (this.focusId) { //set focus for validation.
            $('#' + this.focusId).focus();
            this.focusId = "";
        }
    }

    // /** Convert all string date into javascript object to display in UI*/
    // formatDate () {
    //     if ( this.rskRecord ) {
    //         this.rskRecord.dateIdentified = this.rskRecord.dateIdentified ? this.frmtDateToDate( this.rskRecord.dateIdentified ) : null;
    //         this.rskRecord.rskDateReq = this.rskRecord.rskDateReq ? this.frmtDateToDate( this.rskRecord.rskDateReq ) : null;
    //         this.rskRecord.dateResponseReceived = this.rskRecord.dateResponseReceived ? this.frmtDateToDate( this.rskRecord.dateResponseReceived ) : null;
    //         this.rskRecord.rskExtension = this.rskRecord.rskExtension ? this.frmtDateToDate( this.rskRecord.rskExtension ) : null;
    //         this.rskRecord.customerDueDate = this.rskRecord.customerDueDate ? this.frmtDateToDate( this.rskRecord.customerDueDate ) : null;
    //         this.rskRecord.dateSubmitToCust = this.rskRecord.dateSubmitToCust ? this.frmtDateToDate( this.rskRecord.dateSubmitToCust ) : null;
    //     }
    // }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout() {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let rskType = (this.rskRecord && this.rskRecord.rskType) ? this.rskRecord.rskType : (this.domain.getRskType() ? this.domain.getRskType().type : null);
            let rskTypeRev = (this.rskRecord && this.rskRecord.typeRev) ? this.rskRecord.typeRev : (this.domain.getRskType() ? this.domain.getRskType().typeRev : null);
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   'rskIdentification',
                "typeCode":     rskType,
                "typeRev":      rskTypeRev,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && angular.isString(result.layoutObject)) {
                    let uiLayoutObj = angular.fromJson(result.layoutObject);
                    if (uiLayoutObj) {
                        $log.info("Loading custom layout from server");
                        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.criticalView, uiLayoutObj.quantityView, uiLayoutObj.standardView, uiLayoutObj.partView, uiLayoutObj.adminDrawerView, uiLayoutObj.popupView ]);
                        let allDefaultElements = super.createAndLoadLookUpMap([ this.criticalView, this.quantityView, this.standardView, this.partView, this.adminDrawerView, this.popupView ]);
                        if (uiLayoutObj.criticalView) {
                            this.criticalView = this.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.quantityView) {
                            this.quantityView = this.mergeUiLayout(uiLayoutObj.quantityView, this.quantityView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.standardView) {
                            this.standardView = this.mergeUiLayout(uiLayoutObj.standardView, this.standardView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.partView) {
                            this.partView = this.mergeUiLayout(uiLayoutObj.partView, this.partView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.popupView) {
                            this.popupView = this.mergeUiLayout(uiLayoutObj.popupView, this.popupView, allSavedElements, allDefaultElements);
                        }
                    }
                    setTimeout(() => {
                        this.rskscope.$apply();
                    });
                } else {
                    $log.info("using default UI Layout for screen:" + params.screenName + " type:" + rskType);
                    if (result && result.message) {
                        $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }

                this.applyMenuItemAccess();
                this.assignViewDataSources(this.criticalView, this.quantityView, this.standardView, this.partView, this.adminDrawerView, this.popupView);
                let combinedArrayOfAllSection = [ this.criticalView, this.quantityView, this.standardView, this.partView, this.adminDrawerView, this.popupView ];
                this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                if (this.isFromCaUIConfig) {
                    // this.setScreenViewOnly();
                    this.setIsStatusViewOnly(true);
                    this.uiConfigSetup(); //Only for CaType maintenance
                } else if (this.rskRecord) {
                    if (!this.rskRecord.rskStatus.match(/^(NEW|NA)$/)) {
                        this.setScreenViewOnly();
                    }
                    // rjw: following NC pattern as we will be layering in other things like edit without reversing soon
                    let userCanEdit = (this.domain.userHasEditAccess && this.rskRecord && this.rskRecord.rskStatus && (this.domain.getIsCaCreating() || !this.rskData.recordAlreadyLocked));
                    let canEditWithoutReverse = this.rskRecord.rskStatus != 'VD' && ((this.rskRecord.rskStatus != 'CLS' && this.domain.getRskPwadmin().alwEditWoRev == 'T') ||
                                                (this.rskRecord.rskStatus == 'CLS' && this.domain.getRskPwadmin().alwEditWoRevCls == 'T'));
                    this.rsknEditWithoutReverse = canEditWithoutReverse;
                    this.rsknEditThisStatus = userCanEdit && (this.rskRecord.rskStatus == "NEW" || this.rskRecord.rskStatus == "NA" || canEditWithoutReverse);
                    this.setIsStatusViewOnly(!this.rsknEditThisStatus);
                    if (!userCanEdit || !this.rsknEditThisStatus || (this.userData.restrictSupplier && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.rskRecord.rskWhoResp, this.enums.MODULE_NAME.CA))) {
                        this.setScreenViewOnly();
                    }

                    if (!this.rsknEditThisRecord(this.rskRecord)) {
                        this.setScreenViewOnly();
                    }
                }
                this.enableDisableFields();
                if (!this.isFromCaUIConfig) {
                    this.lookUpUIElementById['owner'].isReadOnly = this.isFieldReadOnly('editOwnerWoReverse');
                }
                if (this.isViewOnlyUIConfig()) {
                    this.disableValidationIcons(this.adminDrawerView);
                    this.disableValidationIcons(this.criticalView);
                    this.disableValidationIcons(this.quantityView);
                    this.disableValidationIcons(this.partView);
                    this.disableValidationIcons(this.standardView);
                    this.disableValidationIcons(this.popupView);
                }
                if (this.rskRecord && this.rskRecord.rsksn > 0) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(this.rskRecord.rsksn).then( data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.warningMessage = this.getVariMessage(data.message);
                                angular.element('#warningMessCaIdent').modal('show');
                            } else if ( data.isLocked && this.domain.lockedByOther) {
                                this.setScreenViewOnly(true);
                                if (data.lockedBy != this.userData.loginId) {
                                    this.warningMessage = this.generateRecordLockInfoMessage(data);
                                    angular.element('#warningMessCaIdent').modal('show');
                                }
                            } else {
                                if (this.notificationService) {
                                    this.notificationService.subscribe("CA" + this.rskRecord.rsksn + this.userData.businessUnit, this);
                                }
                            }
                        }
                    });
                }
                // this.drawAsterisks();
                this.updateViews();
                if (this.loadCustomDataFromOtherModule) {
                    if (this.stateParams.rskDataInfo && this.stateParams.rskDataInfo.rskRecordParams && this.stateParams.rskDataInfo.rskRecordParams.customElementsData && this.stateParams.rskDataInfo.rskRecordParams.customElementsData.length > 0) {
                        let moduleNameforMemoText = this.stateParams.rskDataInfo.rskRecordParams.fromModuleName ? this.stateParams.rskDataInfo.rskRecordParams.fromModuleName : "CA";
                        this.assignCustomDataToElement(this.stateParams.rskDataInfo.rskRecordParams.customElementsData, false, null, moduleNameforMemoText,  this.loadCustomDataFromOtherModule );
                    }
                    this.loadCustomDataFromOtherModule = false;
                }
                if (!this.rskRecord) {
                    this.setScreenViewOnly();
                }
            });
        });
    }

    /** Disable and enable field based on CA type */
    setElementState(element, readOnlyValue, validateValue, forceRequired, editWoRevValue) {
        let uiElement = this.lookUpUIElementById[element];
        if (!uiElement) {
            return;
        }

        if (readOnlyValue == 'T' || this.getIsStatusViewOnly()) {
            uiElement.isReadOnly = true;
        } else {
            uiElement.isReadOnly = !( (this.rsknEditThisStatus && this.rskRecord.rskStatus.match(/^(NEW|NA)$/) ) || (editWoRevValue && editWoRevValue == 'T' && this.rsknEditWithoutReverse));
        }
        uiElement.validationType = validateValue;
        uiElement.isLocked = readOnlyValue == 'T' ? true : false;
        uiElement.forceRequired = forceRequired == 'T' ? true : false;
        uiElement.isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        uiElement.isVisible = validateValue == 'D' ? false : true;
        uiElement.isViewOnlyUser = this.domain.userHasViewAccessCaType;

        //If field is disabled then move that field to side drawer instead of hiding it completely
        if (validateValue == 'D' && !(element == "fracasIdentifier" && this.rskPwadmin.allowFracasReporting != 'T')) {
            let alreadyHidden = false;
            for (let i = 0; i < this.adminDrawerView.length; i++) {
                let hiddenElement = this.adminDrawerView[i];
                if (hiddenElement.id === element) {
                    //Field is already in side drawer, then don't do anything
                    alreadyHidden = true;
                    uiElement.isVisible = true;
                }
            }
            if (!alreadyHidden) {
                //Field is on screen, then move field to side drawer
                let elmentToMove = angular.copy(uiElement);
                delete this.lookUpUIElementById[element];
                elmentToMove.isVisible = true;
                this.criticalView = this.criticalView.filter(function (el) {
                    return el.id != element;
                });
                this.quantityView = this.quantityView.filter(function (el) {
                    return el.id != element;
                });
                this.standardView = this.standardView.filter(function (el) {
                    return el.id != element;
                });
                this.partView = this.partView.filter(function (el) {
                    return el.id != element;
                });
                this.popupView = this.popupView.filter(function (el) {
                    return el.id != element;
                });
                this.adminDrawerView.push(elmentToMove);
                this.lookUpUIElementById[elmentToMove.id] = elmentToMove;
            }
        }
    }

    enableDisableFields() {
        if (this.rskType) {
            let caRevsStat = this.rskRecord ? this.rskRecord.rskStatus.match(/^(WA|WCL|CLS)$/) : false;
            this.setElementState("rskBuyer", this.rskType.lockBuyerFld, this.rskType.buyerValidate, "F");
            this.setElementState("rskContract", this.rskType.lockContractFld, this.rskType.contractValidate, "F", this.rskType.editProjContWoReverse);
            this.setElementState("rskDateCreat", this.rskType.lockDateCreated, "O", "F");
            this.setElementState("rskDrawNum", "F", this.rskType.drawingNumValidate, "F");
            this.setElementState("rskDrawRev", "F", this.rskType.drawingRevValidate, "F");
            this.setElementState("rskEndItemSn", "F", this.rskType.enditemSnValidate, "F");
            this.setElementState("rskFactoryCode", "F", this.rskType.factryCdValidate, "F", this.rskType.editFactoryWoReverse);
            this.setElementState("rskLocation", this.rskType.lockLocationFld, this.rskType.locationValidate, "F", this.rskType.editLocationCodeWoReverse);
            this.setElementState("rskPartCriticality", "F", this.rskType.partCriticalityValidate, "F");
            this.setElementState("rskPn", this.rskType.lockPnFld, this.rskType.pnValidate, "F", this.rskType.editPartWoReverse);
            this.setElementState("rskPriority", this.rskType.lockPriorityFld, this.rskType.priorityValidate, (this.rskType.priorityRatingValidate == "P") ? "T" : "F", this.rskType.editCaPriorityWoReverse);
            this.setElementState("rskSummary", "F", "O", this.rskType.forceCaSummary, this.rskType.editSummaryWoReverse);
            // setTimeout(() =>{
            //     $('#caSummary').attr('contenteditable', !this.lookUpUIElementById["rskSummary"].isReadOnly);
            // });
            this.setElementState("rskSupPn", "F", this.rskType.supplierPartValidate, "F", this.rskType.editAssocPartsWoReverse);
            this.setElementState("customerCanumber", "F", this.rskType.custCaNumberValidate, (this.rskType.requireCanumber == "P") ? "T" : "F");
            this.setElementState("customerDueDate", "F", this.rskType.custDueDateValidate == "P" ? "V" : this.rskType.custDueDateValidate, "F", this.rskType.editCustDueDateWoReverse);
            this.setElementState("customerNumber", !this.userData.restrictCustomer ? this.rskType.lockCustomerNumber : "T", this.rskType.customerNumberValidate, "F");
            this.setElementState("dateSubmitToCust", "F", this.rskType.dateSubmitToCustValidate == "P" ? "V" : this.rskType.dateSubmitToCustValidate, 'F', this.rskType.editDateSubCustWoReverse);
            this.setElementState("fracasIdentifier", "F'", this.rskPwadmin.allowFracasReporting == 'T' ? this.rskType.validateFracasIdentifier : "D", "F", this.rskType.editFracasWoReverse);
            this.setElementState("lotNumber", "F", this.rskType.lotNumValidate, "F");
            this.setElementState("mfgPartNumber", "F", this.rskType.manPartNumValidate, "F");
            this.setElementState("mslLevel", "T", this.rskType.mslLevelIdentifier, "F");
            this.setElementState("planner", this.rskType.lockPlannerFld, this.rskType.plannerValidate, "F");
            this.setElementState("productGroup", "F", this.rskType.productGroupValidate, "F");
            this.setElementState("productSubgroup", "F", this.rskType.productSubGroupValidate, "F");
            this.setElementState("rskProgramcode", this.rskType.lockProgramFld, this.rskType.programValidate, "F");
            this.setElementState("rskProject", this.rskType.lockProjectFld, this.rskType.projectValidate, "F", this.rskType.editProjContWoReverse);
            this.setElementState("salesOrderLineNumber", "F", this.rskType.salesOrdLineNumValidate, "F");
            this.setElementState("salesOrderNumber", "F", this.rskType.salesOrdNumValidate, "F");
            this.setElementState("workCenter", this.rskType.lockWorkCntrFld, this.rskType.wcValidate, "F", this.rskType.editWorkCenterWoReverse);
            this.setElementState("workOrder", "F", this.rskType.woValidate, "F", this.rskType.editWorkOrderWoReverse);
            this.setElementState("workSupervisor", this.rskType.lockWorkSupervisorFld, this.rskType.workSupervisorValidate, "F");
            this.setElementState("dateResponseReceived", "F", "F", "F", this.rskType.editDateRespRecWoReverse);
            this.setElementState("rskDateReq", this.domain.getRskPwadmin().allowDateResponseEdit == 'T' ? 'F' : 'T', "F", "F", this.rskType.editDateRespDueWoReverse);
            this.setElementState("rskExtension", this.domain.getRskPwadmin().allowDateExtendedEdit == 'T' ? 'F' : 'T', "F", "F", this.rskType.editDateExtendedWoReverse);
            this.setElementState("dateIdentified", "F", "F", this.rskType.forceCaDateIdentified);
            let canViewCost = this.userData.showPartCost == "T" ? this.rskType.costValidate : "D";
            this.setElementState("partStdCost", "F", canViewCost, "F");
            this.setElementState("workOrderCost", "F", canViewCost, "F");

            // Quantity related fields use the same Validate rule
            this.setElementState("rskLotQty", this.rskType.lockCaLotQty, this.rskType.quantityValidate, this.rskType.forceLotQty);
            this.setElementState("rskQtyInsp", this.rskType.lockCaQtyInsp, this.rskType.quantityValidate, this.rskType.forceInspectQty);
            this.setElementState("rskQtyNc", this.rskType.lockCaQtyNc, this.rskType.quantityValidate, this.rskType.forceNcQty);

            // PO related fields use the same Validate rule
            this.setElementState("rskPo", this.rskType.lockPoFld, this.rskType.poNumberValidate, "F");
            this.setElementState("rskLn", this.rskType.lockPoLineFld, this.rskType.poNumberValidate, "F");
            this.setElementState("releaseNum", this.rskType.lockPoFld, this.rskType.poNumberValidate, "F");

            //Owner validate
            this.setElementState("owner", this.rskType.ownerValidate, this.rskType.ownerValidate, "F");

            //  Per discussion w/Jim on clarifying the requirements for Site Code:
            //  SiteCode "D" controls hiding the field, SiteCode Lock controls locking it, but Supplier Validate
            //  controls N,L,V,O if <businessUnit>.activateSupplierBySiteCode == 'T'.
            //  Otherwise if <businessUnit>.activateSupplierBySiteCode == 'F' then
            //  siteCode validate is "O" (because it's not D)
            this.setElementState("rskSupplier", this.rskType.lockSupplierFld, this.rskType.snValidate, "F", this.rskType.editSupplierWoReverse);
            let siteValidate = (this.rskType.siteCodeValidate == 'D' || this.userData.businessUnitObj.activateSupplierBySiteCode == 'F') ? this.rskType.siteCodeValidate : this.rskType.snValidate;
            this.setElementState("siteCode", this.rskType.lockSiteCode, siteValidate, "F", this.rskType.editSupplierWoReverse);

            if (!caRevsStat) {
                this.setElementState("rskContract", this.rskType.lockContractFld, this.rskType.contractValidate, "F", "F");
                this.setElementState("rskSupPn", "F", this.rskType.supplierPartValidate, "F", "F");
                this.setElementState("rskPriority", this.rskType.lockPriorityFld, this.rskType.priorityValidate, (this.rskType.priorityRatingValidate == "P") ? "T" : "F", "F");
                this.setElementState("customerDueDate", "F", this.rskType.custDueDateValidate == "P" ? "V" : this.rskType.custDueDateValidate, "F", "F");
                this.setElementState("dateSubmitToCust", "F", this.rskType.dateSubmitToCustValidate == "P" ? "V" : this.rskType.dateSubmitToCustValidate, "F", "F");
                this.setElementState("rskProject", this.rskType.lockProjectFld, this.rskType.projectValidate, "F", "F");
            }
            //enable disable custom data elements based on isLocked param
            if (this.lookUpUIElementById) {
                for (var key in this.lookUpUIElementById) {
                    if (this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement) {
                        if (this.lookUpUIElementById[key].isLocked == true) {
                            this.lookUpUIElementById[key].isReadOnly = true;
                        }
                    }
                }
            }
        }
    }

    /**Prepare for Nc Type setup. This function will be called only if user is coming from NC Type setup */
    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    /**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
    updateCaType(scope) {
        let self = scope;
        if (self.userData.isWebAdmin) {
            self.updateCustomElementsValidations(self);
            self.rskType.contractValidate = self.lookUpUIElementById.rskContract.validationType;
            self.rskType.customerNumberValidate = self.lookUpUIElementById.customerNumber.validationType;
            self.rskType.factryCdValidate = self.lookUpUIElementById.rskFactoryCode.validationType;
            self.rskType.locationValidate = self.lookUpUIElementById.rskLocation.validationType;
            self.rskType.lockBuyerFld = self.lookUpUIElementById.rskBuyer.isLocked ? "T" : "F";
            self.rskType.lockContractFld = self.lookUpUIElementById.rskContract.isLocked ? "T" : "F";
            self.rskType.lockCustomerNumber = self.lookUpUIElementById.customerNumber.isLocked ? "T" : "F";
            self.rskType.lockLocationFld = self.lookUpUIElementById.rskLocation.isLocked ? "T" : "F";
            self.rskType.lockPlannerFld = self.lookUpUIElementById.planner.isLocked ? "T" : "F";
            self.rskType.lockPnFld = self.lookUpUIElementById.rskPn.isLocked ? "T" : "F";
            self.rskType.lockPoFld = self.lookUpUIElementById.rskPo.isLocked ? "T" : "F";
            self.rskType.lockPoLineFld = self.lookUpUIElementById.rskLn.isLocked ? "T" : "F";
            self.rskType.lockProgramFld = self.lookUpUIElementById.rskProgramcode.isLocked ? "T" : "F";
            self.rskType.lockProjectFld = self.lookUpUIElementById.rskProject.isLocked ? "T" : "F";
            self.rskType.lockSiteCode = self.lookUpUIElementById.siteCode.isLocked ? "T" : "F";
            self.rskType.lockSupplierFld = self.lookUpUIElementById.rskSupplier.isLocked ? "T" : "F";
            self.rskType.lockWorkCntrFld = self.lookUpUIElementById.workCenter.isLocked ? "T" : "F";
            self.rskType.lockWorkSupervisorFld = self.lookUpUIElementById.workSupervisor.isLocked ? "T" : "F";
            self.rskType.lockPriorityFld = self.lookUpUIElementById.rskPriority.isLocked ? "T" : "F";
            self.rskType.forceCaSummary = self.lookUpUIElementById.rskSummary.forceRequired ? "T" : "F";
            self.rskType.pnValidate = self.lookUpUIElementById.rskPn.validationType;
            self.rskType.programValidate = self.lookUpUIElementById.rskProgramcode.validationType;
            self.rskType.projectValidate = self.lookUpUIElementById.rskProject.validationType;
            self.rskType.snValidate = self.lookUpUIElementById.rskSupplier.validationType;
            self.rskType.validateFracasIdentifier = self.lookUpUIElementById.fracasIdentifier.validationType;
            self.rskType.wcValidate = self.lookUpUIElementById.workCenter.validationType;
            self.rskType.workSupervisorValidate = self.lookUpUIElementById.workSupervisor.validationType;
            self.rskType.dateSubmitToCustValidate = self.lookUpUIElementById.dateSubmitToCust.validationType;
            self.rskType.forceCaDateIdentified = self.lookUpUIElementById.dateIdentified.forceRequired ? "T" : "F";
            self.rskType.forceLotQty = self.lookUpUIElementById.rskLotQty.forceRequired ? "T" : "F";
            self.rskType.forceInspectQty = self.lookUpUIElementById.rskQtyInsp.forceRequired ? "T" : "F";
            self.rskType.forceNcQty = self.lookUpUIElementById.rskQtyNc.forceRequired ? "T" : "F";
            self.rskType.poNumberValidate = self.lookUpUIElementById.rskPo.validationType;
            self.rskType.ownerValidate = self.lookUpUIElementById.owner.validationType;
            self.rskTypeDomain.recordEdited = true;
            self.rskTypeDomain.saveDataDisable = false;
            if (self.rskType.poNumberValidate === 'V') {
                self.lookUpUIElementById.rskPo.isRequired = true;
                self.lookUpUIElementById.rskLn.isRequired = true;
                self.lookUpUIElementById.releaseNum.isRequired = true;
            } else {
                self.lookUpUIElementById.rskPo.isRequired = false;
                self.lookUpUIElementById.rskLn.isRequired = false;
                self.lookUpUIElementById.releaseNum.isRequired = false;
            }
        }
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.criticalView, this.quantityView, this.standardView, this.partView, this.adminDrawerView, this.popupView ];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the rskType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.criticalView, this.quantityView, this.standardView, this.partView, this.adminDrawerView, this.popupView ];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateCaType);
    }

    /** Save UI layout configuration into the database */
    saveConfiguration() {
        // this.saveCaType().then(success => {
        //     if (success) {
        this.domain.setRskType(this.rskTypeDomain.currentSelectedRecord);
        this.rskType = this.domain.getRskType();
        this.updateRecordsToElementsRelation();
        let rskType = this.rskType.type;
        let typeRev = this.rskType.typeRev;
        let criticalView = this.getViewWithoutDataSources(this.criticalView);
        let quantityView = this.getViewWithoutDataSources(this.quantityView);
        let standardView = this.getViewWithoutDataSources(this.standardView);
        let partView = this.getViewWithoutDataSources(this.partView);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);
        let popupView = this.getViewWithoutDataSources(this.popupView);

        let uiLayout = { "criticalView": criticalView, "quantityView": quantityView, "standardView": standardView, "partView": partView, "adminDrawerView": adminDrawerView, "popupView": popupView };
        let uiLayoutString = angular.toJson(uiLayout); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     rskType,
            "typeRev":      typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
                angular.element('#warningMessCaIdent').modal('show');
            }
        });
        //     }
        // });
    }

    processToWCA() {
        let params = {
            "nextState":    'WCA',
            "currentState": this.rskRecord.rskStatus,
            "rsksn":         this.rskRecord.rsksn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId
        };
        this.processCa(params).then(data => {
            let message = data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message];
                }
                angular.element('#warningMessCaIdent').modal('show');
            } else {
                this.rskData.rskResults = data.rskRecord;
                this.rskData.rsklineCaCo = data.rsklineCaCo;
                this.$state.go('app.riskmanagement.rskcauseriskmanagement', params);
            }
        });
    }

    openCaSupplierFindForm() {
        this.findFormLoaded.supplier = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#supplierQuery').modal('show');
            openSupplierFindForm(this);
        }, 0);
    }

    supplierFindFormGridClickOK(supplierRowData) {
        if (this.rskRecord) {
        //To differentiate incase of mutiple supplier fields, set a flag anf then assign the value
            this.rskRecord.rskSupplier = supplierRowData.supplierNumber;
            this.focusId = "rskSupplier";
            this.doFocus();
            if (supplierRowData && supplierRowData.siteCode) {
                this.rskRecord.siteCode = supplierRowData.siteCode;
            }
            this.dataModified();
        }
    }

    getDefaultContacts() {
        if ( this.rskRecord && this.rskRecord.rskSupplier ) {
            let params = {
                "supplier":     this.rskRecord.rskSupplier,
                "siteCode":     this.isNullOrEmpty( this.rskRecord.siteCode ) ? 'N/A' : this.rskRecord.siteCode,
                "businessUnit": this.rskRecord.businessUnit
            };
            this.dataService.getSupplierDefaultContacts(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMessCaIdent').modal('show');
                } else {
                    if (data.data.contactList.length > 0) {
                        this.defaultContacts[0] = data.data.contactList[0];
                        if (data.data.contactList[1]) {
                            this.defaultContacts[1] = data.data.contactList[1];
                        }
                    }
                }
            });
        }
    }

    changeState() {
        this.continueWithoutSaving = true;
        angular.element('#warnOnUnSavedData').modal('hide');
        if (this.goingToStateWithoutSaving) {
            this.$state.go(this.goingToStateWithoutSaving, {});
            this.domain.setIsCaCreating( false );
            this.domain.setIsCaUpdating( false );
            this.rskRecord = this.rskData.rskResults = angular.copy( this.rskRecordOrig );
        }
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                if (event) {
                    //Need to show warning when user wants to navigate to different screen without creating a CA
                    if (!this.isFromCaUIConfig && ((this.rskRecord && !this.rskRecord.rsksn) ||  this.domain.getIsCaUpdating()) && !this.continueWithoutSaving) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        if (this.goingToStateWithoutSaving == "app.riskmanagement.rskdiscrepancy" && this.rskRecord.rskStatus && (this.rskRecord.rskStatus == "NA" || this.rskRecord.rskStatus == "NEW")) {
                            if (this.validateRequiredFields()) {
                                this.saveData();
                            }
                            //keeps from having duplicate warning messages.
                            event.preventDefault();
                            break;
                        }
                        event.preventDefault();
                        doLogout = false;
                        this.warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        angular.element('#warnOnUnSavedData').modal('show');
                        break;
                    }
                }
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                // this.saveData();
                if ((!super.getGoingToState().includes("app.riskmanagement") || super.getGoingToState().includes("app.riskmanagement.rsklist")) && this.rskRecord && this.rskRecord.rsksn > 0) {
                    super.unlockCa(this.rskRecord.rsksn);
                }

                if ( !super.getGoingToState().includes( "app.riskmanagement" ) ) {
                    this.domain.setRskReturnState(null);
                    this.domain.clearPreviousStateData();
                }

                this.domain.lockedByOther = false;
                if (this.rskRecord) {
                    this.notificationService.unsubscribe("CA" + this.rskRecord.rsksn + this.userData.businessUnit, this);
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                if (this.rskRecord && this.rskRecord.rsksn > 0) {
                    this.saveData(true);
                    super.unlockCa(this.rskRecord.rsksn);
                    if (this.rskRecord) {
                        this.notificationService.unsubscribe("CA" + this.rskRecord.rsksn + this.userData.businessUnit, this);
                    }
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show");
        openZoomMemoForm(this);
    }

    openPartNumberFindForm(rowIndex) {
        if (this.addingAssociatedPN && rowIndex != null && this.associatedPNRowIndex != rowIndex) {
            return;
        }
        this.findFormLoaded.partNumber = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openPartNumberFindForm(this, true);
        }, 0);
    }

    partNumberFindFormGridClickOK(selectedRow) {
        angular.element('#partNumberQuery').modal('hide');
        if (this.addingAssociatedPN) {
            let flag = false;
            this.associatedPartNumbersList.forEach(item => {
                if (this.selectedAssociatedPN.rskAssociatedParts.rskAssociatedPartsPk != item.rskAssociatedParts.rskAssociatedPartsPk
                    && this.selectedAssociatedPN.rskAssociatedParts.partNumber == selectedRow[0].partNumber) {
                    flag = true;
                }
            });
            if (flag || this.rskRecord.rskPn == selectedRow[0].partNumber) {
                this.messageDialogBoxService.show(this.getVariMessage("PART_NUMBER_ALREADY_ASSOCIATED_WITH_CA"), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.selectedAssociatedPN.partDescription = selectedRow[0].partDesc;
                this.selectedAssociatedPN.partRevision = selectedRow[0].partRevision;
                this.selectedAssociatedPN.rskAssociatedParts.partNumber = selectedRow[0].partNumber;
                this.changeSelectedRow(this.associatedPartNumbersListContainer, this.associatedPNRowIndex);
                this.addingAssociatedPN = true;
            }
        } else {
            if (selectedRow && selectedRow.length > 0 && selectedRow[0]) {
                this.partInfoFromItemMaster(selectedRow[0]);
            }
            this.dataModified();
            this.focusId = "rskPn";
            this.doFocus();
        }
    }

    openLoginIdFindForm() {
        this.findFormLoaded.workSupervisor = true;
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this);
    }

    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        if (this.findFormLoaded.workSupervisor) {
            this.rskRecord.workSupervisor = rows[0].loginId;
            this.findFormLoaded.workSupervisor = false;
        } else if (this.findFormLoaded.owner) {
            this.rskRecord.owner = rows[0].loginId;
            this.findFormLoaded.owner = false;
            this.isOwnerValid = true;
        }
        this.dataModified();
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
        if (this.rskRecord) {
            this.rskRecord.rskPo = selectedRow[0].poNumber;
            this.rskRecord.rskLn = selectedRow[0].poLine;
            this.rskRecord.releaseNum = selectedRow[0].releaseNum;
            this.rskRecord.rskCommodity = selectedRow[0].commodity;
            this.rskRecord.productGroup = selectedRow[0].partGroup;
            this.rskRecord.rskPn = selectedRow[0].partNumber;
            this.rskRecord.rskSupplier = selectedRow[0].supplier;
            this.rskRecord.siteCode = selectedRow[0].siteCode;
            this.loadPartNumberDetails(this.rskRecord.rskPn);
            this.updateSiteCode();
            this.dataModified();
            this.focusId = "rskPo";
            this.doFocus();
        }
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

    openProgramFindForm() {
        let findFormParams = {};
        findFormParams.moduleType = "CA";
        findFormParams.useContractToProgram = "F";
        findFormParams.contract = "";
        findFormParams.useProjectToProgram = this.rskType.useProjectToProgram;
        findFormParams.project = this.rskRecord.rskProject ? this.rskRecord.rskProject : '';
        this.findFormLoaded.program = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#programQuery').modal('show');
            openProgramFindForm(this, findFormParams);
        }, 0);
    }

    programFindFormGridClickOK(programRowData) {
        angular.element('#programQuery').modal('hide');
        if (this.rskRecord) {
            this.rskRecord.rskProgramcode = programRowData[0].programCode;
            this.dataModified();
            this.focusId = "rskProgramcode";
            this.doFocus();
        }
    }

    projectFindForm() {
        this.findFormLoaded.project = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#projectQuery').modal('show');
            openProjectFindForm(this);
        }, 0);
    }

    projectFindFormGridClickOK(projectRowData) {
        angular.element('#projectQuery').modal('hide');
        if (this.rskRecord) {
            this.rskRecord.rskProject = projectRowData[0].project;
            this.rskRecord.rskPriority = projectRowData[0].priorityRating;
            if (projectRowData[0].contract) {
                this.rskRecord.rskContract = projectRowData[0].contract;
            }
            this.dataModified();
            this.focusId = "rskProject";
            this.doFocus();
        }
    }

    openFactoryFindForm() {
        this.findFormLoaded.factory = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#factoryQuery').modal('show');
            openFactoryFindForm(this, "CA");
        }, 0);
    }

    factoryFindFormGridClickOK(factoryRowData) {
        angular.element('#factoryQuery').modal('hide');
        if (this.rskRecord) {
            this.rskRecord.rskFactoryCode = factoryRowData[0].factoryCode;
            this.dataModified();
            this.focusId = "rskFactoryCode";
            this.doFocus();
        }
    }

    openProductGroupFindForm() {
        this.findFormLoaded.productGroup = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#productGroupQuery').modal('show');
            openProductGroupFindForm(this);
        }, 0);
    }

    productGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productGroupQuery').modal('hide');
        if (this.rskRecord) {
            this.rskRecord.productGroup = selectedRow[0].productGroup;
            this.dataModified();
            this.focusId = "productGroup";
            this.doFocus();
        }
    }

    openProductSubGroupFindForm() {
        this.findFormLoaded.productSubGroup = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#productSubGroupQuery').modal('show');
            openProductSubGroupFindForm(this);
        }, 0);
    }

    productSubGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productSubGroupQuery').modal('hide');
        if (this.rskRecord) {
            this.rskRecord.productSubgroup = selectedRow[0].productSubgroup;
            this.dataModified();
            this.focusId = "productSubgroup";
            this.doFocus();
        }
    }

    openLocationFindForm() {
        let findFormParams = {};
        findFormParams.moduleType = "CA";
        this.findFormLoaded.location = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#locationQuery').modal('show');
            openLocationFindForm(this, findFormParams);
        }, 0);
    }

    locationFindFormGridClickOK(RowData) {
        angular.element('#locationQuery').modal('hide');
        if (this.rskRecord) {
            this.rskRecord.rskLocation = RowData[0].locateCode;
            this.dataModified();
            this.focusId = "rskLocation";
            this.doFocus();
        }
    }

    openContractFindForm() {
        this.findFormLoaded.contract = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#contractQuery').modal('show');
            openContractFindForm(this);
        }, 0);
    }

    contractFindFormGridClickOK(selectedRow) {
        angular.element('#contractQuery').modal('hide');
        if (this.rskRecord) {
            this.rskRecord.rskContract = selectedRow[0].contract;
            if (selectedRow[0].project) {
                this.rskRecord.rskProject = selectedRow[0].project;
            }
            this.dataModified();
            this.focusId = "rskContract";
            this.doFocus();
        }
    }

    openCustomerFindForm() {
        this.findFormLoaded.customer = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#customerQuery').modal('show');
            openCustomerFindForm(this);
        }, 0);
    }

    customerFindFormGridClickOK(selectedRow) {
        angular.element('#customerQuery').modal('hide');
        if (this.rskRecord) {
            this.rskRecord.customerNumber = selectedRow[0].customer;
            this.dataModified();
            this.focusId = "customerNumber";
            this.doFocus();
        }
    }

    openWorkOrderFindForm() {
        this.findFormLoaded.workOrder = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#WorkOrderFind').modal('show');
            openWorkOrderFindForm(this);
        }, 0);
    }

    selectWorkOrderFind(selectedRow) {
        angular.element('#WorkOrderFind').modal('hide');
        if (this.rskRecord) {
            this.rskRecord.workOrder = selectedRow.workOrder;
            this.rskRecord.rskPn = selectedRow.partNumber;
            this.rskRecord.rskProject = selectedRow.project;
            // this.rskRecord.rskQtyNc = selectedRow.orderQty; // DDD: 38097 - Greg does not want qty populated from WO
            this.lookupPartNumber();
            this.focusId = "workOrder";
            this.doFocus();
        }
    }

    getWorkOrder() {
        if (this.rskRecord.workOrder) {
            let params = {
                "workOrder":    this.rskRecord.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.rskIdentificationService.getWorkOrder(params).then(data => {
                if (data.workOrder) {
                    this.rskRecord.rskPn = data.workOrder.partNumber;
                    this.rskRecord.rskProject = data.workOrder.project;
                    // this.rskRecord.rskQtyNc = data.workOrder.orderQty; // DDD: 38097 - Greg does not want qty populated from WO
                    this.lookupPartNumber();
                }
            });
        }
    }

    partInfoFromItemMaster(rec) {
        if (this.rskRecord) {
            this.rskRecord.rskBuyer = rec.partBuyer;
            this.rskRecord.planner = rec.partPlanner;
            this.rskRecord.rskPn = rec.partNumber;
            this.rskRecord.partDescription = rec.partDesc;
            this.rskRecord.rskPnRev = rec.partRevision;
            this.rskRecord.rskCommodity = rec.commRefNum;
            this.rskRecord.rskModelNumber = rec.modelNumber;
            this.rskRecord.rskPartCriticality = rec.partCriticalityCode;
            // this.rskRecord.partFamily = rec.partFamily;
            this.rskRecord.mslLevel = rec.mslLevel;
            // this.rskRecord.unitOfMeasure = rec.unitOfMeasure;
            this.rskRecord.productGroup = rec.partGroup;
            this.rskRecord.productSubgroup = rec.productSubgroup;
            this.rskRecord.rskEndItemSn = rec.endingSerialNumber;
            this.rskRecord.rskDrawNum = rec.drawingNumber;
        }
    }

    lookupPartNumber () {
        if (this.rskRecord && this.rskRecord.rskPn) {
            let params = {
                "partNumber":   this.rskRecord.rskPn,
                "businessUnit": this.userData.businessUnit
            };
            this.rskIdentificationService.getItemMaster(params).then(data => {
                if (data.itemMaster) {
                    this.partInfoFromItemMaster(data.itemMaster);
                }
                this.dataModified();
            });
        } else {
            this.partInfoFromItemMaster({});
        }
    }

    openWorkCenterFindForm() {
        this.findFormLoaded.workCenter = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#workCenterQuery').modal('show');
            openWorkCenterFindForm(this);
        }, 0);
    }

    workCenterFindFormGridClickOK(selectedRow) {
        angular.element('#workCenterQuery').modal('hide');
        if (this.rskRecord) {
            this.rskRecord.workCenter = selectedRow.workCenter;
            this.rskRecord.workCenterDesc = selectedRow.wcDesc;
            this.dataModified();
            this.focusId = "workCenter";
            this.doFocus();
        }
    }

    openSupPartFindForm() {
        this.findFormLoaded.alternatePart = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.focusId = 'caSupPn';
            angular.element('#alternatePartQuery').modal('show');
            openAlternatePartFindForm(this, this.rskRecord.rskPn, this.identScope);
        }, 0);
    }

    openMfgPartFindForm() {
        this.findFormLoaded.alternatePart = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.focusId = 'mfgPartNumber';
            angular.element('#alternatePartQuery').modal('show');
            openAlternatePartFindForm(this, this.rskRecord.rskPn);
        }, 0);
    }

    alternatePartGridClickOK(selectedRow) {
        angular.element('#alternatePartQuery').modal('hide');
        if (this.rskRecord) {
            if (this.focusId == 'caSupPn') {
                this.rskRecord.rskSupPn = selectedRow.supplierPartNumber;
                this.dataModified();
                this.focusId = "rskSupPn";
                this.doFocus();
            } else if (this.focusId == 'mfgPartNumber') {
                this.rskRecord.mfgPartNumber = selectedRow.mfgPartNumber;
                this.dataModified();
                this.focusId = "mfgPartNumber";
                this.doFocus();
            }
        }
    }

    extensionDateModified() {
        this.dataModified();
        this.dateExtendedComments = "";
        if (this.rskType.promptDateExtendedComment == "T" && !this.isNullOrUndefined(this.rskRecord.rskExtension)) {
            angular.element('#addCommentsCaIdent').modal('show');
        }
    }

    extendedCommentsOk() {
        return ((this.rskType && this.rskType.requireDateExtendedComment == "F" ) || this.dateExtendedComments != "");
    }

    extendedCommentsOkClick() {
        angular.element('#addCommentsCaIdent').modal('hide');
        this.dateExtendedComments = this.vari[0].DATE_EXTENDED_CHANGED + this.dateToFrmtDate( this.rskRecord.rskExtension ) + '\r\n' + this.dateExtendedComments;
    }

    drilldownSupervisor() {
        if (this.rskRecord) {
            this.viewInfoDrilldown(this.rskRecord.workSupervisor, this.vari[0].WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }
    }
    drilldownBuyer() {
        this.viewInfoDrilldown(this.rskRecord.rskBuyer, this.vari[0].PART_BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
    }
    drilldownPlanner() {
        this.viewInfoDrilldown(this.rskRecord.planner, this.vari[0].PART_PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
    }

    displayErrorMessage(message) {
        this.warningMessage = message;
        angular.element('#warningMessCaIdent').modal('show');
    }

    isCaCreatingFromNc() {
        return (this.stateParams && this.stateParams.isCreateFromOtherMod && this.stateParams.fromModule === 'NC');
    }

    initializeCaLinkedDocModFromNC() {
        let modLinkSn = lodash.get(this.stateParams, 'caDataInfo.rskRecordParams.correct.modLinkSn');
        let modLinkNum = lodash.get(this.stateParams, 'caDataInfo.rskRecordParams.modLinkNum');
        let businessUnit = lodash.get(this.stateParams, 'caDataInfo.rskRecordParams.correct.businessUnit');
        this.insertAssociateDocRec("NC", modLinkSn, modLinkNum, businessUnit);
        this.rskLinkedDocumentGridDataOrig = angular.copy(this.rskLinkedDocumentGridData);
    }

    showCaLinkedDocuments () {
        if (!this.isFromCaUIConfig && this.rskRecord) {
            if (!this.rskLinkedDocumentGridConfig) {
                this.rskLinkedDocumentGridConfig = this.getRskLinkedDocumentGridConfig();
            }
            this.rskLinkedDocumentModified = false;
            this.rskLinkedDocumentModifiedRow = null;
            this.rskLinkedDocumentSavedRow = null;
            let params = {
                "rsksn":         this.rskRecord.rsksn,
                "businessUnit": this.userData.businessUnit
            };
            this.rskIdentificationService.getRskLinkedDocumentList(params).then(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.rskLinkedDocumentGridData = data.linkedDocumentList;
                    this.rskLinkedDocumentGridDataOrig = angular.copy(data.linkedDocumentList);
                    if (this.isCaCreatingFromNc()) {
                        this.initializeCaLinkedDocModFromNC();
                    }
                }
                getGridInstance(this.rskLinkedDocumentGridContainer).refresh();
            });
        }
    }

    getFilteredCaLinkedDocumentData () {
        let dataGrid = getGridInstance(this.rskLinkedDocumentGridContainer);
        if ( dataGrid ) {
            let filterExpr = dataGrid.getCombinedFilter();
            let sortColumn = dataGrid.columnOption("sortIndex:0") || { "dataField": "" };

            let query = DevExpress.data.query(this.rskLinkedDocumentGridData);
            if (filterExpr) {
                query = query.filter(filterExpr);
            }
            return query.sortBy(sortColumn.dataField, sortColumn.sortOrder == "desc").toArray();
        } else {
            return [];
        }
    }

    getRskLinkedDocumentGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        let self = this;
        gridConfig.columns = this.rskIdentificationService.getRskLinkedDocumentGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = '350';
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            "editing.allowUpdating": 'vm.gridcanedit'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
        };
        gridConfig.onRowUpdating = (e) => {
            if (!this.rskLinkedDocumentModified && !this.rskLinkedDocumentSavedRow) {
                this.rskLinkedDocumentSavedRow = e.oldData;
            }
            // e.newData.modLinkFrom = e.newData.modLinkFrom ? e.newData.modLinkFrom.toUpperCase() : null;
            // e.newData.loginId = e.newData.loginId ? e.newData.loginId.toLowerCase() : null;
        };
        gridConfig.onRowInserting = ( e ) => {
            // if ( e.newData.loginId ) {
            //     e.newData.loginId = e.newData.loginId ? e.newData.loginId.toLowerCase() : null;
            // }
        };
        gridConfig.onRowUpdated = (e) => {
            e.component.byKey(e.key).then(data => {
                this.rskLinkedDocumentModified = true;
                this.rskLinkedDocumentModifiedRow = data;
            });
        };
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType === 'dataRow') {
                if (e.row.data.modLinkFrom == 'FME' && e.row.data.ismaster == 'T') {
                    e.editorOptions.disabled = true;
                } else if ((this.rskLinkedDocumentModified &&
                    (e.row.data.rskLinkedDocumentsPk != this.rskLinkedDocumentModifiedRow.rskLinkedDocumentsPk)) ||
                    (e.row.data.modLinkFrom == this.rskRecord.modLinkFrom && e.row.data.modLinkSn == this.rskRecord.modLinkSn)) {
                    e.editorOptions.disabled = true;
                } else {
                    e.component.selectRows(e.row.key, false);
                    if (e.dataField === 'modLinkNum') {
                        if (e.row.data.modLinkFrom) {
                            e.editorElement.addClass('uppercase');
                            this.columnValueChanged(e, 'modLinkNum');
                            e.editorOptions.disabled = false;
                        } else {
                            e.editorOptions.disabled = true;
                        }
                    } else if (e.dataField === 'modLinkFrom') {
                        e.editorElement.addClass('uppercase');
                        e.editorOptions.maxLength = 30;
                        this.columnValueChanged(e, 'modLinkFrom');
                        e.editorOptions.disabled = false;
                    } else {
                        e.editorOptions.disabled = false;
                    }
                }
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, index) => {
            superCustomizeColumns(columns, index);
            $.each(columns, (index_, col) => {
                if (col.dataField === 'modLinkNum') {
                    if (!this.isStatusViewOnly) {
                        col.cellTemplate = (container, options) => {
                            if (options.data.modLinkNum) {
                                container.append(`${options.data.modLinkNum} `);
                            } else {
                                container.append(`${""} `);
                            }
                            if (!options.data.modLinkNum || self.rskLinkedDocumentModified) {
                                container.append(this.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openLinkedDocumentFindForm(${options.rowIndex})"></i>`)(this.identScope));
                            } else {
                                container.append(this.$compile(`<i class="fa fa-external-link pull-right cell-external-link" ng-click="vm.navigateToLinkedDocument(${options.rowIndex})"></i>`)(this.identScope));
                            }
                        };
                        col.editCellTemplate = (cellElement, cellInfo) => {
                            $("<div class='cell-findform-editbox'>")
                                .dxTextBox({
                                    "value":     cellInfo.data.modLinkNum,
                                    "inputAttr": {
                                        'style': "text-transform: uppercase"
                                    },
                                    "onValueChanged": function(e) {
                                        cellInfo.setValue(e.value.toUpperCase());
                                        if (!self.rskLinkedDocumentModified && !self.rskLinkedDocumentSavedRow) {
                                            self.rskLinkedDocumentSavedRow = angular.copy(e.row.data);
                                        }
                                        self.rskLinkedDocumentModified = true;
                                        self.rskLinkedDocumentModifiedRow = e.row.data;
                                    },
                                })
                                .appendTo(cellElement);
                            cellElement.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform-edit" ng-click="vm.openLinkedDocumentFindForm(${cellInfo.rowIndex})"></i>`)(self.identScope));
                        };
                    }
                } else if (col.dataField === 'modLinkFrom') {
                    // col.cellTemplate = (container, options) => {
                    //     if(options.data.modLinkFrom) {
                    //         container.append(`${options.data.modLinkFrom}`);
                    //     } else {
                    //         container.append('');
                    //     }
                    // };
                    col.lookup = {
                        "dataSource": options => {
                            let dataSourceConfiguration = {
                                "store": this.supportedModules
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'modLinkFrom',
                        "displayExpr": 'modLinkFrom'
                    };
                } else if (col.dataField === 'ismaster') {
                    col.rsklculateCellValue = function (data) {
                        return data.ismaster == 'T' ? true : false;
                    };
                    col.setCellValue = function (rowData, value) {
                        var newValue = value == true ? 'T' : 'F';
                        this.defaultSetCellValue(rowData, newValue);
                    };
                }
            });
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            e.component.selectRows(e.key, false);
        };
        gridConfig.onCellClick = (e) =>{
            $log.info('onCellClick ', e);
            e.component.selectRows(e.key, false);
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.rskLinkedDocumentGridContainer, this.rskLinkedDocumentGridGenericName );
        gridConfig.onToolbarPreparing = ( e ) => getToolBarConfig( e, this, this.rskLinkedDocumentGridContainer, this.rskLinkedDocumentGridGenericName, this.gridConfigList, this.vari[0] );
        return gridConfig;
    }

    columnValueChanged(e, fieldName) {
        e.editorOptions.onValueChanged = (args) => {
            $log.info('onValueChanged', args);
            // if(fieldName == 'modLinkFrom' && args.value.toUpperCase() != e.row.data['modLinkFrom'].toUpperCase()) {
            //     e.row.data['modLinkNum'] = null;
            // }
            e.row.data[fieldName] = args.value ? args.value.toUpperCase() : null;
            if (!this.rskLinkedDocumentModified && !this.rskLinkedDocumentSavedRow) {
                this.rskLinkedDocumentSavedRow = angular.copy(e.row.data);
            }
            this.rskLinkedDocumentModified = true;
            this.rskLinkedDocumentModifiedRow = e.row.data;
        };
    }

    getCurrentCaLinkedDocument() {
        let dataGrid = getGridInstance(this.rskLinkedDocumentGridContainer);
        if (dataGrid) {
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                let rows = this.getFilteredCaLinkedDocumentData();
                return rows[rowIndex];
            } else {
                return null;
            }
        } else {
            return null;
        }
    }

    canCreateCaLinkedDocument() {
        if (this.isFromCaUIConfig || !this.rskRecord) {
            return false;
        } else {
            return !this.rskLinkedDocumentModified &&
                    this.rskRecord &&
                    this.domain.getRskPwadmin() && this.domain.getRskPwadmin().allowEditCaAssocDocs === "T" &&
                    (this.rskRecord.rskStatus == 'NEW' || this.rskRecord.rskStatus == 'NA' || (this.rsknEditWithoutReverse && this.rskType.editAssocDocsWoReverse === "T")) &&
                    !this.isStatusViewOnly;
        }
    }

    canDeleteCaLinkedDocument() {
        if (!this.isFromCaUIConfig &&
            !this.rskLinkedDocumentModified &&
            this.domain.getRskPwadmin() && this.domain.getRskPwadmin().allowEditCaAssocDocs === "T" &&
            this.rskRecord &&
            (this.rskRecord.rskStatus == 'NEW' || this.rskRecord.rskStatus == 'NA' || (this.rsknEditWithoutReverse && this.rskType.editAssocDocsWoReverse === "T")) &&
            !this.isStatusViewOnly) {
            let row = this.getCurrentCaLinkedDocument();
            if (row && !(row.modLinkFrom == 'FME' && row.ismaster == 'T')) {
                return row.modLinkFrom != this.rskRecord.modLinkFrom || row.modLinkSn != this.rskRecord.modLinkSn;
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    canSaveCaLinkedDocument () {
        if (this.isFromCaUIConfig || !this.rskRecord) {
            return false;
        } else {
            return (
                this.rskRecord && (this.rskRecord.rskStatus == 'NEW' || this.rskRecord.rskStatus == 'NA' || (this.rsknEditWithoutReverse && this.rskType.editAssocDocsWoReverse === "T")) &&
                this.domain.getRskPwadmin() && this.domain.getRskPwadmin().allowEditCaAssocDocs === "T" &&
                this.rskLinkedDocumentModified &&
                !this.isStatusViewOnly &&
                this.rskLinkedDocumentModifiedRow.modLinkNum && this.rskLinkedDocumentModifiedRow.modLinkFrom);
        }
    }

    canCancelCaLinkedDocument () {
        if (this.isFromCaUIConfig || !this.rskRecord) {
            return false;
        } else {
            return this.rskLinkedDocumentModified;
        }
    }

    createCaLinkedDocument () {
        if (this.rsknCreateCaLinkedDocument()) {
            let dataGrid = getGridInstance(this.rskLinkedDocumentGridContainer);
            let caLinkedDocument = {
                "rsksn":         this.rskRecord.rsksn,
                "modLinkFrom":  null,
                "modLinkSn":    0,
                "modLinkNum":   null,
                "ismaster":     this.rskLinkedDocumentGridData.length == 0 ? 'T' : 'F',
                "businessUnit": this.userData.businessUnit
            };
            this.rskLinkedDocumentGridData.push(caLinkedDocument);
            this.rskLinkedDocumentModified = true;
            this.rskLinkedDocumentModifiedRow = caLinkedDocument;
            this.rskLinkedDocumentSavedRow = null;
            dataGrid.refresh();
            setTimeout(() => {
                dataGrid.selectRows(dataGrid.getKeyByRowIndex(this.getFilteredCaLinkedDocumentData().length - 1), false);
            }, 0);
        }
    }

    insertAssociateDocRec(module, moduleLinkSn, modLinkNum, businessUnit) {
        let caLinkedDocument = {
            "rsksn":         0,
            "modLinkFrom":  module,
            "modLinkSn":    moduleLinkSn,
            "modLinkNum":   modLinkNum,
            "ismaster":     'T',
            "businessUnit": businessUnit
        };
        this.rskLinkedDocumentGridData.push(caLinkedDocument);
    }

    deleteCaLinkedDocument () {
        if (this.rsknDeleteCaLinkedDocument()) {
            let dataGrid = getGridInstance(this.rskLinkedDocumentGridContainer);
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                let rows = this.getFilteredCaLinkedDocumentData();
                let row = rows[rowIndex];
                let params = {
                    "rsksn":         row.rsksn,
                    "modLinkFrom":  row.modLinkFrom,
                    "modLinkSn":    row.modLinkSn,
                    "businessUnit": row.businessUnit ? row.businessUnit : this.userData.businessUnit
                };
                this.rskIdentificationService.deleteCaLinkedDocument(params).then(data => {
                    if (data.message) {
                        let warningMessage = this.getVariMessage(data.message);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        return;
                    } else {
                        for (let i = 0; i < this.rskLinkedDocumentGridData.length; i++) {
                            if (this.rskLinkedDocumentGridData[i].rsksn == row.rsksn &&
                               this.rskLinkedDocumentGridData[i].modLinkFrom == row.modLinkFrom &&
                               this.rskLinkedDocumentGridData[i].modLinkSn == row.modLinkSn &&
                               this.rskLinkedDocumentGridData[i].businessUnit == row.businessUnit) {
                                this.rskLinkedDocumentGridData.splice(i, 1);
                                this.rskLinkedDocumentGridDataOrig = angular.copy(this.rskLinkedDocumentGridData);
                                return;
                            }
                        }
                    }
                });
            }
        }
    }

    validateMaster() {
        let masterCount = 0;
        for (let i = 0; i < this.rskLinkedDocumentGridData.length; i++) {
            if (this.rskLinkedDocumentGridData[i].ismaster == 'T') {
                masterCount++;
            }
        }
        if (masterCount > 1) {
            return false;
        } else {
            return true;
        }
    }

    isMasterChanged() {
        let newMaster = "";
        for (let i = 0; i < this.rskLinkedDocumentGridData.length; i++) {
            if (this.rskLinkedDocumentGridData[i].ismaster == 'T') {
                newMaster = this.rskLinkedDocumentGridData[i].modLinkNum;
                this.newMaster = this.rskLinkedDocumentGridData[i];
                break;
            }
        }
        if (!newMaster) {
            return false;
        }

        let oldMaster = "";
        for (let i = 0; i < this.rskLinkedDocumentGridDataOrig.length; i++) {
            if (this.rskLinkedDocumentGridDataOrig[i].ismaster == 'T') {
                oldMaster = this.rskLinkedDocumentGridDataOrig[i].modLinkNum;
                break;
            }
        }

        if (newMaster != oldMaster) {
            return true;
        } else {
            return false;
        }
    }

    saveCaLinkedDocument() {
        if (this.rsknSaveCaLinkedDocument()) {
            if (this.validateMaster()) {
                if (!this.linkNcLetter && this.rskLinkedDocumentModifiedRow.modLinkFrom === "NC") {
                    this.getNcLettersAndPromptUser();
                } else {
                    this.linkNcLetter = false;
                    let modLinkSn = this.parseSerialNumber(this.rskLinkedDocumentModifiedRow.modLinkNum);
                    if (this.rskLinkedDocumentModifiedRow.modLinkFrom === "AM") {
                        modLinkSn = this.rskLinkedDocumentModifiedRow.modLinkNum;
                    }
                    let params = {
                        "linkedDocument": {
                            "rskLinkedDocumentsPk": this.rskLinkedDocumentModifiedRow.rskLinkedDocumentsPk,
                            "rsksn":                this.rskLinkedDocumentModifiedRow.rsksn,
                            "businessUnit":        this.rskLinkedDocumentModifiedRow.businessUnit,
                            "modLinkFrom":         this.rskLinkedDocumentModifiedRow.modLinkFrom,
                            "modLinkNum":          this.rskLinkedDocumentModifiedRow.modLinkNum,
                            "modLinkSn":           modLinkSn,
                            "ismaster":            this.rskLinkedDocumentModifiedRow.ismaster,
                            "ncLetters":           this.rskLinkedDocumentModifiedRow.ncLetters
                        },
                        "businessUnit": this.userData.businessUnit
                    };
                    if (modLinkSn !== null && this.rskRecord.rsksn) {
                        //CA number is already generated
                        this.rskIdentificationService.updateSaveCaLinkedDocument(params).then(data => {
                            if (data.message) {
                                let warningMessage = this.getVariMessage(data.message);
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                this.rskLinkedDocumentModified = false;
                                this.rskLinkedDocumentModifiedRow = null;
                                this.rskLinkedDocumentSavedRow = null;
                                let updateDataFromMaster = this.isMasterChanged();
                                this.getRskLinkedDocument(params.linkedDocument.rsksn, params.linkedDocument.modLinkFrom, modLinkSn, params.businessUnit);
                                if (updateDataFromMaster) {
                                    this.updateCaDataFromMaster();
                                }
                            }
                        });
                    } else if (!this.rskRecord.rsksn) {
                        //When CA is NEW and canumber is not generated yet
                        this.rskIdentificationService.validateCaLinkedDocument(params).then(data => {
                            if (data.message) {
                                let warningMessage = this.getVariMessage(data.message);
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                this.rskLinkedDocumentModified = false;
                                this.rskLinkedDocumentModifiedRow = null;
                                this.rskLinkedDocumentSavedRow = null;
                                let updateDataFromMaster = this.isMasterChanged();
                                if (updateDataFromMaster) {
                                    this.updateCaDataFromMaster();
                                }
                            }
                        });
                    } else {
                        this.messageDialogBoxService.show(this.vari[0].ENTER_VALID_DOCUMENT_NUMBER, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                }
            } else {
                this.messageDialogBoxService.show(this.vari[0].MORE_THAN_ONE_UNIQUE_MASTER_WARN, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }
    }

    getNcLettersAndPromptUser() {
        let params = {
            "ncnumber":     this.rskLinkedDocumentModifiedRow.modLinkNum,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId
        };
        this.rskIdentificationService.getNcRecord(params).then(data =>{
            let ncLines = this.getUnAssociatedNcLines(data.ncline || []);
            if (ncLines && ncLines.length > 1) {
                this.associatedNcLetterListGridData = ncLines;
                this.openAssociatedNcLetterSelectModal(false);
            } else {
                this.saveLinkedNcLetterInformation(ncLines);
            }
        });
    }

    getUnAssociatedNcLines(ncLines) {
        let filteredNcLines = [];
        ncLines.forEach((ncLine) => {
            if (ncLine.rsknumber == "") {
                filteredNcLines.push(ncLine);
            }
        });
        return filteredNcLines;
    }

    updateCaDataFromMaster () {
        if (!this.newMaster.modLinkNum) {
            return;
        }
        switch (this.newMaster.modLinkFrom) {
            case "NC":
                this.getNcDataForCa(this.newMaster.modLinkNum);
                break;
            case "CA":
                this.getRskDataForCa(this.newMaster.modLinkNum);
                break;
            case "CH":
                this.getChDataForCa(this.newMaster.modLinkNum);
                break;
            case "AM":
                this.getAmDataForCa(this.newMaster.modLinkNum);
                break;
        }
    }

    getNcDataForCa(ncNumber) {
        let params = {
            "ncNumber":     ncNumber,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.findNonconformanceList(params).then(data =>{
            data = data.data;
            if (data.nonconformanceList && data.nonconformanceList.length == 1 && data.nonconformanceList[0]) {
                this.rskRecord.rskPn =              data.nonconformanceList[0].ncPn;
                this.rskRecord.rskPnRev =           data.nonconformanceList[0].ncPnRev;
                this.rskRecord.rskSupplier =        data.nonconformanceList[0].ncSupplier;
                this.rskRecord.siteCode =          data.nonconformanceList[0].siteCode;
                this.rskRecord.workOrder =         data.nonconformanceList[0].workOrder;
                this.rskRecord.rskCommodity =       data.nonconformanceList[0].ncCommodity;
                this.rskRecord.rskContract =        data.nonconformanceList[0].ncContract;
                this.rskRecord.rskModelNumber =     data.nonconformanceList[0].ncModelNumber;
                this.rskRecord.rskProject =         data.nonconformanceList[0].ncProject;
                this.rskRecord.rskPo =              data.nonconformanceList[0].ncPo;
                this.rskRecord.rskQtyNc =           data.nonconformanceList[0].ncQtyNc;
                this.rskRecord.rskLotQty =          data.nonconformanceList[0].ncLotQty;
                this.rskRecord.rskQtyInsp =         data.nonconformanceList[0].ncQtyInsp;
                this.rskRecord.rskLn =              data.nonconformanceList[0].ncLn;
                this.rskRecord.releaseNum =        data.nonconformanceList[0].releaseNum;
                this.rskRecord.mslLevel =          data.nonconformanceList[0].mslLevel;
                this.rskRecord.rskPartCriticality = data.nonconformanceList[0].ncPartCriticality;
                this.rskRecord.rskPriority =        data.nonconformanceList[0].ncPriority;
                this.rskRecord.modLinkSn =         data.nonconformanceList[0].ncsn;
                this.rskRecord.rskLocation =        data.nonconformanceList[0].ncLocation;
                this.rskRecord.rskFactoryCode =     data.nonconformanceList[0].ncFactoryCode;
                this.rskRecord.fracasIdentifier =  data.nonconformanceList[0].fracasIdentifier;
                this.rskRecord.rskProgramCode =     data.nonconformanceList[0].ncProgramcode;
                this.rskRecord.rskSummary =         data.nonconformanceList[0].ncSummary;
                this.rskRecord.rskBuyer =           data.nonconformanceList[0].ncBuyer;
                this.rskRecord.rskSupPn =           data.nonconformanceList[0].ncSupPn;
                this.rskRecord.mfgPartNumber =     data.nonconformanceList[0].mfgPartNumber;
                this.rskRecord.rskDrawNum =         data.nonconformanceList[0].ncDrawNum;
                this.rskRecord.rskDrawRev =         data.nonconformanceList[0].ncDrawRev;
                this.rskRecord.workCenter =        data.nonconformanceList[0].workCenter;
                this.rskRecord.planner =           data.nonconformanceList[0].planner;
                this.rskRecord.lotNumber =         data.nonconformanceList[0].lotNumber;
                this.rskRecord.productGroup =      data.nonconformanceList[0].productGroup;
                this.rskRecord.productSubgroup =   data.nonconformanceList[0].productSubgroup;
                this.rskRecord.customerNumber =    data.nonconformanceList[0].customerNumber;
                this.rskRecord.salesOrderNumber =  data.nonconformanceList[0].salesOrderNumber;
                this.rskRecord.salesOrderLineNumber = data.nonconformanceList[0].salesOrderLineNumber;
                this.rskRecord.workSupervisor =    data.nonconformanceList[0].workSupervisor;
                this.lookupPartNumber();
                this.onSupplierChange();
            }
        });
    }

    getRskDataForCa (caNumber) {
        let params = {
            "rskNumber":     caNumber,
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.findCorrectiveAction(params).then(data =>{
            data = data.data;
            if (data.correctiveActionList && data.correctiveActionList.length == 1 && data.correctiveActionList[0]) {
                this.rskRecord.rskPn =              data.correctiveActionList[0].rskPn;
                this.rskRecord.rskPnRev =           data.correctiveActionList[0].rskPnRev;
                this.rskRecord.rskSupplier =        data.correctiveActionList[0].rskSupplier;
                this.rskRecord.siteCode =          data.correctiveActionList[0].siteCode;
                this.rskRecord.workOrder =         data.correctiveActionList[0].workOrder;
                this.rskRecord.rskCommodity =       data.correctiveActionList[0].rskCommodity;
                this.rskRecord.rskContract =        data.correctiveActionList[0].rskContract;
                this.rskRecord.rskModelNumber =     data.correctiveActionList[0].rskModelNumber;
                this.rskRecord.rskProject =         data.correctiveActionList[0].rskProject;
                this.rskRecord.rskPo =              data.correctiveActionList[0].rskPo;
                this.rskRecord.rskQtyNc =           data.correctiveActionList[0].rskQtyNc;
                this.rskRecord.rskLotQty =          data.correctiveActionList[0].rskLotQty;
                this.rskRecord.rskQtyInsp =         data.correctiveActionList[0].rskQtyInsp;
                this.rskRecord.rskLn =              data.correctiveActionList[0].rskLn;
                this.rskRecord.releaseNum =        data.correctiveActionList[0].releaseNum;
                this.rskRecord.mslLevel =          data.correctiveActionList[0].mslLevel;
                this.rskRecord.rskPartCriticality = data.correctiveActionList[0].rskPartCriticality;
                this.rskRecord.rskPriority =        data.correctiveActionList[0].rskPriority;
                this.rskRecord.rskLocation =        data.correctiveActionList[0].rskLocation;
                this.rskRecord.rskFactoryCode =     data.correctiveActionList[0].rskFactoryCode;
                this.rskRecord.fracasIdentifier =  data.correctiveActionList[0].fracasIdentifier;
                this.rskRecord.rskProgramCode =     data.correctiveActionList[0].rskProgramCode;
                this.rskRecord.rskSummary =         data.correctiveActionList[0].rskSummary;
                this.rskRecord.rskBuyer =           data.correctiveActionList[0].rskBuyer;
                this.rskRecord.rskSupPn =           data.correctiveActionList[0].rskSupPn;
                this.rskRecord.mfgPartNumber =     data.correctiveActionList[0].mfgPartNumber;
                this.rskRecord.rskDrawNum =         data.correctiveActionList[0].rskDrawNum;
                this.rskRecord.rskDrawRev =         data.correctiveActionList[0].rskDrawRev;
                this.rskRecord.workCenter =        data.correctiveActionList[0].workCenter;
                this.rskRecord.planner =           data.correctiveActionList[0].planner;
                this.rskRecord.lotNumber =         data.correctiveActionList[0].lotNumber;
                this.rskRecord.productGroup =      data.correctiveActionList[0].productGroup;
                this.rskRecord.productSubgroup =   data.correctiveActionList[0].productSubgroup;
                this.rskRecord.customerNumber =    data.correctiveActionList[0].customerNumber;
                this.rskRecord.salesOrderNumber =  data.correctiveActionList[0].salesOrderNumber;
                this.rskRecord.salesOrderLineNumber = data.correctiveActionList[0].salesOrderLineNumber;
                this.rskRecord.workSupervisor =    data.correctiveActionList[0].workSupervisor;
                this.lookupPartNumber();
                this.onSupplierChange();
            }
        });
    }

    getChDataForCa(chnumber) {
        let params = {
            "chnumber":     chnumber,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.findFormGetComplaintList(params).then(data =>{
            data = data.data;
            if (data.complaintList && data.complaintList.length == 1 && data.complaintList[0]) {
                this.rskRecord.customerNumber = data.complaintList[0].customerNumber;
            }
        });
    }

    getAmDataForCa(sequenceNumber) {
        let params = {
            "amsn":         sequenceNumber,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getAuditListFindForm(params).then(data => {
            data = data.data;
            if (data.auditList && data.auditList.length == 1 && data.auditList[0]) {
                this.rskRecord.rskSupplier = data.auditList[0].supplier,
                this.rskRecord.siteCode = data.auditList[0].siteCode,
                this.rskRecord.rskLocation = data.auditList[0].location,
                this.rskRecord.rskFactoryCode = data.auditList[0].factoryCode,
                this.rskRecord.fracasIdentifier = data.auditList[0].fracasIdentifier,
                this.rskRecord.rskProject = data.auditList[0].project;
                this.rskRecord.rskProgramcode = data.auditList[0].programCode;
                this.onSupplierChange();
            }
        });
    }

    cancelCaLinkedDocumentChanges () {
        if (this.rsknCancelCaLinkedDocument()) {
            if (this.rskLinkedDocumentModifiedRow.rskLinkedDocumentsPk === 0 || this.rskLinkedDocumentModifiedRow.rskLinkedDocumentsPk == undefined || this.rskLinkedDocumentModifiedRow.rskLinkedDocumentsPk == null) {
                this.rskLinkedDocumentGridData.splice(this.rskLinkedDocumentGridData.length - 1, 1);
            } else if (this.rskLinkedDocumentSavedRow) {
                for (let i = 0; i < this.rskLinkedDocumentGridData.length; i++) {
                    if (this.rskLinkedDocumentGridData[i].rskLinkedDocumentsPk === this.rskLinkedDocumentSavedRow.rskLinkedDocumentsPk) {
                        this.rskLinkedDocumentGridData[i] = this.rskLinkedDocumentSavedRow;
                    }
                }
            }
            this.rskLinkedDocumentModified = false;
            this.rskLinkedDocumentModifiedRow = null;
            this.rskLinkedDocumentSavedRow = null;
        }
    }

    parseSerialNumber(number) {
        for (let i = 0; i < number.length; i++) {
            switch (number.substring(i, i + 1)) {
                case '0':
                case '1':
                case '2':
                case '3':
                case '4':
                case '5':
                case '6':
                case '7':
                case '8':
                case '9':
                    return parseInt(number.substring(i, number.length));
                default:
                    break;
            }
        }
        return null;
    }

    getRskLinkedDocument(rsksn, modLinkFrom, modLinkSn, businessUnit) {
        let params = {
            "rsksn":         rsksn,
            "modLinkFrom":  modLinkFrom,
            "modLinkSn":    modLinkSn,
            "businessUnit": businessUnit
        };
        this.rskIdentificationService.getRskLinkedDocumentList(params).then( data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element('#warningMessCa').modal('show');
            } else {
                if (data.linkedDocumentList.length > 0) {
                    for (let i = 0; i < this.rskLinkedDocumentGridData.length; i++) {
                        if (this.rskLinkedDocumentGridData[i].rsksn === data.linkedDocumentList[0].rsksn &&
                           this.rskLinkedDocumentGridData[i].modLinkFrom === data.linkedDocumentList[0].modLinkFrom &&
                           this.rskLinkedDocumentGridData[i].modLinkNum === data.linkedDocumentList[0].modLinkNum &&
                           this.rskLinkedDocumentGridData[i].businessUnit === data.linkedDocumentList[0].businessUnit) {
                            this.rskLinkedDocumentGridData[i] = data.linkedDocumentList[0];
                            this.rskLinkedDocumentGridDataOrig = angular.copy(this.rskLinkedDocumentGridData);
                            break;
                        }
                    }
                }
            }
        } );
    }

    openLinkedDocumentFindForm (rowIndex) {
        let row = this.getFilteredCaLinkedDocumentData()[rowIndex];
        if ((!this.rskLinkedDocumentModified || row.rskLinkedDocumentsPk === this.rskLinkedDocumentModifiedRow.rskLinkedDocumentsPk) &&
           (row.modLinkFrom != this.rskRecord.modLinkFrom || row.modLinkSn != this.rskRecord.modLinkSn) &&
           (this.rskPwadmin && this.rskPwadmin.allowEditCaAssocDocs === 'T' &&
            (this.rskRecord.rskStatus == 'NEW' || (this.rsknEditWithoutReverse && this.rskType.editAssocDocsWoReverse))) &&
           row.modLinkFrom) {
            this.findFormRowIndex = rowIndex;
            if (row.modLinkFrom == 'CA') {
                this.findFormLoaded.correctiveAction = true;
                setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                    openCorrectiveActionFindForm(this, 'CA');
                }, 0);
            } else if (row.modLinkFrom == 'NC') {
                this.findFormLoaded.nonconformance = true;
                setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                    angular.element('#nonconformanceQuery').modal('show');
                    openNonconformanceFindForm(this);
                }, 0);
            } else if (row.modLinkFrom == 'CH') {
                this.findFormLoaded.complaint = true;
                setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                    openComplaintFindForm(this, false);
                }, 0);
            } else if (row.modLinkFrom == 'AM') {
                this.findFormLoaded.audit = true;
                setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                    openAuditFindForm(this, false);
                }, 0);
            }
        }
    }

    navigateToLinkedDocument (rowIndex) {
        let row = this.getFilteredCaLinkedDocumentData()[rowIndex];
        if (row.rskLinkedDocumentsPk &&
           row.modLinkSn &&
           row.modLinkFrom) {
            if (row.modLinkFrom == 'CA') {
                let rsksn = row.modLinkSn;
                this.$state.go('app.riskmanagement.rskidentification', { "rsksn": rsksn, "rskReturnState": this.$state.current.name, "rskReturnStateCasn": this.rskRecord.rsksn }, { "reload": 'app.riskmanagement.rskidentification' });
            } else if (row.modLinkFrom == 'NC') {
                let ncsn = row.modLinkSn;
                this.$state.go('app.nonconformance.ncidentification', { "ncsn": ncsn, "stateToReturn": this.$state.current.name });
            } else if (row.modLinkFrom == 'CH') {
                let chsn = row.modLinkSn;
                this.$state.go('app.complainthandling.chidentification', { "chsn": chsn, "stateToReturn": this.$state.current.name });
            } else if (row.modLinkFrom == 'AM') {
                let amsn = row.modLinkSn;
                this.$state.go('app.auditprocess.auditidentification', { "amsn": amsn, "stateToReturn": this.$state.current.name });
            }
        }
    }

    correctiveActionFindFormGridClickOK(row) {
        if (row) {
            this.updateModLinkNumForFindForm(row.rsknumber);
        }
    }

    nonconformanceFindFormGridClickOK(row) {
        if (row) {
            this.updateModLinkNumForFindForm(row.ncnumber);
        }
    }

    complaintFindFormGridClickOK(row) {
        if (row) {
            this.updateModLinkNumForFindForm(row.chnumber);
        }
    }

    auditFindFormGridClickOK(rows) {
        if (rows && rows.length > 0) {
            this.updateModLinkNumForFindForm(rows[0].amsn.toString());
        }
    }

    updateModLinkNumForFindForm (modLinkNum) {
        let dataGrid = getGridInstance(this.rskLinkedDocumentGridContainer);
        dataGrid.byKey(dataGrid.getKeyByRowIndex(this.findFormRowIndex)).then(data => {
            if (!this.rskLinkedDocumentModifiedRow) {
                this.rskLinkedDocumentModified = true;
                this.rskLinkedDocumentModifiedRow = data;
                if (!this.rskLinkedDocumentSavedRow) {
                    this.rskLinkedDocumentSavedRow = angular.copy(data);
                }
            }
            data.modLinkNum = modLinkNum;
        });
    }

    openCaTypeChangeModal( confirm ) {
        if ( confirm ) {
            this.rskTypeListGridConfig = this.getRskTypeListGrid();
            this.rskTypeListGridConfig.onRowClick = ( e ) => {
                if ( gridDoubleClick( e ) ) {
                    this.changeDocumentType();
                }
            };

            this.riskmanagementservice.getRskTypeList()
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        this.$state.go( 'error', { "data": data.message } );
                    } else {
                        this.rskTypeListGridData = data.rskTypes;
                        angular.element( '#CaChangeSelect' ).modal( 'show' );
                    }
                } );
        } else {
            let warningMessage = this.vari[0].CA_TYPE_CHANGE_WARNING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.openCaTypeChangeModal(true);
                    }
                });
        }
    }

    changeDocumentType() {
        angular.element( '#CaChangeSelect' ).modal( 'hide' );
        let dataGrid = getGridInstance( this.rskTypeListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData( 0 );
        if ( selectedRows.length > 0 ) {
            let rskType = selectedRows[0];
            this.domain.setRskType( rskType );
            this.rskRecord.rsknumber = this.rskRecord.rsknumber.replace(this.rskRecord.rskType, rskType.type);
            this.rskRecord.rskType = rskType.type;
            this.rskRecord.typeRev = rskType.typeRev;
            this.rskRecord.rskRev = "B";
            this.rskRecord.rskWhoResp = this.userData.loginId;
            this.rskType = this.domain.getRskType();
            super.setHeaderInfo(this.rskRecord, this.parentScope);
            this.dataModified();
            this.loadUILayout();
        }
    }

    changeWorkCenter() {
        this.dataModified();
        if (this.rskRecord.workCenter && this.rskRecord.workCenter != "" && this.rskRecord.workCenter != null) {
            let params = {
                "workCenter":   this.rskRecord.workCenter,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.findWorkCenterList(params).then(data =>{
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    if (data.data.workCenterList && data.data.workCenterList.length > 0) {
                        this.rskRecord.workCenterDesc = data.data.workCenterList[0].wcDesc;
                    } else {
                        this.rskRecord.workCenterDesc = "";
                    }
                }
            });
        } else {
            this.rskRecord.workCenterDesc = "";
        }
    }

    // Handle creating NC from other mods
    handleIncomingDataFromOtherModule() {
        this.domain.setIsCaCreating(true);
        // this.domain.rskTypeModified = false;
        // if (this.domain.getNcData().ncRecord && this.domain.getNcData().ncRecord.ncsn) {
        //     this.unlockNc(this.domain.getNcData().ncRecord.ncsn);
        // }
        this.domain.setSelectedListRow(null);
        this.domain.setRskType(this.stateParams.rskType);
    }

    assignDatafromOtherModToCa() {
        this.rskRecord = this.stateParams.rskDataInfo.rskRecordParams.correct;
        this.rskRecord.modLinkNum = this.stateParams.rskDataInfo.rskRecordParams.modLinkNum;
        this.rskData.rskResults = this.rskRecord;
        this.rskRecord.rsknumber = this.rskRecord ? this.rskRecord.rskType + '-NEW' : 'CA-NEW';
        this.loadCustomDataFromOtherModule = true;
        this.saveCustomDataFromOtherModule = true;
    }

    handleCreatedCaRecordFromNC(caRecord) {
        let letterFieldName = this.stateParams.rskDataInfo.letterFieldName;
        // let selectLinesNotSerialNumbers = this.stateParams.rskDataInfo.selectLinesNotSerialNumbers;
        let selectedLetters = this.stateParams.rskDataInfo.selectedLetters;
        let parentLines = this.stateParams.rskDataInfo.parentLines;
        let rskType = this.domain.getRskType();
        let caLineDList = [];
        let self = this;
        for (let j = 0; j < parentLines.length; j++) {
            for (let i = 0; i < selectedLetters.length; i++) {
                if (parentLines[j][letterFieldName] == selectedLetters[i][letterFieldName]) {
                    // parentLines[j].rsknumber = data.rskResults.rsknumber;
                    let calineD = this.getRskLineItem(caRecord.rsksn, i, this.userData.businessUnit, parentLines[j].processCode, parentLines[j].defectLocation, rskType);
                    if ( parentLines[j].nclineMtsn && parentLines[j].nclineMtsn > 0) {
                        calineD.discrepSourceMtsn = parentLines[j].nclineMtsn;
                        calineD.discrepSourceBU = parentLines[j].businessUnit;
                        calineD.discrepSourceModule = this.stateParams.fromModule;
                        calineD.attachmentGrp = parentLines[j].defaultAttachmentGrp;
                    } else if (parentLines[j].loadDefaultDiscrepancyDesc) {
                        calineD.discrepSourceMtsn = parentLines[j].discrepSourceMtsn;
                        calineD.discrepSourceBU = parentLines[j].discrepSourceBU;
                        calineD.discrepSourceModule = parentLines[j].discrepSourceModule;
                        calineD.attachmentGrp = parentLines[j].defaultAttachmentGrp;
                    }
                    caLineDList.push(calineD);
                }
            }
        }
        this.updateDataBasedOnCaType(rskType, caLineDList).then(() => {
            let param_B = {
                "rskLineDList":  caLineDList,
                "rsksn":         caRecord.rsksn,
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId
            };
            return this.dataService.saveCaDiscrepancy(param_B)
                .then(data1 => {
                    data1 = data1.data;
                    $log.info('Received: ', data1);
                    let message = data1.message;
                    if (message) {
                        self.warningMessage = self.getVariMessage(message);
                        angular.element('#warningMessCaIdent').modal('show');
                    } else {
                        this.handleCreatedCaRecordFromOtherMods(caRecord, selectedLetters);
                        // parentScope.createLinkedCaCallback(data.rskResults, self.selectedLetters);
                    }
                });
        });
    }

    updateDataBasedOnCaType(rskType, caLineDList) {
        let defer = $.Deferred();

        this.dataService.getCurrentDBTime().then(data => {
            data = data.data;
            if (data.currentDate) {
                if (rskType.defaultContainDays) {
                    let params = {
                        "businessUnit": this.userData.businessUnit,
                        "indexDate":    data.currentDate,
                        "offset":       rskType.defaultContainDays
                    };
                    this.dataService.getNextDateInRange( params )
                        .then( data => {
                            data = data.data;
                            this.updateContainementDate(data.nextDateInRange, caLineDList);
                            defer.resolve();
                        } );
                } else {
                    this.updateContainementDate(data.currentDate, caLineDList);
                    defer.resolve();
                }
            } else {
                defer.resolve();
            }
        });
        return defer.promise();
    }

    updateContainementDate(dateContainmentDue, caLineDList) {
        for (let i = 0; i < caLineDList.length; i++) {
            caLineDList[i].dateContainmentDue = dateContainmentDue;
        }
    }

    getRskLineItem(rsksn, currentNumber, businessUnit, processCode, defectLocation, rskType) {
        let caLineItem =
        {
            "rsksn":                       rsksn,
            "rskLetter":                   this.getLetterFromNumber(currentNumber),
            "discrepMtsn":                0,
            "revisedBy":                  null,
            "revisedDate":                null,
            "popupComplete":              'F',
            "attachmentGrp":              0,
            "rskCategory":                 '',
            "businessUnit":               businessUnit,
            "revision":                   1,
            "isTextRevised":              'F',
            "processCode":                processCode ? processCode : '',
            "rskLetterOrd":                0,
            "isPopupRevised":             'F',
            "isAttachmentRevised":        'F',
            "eraImplemented":             'F',
            "eraPerformedBy":             '',
            "dateEraComplete":            null,
            "eraMtsn":                    0,
            "eraAttachmentGrp":           0,
            "isEraTextRevised":           'F',
            "isEraAttachmentRevised":     'F',
            "containImplemented":         'F',
            "containPerformedBy":         '',
            "dateContainComplete":        null,
            "containMtsn":                0,
            "containAttachmentGrp":       0,
            "isContainTextRevised":       'F',
            "isContainAttachmentRevised": 'F',
            "d2ProblemDefined":           'F',
            "dateContainmentDue":         null,
            "isLetterDeleted":            'F',
            "defectLocation":             defectLocation ? defectLocation : '',
            "riskCompleted":              'F',
            "riskCompletedBy":            '',
            "dateRiskCompleted":          null,
            "riskMtsn":                   0,
            "riskAttachmentGrp":          0,
            "isRiskTextRevised":          'F',
            "isRiskAttachmentRevised":    'F',
            "riskAssessmentLevel":        ''
        };
        return caLineItem;
    }

    getLetterFromNumber(currentNumber) {
        if (currentNumber < 0) {
            return '';
        }
        let firstLetter = '';
        let secondLetter = '';
        if (currentNumber / 26 < 1) {
            firstLetter = '';
        } else {
            firstLetter = String.fromCharCode((currentNumber / 26) + 64);
        }
        secondLetter = String.fromCharCode((currentNumber % 26) + 65);
        return firstLetter + secondLetter;
    }

    handleCreatedCaRecordFromOtherMods(caRecord, selectedLetters) {
        switch (this.stateParams.fromModule) {
            case "NC":
                this.createLinkedCaFromNCCallback(caRecord, selectedLetters);
                break;
            case "CH":
                this.createLinkedCaFromCHCallback(caRecord, selectedLetters);
                break;
            default:
                break;
        }
    }

    createLinkedCaFromNCCallback(caRecord, selectedLetters) {
        let parentLines = this.stateParams.rskDataInfo.parentLines;
        for (let j = 0; j < parentLines.length; j++) {
            for (let i = 0; i < selectedLetters.length; i++) {
                if (parentLines[j].ncLetter == selectedLetters[i].ncLetter) {
                    parentLines[j].isTextRevised = "F";
                    parentLines[j].isInvestTextRevised = "F";
                    parentLines[j].rsknumber = caRecord.rsknumber;
                }
            }
        }
        let params_C = {
            "ncLineList":   parentLines,
            "ncsn":         caRecord.modLinkSn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId
        };
        return this.dataService.saveNcDiscrepancy( params_C )
            .then( data2 => {
                data2 = data2.data;
                if (data2.message) {
                    let warningMessage = this.vari[0][data2.message] ? this.vari[0][data2.message] : data2.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (this.nonconformancedomain) {
                        this.ncData = this.nonconformancedomain.getNcData();
                        this.ncData.nclines = data2.ncLineList;
                    }
                    this.getRskRecordInfoAfterDescrpCreation();
                    // this.$state.go('app.riskmanagement.rskidentification', { "rsksn": caRecord.rsksn, "rskReturnState": this.$state.current.name });
                }
            });
    }

    createLinkedCaFromCHCallback(caRecord, selectedLetters) {
        if (this.complainthandlingdomain) {
            this.chData = this.complainthandlingdomain.getChData();
            let chProductComplaint = this.chData.chProductComplaint;
            for (let j = 0; j < chProductComplaint.length; j++) {
                for (let i = 0; i < selectedLetters.length; i++) {
                    if (chProductComplaint[j].product.chLetter == selectedLetters[i].chLetter) {
                        chProductComplaint[j].product.rsksn = caRecord.rsksn;
                    }
                }
            }
            let params_C = {
                "chProductComplaint": chProductComplaint,
                "chsn":               caRecord.modLinkSn,
                "businessUnit":       this.userData.businessUnit,
                "loginId":            this.userData.loginId
            };
            return this.dataService.saveChProductComplaint( params_C )
                .then( data2 => {
                    data2 = data2.data;
                    if (data2.message) {
                        let warningMessage = this.vari[0][data2.message] ? this.vari[0][data2.message] : data2.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.chData.chProductComplaint = data2.chProductComplaint;
                        this.getRskRecordInfoAfterDescrpCreation().then(() => {
                            if (!this.objectIsEmpty(this.userData.menuAccessMap.CAtsDiscrepancy336) && this.userData.menuAccessMap.CAtsDiscrepancy336 != 'N') {
                                this.$state.go('app.riskmanagement.rskdiscrepancy');
                            }
                        });
                        // this.$state.go('app.riskmanagement.rskidentification', { "rsksn": caRecord.rsksn, "rskReturnState": this.$state.current.name });
                    }
                });
        }
    }

    getRskRecordInfoAfterDescrpCreation() {
        let params = {
            "rsksn":         this.rskRecord.rsksn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "isCaViewOnly": true,
        };
        return this.rskIdentificationService.getRskData(params)
            .then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element('#warningMessCaIdent').modal('show');
                } else {
                    if (data) {
                        // this.domain.setDomainData( data );
                        super.updateDomainData(data, this.parentScope);
                        this.rskData = data;
                        this.rskRecord = this.rskData.rskResults;
                        this.domain.currentCaRecordIndex = 0;
                        this.domain.setRskRecord(this.rskRecord);
                    }
                }
            });
    }

    supplierDrillDownOpen() {
        this.showInfoDrilldownFrom(this.rskRecord.rskSupplier, this.vari[0].SUPPLIER, this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER, this.rskRecord.siteCode);
    }

    partNumberDrillDownOpen() {
        this.showInfoDrilldownFrom(this.rskRecord.rskPn, this.vari[0].PART_NUMBER, this.enums.INFO_DRILLDOWN_TYPE.PARTNUMBER);
    }

    ownerDrillDownOpen() {
        this.showInfoDrilldownFrom(this.rskRecord.owner, this.vari[0].OWNER, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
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

    openOwnerFindForm() {
        this.findFormLoaded.owner = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#loginIdQuery').modal('show');
            openLoginIdFindForm(this);
        }, 0);
    }

    clickNcLetterResultOkFunction () {
        let dataGrid = getGridInstance( this.associatedNcLetterListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData( 0 );
        if ( selectedRows.length > 0 ) {
            angular.element( '#associatedNcLetterSelect' ).modal( 'hide' );
            this.saveLinkedNcLetterInformation(selectedRows);
        } else {
            this.openAssociatedNcLetterSelectModal(false);
        }
    }

    saveLinkedNcLetterInformation(ncLines) {
        this.linkNcLetter = true;
        let ncLetters = [];
        ncLines.forEach((ncLine) => {
            ncLetters.push(ncLine.ncLetter);
        });
        this.rskLinkedDocumentModifiedRow.ncLetters = ncLetters;
        this.rskLinkedDocumentGridData.forEach((caLinkedDocument)=> {
            if (caLinkedDocument.modLinkNum === this.rskLinkedDocumentModifiedRow.modLinkNum) {
                caLinkedDocument.ncLetters = ncLetters;
            }
        });
        this.saveCaLinkedDocument();
    }

    openAssociatedNcLetterSelectModal( confirm) {
        if ( confirm ) {
            if (!this.associatedNcLetterListGridConfig) {
                this.associatedNcLetterListGridConfig = this.geNcLetterListGrid();
            }
            angular.element( '#associatedNcLetterSelect' ).modal( 'show' );
        } else {
            let warningMessage = this.vari[0].MORE_THAN_ONE_NC_LETTER_EXIST_CHOOSE;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(response => {
                    this.openAssociatedNcLetterSelectModal(true);
                });
        }
    }

    geNcLetterListGrid () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getNcLetterListGridColumns( this.vari[0] );
        gridConfig.selection = {
            "mode": 'multiple'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
        };

        gridConfig.stateStoring = initGridStateStoring( this, this.associatedNcLetterListGridContainer, this.associatedNcLetterListConfigGenericName );
        gridConfig.onToolbarPreparing = ( e ) => getToolBarConfig( e, this, this.associatedNcLetterListGridContainer, this.associatedNcLetterListConfigGenericName, this.gridConfigList, this.vari[0] );

        return gridConfig;
    }

    getNcLetterListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'ncLetter',
                "rskption":   lang.LETTER,
            },
            {
                "alignment": 'center',
                "dataField": 'defectCode',
                "rskption":   lang.DEFECT_CODE,
            }
        ];
        return columns;
    }

    isFieldReadOnly(field) {
        if (this.rskRecord && this.rskType && this.rskPwadmin) {
            let flag = this.rskType[field] ? this.rskType[field] : (this.rskType.rskTypeExt[field] ? this.rskType.rskTypeExt[field] : 'F');
            let pwadminFlag = this.rskRecord.rskStatus == 'CLS' ? this.rskPwadmin.alwEditWoRevCls : this.rskPwadmin.alwEditWoRev;
            return this.domain.getIsCaCreating() ? false : !(pwadminFlag == 'T' && flag == 'T');
        } else {
            return true;
        }
    }

    // CA Associated Part Numbers

    goFirstAssociatedPN() {
        this.associatedPNRowIndex = 0;
        this.selectedAssociatedPN = this.associatedPartNumbersListResult[0];
        this.changeSelectedRow(this.associatedPartNumbersListContainer, this.associatedPNRowIndex);
    }

    goLastAssociatedPN() {
        this.associatedPNRowIndex = this.associatedPartNumbersListResult.length - 1;
        this.selectedAssociatedPN = this.associatedPartNumbersListResult[this.associatedPNRowIndex];
        this.changeSelectedRow(this.associatedPartNumbersListContainer, this.associatedPNRowIndex);
    }

    goBackAssociatedPN() {
        this.associatedPNRowIndex--;
        this.selectedAssociatedPN = this.associatedPartNumbersListResult[this.associatedPNRowIndex];
        this.changeSelectedRow(this.associatedPartNumbersListContainer, this.associatedPNRowIndex);
    }

    goNextAssociatedPN() {
        this.associatedPNRowIndex++;
        this.selectedAssociatedPN = this.associatedPartNumbersListResult[this.associatedPNRowIndex];
        this.changeSelectedRow(this.associatedPartNumbersListContainer, this.associatedPNRowIndex);
    }

    disablePrevAssociatedPN() {
        return (this.associatedPartNumbersListResult && (this.associatedPartNumbersListResult.length < 2 || this.associatedPNRowIndex == 0)) || this.addingAssociatedPN;
    }

    disableNextAssociatedPN() {
        return (this.associatedPartNumbersListResult
            && (this.associatedPartNumbersListResult.length < 2
            || this.associatedPNRowIndex == this.associatedPartNumbersListResult.length - 1))
            || this.addingAssociatedPN;
    }

    disableDeleteAssociatedPN() {
        return (this.associatedPartNumbersListResult && this.associatedPartNumbersListResult.length == 0) || this.addingAssociatedPN;
    }

    closeAssociatedPNModal() {
        if (this.addingAssociatedPN) {
            this.messageDialogBoxService.show(this.getVariMessage("UNSAVED_QUERIES"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    angular.element('#associatedPartNumbersModal').modal('hide');
                }
            });
        } else {
            angular.element('#associatedPartNumbersModal').modal('hide');
        }
    }

    cancelAssociatedPN() {
        this.addingAssociatedPN = false;
        this.associatedPartNumbersList = angular.copy(this.associatedPartNumbersListBeforeInsert);
        this.associatedPNRowIndex = 0;
        if (this.associatedPartNumbersListResult.length > 0) {
            this.changeSelectedRow(this.associatedPartNumbersListContainer, this.associatedPNRowIndex);
        }
    }

    addNewAssociatedPN() {
        this.selectedAssociatedPN = {
            "partDescription":   "",
            "partRevision":      "",
            "rskAssociatedParts": {
                "rsksn":         this.rskRecord.rsksn,
                "businessUnit": this.userData.businessUnit,
                "partNumber":   ""
            }
        };
        this.addingAssociatedPN = true;
        this.associatedPartNumbersList.push(this.selectedAssociatedPN);
        this.associatedPNRowIndex = this.associatedPartNumbersList.length - 1;
        this.changeSelectedRow(this.associatedPartNumbersListContainer, this.associatedPNRowIndex);
    }

    saveAssociatedPN() {
        setTimeout(() => {
            if (this.isNullOrEmpty(this.selectedAssociatedPN.rskAssociatedParts.partNumber)) {
                return;
            }
            let params = {
                "rskAssociatedPartsDTO": this.selectedAssociatedPN,
                "businessUnit":         this.userData.businessUnit
            };
            this.rskIdentificationService.saveCaAssociatedPartNumber(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.addingAssociatedPN = false;
                    this.selectedAssociatedPN = data.rskAssociatedPartsDTO;
                    this.associatedPartNumbersListResult[this.associatedPNRowIndex] = data.rskAssociatedPartsDTO;
                    this.changeSelectedRow(this.associatedPartNumbersListContainer, this.associatedPNRowIndex);
                    let idx = this.associatedPartNumbersList.findIndex(item => item.rskAssociatedParts.partNumber == this.selectedAssociatedPN.rskAssociatedParts.partNumber);
                    if (idx != -1) {
                        this.associatedPartNumbersList[idx] = data.rskAssociatedPartsDTO;
                    }
                    this.associatedPartNumbersListBeforeInsert = angular.copy(this.associatedPartNumbersList);
                }
            });
        }, 0);
    }

    deleteAssociatedPN() {
        let params = {
            "rskAssociatedPartsDTO": this.selectedAssociatedPN,
            "businessUnit":         this.rskRecord.businessUnit
        };
        this.rskIdentificationService.deleteCaAssociatedPartNumber(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let idx = this.associatedPartNumbersList.findIndex(item => item.rskAssociatedParts.partNumber == this.selectedAssociatedPN.rskAssociatedParts.partNumber);
                if (idx != -1) {
                    this.associatedPartNumbersList.splice(idx, 1);
                }
                idx = this.associatedPartNumbersListResult.findIndex(item => item.rskAssociatedParts.partNumber == this.selectedAssociatedPN.rskAssociatedParts.partNumber);
                if (idx != -1) {
                    this.associatedPartNumbersListResult.splice(idx, 1);
                }

                this.associatedPNRowIndex = 0;
                if (this.associatedPartNumbersListResult.length > 0) {
                    this.selectedAssociatedPN = this.associatedPartNumbersListResult[0];
                    this.changeSelectedRow(this.associatedPartNumbersListContainer, this.associatedPNRowIndex);
                }
                this.associatedPartNumbersListBeforeInsert = angular.copy(this.associatedPartNumbersList);
            }
        });
    }

    getAssociatedPartNumbersGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.rskIdentificationService.getAssociatedPartNumbersColumns(this.vari[0], this);
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            this.associatedPartNumbersListResult = e.component.getVisibleRows().map(row => row.data);
            if (this.associatedPartNumbersListResult && this.associatedPartNumbersListResult.length > 0) {
                let dataGrid = e.component;
                if (dataGrid) {
                    let keys = dataGrid.getSelectedRowKeys();
                    if (keys.length == 0) {
                        dataGrid.selectRowsByIndexes(0);
                        if (!this.addingAssociatedPN) {
                            this.associatedPNRowIndex = 0;
                        }
                    }
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            if (!this.addingAssociatedPN) {
                this.selectedAssociatedPN = e.selectedRowsData[0];
                this.origSelectedAssocPn = angular.copy(this.selectedAssociatedPN);
                this.associatedPNRowIndex = this.associatedPartNumbersListResult.indexOf(e.selectedRowsData[0]);
            } else {
                this.changeSelectedRow(this.associatedPartNumbersListContainer, this.associatedPNRowIndex);
            }
        };
        gridConfig.onCellClick = (e) => {
            if (this.addingAssociatedPN) {
                e.rskncel = true;
            } else {
                this.associatedPNRowIndex = this.associatedPartNumbersListResult.indexOf(e.data);
                this.changeSelectedRow(this.associatedPartNumbersListContainer, this.associatedPNRowIndex);
            }
        };
        gridConfig.onEditingStart = (e) => {
            let index = this.associatedPartNumbersListResult.indexOf(e.data);
            if (this.rskRecord.rskStatus != "NEW" || !this.domain.userHasEditAccess) {
                e.rskncel = true;
            } else if (this.addingAssociatedPN && this.associatedPNRowIndex != index) {
                e.rskncel = true;
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'caAssociatedParts.partNumber') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.rskAssociatedParts.partNumber) {
                            container.append(`${options.data.rskAssociatedParts.partNumber} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (self.rskRecord.rskStatus == 'NEW' && self.domain.userHasEditAccess) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openPartNumberFindForm(${options.rowIndex})"></i>`)(self.identScope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>').appendTo(cellElement).dxTextBox({
                            "value":     options.data.rskAssociatedParts.partNumber,
                            "inputAttr": {
                                'style': "text-transform: uppercase"
                            },
                            "onValueChanged": (e) => {
                                let partNumber = e.value ? e.value : "";
                                self.validatePartNumber(partNumber, options);
                            },
                            "onKeyDown": (e) => {
                                if (e.event.keyCode == 9 || e.event.keyCode == 13) {
                                    let partNumber = e.event.target.value ? e.event.target.value : "";
                                    self.validatePartNumber(partNumber, options);
                                }
                            }
                        });
                        if (self.rskRecord.rskStatus == 'NEW' && self.domain.userHasEditAccess) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openPartNumberFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.identScope));
                        }
                    };
                }
            });
        };
        gridConfig.stateStoring = initGridStateStoring(this, this.associatedPartNumbersListContainer, this.associatedPartNumbersListGenericName);
        gridConfig.onToolbarPreparing = (e) => getToolBarConfig(e, this, this.associatedPartNumbersListContainer, this.associatedPartNumbersListGenericName, this.associatedPartNumbersGridConfig, this.vari[0]);
        return gridConfig;
    }

    openAssociatedPartNumbersModal() {
        this.addingAssociatedPN = false;
        this.associatedPartNumbersListContainer = this.enums.ASSOCIATED_PART_NUMBERS_LIST_GRID_CONTAINER;
        this.associatedPartNumbersListGenericName = this.enums.ASSOCIATED_PART_NUMBERS_LIST_GRID_GENERIC_NAME;
        this.associatedPartNumbersGridConfig = this.getAssociatedPartNumbersGridConfig();
        let params = {
            "rsksn":         this.rskRecord.rsksn,
            "businessUnit": this.rskRecord.businessUnit
        };
        this.rskIdentificationService.getRskAssociatedPartNumbersList(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.associatedPartNumbersList = data.rskAssociatedPartsList ? data.rskAssociatedPartsList : [];
                this.associatedPartNumbersListBeforeInsert = angular.copy(this.associatedPartNumbersList);
                angular.element('#associatedPartNumbersModal').modal('show');
            }
        });
    }

    changeSelectedRow(gridContainer, index) {
        let dataGrid = getGridInstance(gridContainer);
        dataGrid.selectRowsByIndexes(index);
    }

    validatePartNumber(partNumber, options) {
        this.addingAssociatedPN = true;
        partNumber = partNumber.toUpperCase();
        options.setValue(partNumber);

        let dataGrid = getGridInstance(this.associatedPartNumbersListContainer);
        let idx = dataGrid.getRowIndexByKey(options.key);

        let itemMaster = this.associatedPartNumbersList.find(item => {
            if (this.selectedAssociatedPN.rskAssociatedParts.rskAssociatedPartsPk != item.rskAssociatedParts.rskAssociatedPartsPk && item.rskAssociatedParts.partNumber == partNumber) {
                return item;
            }
        });

        if (itemMaster || this.rskRecord.rskPn == partNumber) {
            dataGrid.cellValue(idx, "rskAssociatedParts.partNumber", "");
            dataGrid.cellValue(idx, "partDescription", "");
            dataGrid.cellValue(idx, "partRevision", "");
            this.messageDialogBoxService.show(this.getVariMessage("PART_NUMBER_ALREADY_ASSOCIATED_WITH_CA"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }

        this.getPartNumberList().then(() => {
            itemMaster = this.partNumberList.find(item => {
                if (item.partNumber === partNumber) {
                    return item;
                }
            });
            if (itemMaster) {
                dataGrid.cellValue(idx, "partDescription", itemMaster.partDesc);
                dataGrid.cellValue(idx, "partRevision", itemMaster.partRevision);
            } else if (this.rskType.pnValidate == 'V') {
                this.messageDialogBoxService.show(this.getVariMessage("INVALID_PART_NUM"), this.enums.MESSAGE_DIALOG_BOX.OK);
                dataGrid.cellValue(idx, "rskAssociatedParts.partNumber", "");
                dataGrid.cellValue(idx, "partDescription", "");
                dataGrid.cellValue(idx, "partRevision", "");
            }
        });
    }

    getPartNumberList() {
        if (this.partNumberList && this.partNumberList.length > 0) {
            return Promise.resolve();
        }
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        return this.rskIdentificationService.getPartNumberList(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.partNumberList = angular.copy(data.gItemMasterList);
            }
        });
    }
}

export default RskIdentificationController;
