// LINT_TAG 257F11428A96D98B72B0F5446C0D5BABDAC3D16F08260AD1695D09566F66F903
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import * as dx from 'devextreme/dist/js/dx.all';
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
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import { openChangeManagementFindForm } from '../../common/changeManagementFindForm/changeManagementFindForm.controller';

class CaIdentificationController extends CorrectiveActionController {
    constructor(caIdentificationService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $location, $timeout, caTypeDomain, messageDialogBoxService, $compile, nonconformancedomain, complainthandlingdomain, notificationService, changeManagementDomain ) {
        super('caIdentification', dataService, correctiveactiondomain, caIdentificationService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService, $compile, notificationService );
        this.stateName = $state.current.name;
        this.state = $state;
        this.stateParams = $stateParams;
        this.location = $location;
        this.caIdentificationService = caIdentificationService;
        this.messageDialogBoxService = messageDialogBoxService;
        if (this.stateParams && this.stateParams.amIdentificationParams) {
            this.domain.setAmIdentificationParams(this.stateParams.amIdentificationParams);
        }
        this.complainthandlingdomain = complainthandlingdomain;
        this.nonconformancedomain = nonconformancedomain;
        this.changeManagementDomain = changeManagementDomain;
        this.associatedNcLetterListGridContainer = 'associatedNcLetterListGridContainer';
        this.associatedNcLetterListConfigGenericName = 'ncletterlist';
        this.associatedNcLetterListGridData = [];
        //if redirected from a ca-link
        let url = new URL(window.location.href);
        if (url && url.searchParams && url.searchParams.get("casn"))  {
            let casn = url.searchParams.get("casn");
            if (casn) {
                this.casn = casn;
            }
        } else {
            this.casn = $stateParams.casn;
            this.goToApprovals = $stateParams.goToApprovals;
            if ($stateParams && $stateParams.caReturnStateCasn) {
                this.domain.caReturnStateCasn = $stateParams.caReturnStateCasn;
            }
        }
        this.domain.sName = $state.current.name;

        this.domain.caReturnState = this.domain.caReturnState ? this.domain.caReturnState : $stateParams.caReturnState;
        this.isFromCaUIConfig = false;
        this.continueWithoutSaving = false;
        this.isPoValid = true;
        this.parentScope = $scope.$parent.$parent.vm;
        this.caData = {};
        this.caRecord = {};
        this.supportedModules = [ { "modLinkFrom": 'AM' },
            { "modLinkFrom": 'CA' },
            { "modLinkFrom": 'CH' },
            { "modLinkFrom": 'NC' },
            { "modLinkFrom": 'FME' },
            { "modLinkFrom": 'RSK' },
            { "modLinkFrom": 'CM' },
        ];
        this.conditionalModules = [ 'FME', 'RSK', 'CM' ];
        this.caLinkedDocumentGridContainer = this.enums.CA_LINKED_DOCUMENT_GRID_CONTAINER;
        this.caLinkedDocumentGridGenericName = this.enums.CA_LINKED_DOCUMENT_GRID_GENERIC_NAME;
        this.caLinkedDocumentGridConfig = null;
        this.caLinkedDocumentGridData = [];
        this.setIsStatusViewOnly(false);
        this.canEditThisStatus = false;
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
            this.casn = null;
            this.caTypeDomain = caTypeDomain;
            this.domain.setCaType(this.caTypeDomain.currentSelectedRecord);
            this.caType = this.domain.getCaType();
            // this.caTypeOrig = angular.copy(this.caType);

            $scope.$on('CANCEL_CA_TYPE_CHANGES', () => {
                // this.caTypeDomain.currentSelectedRecord = angular.merge(this.caTypeDomain.currentSelectedRecord, this.caTypeOrig);
                this.$state.go(this.stateName, {}, { "reload": this.stateName });
            });

            $scope.$on('CA_TYPE_RECORD_CHANGED', () => {
                // this.caTypeOrig = angular.copy(this.caTypeDomain.currentSelectedRecord);
            });

            $scope.$on('CA_TYPE_RECORD_CHANGED_CHILD', () => {
                this.$state.go( this.stateName, {}, { "reload": this.stateName } );
            });

            this.setLanguageFromUiConfiguration();
        }

        if (this.stateParams.isCreateFromOtherMod) {
            this.handleIncomingDataFromOtherModule();
        }

        $scope.$on('tip:logout', () => {
            $log.info("caIdent tip:logout");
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
            self.caRecord = {};
            self.domain.setIsCaCreating(true);
            self.caData = self.domain.getCaData();
            self.caPwadmin = self.domain.getCaPwadmin() ? self.domain.getCaPwadmin() : self.caData.caPwadmin;
            self.caType = self.caData.caTypes ? self.caData.caTypes : self.domain.getCaType();
            self.initUISortingOptions();
            self.loadCAIdentificationData();
            self.showCaLinkedDocuments();
            //self.$state.go( 'app.correctiveaction.caidentification', {}, { "reload": true } );
        });

        $scope.$on('CUSTOM_DATE_TIME_MODIFIED', function () {
            self.dataModified();
        });

        setTimeout(() => {

        }, 0);

        $scope.$on('UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("CAIdentificationParentId", displayAdminPane);

        this.activate();
        this.$compile = $compile;
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "caTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
    }

    activate() {
        super.activate();
        this.userData = this.dataService.getUser().getUserData();
        this.loadDataBasedOnPreviousState();
        this.lookUp = {};
        this.caRecord = {};
        if (this.casn) {
            let params = {
                "casn":         this.casn,
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId,
                "isCaViewOnly": true,
            };
            this.caIdentificationService.getCaData(params)
                .then(data => {
                    if (data.message && data.messageType === 'ERROR') {
                        this.$state.go('error', { "data": data.message });
                    } else {
                        if (data) {
                            // this.domain.setDomainData( data );
                            super.updateDomainData(data, this.parentScope);
                            this.caData = data;
                            this.caRecord = this.caData.caResults ? this.caData.caResults : this.caRecord;
                            // super.setHeaderInfo( this.caRecord, this.parentScope );

                            // this.domain.setCaGridList( [] );
                            this.domain.currentCaRecordIndex = 0;
                            this.domain.setCaRecord(this.caRecord);
                            // this.domain.currentGridResults = [];
                            if (this.goToApprovals) {
                                this.$state.go("app.correctiveaction.caapprovals", {});
                            } else {
                                this.caPwadmin = this.domain.getCaPwadmin() ? this.domain.getCaPwadmin() : this.caData.caPwadmin;
                                this.caType = this.caData.caTypes ? this.caData.caTypes : this.domain.getCaType();
                                this.initUISortingOptions();
                                this.loadCAIdentificationData();
                                this.showCaLinkedDocuments();
                            }
                        }
                    }
                });
        } else {
            this.caData = this.domain.getCaData();
            this.caRecord = this.caData.caResults ? this.caData.caResults : this.caRecord;
            this.caPwadmin = this.domain.getCaPwadmin() ? this.domain.getCaPwadmin() : this.caData.caPwadmin;
            this.caType = this.caData.caTypes ? this.caData.caTypes : this.domain.getCaType();
            if (this.stateParams.isCreateFromOtherMod) {
                this.assignDatafromOtherModToCa();
            }
            super.setHeaderInfo(this.caRecord, this.parentScope);
            this.initUISortingOptions();
            this.loadCAIdentificationData();
            this.showCaLinkedDocuments();
        }
    }

    loadDataBasedOnPreviousState() {
        if (this.state.previousState.name == "app.auditprocess.auditresult" && !this.stateParams.casn) {    //Do not go inside if we have casn already
            console.log("Generated Ca Info:", this.stateParams);
            super.updateDomainData(this.stateParams.caParams, this.parentScope);
            this.insertAssociateDocRec("AM", this.stateParams.caParams.caResults.modLinkSn);
            this.domain.isCAFromAM = true;
        } else if (this.state.previousState.name.includes('app.statisticalprocesscontrol') && this.stateParams.caParams) {
            this.domain.setCaReturnState(this.stateParams.caReturnState);
            super.updateDomainData(this.stateParams.caParams, this.parentScope);
        } else if (this.state.previousState.name.includes('app.nonconformance') && this.stateParams.caParams) {
            this.domain.setCaReturnState(this.stateParams.caReturnState);
            super.updateDomainData(this.stateParams.caParams, this.parentScope);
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

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.criticalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.quantityView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.standardView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.partView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.popupView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    dataModified() {
        this.userAcceptedAllWarnings = false;
        this.userAcceptedClientWarnings = false;
        this.domain.setIsCaUpdating(true);
        //Lock the record
        if (this.domain.lockedSn != this.caRecord.casn) {
            super.lockCa(this.caRecord.casn);
        }
    }

    defaultUiFields() {
        this.adminDrawerView = [
            {
                "id":                      "caProjectDesc",
                "elementType":             "input",
                "displayLabelID":          "PROJECT_DESC",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "caRecord",
                "bindValue":               "caProjectDesc",
                "maxlength":               60,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PROJECT_DESC"
            },
        ];
        this.popupView = [];
        this.criticalView = [
            {
                "id":                      "caSummary",
                "elementType":             "textareaForTextSummary",
                "displayLabelID":          "CA_SUMMARY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "maxlength":               '255',
                "dataSourceName":          "caRecord",
                "bindValue":               "caSummary",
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
                "id":                      "caPo",
                "elementType":             "searchableinput",
                "displayLabelID":          "PO_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "caRecord",
                "bindValue":               "caPo",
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
                "id":                      "caLn",
                "elementType":             "number",
                "displayLabelID":          "PO_LINE_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "caRecord",
                "bindValue":               "caLn",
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
                "dataSourceName":          "caRecord",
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
                "dataSourceName":          "caRecord",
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
                "id":                      "caDateCreat",
                "elementType":             "date",
                "displayLabelID":          "DATE_CREATED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "caRecord",
                "bindValue":               "caDateCreat",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_CREATED"
            },
            {
                "id":                      "caSupPn",
                "elementType":             "searchableinput",
                "displayLabelID":          "SUPPLIER_PART_NUMBER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "caRecord",
                "bindValue":               "caSupPn",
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
                "id":                      "caSupplier",
                "elementType":             this.userData.restrictSupplier ? "dropdown" : "searchableinput",
                "displayLabelID":          "SUPPLIER",
                "isVisible":               true,
                "isRequired":              true,
                "isReadOnly":              false,
                "dataSourceName":          "caRecord",
                "bindValue":               "caSupplier",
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
                "dataSourceName":          "caRecord",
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
                "id":                      "caLocation",
                "elementType":             this.userData.restrictSupplier ? "dropdown" : "searchableinput",
                "displayLabelID":          "LOCATION_CODE",
                "isVisible":               true,
                "isRequired":              true,
                "isReadOnly":              false,
                "dataSourceName":          "caRecord",
                "bindValue":               "caLocation",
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
                "elementType":             "lowercasesearchableinput",
                "displayLabelID":          "WORK_SUPERVISOR",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caRecord",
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
                "dataSourceName":          "caRecord",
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
                "dataSourceName":    "caRecord",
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
                "dataSourceName":          "caRecord",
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
                "id":                      "caLotQty",
                "elementType":             "number",
                "displayLabelID":          "LOT_QTY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "caRecord",
                "bindValue":               "caLotQty",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "LOT_QUANTITY"
            },
            {
                "id":                      "caQtyInsp",
                "elementType":             "number",
                "displayLabelID":          "INSPECTED_QTY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "caRecord",
                "bindValue":               "caQtyInsp",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "INSPECTION_QUANTITY"
            },
            {
                "id":                      "caQtyNc",
                "elementType":             "number",
                "displayLabelID":          "NONCONFORMING_QTY",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "caRecord",
                "bindValue":               "caQtyNc",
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
            "id":                      "caPn",
            "elementType":             "searchableinput",
            "displayLabelID":          "PART_NUMBER",
            "isVisible":               true,
            "isReadOnly":              true,
            "isRequired":              false,
            "drawRedBorder":           false,
            "dataSourceName":          "caRecord",
            "bindValue":               "caPn",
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
            "dataSourceName":          "caRecord",
            "bindValue":               "partDescription",
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PART_DESCRIPTION"
        },
        {
            "id":                      "caPnRev",
            "elementType":             "input",
            "displayLabelID":          "PART_REVISION",
            "isVisible":               true,
            "isReadOnly":              true,
            "isRequired":              false,
            "drawRedBorder":           false,
            "dataSourceName":          "caRecord",
            "bindValue":               "caPnRev",
            "maxlength":               20,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "PART_REVISION"
        },
        {
            "id":                      "caCommodity",
            "elementType":             "input",
            "displayLabelID":          "COMMODITY_CODE",
            "isVisible":               true,
            "isReadOnly":              true,
            "isRequired":              false,
            "drawRedBorder":           false,
            "dataSourceName":          "caRecord",
            "bindValue":               "caCommodity",
            "maxlength":               81,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "COMMODITY_CODE"
        },
        {
            "id":                      "caModelNumber",
            "elementType":             "input",
            "displayLabelID":          "CA_MODEL_NUMBER",
            "isVisible":               true,
            "isReadOnly":              true,
            "isRequired":              false,
            "drawRedBorder":           false,
            "dataSourceName":          "caRecord",
            "bindValue":               "caModelNumber",
            "maxlength":               50,
            "isLockIconVisible":       false,
            "isRequiredIconVisible":   false,
            "isLookupIconVisible":     false,
            "isNullIconVisible":       false,
            "isValidationIconVisible": false,
            "helpdoc_key":             "MODEL_NUMBER"
        },
        {
            "id":                      "caPartCriticality",
            "elementType":             "dropdown",
            "displayLabelID":          "PART_CRITICALITY",
            "isVisible":               true,
            "isReadOnly":              true,
            "isRequired":              false,
            "drawRedBorder":           false,
            "dataSourceName":          "caRecord",
            "dropdownselection":       "partCriticalityList",
            "bindValue":               "caPartCriticality",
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
            "dataSourceName":          "caRecord",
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
            "dataSourceName":          "caRecord",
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
            "dataSourceName":          "caRecord",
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
            "id":                      "caEndItemSn",
            "elementType":             "input",
            "displayLabelID":          "END_ITEM_SN",
            "isVisible":               true,
            "drawRedBorder":           false,
            "isReadOnly":              false,
            "dataSourceName":          "caRecord",
            "bindValue":               "caEndItemSn",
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
            "dataSourceName":          "caRecord",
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
            "dataSourceName":          "caRecord",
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
                "id":                      "caDateReq",
                "elementType":             "date",
                "displayLabelID":          "DATE_RESPONSE_DUE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "caRecord",
                "bindValue":               "caDateReq",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_RESPONSE"
            },
            {
                "id":                      "caContract",
                "elementType":             "searchableinput",
                "displayLabelID":          "CONTRACT",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "caRecord",
                "bindValue":               "caContract",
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
                "id":                      "caDrawNum",
                "elementType":             "input",
                "displayLabelID":          "DRAWING_NUMBER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "caRecord",
                "bindValue":               "caDrawNum",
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
                "dataSourceName":          "caRecord",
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
                "id":                      "caBuyer",
                "elementType":             "input",
                "displayLabelID":          "BUYER",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "caRecord",
                "bindValue":               "caBuyer",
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
                "dataSourceName":          "caRecord",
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
                "id":                      "caInspector",
                "elementType":             "input",
                "displayLabelID":          "AUTHOR",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "caRecord",
                "bindValue":               "caInspector",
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
                "id":                      "caDrawRev",
                "elementType":             "input",
                "displayLabelID":          "DRAWING_REVISION",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "caRecord",
                "bindValue":               "caDrawRev",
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
                "id":                      "caExtension",
                "elementType":             "date",
                "displayLabelID":          "DATE_EXTENDED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "caRecord",
                "bindValue":               "caExtension",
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
                "dataSourceName":          "caRecord",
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
                "dataSourceName":          "caRecord",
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
                "dataSourceName":          "caRecord",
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
                "dataSourceName":          "caRecord",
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
                "dataSourceName":          "caRecord",
                "bindValue":               "dateModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":                      "caFactoryCode",
                "elementType":             (this.caData.caTypes && this.caData.caTypes.useCaTypeToFactory == "T") ? "dropdown" : "searchableinput",
                "displayLabelID":          "FACTORY_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "caRecord",
                "bindValue":               "caFactoryCode",
                "ngChangeEventName":       "dataModified",
                "dropdownselection":       "factoryList",
                "ngClickEventName":        (this.caData.caTypes && this.caData.caTypes.useCaTypeToFactory == "T") ? null : "openFactoryFindForm",
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false, // true,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "FACTORY_CODE"
            },
            {
                "id":                      "caProgramcode",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROGRAM_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "caRecord",
                "bindValue":               "caProgramcode",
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
                "id":                      "caProject",
                "elementType":             "searchableinput",
                "displayLabelID":          "PROJECT",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "caRecord",
                "bindValue":               "caProject",
                "ngClickEventName":        "projectFindForm",
                "ngBlurEventName":         "lookUpProject",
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
                "dataSourceName":          "caRecord",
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
                "dataSourceName":          "caRecord",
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
                "elementType":             "tipDate",
                "displayLabelID":          "CUSTOMER_DUE_DATE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              true,
                "dataSourceName":          "caRecord",
                "bindValue":               "customerDueDate",
                "max":                     "9999-12-31",
                "min":                     "1900-01-01",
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
                "dataSourceName":          "caRecord",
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
                "isVisible":               this.caPwadmin.allowFracasReporting == 'T',
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "caRecord",
                "bindValue":               "fracasIdentifier",
                "dropdownselection":       "fracasIdentifierList",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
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
                "dataSourceName":          "caRecord",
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
                "dataSourceName":          "caRecord",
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
                "dataSourceName":          "caRecord",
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
                "id":                      "caPriority",
                "elementType":             "input",
                "displayLabelID":          "PRIORITY_RATING",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "caRecord",
                "bindValue":               "caPriority",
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
                "dataSourceName":          "caRecord",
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

        if (this.isFromCaUIConfig && this.caTypeDomain) {
            [ ...this.criticalView,
                ...this.quantityView,
                ...this.partView,
                ...this.standardView
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "caTypeDomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    drilldownCaInspector() {
        if (this.caRecord) {
            this.findFormLoaded.infoDrillDown = true;
            setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                this.viewInfoDrilldown(this.caRecord.caInspector, this.vari[0].AUTHOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            }, 0);
        }
    }

    drilldownWhoModified() {
        if (this.caRecord) {
            this.findFormLoaded.infoDrillDown = true;
            setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                this.viewInfoDrilldown(this.caRecord.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            }, 0);
        }
    }

    loadCAIdentificationData() {
        this.bindDataToScreen();
        // if (this.caRecord && this.caRecord.casn > 0) {
        //     super.lockCa(this.caRecord.casn);
        // }
    }

    processIdentification(path) {
        this.location.path(path);
    }

    /** bindDataToScreen binds the CA information to the UI: Fields, grids and the CA Objective attachment bar. */
    bindDataToScreen() {
        this.caRecord = this.caData.caResults ? this.caData.caResults : this.caRecord;

        this.populateCodes();
        if (this.domain.getIsCaCreating()) {
            this.caRecord.caDateCreat = this.dateToFrmtDate(new Date());
            if (this.userData.restrictCustomer) {
                this.caRecord.customerNumber = this.userData.restrictCustomer;
            }
        }
        this.loadUILayout();
        if (this.userData.restrictSupplier) {
            this.caRecord.businessUnit = this.userData.businessUnit;
            this.getDefaultContacts();
        }
    }

    navigateToIdentification(params) {
        this.$state.go('app.auditprocess.auditidentification', params);
    }

    populateCodes(lookUpArrayIsReady) {
        if (this.caRecord) {
            this.caRecord.supplierList = [];
            this.caRecord.siteCodeList = [];
            if (this.userData.suppliers) {
                for (var i = 0; i < this.userData.suppliers.length; i++) {
                    this.caRecord.supplierList.push(this.userData.suppliers[i]);
                }

                if (lookUpArrayIsReady && (!this.caRecord.caSupplier || this.domain.getIsCaCreating())) {
                    //Auto select the supplier if there is only one to select and then lock the field
                    if (this.caRecord.supplierList.length == 1) {
                        this.caRecord.caSupplier = this.caRecord.supplierList[0];
                        this.lookUpUIElementById.caSupplier.isReadOnly = true;
                    } else if (this.caRecord.supplierList.indexOf(this.userData.restrictSupplier) > -1) {
                        //Auto select default supplier if there is multiple available in list when no supplier is present or creating new CA record
                        this.caRecord.caSupplier = this.userData.restrictSupplier;
                    }
                }
            }
            this.caRecord.supplierList.sort();

            this.updateFactoryList();
            this.updateSiteCode(lookUpArrayIsReady);
            this.updateLocationCode();
            this.updatefracasIdentifierList();
            this.updatePartCriticalityList();
        }
    }

    updateFactoryList() {
        this.caRecord.factoryList = [];
        this.domain.factoryListCache = this.domain.factoryListCache ? this.domain.factoryListCache : {};
        if (this.caType) {
            let params = {
                "caType":       this.caType.type,
                "caTypeRev":    this.caType.typeRev,
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit,
            };
            let key = JSON.stringify(params);
            if (this.domain.factoryListCache[key]) {
                this.caRecord.factoryList = this.domain.factoryListCache[key];
            } else {
                this.caIdentificationService.getCaFactoryCodes(params)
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
                            this.caRecord.factoryList = data.factoryCodes;
                            this.domain.factoryListCache[key] = data.factoryCodes;
                        }
                    });
            }
        }
    }

    updatefracasIdentifierList() {
        let self = this;
        if (this.caType && this.caType.validateFracasIdentifier != 'V') {
            this.caRecord.fracasIdentifierList = [ "" ];
        } else {
            this.caRecord.fracasIdentifierList = [];
        }

        if (!super.objectIsEmpty(this.caData) && this.caData.gfracasIdentifierList) {
            this.caData.gfracasIdentifierList.forEach(function (code) {
                self.caRecord.fracasIdentifierList.push(code.fracasIdentifier);
            });
            self.caRecord.fracasIdentifierList.sort();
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
                        self.caRecord.fracasIdentifierList.push(code);
                    });
                }
            });
        }
    }

    updatePartCriticalityList() {
        let self = this;
        this.caRecord.partCriticalityList = [ "" ];

        if (!super.objectIsEmpty(this.caData) && this.caData.gpartCriticalityList) {
            this.caData.gpartCriticalityList.forEach(function (code) {
                self.caRecord.partCriticalityList.push(code.partCriticalityCode);
            });
        } else {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "rStatus":      "A"
            };
            this.dataService.listPartCriticalities(params).then(result => result.data).then(data => {
                if (data.partCriticalityList) {
                    this.caData.gpartCriticalityList = data.partCriticalityList;
                    data.partCriticalityList.forEach(code => {
                        self.caRecord.partCriticalityList.push(code.partCriticalityCode);
                    });
                }
            });
        }
        self.caRecord.partCriticalityList.sort();
    }

    updateReleaseNum() {
        if (this.caRecord && this.caRecord.caPo) {
            this.caRecord.releaseNum = 0;
        } else if (this.caRecord) {
            this.caRecord.releaseNum = null;
        }
        this.dataModified();
    }

    onSupplierChange() {
        this.updateSiteCode();
        this.dataModified();
    }

    updateSiteCode(lookUpArrayIsReady) {
        if (this.caRecord) {
            if (this.userData.restrictSupplier) {
                this.caRecord.siteCodeList = [ "" ];
                let caSupplier = this.caRecord.caSupplier;
                for (var i in this.userData.supplierSiteCodeMap[caSupplier]) {
                    this.caRecord.siteCodeList.push(this.userData.supplierSiteCodeMap[caSupplier][i]);
                }
                this.caRecord.siteCodeList.sort();
                if (lookUpArrayIsReady) {
                    //Auto select the supplier if there is only one to select and then lock the field
                    if (this.caRecord.supplierList.length == 1 && this.caRecord.siteCodeList.length == 1) {
                        this.caRecord.siteCode = this.caRecord.siteCodeList[0];
                        this.lookUpUIElementById.siteCode.isReadOnly = true;
                    } else {
                        //Auto select default site code if there is multiple available in list when no Site Code is present or creating new CA record
                        if (this.userData.businessUnitObj.activateSupplierBySiteCode == 'T'
                            && this.caRecord.siteCodeList.indexOf(this.userData.restrictSupplierSite) > -1
                            && (!this.caRecord.siteCode || this.domain.getIsCaCreating())) {
                            this.caRecord.siteCode = this.userData.restrictSupplierSite;
                        }
                    }
                }
                //Clear the sitecode on supplier number change
                if (this.caRecord.siteCodeList && this.caRecord.siteCode && this.caRecord.siteCodeList.indexOf(this.caRecord.siteCode) < 0) {
                    this.caRecord.siteCode = "";
                }
                if (this.isNullOrUndefined(this.caRecord.siteCode)) {
                    this.caRecord.siteCode = "";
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
            this.caIdentificationService.getLocationCodes(params).then(data => {
                if (data.message) {
                //
                } else {
                    this.caRecord.locationCodeList = data.locationCodesStringList;
                    this.domain.locationCodeList = data.locationCodesStringList;
                    this.caRecord.locationCodeList.sort();
                }
            });
        } else {
            this.caRecord.locationCodeList = this.domain.locationCodeList;
            this.caRecord.locationCodeList.sort();
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.caRecord && this.caRecord.caSupplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.caRecord.caSupplier
            };
            this.caIdentificationService.validateSupplier(params).then(data => {
                this.caRecord.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
                if (this.caRecord.siteCodeList && this.caRecord.siteCode && this.caRecord.siteCodeList.indexOf(this.caRecord.siteCode) < 0) {
                    this.caRecord.siteCode = "";
                }
                if (this.isNullOrUndefined(this.caRecord.siteCode)) {
                    this.caRecord.siteCode = "";
                }
            });
        }
    }

    lookUpPO() {
        this.isPoValid = true;
        if (!this.caData.caTypes || !this.caRecord || this.caType.poNumberValidate === "O" || this.caType.poNumberValidate === "D") {
            return this.isPoValid;
        }
        console.log('ngblur');
        let params = {
            // supplierNum: this.caRecord.caSupplier,
            "businessUnit": this.userData.businessUnit,
            "poNumber":     this.caRecord.caPo,
            "poLine":       this.caRecord.caLn,
            "releaseNum":   this.caRecord.releaseNum
        };
        if (params.poNumber && (params.poLine || params.poLine == 0) && (params.releaseNum || params.releaseNum == 0)) {
            return this.caIdentificationService.validatePO(params)
                .then(data => {
                    let message = data.message;
                    if (message) {
                        if (message.indexOf("exception") >= 0) {
                            this.warningMessage = message;
                            angular.element('#warningMessCaIdent').modal('show');
                            this.poValidationFailure();
                        } else {
                            if (this.caType.poNumberValidate === 'L') {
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
            this.caRecord.caSupplier = "";
            this.caRecord.siteCode = "";
            this.lookUpUIElementById.caSupplier.isReadOnly = false;
            this.lookUpUIElementById.siteCode.isReadOnly = false;
        }
        this.isPoValid = false;
    }

    poValidationSuccess() {
        this.caRecord.caPn = data.partNumber;
        this.caRecord.mfgPartNumber = data.mfgPartNumber;
        this.caRecord.caCommodity = data.commRefNum;
        this.caRecord.caPnRev = data.partRevision;
        this.caRecord.partDescription = data.partDesc;
        this.caRecord.mslLevel = data.mslLevel;
        this.caRecord.caBuyer = data.partBuyer;
        this.caRecord.caModelNumber = data.modelNumber;
        this.caRecord.caPartCriticality = data.partCriticalityCode;
        this.caRecord.caSupplier = data.supplier;
        this.caRecord.siteCode = data.siteCode;
        this.updateSiteCode();
        // data.siteCode? this.caRecord.siteCodeList = [data.siteCode] : [];
        this.lookUpUIElementById.caSupplier.isReadOnly = true;
        this.lookUpUIElementById.siteCode.isReadOnly = true;
        this.isPoValid = true;
    }

    updateViews() {
        $log.info('updateViews');
        super.formatDatesUX(this.caRecord);
        this.populateCodes(this.lookUpUIElementById);
        if (this.caRecord) {
            this.caRecordOrig = angular.copy(this.caRecord);
        }
        this.loadCustomElementsData();
        setTimeout(() => {
            this.assignViewDataSources(this.criticalView, this.quantityView, this.standardView, this.partView, this.adminDrawerView, this.popupView);
            this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
        }, 500);
    }

    saveData(cleanup) {
        if (this.validateRequiredFields()) {
            if (this.isPoValid) {
                saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                    this.caRecord.businessUnit = this.caRecord.businessUnit ? this.caRecord.businessUnit : this.userData.businessUnit;
                    this.caRecord.caType = this.caRecord.caType ? this.caRecord.caType : this.caData.caTypes.type;
                    this.caRecord.typeRev = this.caRecord.typeRev ? this.caRecord.typeRev : this.caData.caTypes.typeRev;
                    let coRecordParams = angular.copy(this.caRecord);
                    coRecordParams.correct = angular.copy(this.caRecord);

                    var siteCodeList = angular.copy(this.caRecord.siteCodeList);
                    var locationCodeList = this.caRecord.locationCodeList;
                    super.formatDatesDB(coRecordParams);
                    super.formatDatesDB(coRecordParams.correct);

                    coRecordParams.loginId = this.userData.loginId;
                    coRecordParams.isCaCreating = (coRecordParams.correct && coRecordParams.correct.casn) ? false : true;
                    coRecordParams.isCaUpdating = coRecordParams.isCaCreating ? false : true;
                    coRecordParams.userAcceptedAllWarnings = this.userAcceptedAllWarnings;
                    coRecordParams.businessUnit = this.userData.businessUnit;
                    coRecordParams.dateExtendedComments = this.dateExtendedComments ? this.dateExtendedComments : "";
                    coRecordParams.modLinkNum = this.caRecord.modLinkNum;
                    coRecordParams.initialLinkedDocuments = this.caLinkedDocumentGridData;
                    if (cleanup) {
                        if (!coRecordParams.isCaCreating) {
                            super.saveAndCleanup(coRecordParams, cleanup);
                        }
                    } else {
                        this.caIdentificationService.saveCaIdentification(coRecordParams)
                            .then(data => {
                                $log.info('Received: ', data);
                                let message = data.message;
                                let attachmentInvalidMessage = data.attachedDocumentInvalidMessage;
                                if (attachmentInvalidMessage) {
                                    this.messageDialogBoxService.show(attachmentInvalidMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                    $('#cancelEditedAssociatedDocumentBtn').trigger('focus');
                                } else if (message) {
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
                                    if (this.caRecord.casn && (this.state.previousState.name != "app.auditprocess.auditresult" && !this.domain.isCAFromAM)) {
                                        this.caRecord = this.caData.caResults = angular.copy(data.caRecord);
                                        super.setHeaderInfo(this.caRecord, this.parentScope);
                                        this.caRecord.siteCodeList = angular.copy(siteCodeList);
                                        this.caRecord.locationCodeList = locationCodeList;
                                        this.caData.caProcessCodes = data.caProcessCodes;
                                        this.caData.caDefectLocation = data.caDefectLocation;
                                        this.caData.caCode = data.caCode;
                                        this.caData.caCauseCodes = data.caCauseCodes;
                                        this.caData.riskAssessmentLevels = data.riskAssessmentLevels;
                                        this.caData.subtierSuppliers = data.subtierSuppliers;
                                        this.caData.caCategories = data.caCategories;
                                        this.domain.setCaRecord(this.caRecord);
                                        this.domain.setSelectedListRow(this.caRecord);
                                        this.domain.caData.caResults = this.caRecord;
                                        // this.eraseRedBorders();
                                        // this.saveCustomElementsData();
                                        let dataSegmentSaved = this.saveCustomElementsData();
                                        this.saveCustomDataFromOtherModule = false;
                                        dataSegmentSaved.then(() => {
                                            this.updateViews();
                                        });
                                    } else {
                                        this.caRecord = this.caData.caResults = angular.copy(data.caRecord);
                                        super.setHeaderInfo(this.caRecord, this.parentScope);
                                        this.caRecord.siteCodeList = siteCodeList;
                                        this.caRecord.locationCodeList = locationCodeList;
                                        this.caData.caProcessCodes = data.caProcessCodes;
                                        this.caData.caDefectLocation = data.caDefectLocation;
                                        this.caData.caCode = data.caCode;
                                        this.caData.caCauseCodes = data.caCauseCodes;
                                        this.caData.riskAssessmentLevels = data.riskAssessmentLevels;
                                        this.caData.subtierSuppliers = data.subtierSuppliers;
                                        this.caData.caCategories = data.caCategories;
                                        // this.eraseRedBorders();
                                        // this.saveCustomElementsData();
                                        let dataSegmentSaved = this.saveCustomElementsData();
                                        this.saveCustomDataFromOtherModule = false;
                                        dataSegmentSaved.then(() => {
                                            this.updateViews();
                                            this.setIsStatusViewOnly(false);

                                            let CaList = this.domain.getCurrentGridResults();
                                            CaList.push(this.caRecord);
                                            this.domain.setCurrentGridResults(CaList);
                                            this.domain.allSelectedListRows = [ this.caRecord ];
                                            this.domain.currentCaRecordIndex = (this.domain.getCurrentGridResults().length - 1);
                                            this.domain.setCaRecord(this.caRecord);
                                            this.domain.setSelectedListRow(this.caRecord);

                                            let gridList = this.domain.getGridResults();
                                            gridList.push(this.caRecord);
                                            this.domain.setGridResults(gridList);

                                            // this.caLinkedDocumentGridData = data.caLinkedDocuments;
                                        });
                                    }
                                    if (this.domain.getCaRecord() && this.domain.getCaRecord().casn && !this.domain.lockedByOther) {
                                        this.unlockCa(this.domain.getCaRecord().casn);
                                    }
                                    if (coRecordParams.isCaCreating || this.state.previousState.name == "app.auditprocess.auditresult" || this.domain.isCAFromAM || this.goingToStateWithoutSaving == "app.correctiveaction.cadiscrepancy") {
                                        this.domain.isCAFromAM = false;
                                        if (this.stateParams.isCreateFromOtherMod) {
                                            this.handleCreatedCaRecordFromNC(this.caRecord);
                                        } else {
                                            if (this.objectIsEmpty(this.userData.menuAccessMap.CAtsDiscrepancy336) || this.userData.menuAccessMap.CAtsDiscrepancy336 == 'N') {
                                                this.$state.go( this.$state.current.name, {}, { "reload": this.$state.current.name } );
                                            } else {
                                                this.$state.go('app.correctiveaction.cadiscrepancy');
                                            }
                                        }
                                    }

                                    // if (this.caRecord && this.caRecord.casn) {
                                    //     this.unlockCa(this.caRecord.casn);
                                    // }
                                    // this.drawRedBorders();
                                }
                            });
                    }
                });
            } else if (this.caType.poNumberValidate != 'L') {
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
        if (this.caData.message) {
            this.warningMessage = this.caData.message;
            angular.element('#warningMessCaIdent').modal('show');
        }
    }

    setIsStatusViewOnly(disabled) {
        this.isStatusViewOnly = disabled || !this.domain.relatedCaTypeAllowsEdit;
    }

    getIsStatusViewOnly() {
        return this.isStatusViewOnly || super.objectIsEmpty(this.caRecord);
    }

    applyMenuItemAccess() {
        this.domain.userHasEditAccess = false;
        if (this.isFromCaUIConfig == false) {
            if (super.getUserCanViewPage(this, this.userData.menuAccessMap.CAtsDiscrepancy336) || this.caRecord.caStatus != "NEW") {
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
            this.domain.userHasEditAccess = !this.caTypeDomain.isScreenReadOnly;
        }
    }

    isElementValid(element) {
        $log.info("isElementValid");
        if (element.isRequired &&
            ((element.isCustomElement && this.isNullOrEmpty(this.customElementData[element.bindValue])) ||
                (element.elementType == 'checkbox' && this.customElementData[element.bindValue] == 'F') ||
                (!element.isCustomElement && element.elementType !== 'number' && this.isNullOrEmpty(this.caRecord[element.id])) ||
                (
                    !element.isCustomElement && element.elementType == 'number' &&
                    (
                        ((element.minimum == null || element.minimum == undefined) && (this.caRecord[element.bindValue] <= 0 || this.isNullOrEmpty(this.caRecord[element.bindValue]))) ||
                        (typeof element.minimum === 'number' && this.caRecord[element.bindValue] < element.minimum)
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

        if (this.caRecord.caExtension && this.caRecord.caDateReq && this.caRecord.caExtension.getTime() < this.caRecord.caDateReq.getTime()) {
            this.warningMessage = this.vari[0].DATE_RESPONSE_DUE_MUST_BE_LESS_THAN_OR_EQUAL_TO_DATE_EXTENDED;
            angular.element('#warningMessCaIdent').modal('show');
            this.focusId = "caExtension";
            this.validData = false;
            return false;
        }

        // 40756 - If supplier validation type set to "N" and supplier is not null then a site code is required.
        if ( this.userData && (this.userData.businessUnitObj.activateSupplierBySiteCode == 'T') && self.caType && ('N' == self.caType.snValidate)) {
            if ( self.caRecord.caSupplier != "" && self.caRecord.caSupplier != undefined && (self.caRecord.siteCode == null || self.caRecord.siteCode == "")) {
                self.warningMessage = self.vari[0].PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING;
                angular.element('#warningMessCaIdent').modal('show');
                this.validData = false;
                return false;
            }
        }

        if (this.caRecord.caSummary && this.caRecord.caSummary.length > 255) {
            this.warningMessage = self.vari[0].CA_SUMMARY_IS_TOO_LONG;
            this.focusId = 'caSummary';
            angular.element('#warningMessCaIdent').modal('show');
            this.validData = false;
            return false;
        }

        // now create warning message list for "M" (warning message) types that can be skipped by user
        if (!this.userAcceptedClientWarnings) {
            if (this.caType.priorityValidate == "O" && this.caType.priorityRatingValidate == "M" && this.isNullOrEmpty(this.caRecord.caPriority)) {
                this.savedDataWarningMsgs.push("caPriority");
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
            setTimeout(() => {
                $('#' + this.focusId).focus();
                this.focusId = "";
            }, 300);
        }
    }

    // /** Convert all string date into javascript object to display in UI*/
    // formatDate () {
    //     if ( this.caRecord ) {
    //         this.caRecord.dateIdentified = this.caRecord.dateIdentified ? this.frmtDateToDate( this.caRecord.dateIdentified ) : null;
    //         this.caRecord.caDateReq = this.caRecord.caDateReq ? this.frmtDateToDate( this.caRecord.caDateReq ) : null;
    //         this.caRecord.dateResponseReceived = this.caRecord.dateResponseReceived ? this.frmtDateToDate( this.caRecord.dateResponseReceived ) : null;
    //         this.caRecord.caExtension = this.caRecord.caExtension ? this.frmtDateToDate( this.caRecord.caExtension ) : null;
    //         this.caRecord.customerDueDate = this.caRecord.customerDueDate ? this.frmtDateToDate( this.caRecord.customerDueDate ) : null;
    //         this.caRecord.dateSubmitToCust = this.caRecord.dateSubmitToCust ? this.frmtDateToDate( this.caRecord.dateSubmitToCust ) : null;
    //     }
    // }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout() {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let caType = (this.caRecord && this.caRecord.caType) ? this.caRecord.caType : (this.domain.getCaType() ? this.domain.getCaType().type : null);
            let caTypeRev = (this.caRecord && this.caRecord.typeRev) ? this.caRecord.typeRev : (this.domain.getCaType() ? this.domain.getCaType().typeRev : null);
            let caTypeBusinessUnit = this.domain.getCaType() ? this.domain.getCaType().businessUnit : null;
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   'caIdentification',
                "typeCode":     caType,
                "typeRev":      caTypeRev,
                "businessUnit": caTypeBusinessUnit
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
                        this.cascope.$apply();
                    });
                } else {
                    $log.info("using default UI Layout for screen:" + params.screenName + " type:" + caType);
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
                } else if (this.caRecord) {
                    if (this.caRecord.caStatus && !this.caRecord.caStatus.match(/^(NEW|NA)$/)) {
                        this.setScreenViewOnly();
                    }
                    // rjw: following NC pattern as we will be layering in other things like edit without reversing soon
                    let userCanEdit = (this.domain.userHasEditAccess && this.caRecord && this.caRecord.caStatus && (this.domain.getIsCaCreating() || !this.caData.recordAlreadyLocked) && this.domain.relatedCaTypeAllowsEdit);
                    let canEditWithoutReverse = this.caRecord.caStatus != 'VD' && ((this.caRecord.caStatus != 'CLS' && this.domain.getCaPwadmin().alwEditWoRev == 'T') ||
                                                (this.caRecord.caStatus == 'CLS' && this.domain.getCaPwadmin().alwEditWoRevCls == 'T'));
                    this.canEditWithoutReverse = canEditWithoutReverse;
                    this.canEditThisStatus = userCanEdit && (this.caRecord.caStatus == "NEW" || this.caRecord.caStatus == "NA" || canEditWithoutReverse);
                    this.setIsStatusViewOnly(!this.canEditThisStatus);
                    if (!userCanEdit || !this.canEditThisStatus || (this.userData.restrictSupplier && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.caRecord.caWhoResp, this.enums.MODULE_NAME.CA))) {
                        this.setScreenViewOnly();
                    }

                    if (!this.canEditThisRecord(this.caRecord)) {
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

                if (this.caRecord && this.caRecord.casn > 0) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(this.caRecord.casn).then( data => {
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
                                    this.notificationService.subscribe("CA" + this.caRecord.casn + this.userData.businessUnit, this);
                                }
                            }
                        }
                    });
                }
                // this.drawAsterisks();
                this.updateViews();
                if (this.loadCustomDataFromOtherModule) {
                    if (this.stateParams.caDataInfo && this.stateParams.caDataInfo.caRecordParams && this.stateParams.caDataInfo.caRecordParams.customElementsData && this.stateParams.caDataInfo.caRecordParams.customElementsData.length > 0) {
                        let moduleNameforMemoText = this.stateParams.caDataInfo.caRecordParams.fromModuleName ? this.stateParams.caDataInfo.caRecordParams.fromModuleName : "CA";
                        this.assignCustomDataToElement(this.stateParams.caDataInfo.caRecordParams.customElementsData, false, null, moduleNameforMemoText,  this.loadCustomDataFromOtherModule );
                    }
                    this.loadCustomDataFromOtherModule = false;
                }
                if (!this.caRecord) {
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
            uiElement.isReadOnly = this.readOnlyBasedOnSupplier(element) ||
                !( (this.canEditThisStatus && this.caRecord.caStatus.match(/^(NEW|NA)$/) ) ||
                    (editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse));
        }
        uiElement.validationType = validateValue;
        uiElement.isLocked = readOnlyValue == 'T' ? true : false;
        uiElement.forceRequired = forceRequired == 'T' ? true : false;
        uiElement.isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        uiElement.isVisible = validateValue == 'D' ? false : true;
        uiElement.isViewOnlyUser = this.domain.userHasViewAccessCaType;

        //If field is disabled then move that field to side drawer instead of hiding it completely
        if (validateValue == 'D' && !(element == "fracasIdentifier" && this.caPwadmin.allowFracasReporting != 'T')) {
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
    readOnlyBasedOnSupplier(element) {
        if (!this.domain.supplierRestrictionObj.supplierRestricted) {
            return false;
        }
        let supplierFieldId = [ "caSupplier" ];
        let disableWhenSupRestricted = [ "siteCode", "caContract", "caProject", "customerNumber" ];
        if ((supplierFieldId.includes(element) && !this.domain.supplierRestrictionObj.hasMultipleSupplier)
            || disableWhenSupRestricted.includes(element) ) {
            return true;
        }
        return false;
    }

    enableDisableFields() {
        if (this.caType) {
            let caRevsStat = this.caRecord && this.caRecord.caStatus ? this.caRecord.caStatus.match(/^(WA|WCL|CLS)$/) : false;
            this.setElementState("caBuyer", this.caType.lockBuyerFld, this.caType.buyerValidate, "F");
            this.setElementState("caContract", this.caType.lockContractFld, this.caType.contractValidate, "F", this.caType.editProjContWoReverse);
            this.setElementState("caDateCreat", this.caType.lockDateCreated, "O", "F");
            this.setElementState("caDrawNum", "F", this.caType.drawingNumValidate, "F");
            this.setElementState("caDrawRev", "F", this.caType.drawingRevValidate, "F");
            this.setElementState("caEndItemSn", "F", this.caType.enditemSnValidate, "F");
            this.setElementState("caFactoryCode", "F", this.caType.factryCdValidate, "F", this.caType.editFactoryWoReverse);
            this.setElementState("caLocation", this.caType.lockLocationFld, this.caType.locationValidate, "F", this.caType.editLocationCodeWoReverse);
            this.setElementState("caPartCriticality", "F", this.caType.partCriticalityValidate, "F");
            this.setElementState("caPn", this.caType.lockPnFld, this.caType.pnValidate, "F", this.caType.editPartWoReverse);
            this.setElementState("caPriority", this.caType.lockPriorityFld, this.caType.priorityValidate, (this.caType.priorityRatingValidate == "P") ? "T" : "F", this.caType.editCaPriorityWoReverse);
            this.setElementState("caSummary", "F", "O", this.caType.forceCaSummary, this.caType.editSummaryWoReverse);
            // setTimeout(() =>{
            //     $('#caSummary').attr('contenteditable', !this.lookUpUIElementById["caSummary"].isReadOnly);
            // });
            this.setElementState("caSupPn", "F", this.caType.supplierPartValidate, "F", this.caType.editAssocPartsWoReverse);
            this.setElementState("customerCanumber", "F", this.caType.custCaNumberValidate, (this.caType.requireCanumber == "P") ? "T" : "F");
            this.setElementState("customerDueDate", "F", this.caType.custDueDateValidate == "P" ? "V" : this.caType.custDueDateValidate, "F", this.caType.editCustDueDateWoReverse);
            this.setElementState("customerNumber", !this.userData.restrictCustomer ? this.caType.lockCustomerNumber : "T", this.caType.customerNumberValidate, "F");
            this.setElementState("dateSubmitToCust", "F", this.caType.dateSubmitToCustValidate == "P" ? "V" : this.caType.dateSubmitToCustValidate, 'F', this.caType.editDateSubCustWoReverse);
            this.setElementState("fracasIdentifier", "F'", this.caPwadmin.allowFracasReporting == 'T' ? this.caType.validateFracasIdentifier : "D", "F", this.caType.editFracasWoReverse);
            this.setElementState("lotNumber", "F", this.caType.lotNumValidate, "F");
            this.setElementState("mfgPartNumber", "F", this.caType.manPartNumValidate, "F");
            this.setElementState("mslLevel", "T", this.caType.mslLevelIdentifier, "F");
            this.setElementState("planner", this.caType.lockPlannerFld, this.caType.plannerValidate, "F");
            this.setElementState("productGroup", "F", this.caType.productGroupValidate, "F");
            this.setElementState("productSubgroup", "F", this.caType.productSubGroupValidate, "F");
            this.setElementState("caProgramcode", this.caType.lockProgramFld, this.caType.programValidate, "F");
            this.setElementState("caProject", this.caType.lockProjectFld, this.caType.projectValidate, "F", this.caType.editProjContWoReverse);
            this.setElementState("salesOrderLineNumber", "F", this.caType.salesOrdLineNumValidate, "F");
            this.setElementState("salesOrderNumber", "F", this.caType.salesOrdNumValidate, "F");
            this.setElementState("workCenter", this.caType.lockWorkCntrFld, this.caType.wcValidate, "F", this.caType.editWorkCenterWoReverse);
            this.setElementState("workOrder", "F", this.caType.woValidate, "F", this.caType.editWorkOrderWoReverse);
            this.setElementState("workSupervisor", this.caType.lockWorkSupervisorFld, this.caType.workSupervisorValidate, "F");
            this.setElementState("dateResponseReceived", "F", "F", "F", this.caType.editDateRespRecWoReverse);
            this.setElementState("caDateReq", this.domain.getCaPwadmin().allowDateResponseEdit == 'T' ? 'F' : 'T', "F", "F", this.caType.editDateRespDueWoReverse);
            this.setElementState("caExtension", this.domain.getCaPwadmin().allowDateExtendedEdit == 'T' ? 'F' : 'T', "F", "F", this.caType.editDateExtendedWoReverse);
            this.setElementState("dateIdentified", "F", "F", this.caType.forceCaDateIdentified);
            let canViewCost = this.userData.showPartCost == "T" ? this.caType.costValidate : "D";
            this.setElementState("partStdCost", "F", canViewCost, "F");
            this.setElementState("workOrderCost", "F", canViewCost, "F");

            // Quantity related fields use the same Validate rule
            this.setElementState("caLotQty", this.caType.lockCaLotQty, this.caType.quantityValidate, this.caType.forceLotQty);
            this.setElementState("caQtyInsp", this.caType.lockCaQtyInsp, this.caType.quantityValidate, this.caType.forceInspectQty);
            this.setElementState("caQtyNc", this.caType.lockCaQtyNc, this.caType.quantityValidate, this.caType.forceNcQty);

            // PO related fields use the same Validate rule
            this.setElementState("caPo", this.caType.lockPoFld, this.caType.poNumberValidate, "F");
            this.setElementState("caLn", this.caType.lockPoLineFld, this.caType.poNumberValidate, "F");
            this.setElementState("releaseNum", this.caType.lockPoFld, this.caType.poNumberValidate, "F");

            //Owner validate
            this.setElementState("owner", this.caType.ownerValidate, this.caType.ownerValidate, "F");

            //  Per discussion w/Jim on clarifying the requirements for Site Code:
            //  SiteCode "D" controls hiding the field, SiteCode Lock controls locking it, but Supplier Validate
            //  controls N,L,V,O if <businessUnit>.activateSupplierBySiteCode == 'T'.
            //  Otherwise if <businessUnit>.activateSupplierBySiteCode == 'F' then
            //  siteCode validate is "O" (because it's not D)
            this.setElementState("caSupplier", this.caType.lockSupplierFld, this.caType.snValidate, "F", this.caType.editSupplierWoReverse);
            let siteValidate = (this.caType.siteCodeValidate == 'D' || this.userData.businessUnitObj.activateSupplierBySiteCode == 'F') ? this.caType.siteCodeValidate : this.caType.snValidate;
            this.setElementState("siteCode", this.caType.lockSiteCode, siteValidate, "F", this.caType.editSupplierWoReverse);

            if (!caRevsStat) {
                this.setElementState("caContract", this.caType.lockContractFld, this.caType.contractValidate, "F", "F");
                this.setElementState("caSupPn", "F", this.caType.supplierPartValidate, "F", "F");
                this.setElementState("caPriority", this.caType.lockPriorityFld, this.caType.priorityValidate, (this.caType.priorityRatingValidate == "P") ? "T" : "F", "F");
                this.setElementState("customerDueDate", "F", this.caType.custDueDateValidate == "P" ? "V" : this.caType.custDueDateValidate, "F", "F");
                this.setElementState("dateSubmitToCust", "F", this.caType.dateSubmitToCustValidate == "P" ? "V" : this.caType.dateSubmitToCustValidate, "F", "F");
                this.setElementState("caProject", this.caType.lockProjectFld, this.caType.projectValidate, "F", "F");
            }
            //enable disable custom data elements based on isLocked param
            if (this.lookUpUIElementById) {
                for (var key in this.lookUpUIElementById) {
                    if (this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement) {
                        if (this.lookUpUIElementById[key].isLocked == true) {
                            this.lookUpUIElementById[key].isReadOnly = true;
                            if (this.lookUpUIElementById[key].attachmentSettings) {
                                this.lookUpUIElementById[key].attachmentSettings.isViewOnly = true;
                            }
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
        if (self.userData.isWebAdmin && self.caTypeDomain && !self.caTypeDomain.isScreenReadOnly) {
            self.updateCustomElementsValidations(self);
            self.caType.contractValidate = self.lookUpUIElementById.caContract.validationType;
            self.caType.customerNumberValidate = self.lookUpUIElementById.customerNumber.validationType;
            self.caType.factryCdValidate = self.lookUpUIElementById.caFactoryCode.validationType;
            self.caType.locationValidate = self.lookUpUIElementById.caLocation.validationType;
            self.caType.lockBuyerFld = self.lookUpUIElementById.caBuyer.isLocked ? "T" : "F";
            self.caType.lockContractFld = self.lookUpUIElementById.caContract.isLocked ? "T" : "F";
            self.caType.lockCustomerNumber = self.lookUpUIElementById.customerNumber.isLocked ? "T" : "F";
            self.caType.lockLocationFld = self.lookUpUIElementById.caLocation.isLocked ? "T" : "F";
            self.caType.lockPlannerFld = self.lookUpUIElementById.planner.isLocked ? "T" : "F";
            self.caType.lockPnFld = self.lookUpUIElementById.caPn.isLocked ? "T" : "F";
            self.caType.lockPoFld = self.lookUpUIElementById.caPo.isLocked ? "T" : "F";
            self.caType.lockPoLineFld = self.lookUpUIElementById.caLn.isLocked ? "T" : "F";
            self.caType.lockProgramFld = self.lookUpUIElementById.caProgramcode.isLocked ? "T" : "F";
            self.caType.lockProjectFld = self.lookUpUIElementById.caProject.isLocked ? "T" : "F";
            self.caType.lockSiteCode = self.lookUpUIElementById.siteCode.isLocked ? "T" : "F";
            self.caType.lockSupplierFld = self.lookUpUIElementById.caSupplier.isLocked ? "T" : "F";
            self.caType.lockWorkCntrFld = self.lookUpUIElementById.workCenter.isLocked ? "T" : "F";
            self.caType.lockWorkSupervisorFld = self.lookUpUIElementById.workSupervisor.isLocked ? "T" : "F";
            self.caType.lockPriorityFld = self.lookUpUIElementById.caPriority.isLocked ? "T" : "F";
            self.caType.forceCaSummary = self.lookUpUIElementById.caSummary.forceRequired ? "T" : "F";
            self.caType.pnValidate = self.lookUpUIElementById.caPn.validationType;
            self.caType.programValidate = self.lookUpUIElementById.caProgramcode.validationType;
            self.caType.projectValidate = self.lookUpUIElementById.caProject.validationType;
            self.caType.snValidate = self.lookUpUIElementById.caSupplier.validationType;
            self.caType.validateFracasIdentifier = self.lookUpUIElementById.fracasIdentifier.validationType;
            self.caType.wcValidate = self.lookUpUIElementById.workCenter.validationType;
            self.caType.workSupervisorValidate = self.lookUpUIElementById.workSupervisor.validationType;
            self.caType.dateSubmitToCustValidate = self.lookUpUIElementById.dateSubmitToCust.validationType;
            self.caType.forceCaDateIdentified = self.lookUpUIElementById.dateIdentified.forceRequired ? "T" : "F";
            self.caType.forceLotQty = self.lookUpUIElementById.caLotQty.forceRequired ? "T" : "F";
            self.caType.forceInspectQty = self.lookUpUIElementById.caQtyInsp.forceRequired ? "T" : "F";
            self.caType.forceNcQty = self.lookUpUIElementById.caQtyNc.forceRequired ? "T" : "F";
            self.caType.poNumberValidate = self.lookUpUIElementById.caPo.validationType;
            self.caType.ownerValidate = self.lookUpUIElementById.owner.validationType;
            self.caTypeDomain.recordEdited = true;
            self.caTypeDomain.saveDataDisable = false;
            if (self.caType.poNumberValidate === 'V') {
                self.lookUpUIElementById.caPo.isRequired = true;
                self.lookUpUIElementById.caLn.isRequired = true;
                self.lookUpUIElementById.releaseNum.isRequired = true;
            } else {
                self.lookUpUIElementById.caPo.isRequired = false;
                self.lookUpUIElementById.caLn.isRequired = false;
                self.lookUpUIElementById.releaseNum.isRequired = false;
            }
        }
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.criticalView, this.quantityView, this.standardView, this.partView, this.adminDrawerView, this.popupView ];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the caType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.criticalView, this.quantityView, this.standardView, this.partView, this.adminDrawerView, this.popupView ];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateCaType);
    }

    /** Save UI layout configuration into the database */
    saveConfiguration() {
        // this.saveCaType().then(success => {
        //     if (success) {
        this.domain.setCaType(this.caTypeDomain.currentSelectedRecord);
        this.caType = this.domain.getCaType();
        this.updateRecordsToElementsRelation();
        let caType = this.caType.type;
        let typeRev = this.caType.typeRev;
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
            "typeCode":     caType,
            "typeRev":      typeRev,
            "businessUnit": this.caType.businessUnit,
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
            "currentState": this.caRecord.caStatus,
            "casn":         this.caRecord.casn,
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
                this.caData.caResults = data.caRecord;
                this.caData.calineCaCo = data.calineCaCo;
                this.$state.go('app.correctiveaction.cacausecorrectiveaction', params);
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
        if (this.caRecord) {
        //To differentiate incase of mutiple supplier fields, set a flag anf then assign the value
            this.caRecord.caSupplier = supplierRowData.supplierNumber;
            // this.focusId = "caSupplier";
            // this.doFocus();
            if (supplierRowData && supplierRowData.siteCode) {
                this.caRecord.siteCode = supplierRowData.siteCode;
            } else {
                this.caRecord.siteCode = "";
            }
            this.dataModified();
        }
    }

    getDefaultContacts() {
        if ( this.caRecord && this.caRecord.caSupplier ) {
            let params = {
                "supplier":     this.caRecord.caSupplier,
                "siteCode":     this.isNullOrEmpty( this.caRecord.siteCode ) ? this.userData.businessUnitObj.defaultSiteCode : this.caRecord.siteCode,
                "businessUnit": this.caRecord.businessUnit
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
        if (this.goingToStateWithoutSaving) {
            cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                this.$state.go(this.goingToStateWithoutSaving, {});
                this.domain.setIsCaCreating( false );
                this.domain.setIsCaUpdating( false );
                if (this.caRecord) {
                    this.caRecord = this.caData.caResults = angular.copy( this.caRecordOrig );
                }
            });
        }
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                if (event) {
                    //Need to show warning when user wants to navigate to different screen without creating a CA
                    if ((!this.isFromCaUIConfig && (this.domain.getIsCaCreating() || this.domain.getIsCaUpdating()) && !this.continueWithoutSaving) ||
                        (this.isFromCaUIConfig && this.caTypeDomain.recordEdited && !this.continueWithoutSaving)) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        if (this.goingToStateWithoutSaving == "app.correctiveaction.cadiscrepancy" && this.caRecord.caStatus && (this.caRecord.caStatus == "NA" || this.caRecord.caStatus == "NEW")) {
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
                        this.messageDialogBoxService.show(this.getVariMessage("WARN_ON_NAVIGATION"), this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    this.changeState();
                                }
                            });
                        break;
                    } else if (this.isFromCaUIConfig && this.caTypeDomain.recordEdited && this.continueWithoutSaving) {
                        this.caTypeDomain.currentSelectedRecord = angular.merge(this.caTypeDomain.currentSelectedRecord, this.caTypeDomain.currentSelectedRecordOriginalData);
                        this.caTypeDomain.clearFlags();
                    }
                }
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                // this.saveData();
                if ((!super.getGoingToState().includes("app.correctiveaction") || super.getGoingToState().includes("app.correctiveaction.calist")) && this.caRecord && this.caRecord.casn > 0) {
                    super.unlockCa(this.caRecord.casn);
                }

                if ( !super.getGoingToState().includes( "app.correctiveaction" ) ) {
                    this.domain.setCaReturnState(null);
                    this.domain.clearPreviousStateData();
                }

                this.domain.lockedByOther = false;
                if (this.caRecord) {
                    this.notificationService.unsubscribe("CA" + this.caRecord.casn + this.userData.businessUnit, this);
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
                if (this.caRecord && this.caRecord.casn > 0) {
                    this.saveData(true);
                    super.unlockCa(this.caRecord.casn);
                    if (this.caRecord) {
                        this.notificationService.unsubscribe("CA" + this.caRecord.casn + this.userData.businessUnit, this);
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
                if (this.selectedAssociatedPN.caAssociatedParts.caAssociatedPartsPk != item.caAssociatedParts.caAssociatedPartsPk
                    && item.caAssociatedParts.partNumber == selectedRow[0].partNumber) {
                    flag = true;
                }
            });
            if (flag || this.caRecord.caPn == selectedRow[0].partNumber) {
                this.messageDialogBoxService.show(this.getVariMessage("PART_NUMBER_ALREADY_ASSOCIATED_WITH_CA"), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.selectedAssociatedPN.partDescription = selectedRow[0].partDesc;
                this.selectedAssociatedPN.partRevision = selectedRow[0].partRevision;
                this.selectedAssociatedPN.caAssociatedParts.partNumber = selectedRow[0].partNumber;
                this.changeSelectedRow(this.associatedPartNumbersListContainer, this.associatedPNRowIndex);
                this.addingAssociatedPN = true;
            }
        } else {
            if (selectedRow && selectedRow.length > 0 && selectedRow[0]) {
                this.partInfoFromItemMaster(selectedRow[0]);
            }
            this.dataModified();
            // this.focusId = "caPn";
            // this.doFocus();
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
            this.caRecord.workSupervisor = rows[0].loginId;
            this.findFormLoaded.workSupervisor = false;
        } else if (this.findFormLoaded.owner) {
            this.caRecord.owner = rows[0].loginId;
            this.findFormLoaded.owner = false;
            this.isOwnerValid = true;
        }
        this.dataModified();
    }

    insertPoNumber() {
        this.findFormLoaded.poNumber = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#poNumberQuery').modal('show');
            openPoNumberFindForm(this, false);
        }, 0);
    }

    poNumberFindFormGridClickOK(selectedRow) {
        angular.element('#poNumberQuery').modal('hide');
        if (this.caRecord) {
            this.caRecord.caPo = selectedRow[0].poNumber;
            this.caRecord.caLn = selectedRow[0].poLine;
            this.caRecord.releaseNum = selectedRow[0].releaseNum;
            this.caRecord.caCommodity = selectedRow[0].commodity;
            this.caRecord.productGroup = selectedRow[0].partGroup;
            this.caRecord.caPn = selectedRow[0].partNumber;
            this.caRecord.caSupplier = selectedRow[0].supplier;
            this.caRecord.siteCode = selectedRow[0].siteCode;
            this.loadPartNumberDetails(this.caRecord.caPn);
            this.updateSiteCode();
            this.dataModified();
            // this.focusId = "caPo";
            // this.doFocus();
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
        findFormParams.useProjectToProgram = this.caType.useProjectToProgram;
        findFormParams.project = this.caRecord.caProject ? this.caRecord.caProject : '';
        this.findFormLoaded.program = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#programQuery').modal('show');
            openProgramFindForm(this, findFormParams);
        }, 0);
    }

    programFindFormGridClickOK(programRowData) {
        angular.element('#programQuery').modal('hide');
        if (this.caRecord) {
            this.caRecord.caProgramcode = programRowData[0].programCode;
            this.dataModified();
            // this.focusId = "caProgramcode";
            // this.doFocus();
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
        if (this.caRecord) {
            this.populateProjectRelatedFields(projectRowData[0]);
            // this.focusId = "caProject";
            // this.doFocus();
        }
    }

    lookUpProject() {
        let project = lodash.get(this, "caRecord.caProject", null);
        if (!this.isNullOrEmpty(project)) {
            let params = {
                "project":      project,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getProjectList(params).then(data =>{
                if (data.data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.data.projectList && data.data.projectList.length > 0) {
                    this.populateProjectRelatedFields(data.data.projectList[0]);
                } else {
                    this.populateProjectRelatedFields({});
                }
            });
        } else {
            this.populateProjectRelatedFields({});
        }
    }

    populateProjectRelatedFields(projectRecord) {
        if (this.caRecord) {
            this.caRecord.caProject = projectRecord.project;
            this.caRecord.caPriority = projectRecord.priorityRating;
            this.caRecord.caProjectDesc = projectRecord.projectDesc;
            if (projectRecord.contract) {
                this.caRecord.caContract = projectRecord.contract;
            }
            this.dataModified();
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
        if (this.caRecord) {
            this.caRecord.caFactoryCode = factoryRowData[0].factoryCode;
            this.dataModified();
            // this.focusId = "caFactoryCode";
            // this.doFocus();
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
        if (this.caRecord) {
            this.caRecord.productGroup = selectedRow[0].productGroup;
            this.dataModified();
            // this.focusId = "productGroup";
            // this.doFocus();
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
        if (this.caRecord) {
            this.caRecord.productSubgroup = selectedRow[0].productSubgroup;
            this.dataModified();
            // this.focusId = "productSubgroup";
            // this.doFocus();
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
        if (this.caRecord && RowData) {
            this.caRecord.caLocation = RowData[0].locateCode;
            this.dataModified();
            // this.focusId = "caLocation";
            // this.doFocus();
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
        if (this.caRecord) {
            this.caRecord.caContract = selectedRow[0].contract;
            if (selectedRow[0].project) {
                this.caRecord.caProject = selectedRow[0].project;
            }
            this.dataModified();
            // this.focusId = "caContract";
            // this.doFocus();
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
        if (this.caRecord) {
            this.caRecord.customerNumber = selectedRow[0].customer;
            this.dataModified();
            // this.focusId = "customerNumber";
            // this.doFocus();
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
        if (this.caRecord && selectedRow) {
            this.caRecord.workOrder = selectedRow.workOrder;
            this.caRecord.caPn = selectedRow.partNumber;
            this.caRecord.caProject = selectedRow.project;
            // this.caRecord.caQtyNc = selectedRow.orderQty; // DDD: 38097 - Greg does not want qty populated from WO
            this.lookupPartNumber();
            // this.focusId = "workOrder";
            // this.doFocus();
        }
    }

    getWorkOrder() {
        if (this.caRecord.workOrder) {
            let params = {
                "workOrder":    this.caRecord.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.caIdentificationService.getWorkOrder(params).then(data => {
                if (data.workOrder) {
                    this.caRecord.caPn = data.workOrder.partNumber;
                    this.caRecord.caProject = data.workOrder.project;
                    // this.caRecord.caQtyNc = data.workOrder.orderQty; // DDD: 38097 - Greg does not want qty populated from WO
                    this.lookupPartNumber();
                }
            });
        }
    }

    partInfoFromItemMaster(rec, flowableCustomElements) {
        if (this.caRecord) {
            this.caRecord.caBuyer = rec.partBuyer;
            this.caRecord.planner = rec.partPlanner;
            this.caRecord.caPn = rec.partNumber;
            this.caRecord.partDescription = rec.partDesc;
            this.caRecord.caPnRev = rec.partRevision;
            this.caRecord.caCommodity = rec.commRefNum;
            this.caRecord.caModelNumber = rec.modelNumber;
            this.caRecord.caPartCriticality = rec.partCriticalityCode;
            // this.caRecord.partFamily = rec.partFamily;
            this.caRecord.mslLevel = rec.mslLevel;
            // this.caRecord.unitOfMeasure = rec.unitOfMeasure;
            this.caRecord.productGroup = rec.partGroup;
            this.caRecord.productSubgroup = rec.productSubgroup;
            this.caRecord.caEndItemSn = rec.endingSerialNumber;
            this.caRecord.caDrawNum = rec.drawingNumber;
            this.caRecord.caPnCost = rec.partStdCost;
        }
        if (flowableCustomElements && flowableCustomElements.length > 0) {
            flowableCustomElements = flowableCustomElements.filter(customElement => this.customDataDivArray.includes(customElement.elementId));
            this.assignCustomDataToElement(flowableCustomElements, false, null, "G", true);
        }
    }

    lookupPartNumber () {
        if (this.caRecord && this.caRecord.caPn) {
            let params = {
                "partNumber":                  this.caRecord.caPn,
                "businessUnit":                this.userData.businessUnit,
                "fetchFlowableCustomElements": true
            };
            this.caIdentificationService.getItemMaster(params).then(data => {
                if (data.itemMaster) {
                    this.partInfoFromItemMaster(data.itemMaster, data.flowableCustomElements);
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
        if (this.caRecord && selectedRow) {
            this.caRecord.workCenter = selectedRow.workCenter;
            this.caRecord.workCenterDesc = selectedRow.wcDesc;
            this.dataModified();
            // this.focusId = "workCenter";
            // this.doFocus();
        }
    }

    openSupPartFindForm() {
        this.findFormLoaded.alternatePart = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.focusId = 'caSupPn';
            angular.element('#alternatePartQuery').modal('show');
            openAlternatePartFindForm(this, this.caRecord.caPn, this.identScope);
        }, 0);
    }

    openMfgPartFindForm() {
        this.findFormLoaded.alternatePart = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.focusId = 'mfgPartNumber';
            angular.element('#alternatePartQuery').modal('show');
            openAlternatePartFindForm(this, this.caRecord.caPn);
        }, 0);
    }

    alternatePartGridClickOK(selectedRow) {
        angular.element('#alternatePartQuery').modal('hide');
        if (this.caRecord && selectedRow) {
            if (this.focusId == 'caSupPn') {
                this.caRecord.caSupPn = selectedRow.supplierPartNumber;
                this.dataModified();
                // this.focusId = "caSupPn";
                // this.doFocus();
            } else if (this.focusId == 'mfgPartNumber') {
                this.caRecord.mfgPartNumber = selectedRow.mfgPartNumber;
                this.dataModified();
                // this.focusId = "mfgPartNumber";
                // this.doFocus();
            }
        }
    }

    extensionDateModified() {
        this.dataModified();
        this.dateExtendedComments = "";
        if (this.caType.promptDateExtendedComment == "T" && !this.isNullOrUndefined(this.caRecord.caExtension)) {
            angular.element('#addCommentsCaIdent').modal('show');
        }
    }

    extendedCommentsOk() {
        return ((this.caType && this.caType.requireDateExtendedComment == "F" ) || this.dateExtendedComments != "");
    }

    extendedCommentsOkClick() {
        angular.element('#addCommentsCaIdent').modal('hide');
        this.dateExtendedComments = this.vari[0].DATE_EXTENDED_CHANGED + this.dateToFrmtDate( this.caRecord.caExtension ) + '\r\n' + this.dateExtendedComments;
    }

    drilldownSupervisor() {
        if (this.caRecord) {
            this.viewInfoDrilldown(this.caRecord.workSupervisor, this.vari[0].WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }
    }
    drilldownBuyer() {
        if (this.caRecord) {
            this.viewInfoDrilldown(this.caRecord.caBuyer, this.vari[0].PART_BUYER, this.enums.INFO_DRILLDOWN_TYPE.BUYER);
        }
    }
    drilldownPlanner() {
        if (this.caRecord) {
            this.viewInfoDrilldown(this.caRecord.planner, this.vari[0].PART_PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
        }
    }

    displayErrorMessage(message) {
        this.warningMessage = message;
        angular.element('#warningMessCaIdent').modal('show');
    }

    isCaCreatingFromNc() {
        return (this.stateParams && this.stateParams.isCreateFromOtherMod && this.stateParams.fromModule === 'NC');
    }

    isCaCreatingFromFme() {
        return (this.stateParams && this.stateParams.isCreateFromOtherMod && this.stateParams.fromModule === 'FME');
    }

    isCaCreatingFromRsk() {
        return (this.stateParams && this.stateParams.isCreateFromOtherMod && this.stateParams.fromModule === 'RSK');
    }

    isCaCreatingFromCM() {
        return (this.stateParams && this.stateParams.isCreateFromOtherMod && this.stateParams.fromModule === 'CM');
    }

    initializeCaLinkedDocModForModule(module) {
        let modLinkSn = lodash.get(this.stateParams, 'caDataInfo.caRecordParams.correct.modLinkSn');
        let modLinkNum = lodash.get(this.stateParams, 'caDataInfo.caRecordParams.modLinkNum');
        let businessUnit = lodash.get(this.stateParams, 'caDataInfo.caRecordParams.correct.businessUnit');
        this.insertAssociateDocRec(module, modLinkSn, modLinkNum, businessUnit);
        this.caLinkedDocumentGridDataOrig = angular.copy(this.caLinkedDocumentGridData);
    }

    showCaLinkedDocuments () {
        if (!this.isFromCaUIConfig && this.caRecord) {
            if (!this.caLinkedDocumentGridConfig) {
                this.caLinkedDocumentGridConfig = this.getCaLinkedDocumentGridConfig();
            }
            this.caLinkedDocumentModified = false;
            this.caLinkedDocumentModifiedRow = null;
            this.caLinkedDocumentSavedRow = null;
            //Dont need to query when no casn.
            if (this.caRecord.casn) {
                let params = {
                    "casn":         this.caRecord.casn,
                    "businessUnit": this.userData.businessUnit
                };
                this.caIdentificationService.getCaLinkedDocumentList(params).then(data => {
                    if (data.message) {
                        let warningMessage = this.getVariMessage(data.message);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        getGridInstance(this.caLinkedDocumentGridContainer).refresh();
                    } else {
                        this.caLinkedDocumentGridData = data.linkedDocumentList;
                        this.caLinkedDocumentGridDataOrig = angular.copy(data.linkedDocumentList);
                        this.initializeCaLinkedDoc();
                    }
                });
            } else {
                this.caLinkedDocumentGridData = [];
                this.caLinkedDocumentGridDataOrig = [];
                this.initializeCaLinkedDoc();
            }
        }
    }

    initializeCaLinkedDoc() {
        if (this.isCaCreatingFromNc()) {
            this.initializeCaLinkedDocModForModule("NC");
        } else if (this.isCaCreatingFromFme()) {
            this.initializeCaLinkedDocModForModule("FME");
        } else if (this.isCaCreatingFromRsk()) {
            this.initializeCaLinkedDocModForModule("RSK");
        } else if (this.isCaCreatingFromCM()) {
            this.initializeCaLinkedDocModForModule("CM");
        }

        let dataGrid = getGridInstance(this.caLinkedDocumentGridContainer);
        if (dataGrid) {
            dataGrid.refresh();
        }
    }

    getFilteredCaLinkedDocumentData () {
        let dataGrid = getGridInstance(this.caLinkedDocumentGridContainer);
        if ( dataGrid ) {
            let filterExpr = dataGrid.getCombinedFilter();
            let sortColumn = dataGrid.columnOption("sortIndex:0") || { "dataField": "" };

            let query = DevExpress.data.query(this.caLinkedDocumentGridData);
            if (filterExpr) {
                query = query.filter(filterExpr);
            }
            return query.sortBy(sortColumn.dataField, sortColumn.sortOrder == "desc").toArray();
        } else {
            return [];
        }
    }

    getCaLinkedDocumentGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        let self = this;
        gridConfig.columns = this.caIdentificationService.getCaLinkedDocumentGridColumns( this.vari[0] );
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
        gridConfig.groupPanel = {
            "emptyPanelText": ''
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
        };

        gridConfig.onRowUpdating = (e) => {
            if (!this.caLinkedDocumentModified && !this.caLinkedDocumentSavedRow) {
                this.caLinkedDocumentSavedRow = e.oldData;
            }
        };

        gridConfig.onRowUpdated = (e) => {
            e.component.byKey(e.key).then(data => {
                this.caLinkedDocumentModified = true;
                this.caLinkedDocumentModifiedRow = data;
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType === 'dataRow') {
                if (this.conditionalModules.includes(e.row.data.modLinkFrom) && e.row.data.ismaster == 'T') {
                    e.editorOptions.disabled = true;
                } else if ((this.caLinkedDocumentModified &&
                    (e.row.data.caLinkedDocumentsPk != this.caLinkedDocumentModifiedRow.caLinkedDocumentsPk)) ||
                    (e.row.data.modLinkFrom == this.caRecord.modLinkFrom && e.row.data.modLinkSn == this.caRecord.modLinkSn)) {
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

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            if (e.data && this.conditionalModules.includes(e.data.modLinkFrom) && e.data.ismaster == "T") {
                e.cancel = true;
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
                            if (!options.data.modLinkNum || self.caLinkedDocumentModified) {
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
                                        if (!self.caLinkedDocumentModified && !self.caLinkedDocumentSavedRow) {
                                            self.caLinkedDocumentSavedRow = angular.copy(cellInfo.row.oldData);
                                        }
                                        self.caLinkedDocumentModified = true;
                                        self.caLinkedDocumentModifiedRow = cellInfo.row.data;
                                    },
                                })
                                .appendTo(cellElement);
                            cellElement.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform-edit" ng-click="vm.openLinkedDocumentFindForm(${cellInfo.rowIndex})"></i>`)(self.identScope));
                        };
                    }
                } else if (col.dataField === 'modLinkFrom') {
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
                    col.calculateCellValue = function (data) {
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
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRows(e.key, false);
            }
        };

        gridConfig.onCellClick = (e) =>{
            $log.info('onCellClick ', e);
            e.component.selectRows(e.key, false);
        };

        gridConfig.stateStoring = initGridStateStoring( this, this.caLinkedDocumentGridContainer, this.caLinkedDocumentGridGenericName );
        gridConfig.onToolbarPreparing = ( e ) => getToolBarConfig( e, this, this.caLinkedDocumentGridContainer, this.caLinkedDocumentGridGenericName, this.gridConfigList, this.vari[0] );
        return gridConfig;
    }

    columnValueChanged(e, fieldName) {
        e.editorOptions.onValueChanged = (args) => {
            $log.info('onValueChanged', args);
            e.row.data[fieldName] = args.value ? args.value.toUpperCase() : null;
            if (!this.caLinkedDocumentModified && !this.caLinkedDocumentSavedRow) {
                this.caLinkedDocumentSavedRow = angular.copy(e.row.data);
            }
            this.caLinkedDocumentModified = true;
            this.caLinkedDocumentModifiedRow = e.row.data;
        };
    }

    getCurrentCaLinkedDocument() {
        let dataGrid = getGridInstance(this.caLinkedDocumentGridContainer);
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
        if (this.isFromCaUIConfig || !this.caRecord) {
            return false;
        } else {
            return !this.caLinkedDocumentModified &&
                    this.caRecord &&
                    this.domain.getCaPwadmin() && this.domain.getCaPwadmin().allowEditCaAssocDocs === "T" &&
                    (this.caRecord.caStatus == 'NEW' || this.caRecord.caStatus == 'NA' || (this.canEditWithoutReverse && this.caType.editAssocDocsWoReverse === "T")) &&
                    !this.isStatusViewOnly;
        }
    }

    canDeleteCaLinkedDocument() {
        if (!this.isFromCaUIConfig &&
            !this.caLinkedDocumentModified &&
            this.domain.getCaPwadmin() && this.domain.getCaPwadmin().allowEditCaAssocDocs === "T" &&
            this.caRecord &&
            (this.caRecord.caStatus == 'NEW' || this.caRecord.caStatus == 'NA' || (this.canEditWithoutReverse && this.caType.editAssocDocsWoReverse === "T")) &&
            !this.isStatusViewOnly) {
            let row = this.getCurrentCaLinkedDocument();
            if (row && !(this.conditionalModules.includes(row.modLinkFrom) && row.ismaster == 'T')) {
                return row.modLinkFrom != this.caRecord.modLinkFrom || row.modLinkSn != this.caRecord.modLinkSn;
            } else {
                return false;
            }
        } else {
            return false;
        }
    }

    canSaveCaLinkedDocument () {
        if (this.isFromCaUIConfig || !this.caRecord) {
            return false;
        } else {
            return (
                this.caRecord && (this.caRecord.caStatus == 'NEW' || this.caRecord.caStatus == 'NA' || (this.canEditWithoutReverse && this.caType.editAssocDocsWoReverse === "T")) &&
                this.domain.getCaPwadmin() && this.domain.getCaPwadmin().allowEditCaAssocDocs === "T" &&
                this.caLinkedDocumentModified &&
                !this.isStatusViewOnly &&
                this.caLinkedDocumentModifiedRow.modLinkNum && this.caLinkedDocumentModifiedRow.modLinkFrom);
        }
    }

    canCancelCaLinkedDocument () {
        if (this.isFromCaUIConfig || !this.caRecord) {
            return false;
        } else {
            return this.caLinkedDocumentModified;
        }
    }

    createCaLinkedDocument () {
        if (this.canCreateCaLinkedDocument()) {
            let dataGrid = getGridInstance(this.caLinkedDocumentGridContainer);
            let caLinkedDocument = {
                "casn":         this.caRecord.casn,
                "modLinkFrom":  null,
                "modLinkSn":    0,
                "modLinkNum":   null,
                "ismaster":     this.caLinkedDocumentGridData.length == 0 ? 'T' : 'F',
                "businessUnit": this.userData.businessUnit
            };
            this.caLinkedDocumentGridData.push(caLinkedDocument);
            this.caLinkedDocumentModified = true;
            this.caLinkedDocumentModifiedRow = caLinkedDocument;
            this.caLinkedDocumentSavedRow = null;
            dataGrid.refresh();
            setTimeout(() => {
                dataGrid.selectRows(dataGrid.getKeyByRowIndex(this.getFilteredCaLinkedDocumentData().length - 1), false);
            }, 0);
        }
    }

    insertAssociateDocRec(module, moduleLinkSn, modLinkNum, businessUnit) {
        let caLinkedDocument = {
            "casn":         0,
            "modLinkFrom":  module,
            "modLinkSn":    moduleLinkSn,
            "modLinkNum":   modLinkNum,
            "ismaster":     'T',
            "businessUnit": businessUnit
        };
        this.caLinkedDocumentGridData.push(caLinkedDocument);
    }

    deleteCaLinkedDocument () {
        if (this.canDeleteCaLinkedDocument()) {
            let dataGrid = getGridInstance(this.caLinkedDocumentGridContainer);
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                let rows = this.getFilteredCaLinkedDocumentData();
                let row = rows[rowIndex];
                let params = {
                    "casn":         row.casn,
                    "modLinkFrom":  row.modLinkFrom,
                    "modLinkSn":    row.modLinkSn,
                    "businessUnit": row.businessUnit ? row.businessUnit : this.userData.businessUnit
                };
                this.caIdentificationService.deleteCaLinkedDocument(params).then(data => {
                    if (data.message) {
                        let warningMessage = this.getVariMessage(data.message);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        return;
                    } else {
                        for (let i = 0; i < this.caLinkedDocumentGridData.length; i++) {
                            if (this.caLinkedDocumentGridData[i].casn == row.casn &&
                               this.caLinkedDocumentGridData[i].modLinkFrom == row.modLinkFrom &&
                               this.caLinkedDocumentGridData[i].modLinkSn == row.modLinkSn &&
                               this.caLinkedDocumentGridData[i].businessUnit == row.businessUnit) {
                                this.caLinkedDocumentGridData.splice(i, 1);
                                this.caLinkedDocumentGridDataOrig = angular.copy(this.caLinkedDocumentGridData);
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
        for (let i = 0; i < this.caLinkedDocumentGridData.length; i++) {
            if (this.caLinkedDocumentGridData[i].ismaster == 'T') {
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
        for (let i = 0; i < this.caLinkedDocumentGridData.length; i++) {
            if (this.caLinkedDocumentGridData[i].ismaster == 'T') {
                newMaster = this.caLinkedDocumentGridData[i].modLinkNum;
                this.newMaster = this.caLinkedDocumentGridData[i];
                break;
            }
        }
        if (!newMaster) {
            return false;
        }

        let oldMaster = "";
        for (let i = 0; i < this.caLinkedDocumentGridDataOrig.length; i++) {
            if (this.caLinkedDocumentGridDataOrig[i].ismaster == 'T') {
                oldMaster = this.caLinkedDocumentGridDataOrig[i].modLinkNum;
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
        if (this.canSaveCaLinkedDocument()) {
            if (this.validateMaster()) {
                if (!this.linkNcLetter && this.caLinkedDocumentModifiedRow.modLinkFrom === "NC") {
                    this.getNcLettersAndPromptUser();
                } else {
                    this.linkNcLetter = false;
                    let modLinkSn = this.parseSerialNumber(this.caLinkedDocumentModifiedRow.modLinkNum);
                    if (this.caLinkedDocumentModifiedRow.modLinkFrom === "AM") {
                        modLinkSn = this.caLinkedDocumentModifiedRow.modLinkNum;
                    }
                    let params = {
                        "linkedDocument": {
                            "caLinkedDocumentsPk": this.caLinkedDocumentModifiedRow.caLinkedDocumentsPk,
                            "casn":                this.caLinkedDocumentModifiedRow.casn,
                            "businessUnit":        this.caLinkedDocumentModifiedRow.businessUnit,
                            "modLinkFrom":         this.caLinkedDocumentModifiedRow.modLinkFrom,
                            "modLinkNum":          this.caLinkedDocumentModifiedRow.modLinkNum,
                            "modLinkSn":           modLinkSn,
                            "ismaster":            this.caLinkedDocumentModifiedRow.ismaster,
                            "ncLetters":           this.caLinkedDocumentModifiedRow.ncLetters
                        },
                        "businessUnit": this.userData.businessUnit
                    };
                    if (modLinkSn !== null && this.caRecord.casn) {
                        //CA number is already generated
                        this.caIdentificationService.updateSaveCaLinkedDocument(params).then(data => {
                            if (data.message) {
                                let warningMessage = this.getVariMessage(data.message);
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                this.caLinkedDocumentModified = false;
                                this.caLinkedDocumentModifiedRow = null;
                                this.caLinkedDocumentSavedRow = null;
                                let updateDataFromMaster = this.isMasterChanged();
                                this.getCaLinkedDocument(params.linkedDocument.casn, params.linkedDocument.modLinkFrom, modLinkSn, params.businessUnit);
                                if (updateDataFromMaster) {
                                    this.updateCaDataFromMaster();
                                }
                            }
                        });
                    } else if (!this.caRecord.casn) {
                        //When CA is NEW and canumber is not generated yet
                        this.caIdentificationService.validateCaLinkedDocument(params).then(data => {
                            if (data.message) {
                                let warningMessage = this.getVariMessage(data.message);
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                this.caLinkedDocumentModified = false;
                                this.caLinkedDocumentModifiedRow = null;
                                this.caLinkedDocumentSavedRow = null;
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
            "ncnumber":     this.caLinkedDocumentModifiedRow.modLinkNum,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId
        };
        this.caIdentificationService.getNcRecord(params).then(data =>{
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
            if (ncLine.canumber == "") {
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
                this.getCaDataForCa(this.newMaster.modLinkNum);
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
                this.caRecord.caPn =              data.nonconformanceList[0].ncPn;
                this.caRecord.caPnRev =           data.nonconformanceList[0].ncPnRev;
                this.caRecord.caSupplier =        data.nonconformanceList[0].ncSupplier;
                this.caRecord.siteCode =          data.nonconformanceList[0].siteCode;
                this.caRecord.workOrder =         data.nonconformanceList[0].workOrder;
                this.caRecord.caCommodity =       data.nonconformanceList[0].ncCommodity;
                this.caRecord.caContract =        data.nonconformanceList[0].ncContract;
                this.caRecord.caModelNumber =     data.nonconformanceList[0].ncModelNumber;
                this.caRecord.caProject =         data.nonconformanceList[0].ncProject;
                this.caRecord.caPo =              data.nonconformanceList[0].ncPo;
                this.caRecord.caQtyNc =           data.nonconformanceList[0].ncQtyNc;
                this.caRecord.caLotQty =          data.nonconformanceList[0].ncLotQty;
                this.caRecord.caQtyInsp =         data.nonconformanceList[0].ncQtyInsp;
                this.caRecord.caLn =              data.nonconformanceList[0].ncLn;
                this.caRecord.releaseNum =        data.nonconformanceList[0].releaseNum;
                this.caRecord.mslLevel =          data.nonconformanceList[0].mslLevel;
                this.caRecord.caPartCriticality = data.nonconformanceList[0].ncPartCriticality;
                this.caRecord.caPriority =        data.nonconformanceList[0].ncPriority;
                this.caRecord.modLinkSn =         data.nonconformanceList[0].ncsn;
                this.caRecord.caLocation =        data.nonconformanceList[0].ncLocation;
                this.caRecord.caFactoryCode =     data.nonconformanceList[0].ncFactoryCode;
                this.caRecord.fracasIdentifier =  data.nonconformanceList[0].fracasIdentifier;
                this.caRecord.caProgramCode =     data.nonconformanceList[0].ncProgramcode;
                this.caRecord.caSummary =         data.nonconformanceList[0].ncSummary;
                this.caRecord.caBuyer =           data.nonconformanceList[0].ncBuyer;
                this.caRecord.caSupPn =           data.nonconformanceList[0].ncSupPn;
                this.caRecord.mfgPartNumber =     data.nonconformanceList[0].mfgPartNumber;
                this.caRecord.caDrawNum =         data.nonconformanceList[0].ncDrawNum;
                this.caRecord.caDrawRev =         data.nonconformanceList[0].ncDrawRev;
                this.caRecord.workCenter =        data.nonconformanceList[0].workCenter;
                this.caRecord.planner =           data.nonconformanceList[0].planner;
                this.caRecord.lotNumber =         data.nonconformanceList[0].lotNumber;
                this.caRecord.productGroup =      data.nonconformanceList[0].productGroup;
                this.caRecord.productSubgroup =   data.nonconformanceList[0].productSubgroup;
                this.caRecord.customerNumber =    data.nonconformanceList[0].customerNumber;
                this.caRecord.salesOrderNumber =  data.nonconformanceList[0].salesOrderNumber;
                this.caRecord.salesOrderLineNumber = data.nonconformanceList[0].salesOrderLineNumber;
                this.caRecord.workSupervisor =    data.nonconformanceList[0].workSupervisor;
                this.lookupPartNumber();
                this.onSupplierChange();
            }
        });
    }

    getCaDataForCa (caNumber) {
        let params = {
            "caNumber":     caNumber,
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.findCorrectiveAction(params).then(data =>{
            data = data.data;
            if (data.correctiveActionList && data.correctiveActionList.length == 1 && data.correctiveActionList[0]) {
                this.caRecord.caPn =              data.correctiveActionList[0].caPn;
                this.caRecord.caPnRev =           data.correctiveActionList[0].caPnRev;
                this.caRecord.caSupplier =        data.correctiveActionList[0].caSupplier;
                this.caRecord.siteCode =          data.correctiveActionList[0].siteCode;
                this.caRecord.workOrder =         data.correctiveActionList[0].workOrder;
                this.caRecord.caCommodity =       data.correctiveActionList[0].caCommodity;
                this.caRecord.caContract =        data.correctiveActionList[0].caContract;
                this.caRecord.caModelNumber =     data.correctiveActionList[0].caModelNumber;
                this.caRecord.caProject =         data.correctiveActionList[0].caProject;
                this.caRecord.caPo =              data.correctiveActionList[0].caPo;
                this.caRecord.caQtyNc =           data.correctiveActionList[0].caQtyNc;
                this.caRecord.caLotQty =          data.correctiveActionList[0].caLotQty;
                this.caRecord.caQtyInsp =         data.correctiveActionList[0].caQtyInsp;
                this.caRecord.caLn =              data.correctiveActionList[0].caLn;
                this.caRecord.releaseNum =        data.correctiveActionList[0].releaseNum;
                this.caRecord.mslLevel =          data.correctiveActionList[0].mslLevel;
                this.caRecord.caPartCriticality = data.correctiveActionList[0].caPartCriticality;
                this.caRecord.caPriority =        data.correctiveActionList[0].caPriority;
                this.caRecord.caLocation =        data.correctiveActionList[0].caLocation;
                this.caRecord.caFactoryCode =     data.correctiveActionList[0].caFactoryCode;
                this.caRecord.fracasIdentifier =  data.correctiveActionList[0].fracasIdentifier;
                this.caRecord.caProgramCode =     data.correctiveActionList[0].caProgramCode;
                this.caRecord.caSummary =         data.correctiveActionList[0].caSummary;
                this.caRecord.caBuyer =           data.correctiveActionList[0].caBuyer;
                this.caRecord.caSupPn =           data.correctiveActionList[0].caSupPn;
                this.caRecord.mfgPartNumber =     data.correctiveActionList[0].mfgPartNumber;
                this.caRecord.caDrawNum =         data.correctiveActionList[0].caDrawNum;
                this.caRecord.caDrawRev =         data.correctiveActionList[0].caDrawRev;
                this.caRecord.workCenter =        data.correctiveActionList[0].workCenter;
                this.caRecord.planner =           data.correctiveActionList[0].planner;
                this.caRecord.lotNumber =         data.correctiveActionList[0].lotNumber;
                this.caRecord.productGroup =      data.correctiveActionList[0].productGroup;
                this.caRecord.productSubgroup =   data.correctiveActionList[0].productSubgroup;
                this.caRecord.customerNumber =    data.correctiveActionList[0].customerNumber;
                this.caRecord.salesOrderNumber =  data.correctiveActionList[0].salesOrderNumber;
                this.caRecord.salesOrderLineNumber = data.correctiveActionList[0].salesOrderLineNumber;
                this.caRecord.workSupervisor =    data.correctiveActionList[0].workSupervisor;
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
                this.caRecord.customerNumber = data.complaintList[0].customerNumber;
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
                this.caRecord.caSupplier = data.auditList[0].supplier,
                this.caRecord.siteCode = data.auditList[0].siteCode,
                this.caRecord.caLocation = data.auditList[0].location,
                this.caRecord.caFactoryCode = data.auditList[0].factoryCode,
                this.caRecord.fracasIdentifier = data.auditList[0].fracasIdentifier,
                this.caRecord.caProject = data.auditList[0].project;
                this.caRecord.caProgramcode = data.auditList[0].programCode;
                this.onSupplierChange();
            }
        });
    }

    cancelCaLinkedDocumentChanges () {
        if (this.canCancelCaLinkedDocument()) {
            if (this.caLinkedDocumentModifiedRow.caLinkedDocumentsPk === 0 || this.caLinkedDocumentModifiedRow.caLinkedDocumentsPk == undefined || this.caLinkedDocumentModifiedRow.caLinkedDocumentsPk == null) {
                this.caLinkedDocumentGridData.splice(this.caLinkedDocumentGridData.length - 1, 1);
            } else if (this.caLinkedDocumentSavedRow) {
                for (let i = 0; i < this.caLinkedDocumentGridData.length; i++) {
                    if (this.caLinkedDocumentGridData[i].caLinkedDocumentsPk === this.caLinkedDocumentSavedRow.caLinkedDocumentsPk) {
                        this.caLinkedDocumentGridData[i] = this.caLinkedDocumentSavedRow;
                    }
                }
            }
            this.caLinkedDocumentModified = false;
            this.caLinkedDocumentModifiedRow = null;
            this.caLinkedDocumentSavedRow = null;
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

    getCaLinkedDocument(casn, modLinkFrom, modLinkSn, businessUnit) {
        let params = {
            "casn":         casn,
            "modLinkFrom":  modLinkFrom,
            "modLinkSn":    modLinkSn,
            "businessUnit": businessUnit
        };
        this.caIdentificationService.getCaLinkedDocumentList(params).then( data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element('#warningMessCa').modal('show');
            } else {
                if (data.linkedDocumentList.length > 0) {
                    for (let i = 0; i < this.caLinkedDocumentGridData.length; i++) {
                        if (this.caLinkedDocumentGridData[i].casn === data.linkedDocumentList[0].casn &&
                           this.caLinkedDocumentGridData[i].modLinkFrom === data.linkedDocumentList[0].modLinkFrom &&
                           this.caLinkedDocumentGridData[i].modLinkNum === data.linkedDocumentList[0].modLinkNum &&
                           this.caLinkedDocumentGridData[i].businessUnit === data.linkedDocumentList[0].businessUnit) {
                            this.caLinkedDocumentGridData[i] = data.linkedDocumentList[0];
                            this.caLinkedDocumentGridDataOrig = angular.copy(this.caLinkedDocumentGridData);
                            break;
                        }
                    }
                }
            }
        } );
    }

    openLinkedDocumentFindForm (rowIndex) {
        let row = this.getFilteredCaLinkedDocumentData()[rowIndex];
        if ((!this.caLinkedDocumentModified || row.caLinkedDocumentsPk === this.caLinkedDocumentModifiedRow.caLinkedDocumentsPk) &&
           (row.modLinkFrom != this.caRecord.modLinkFrom || row.modLinkSn != this.caRecord.modLinkSn) &&
           (this.caPwadmin && this.caPwadmin.allowEditCaAssocDocs === 'T' &&
            (this.caRecord.caStatus == 'NEW' || (this.canEditWithoutReverse && this.caType.editAssocDocsWoReverse))) &&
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
            } else if (row.modLinkFrom == 'CM') {
                this.findFormLoaded.changeManagement = true;
                setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                    openChangeManagementFindForm(this);
                }, 0);
            }
        }
    }

    navigateToLinkedDocument (rowIndex) {
        let row = this.getFilteredCaLinkedDocumentData()[rowIndex];
        if (row.caLinkedDocumentsPk &&
           row.modLinkSn &&
           row.modLinkFrom) {
            if (row.modLinkFrom == 'CA') {
                let casn = row.modLinkSn;
                this.$state.go('app.correctiveaction.caidentification', { "casn": casn, "caReturnState": this.$state.current.name, "caReturnStateCasn": this.caRecord.casn }, { "reload": 'app.correctiveaction.caidentification' });
            } else if (row.modLinkFrom == 'NC') {
                let ncsn = row.modLinkSn;
                this.$state.go('app.nonconformance.ncidentification', { "ncsn": ncsn, "stateToReturn": this.$state.current.name });
            } else if (row.modLinkFrom == 'CH') {
                let chsn = row.modLinkSn;
                this.$state.go('app.complainthandling.chidentification', { "chsn": chsn, "stateToReturn": this.$state.current.name });
            } else if (row.modLinkFrom == 'AM') {
                let amsn = row.modLinkSn;
                this.$state.go('app.auditprocess.auditidentification', { "amsn": amsn, "stateToReturn": this.$state.current.name });
            } else if (row.modLinkFrom == 'CM') {
                let cmsn = row.modLinkSn;
                this.$state.go('app.changemanagement.cmidentification', { "cmsn": cmsn, "stateToReturn": this.$state.current.name });
            } else if (row.modLinkFrom == 'RSK') {
                let rsksn = row.modLinkSn;
                this.$state.go('app.riskmanagement.rskidentification', { "rsksn": rsksn, "stateToReturn": this.$state.current.name });
            }
        }
    }

    correctiveActionFindFormGridClickOK(row) {
        if (row) {
            this.updateModLinkNumForFindForm(row.canumber);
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

    changeManagementFindFormGridClickOK(row) {
        if (row) {
            this.updateModLinkNumForFindForm(row.cmnumber);
        }
    }

    updateModLinkNumForFindForm (modLinkNum) {
        let dataGrid = getGridInstance(this.caLinkedDocumentGridContainer);
        dataGrid.byKey(dataGrid.getKeyByRowIndex(this.findFormRowIndex)).then(data => {
            if (!this.caLinkedDocumentModifiedRow) {
                this.caLinkedDocumentModified = true;
                this.caLinkedDocumentModifiedRow = data;
                if (!this.caLinkedDocumentSavedRow) {
                    this.caLinkedDocumentSavedRow = angular.copy(data);
                }
            }
            data.modLinkNum = modLinkNum;
        });
    }

    openCaTypeChangeModal( confirm ) {
        if ( confirm ) {
            this.caTypeListGridConfig = this.getCaTypeListGrid();
            this.caTypeListGridConfig.onRowClick = ( e ) => {
                if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick( e )) {
                    this.changeDocumentType();
                }
            };

            this.correctiveactionservice.getCaTypeList()
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        this.$state.go( 'error', { "data": data.message } );
                    } else {
                        this.caTypeListGridData = data.caTypes;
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
        let dataGrid = getGridInstance( this.caTypeListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData( 0 );
        if ( selectedRows.length > 0 ) {
            let caType = selectedRows[0];
            this.domain.setCaType( caType );
            this.caRecord.canumber = this.caRecord.canumber.replace(this.caRecord.caType, caType.type);
            this.caRecord.caType = caType.type;
            this.caRecord.typeRev = caType.typeRev;
            this.caRecord.caRev = "B";
            this.caRecord.caWhoResp = this.userData.loginId;
            this.caType = this.domain.getCaType();
            super.setHeaderInfo(this.caRecord, this.parentScope);
            this.dataModified();
            this.loadUILayout();
        }
    }

    changeWorkCenter() {
        this.dataModified();
        if (this.caRecord.workCenter && this.caRecord.workCenter != "" && this.caRecord.workCenter != null) {
            let params = {
                "workCenter":   this.caRecord.workCenter,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.findWorkCenterList(params).then(data =>{
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    if (data.data.workCenterList && data.data.workCenterList.length > 0) {
                        this.caRecord.workCenterDesc = data.data.workCenterList[0].wcDesc;
                    } else {
                        this.caRecord.workCenterDesc = "";
                    }
                }
            });
        } else {
            this.caRecord.workCenterDesc = "";
        }
    }

    // Handle creating NC from other mods
    handleIncomingDataFromOtherModule() {
        this.domain.setIsCaCreating(true);
        // this.domain.caTypeModified = false;
        // if (this.domain.getNcData().ncRecord && this.domain.getNcData().ncRecord.ncsn) {
        //     this.unlockNc(this.domain.getNcData().ncRecord.ncsn);
        // }
        this.domain.setSelectedListRow(null);
        this.domain.setCaType(this.stateParams.caType);
    }

    assignDatafromOtherModToCa() {
        this.caRecord = this.stateParams.caDataInfo.caRecordParams.correct;
        this.caRecord.modLinkNum = this.stateParams.caDataInfo.caRecordParams.modLinkNum;
        this.caData.caResults = this.caRecord;
        this.caRecord.canumber = this.caRecord ? this.caRecord.caType + '-NEW' : 'CA-NEW';
        this.loadCustomDataFromOtherModule = true;
        this.saveCustomDataFromOtherModule = true;
    }

    handleCreatedCaRecordFromNC(caRecord) {
        let letterFieldName = this.stateParams.caDataInfo.letterFieldName;
        // let selectLinesNotSerialNumbers = this.stateParams.caDataInfo.selectLinesNotSerialNumbers;
        let selectedLetters = this.stateParams.caDataInfo.selectedLetters;
        let parentLines = this.stateParams.caDataInfo.parentLines;
        let caType = this.domain.getCaType();
        let caLineDList = [];
        let self = this;
        for (let j = 0; j < parentLines.length; j++) {
            for (let i = 0; i < selectedLetters.length; i++) {
                if (parentLines[j][letterFieldName] == selectedLetters[i][letterFieldName]) {
                    // parentLines[j].canumber = data.caResults.canumber;
                    let calineD = this.getCaLineItem(caRecord.casn, i, this.userData.businessUnit, parentLines[j].processCode, parentLines[j].defectLocation, caType);
                    if ( this.checkNcLine(parentLines[j])) {
                        this.populateCaLineDescriptionDetails(calineD, parentLines[j].nclineMtsn, parentLines[j].businessUnit,
                            this.stateParams.fromModule, parentLines[j].defaultAttachmentGrp);
                    } else if (this.checkDescriptionFromOtherModules(parentLines[j]) || parentLines[j].loadDefaultDiscrepancyDesc) {
                        this.populateCaLineDescriptionDetails(calineD, parentLines[j].discrepSourceMtsn, parentLines[j].discrepSourceBU,
                            parentLines[j].discrepSourceModule, parentLines[j].defaultAttachmentGrp);
                    }
                    caLineDList.push(calineD);
                }
            }
        }
        this.updateDataBasedOnCaType(caType, caLineDList).then(() => {
            let param_B = {
                "caLineDList":  caLineDList,
                "casn":         caRecord.casn,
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
                        // parentScope.createLinkedCaCallback(data.caResults, self.selectedLetters);
                    }
                });
        });
    }

    checkNcLine(lineData) {
        return lodash.get(lineData, "nclineMtsn", 0) > 0;
    }

    checkDescriptionFromOtherModules(lineData) {
        return lodash.get(lineData, "discrepSourceMtsn", 0) > 0;
    }

    populateCaLineDescriptionDetails(calineD, discrepSourceMtsn, discrepSourceBU, discrepSourceModule, attachmentGrp) {
        calineD.discrepSourceMtsn = discrepSourceMtsn;
        calineD.discrepSourceBU = discrepSourceBU;
        calineD.discrepSourceModule = discrepSourceModule;
        calineD.attachmentGrp = attachmentGrp;
    }

    updateDataBasedOnCaType(caType, caLineDList) {
        let defer = $.Deferred();

        this.dataService.getCurrentDBTime().then(data => {
            data = data.data;
            if (data.currentDate) {
                if (caType.defaultContainDays) {
                    let params = {
                        "businessUnit": this.userData.businessUnit,
                        "indexDate":    data.currentDate,
                        "offset":       caType.defaultContainDays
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

    getCaLineItem(casn, currentNumber, businessUnit, processCode, defectLocation, caType) {
        let caLineItem =
        {
            "casn":                       casn,
            "caLetter":                   this.getLetterFromNumber(currentNumber),
            "discrepMtsn":                0,
            "revisedBy":                  null,
            "revisedDate":                null,
            "popupComplete":              'F',
            "attachmentGrp":              0,
            "caCategory":                 '',
            "businessUnit":               businessUnit,
            "revision":                   1,
            "isTextRevised":              'F',
            "processCode":                processCode ? processCode : '',
            "caLetterOrd":                0,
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
            case "FME":
                this.createLinkedCaFromFMECallback(caRecord, selectedLetters);
                break;
            case "RSK":
                this.createLinkedCaFromRSKCallback(caRecord, selectedLetters);
                break;
            case "CM":
                this.createLinkedCaFromCMCallback(caRecord);
                break;
            default:
                break;
        }
    }

    createLinkedCaFromNCCallback(caRecord, selectedLetters) {
        let parentLines = this.stateParams.caDataInfo.parentLines;
        for (let j = 0; j < parentLines.length; j++) {
            for (let i = 0; i < selectedLetters.length; i++) {
                if (parentLines[j].ncLetter == selectedLetters[i].ncLetter) {
                    parentLines[j].isTextRevised = "F";
                    parentLines[j].isInvestTextRevised = "F";
                    parentLines[j].canumber = caRecord.canumber;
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
                    this.getCaRecordInfoAfterDescrpCreation().then(() => {
                        if (!this.objectIsEmpty(this.userData.menuAccessMap.CAtsDiscrepancy336) && this.userData.menuAccessMap.CAtsDiscrepancy336 != 'N') {
                            this.$state.go('app.correctiveaction.cadiscrepancy');
                        }
                    });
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
                        chProductComplaint[j].product.casn = caRecord.casn;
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
                        this.getCaRecordInfoAfterDescrpCreation().then(() => {
                            if (!this.objectIsEmpty(this.userData.menuAccessMap.CAtsDiscrepancy336) && this.userData.menuAccessMap.CAtsDiscrepancy336 != 'N') {
                                this.$state.go('app.correctiveaction.cadiscrepancy');
                            }
                        });
                        // this.$state.go('app.correctiveaction.caidentification', { "casn": caRecord.casn, "caReturnState": this.$state.current.name });
                    }
                });
        }
    }

    createLinkedCaFromFMECallback(caRecord, selectedLetters) {
        this.stateParams.caDataInfo.parentRecord.fmeTaskPlanRecordsForCaList.forEach(item => {
            let foundItem = this.stateParams.caDataInfo.parentRecord.fmeTaskPlanGridData.find(item1 => item1.fmeTaskPlanPk == item.fmeTaskPlanPk);
            if (foundItem) {
                foundItem.canumber = caRecord.canumber;
            }
        });
        let request = {
            "fmesn":              this.stateParams.caDataInfo.parentRecord.fmesn,
            "loginId":            this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
            "recordBusinessUnit": this.stateParams.caDataInfo.parentRecord.businessUnit,
            "fmeTaskPlans":       this.stateParams.caDataInfo.parentRecord.fmeTaskPlanGridData,
        };
        return this.dataService.saveFmeTaskPlans(request).then(response => response.data).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.getCaRecordInfoAfterDescrpCreation().then(() => {
                    if (!this.objectIsEmpty(this.userData.menuAccessMap.CAtsDiscrepancy336) && this.userData.menuAccessMap.CAtsDiscrepancy336 != 'N') {
                        this.$state.go('app.correctiveaction.cadiscrepancy');
                    }
                });
            }
        });
    }

    createLinkedCaFromRSKCallback(caRecord, selectedLetters) {
        this.stateParams.caDataInfo.parentRecord.rskTaskPlanRecordsForCaList.forEach(item => {
            let foundItem = this.stateParams.caDataInfo.parentRecord.rskTaskPlanGridData.find(item1 => item1.rskTaskPlanPk == item.rskTaskPlanPk);
            if (foundItem) {
                foundItem.caNumber = caRecord.canumber;
            }
        });
        let request = {
            "rsksn":              this.stateParams.caDataInfo.parentRecord.rsksn,
            "loginId":            this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
            "recordBusinessUnit": this.stateParams.caDataInfo.parentRecord.businessUnit,
            "rskTaskPlans":       this.stateParams.caDataInfo.parentRecord.rskTaskPlanGridData,
        };
        return this.dataService.saveRskTaskPlans(request).then(response => response.data).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.getCaRecordInfoAfterDescrpCreation().then(() => {
                    if (!this.objectIsEmpty(this.userData.menuAccessMap.CAtsDiscrepancy336) && this.userData.menuAccessMap.CAtsDiscrepancy336 != 'N') {
                        this.$state.go('app.correctiveaction.cadiscrepancy');
                    }
                });
            }
        });
    }

    createLinkedCaFromCMCallback(caRecord) {
        let cmRecord = this.stateParams.caDataInfo.parentRecord;
        cmRecord.caNum = caRecord.canumber;
        let request = {
            "cmRecord":     cmRecord,
            "isCreating":   false,
            "isUpdating":   true,
            "isDeleting":   false,
            "businessUnit": this.stateParams.caDataInfo.parentRecord.businessUnit
        };
        this.formatDatesToString(request.cmRecord, this.getAllDateFieldsOfCmRecord());

        this.dataService.saveOrUpdateCmRecord(request).then(data => {
            let data2 = data.data;
            $log.info('Received: ', data2);
            let message = data2.message;
            if (message) {
                this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (this.changeManagementDomain) {
                    let cmRecord = this.changeManagementDomain.getCmRecord();
                    cmRecord.caNum = data2.cmData.cmRecord.caNum;
                }
                this.getCaRecordInfoAfterDescrpCreation().then(() => {
                    if (!this.objectIsEmpty(this.userData.menuAccessMap.CAtsDiscrepancy336) && this.userData.menuAccessMap.CAtsDiscrepancy336 != 'N') {
                        this.$state.go('app.correctiveaction.cadiscrepancy');
                    }
                });
            }
        });
    }

    getAllDateFieldsOfCmRecord() {
        return [ 'cmDateCreat', 'dateModified', 'dueDate', 'cmExtension',
            'processDateWp', 'processDateAppr', 'processDateWcl', 'processDateCls', 'nextEscDate' ];
    }

    /** formate Date field to save the record */
    formatDatesToString (record, dateFields) {
        if (record) {
            dateFields.forEach(dateField => {
                record[dateField] = record[dateField] ? this.dateToFrmtDateDetailedWithoutAmPm(record[dateField]) : null;
            });
        }
    }

    getCaRecordInfoAfterDescrpCreation() {
        let params = {
            "casn":         this.caRecord.casn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "isCaViewOnly": true,
        };
        return this.caIdentificationService.getCaData(params)
            .then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element('#warningMessCaIdent').modal('show');
                } else {
                    if (data) {
                        // this.domain.setDomainData( data );
                        super.updateDomainData(data, this.parentScope);
                        this.caData = data;
                        this.caRecord = this.caData.caResults;
                        this.domain.currentCaRecordIndex = 0;
                        this.domain.setCaRecord(this.caRecord);
                    }
                }
            });
    }

    supplierDrillDownOpen() {
        if (this.caRecord) {
            this.showInfoDrilldownFrom(this.caRecord.caSupplier, this.vari[0].SUPPLIER, this.enums.INFO_DRILLDOWN_TYPE.SUPPLIER, this.caRecord.siteCode);
        }
    }

    partNumberDrillDownOpen() {
        if (this.caRecord) {
            this.showInfoDrilldownFrom(this.caRecord.caPn, this.vari[0].PART_NUMBER, this.enums.INFO_DRILLDOWN_TYPE.PARTNUMBER);
        }
    }

    ownerDrillDownOpen() {
        if (this.caRecord) {
            this.showInfoDrilldownFrom(this.caRecord.owner, this.vari[0].OWNER, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }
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
        this.caLinkedDocumentModifiedRow.ncLetters = ncLetters;
        this.caLinkedDocumentGridData.forEach((caLinkedDocument)=> {
            if (caLinkedDocument.modLinkNum === this.caLinkedDocumentModifiedRow.modLinkNum) {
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
                "caption":   lang.LETTER,
            },
            {
                "alignment": 'center',
                "dataField": 'defectCode',
                "caption":   lang.DEFECT_CODE,
            }
        ];
        return columns;
    }

    isFieldReadOnly(field) {
        if (this.caRecord && this.caType && this.caPwadmin) {
            let flag = this.caType[field] ? this.caType[field] : (this.caType.caTypeExt[field] ? this.caType.caTypeExt[field] : 'F');
            let pwadminFlag = this.caRecord.caStatus == 'CLS' ? this.caPwadmin.alwEditWoRevCls : this.caPwadmin.alwEditWoRev;
            return (!this.domain.userHasEditAccess) || (this.domain.getIsCaCreating() ? false : !(pwadminFlag == 'T' && flag == 'T')) || !this.domain.relatedCaTypeAllowsEdit || this.caRecord.caStatus == 'VD';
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
            "caAssociatedParts": {
                "casn":         this.caRecord.casn,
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
            if (this.isNullOrEmpty(this.selectedAssociatedPN.caAssociatedParts.partNumber)) {
                return;
            }
            let params = {
                "caAssociatedPartsDTO": this.selectedAssociatedPN,
                "businessUnit":         this.userData.businessUnit
            };
            this.caIdentificationService.saveCaAssociatedPartNumber(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.addingAssociatedPN = false;
                    this.selectedAssociatedPN = data.caAssociatedPartsDTO;
                    this.associatedPartNumbersListResult[this.associatedPNRowIndex] = data.caAssociatedPartsDTO;
                    this.changeSelectedRow(this.associatedPartNumbersListContainer, this.associatedPNRowIndex);
                    let idx = this.associatedPartNumbersList.findIndex(item => item.caAssociatedParts.partNumber == this.selectedAssociatedPN.caAssociatedParts.partNumber);
                    if (idx != -1) {
                        this.associatedPartNumbersList[idx] = data.caAssociatedPartsDTO;
                    }
                    this.associatedPartNumbersListBeforeInsert = angular.copy(this.associatedPartNumbersList);
                }
            });
        }, 0);
    }

    deleteAssociatedPN() {
        let params = {
            "caAssociatedPartsDTO": this.selectedAssociatedPN,
            "businessUnit":         this.caRecord.businessUnit
        };
        this.caIdentificationService.deleteCaAssociatedPartNumber(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let idx = this.associatedPartNumbersList.findIndex(item => item.caAssociatedParts.partNumber == this.selectedAssociatedPN.caAssociatedParts.partNumber);
                if (idx != -1) {
                    this.associatedPartNumbersList.splice(idx, 1);
                }
                idx = this.associatedPartNumbersListResult.findIndex(item => item.caAssociatedParts.partNumber == this.selectedAssociatedPN.caAssociatedParts.partNumber);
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
        gridConfig.columns = this.caIdentificationService.getAssociatedPartNumbersColumns(this.vari[0], this);
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.domain.userHasEditAccess  && this.domain.relatedCaTypeAllowsEdit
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
                e.cancel = true;
            } else {
                this.associatedPNRowIndex = this.associatedPartNumbersListResult.indexOf(e.data);
                this.changeSelectedRow(this.associatedPartNumbersListContainer, this.associatedPNRowIndex);
            }
        };
        gridConfig.onEditingStart = (e) => {
            let index = this.associatedPartNumbersListResult.indexOf(e.data);
            if (!this.caRecord || (this.caRecord.caStatus !== 'NEW' && !((this.caRecord.caStatus == 'WA' || this.caRecord.caStatus == 'WCL' || this.caRecord.caStatus == 'CLS')
                    && this.caType && this.caType.editAssocPartsWoReverse == 'T')) || !this.domain.userHasEditAccess  || !this.domain.relatedCaTypeAllowsEdit) {
                e.cancel = true;
            } else if (this.addingAssociatedPN && this.associatedPNRowIndex != index) {
                e.cancel = true;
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
                        if (options.data.caAssociatedParts.partNumber) {
                            container.append(`${options.data.caAssociatedParts.partNumber} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if ((self.caRecord.caStatus == 'NEW' || ((self.caRecord.caStatus == 'WA' || self.caRecord.caStatus == 'WCL' || self.caRecord.caStatus == 'CLS')
                                && self.caType && self.caType.editAssocPartsWoReverse == 'T')) && self.domain.userHasEditAccess  && self.domain.relatedCaTypeAllowsEdit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openPartNumberFindForm(${options.rowIndex})"></i>`)(self.identScope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>').appendTo(cellElement).dxTextBox({
                            "value":     options.data.caAssociatedParts.partNumber,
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
                        if ((self.caRecord.caStatus == 'NEW' || ((self.caRecord.caStatus == 'WA' || self.caRecord.caStatus == 'WCL' || self.caRecord.caStatus == 'CLS')
                                && self.caType && self.caType.editAssocPartsWoReverse == 'T')) && self.domain.userHasEditAccess && self.domain.relatedCaTypeAllowsEdit) {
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
            "casn":         this.caRecord.casn,
            "businessUnit": this.caRecord.businessUnit
        };
        if (params.casn && params.businessUnit) {
            this.caIdentificationService.getCaAssociatedPartNumbersList(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.associatedPartNumbersList = data.caAssociatedPartsList ? data.caAssociatedPartsList : [];
                    this.associatedPartNumbersListBeforeInsert = angular.copy(this.associatedPartNumbersList);
                    angular.element('#associatedPartNumbersModal').modal('show');
                }
            });
        }
    }

    changeSelectedRow(gridContainer, index) {
        if (index >= 0) {
            let dataGrid = getGridInstance(gridContainer);
            this.timeout(() => {
                dataGrid.selectRowsByIndexes(index);
            }, 100);
        }
    }

    validatePartNumber(partNumber, options) {
        this.addingAssociatedPN = true;
        partNumber = partNumber.toUpperCase();
        options.setValue(partNumber);

        let dataGrid = getGridInstance(this.associatedPartNumbersListContainer);
        let idx = dataGrid.getRowIndexByKey(options.key);

        let itemMaster = this.associatedPartNumbersList.find(item => {
            if (this.selectedAssociatedPN.caAssociatedParts.caAssociatedPartsPk != item.caAssociatedParts.caAssociatedPartsPk && item.caAssociatedParts.partNumber == partNumber) {
                return item;
            }
        });

        if (itemMaster || this.caRecord.caPn == partNumber) {
            dataGrid.cellValue(idx, "caAssociatedParts.partNumber", "");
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
            } else if (this.caType.pnValidate == 'V') {
                this.messageDialogBoxService.show(this.getVariMessage("INVALID_PART_NUM"), this.enums.MESSAGE_DIALOG_BOX.OK);
                dataGrid.cellValue(idx, "caAssociatedParts.partNumber", "");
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
        return this.caIdentificationService.getPartNumberList(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.partNumberList = angular.copy(data.gItemMasterList);
            }
        });
    }
}

export default CaIdentificationController;
