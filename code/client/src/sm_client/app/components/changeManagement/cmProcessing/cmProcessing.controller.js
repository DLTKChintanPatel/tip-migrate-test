// LINT_TAG 1F31B7671AC64EF36CF752896E0B9A8AD0FF0874189791479B9013CE137631E
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import moment from 'moment';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, getAllSortOptions, gridGetSelectedRowsData, gridGetRowIndexByKey } from '../../grid/grid.controller';
import ChangeManagementController from '../changeManagement.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openDmNumberFindForm } from '../../common/dmNumberFindForm/dmNumberFindForm.controller.js';
import { openNonconformanceFindForm } from '../../common/nonconformanceFindForm/nonconformanceFindForm.controller';
import { openCorrectiveActionFindForm } from '../../common/correctiveActionFindForm/correctiveActionFindForm.controller';
import { openChangeManagementFindForm } from '../../common/changeManagementFindForm/changeManagementFindForm.controller';
import { openComplaintFindForm } from '../../common/complaintFindForm/complaintFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';

class CmProcessingController extends ChangeManagementController {
    constructor(cmProcessingService, dataService, changeManagementDomain, changeManagementService, $state, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService, notificationService, cmTypeDomain) {
        super('cmProcessing', dataService, changeManagementDomain, changeManagementService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService, cmTypeDomain);
        this.state = $state;
        this.fromState = $stateParams.fromState;
        this.scope = $scope;
        this.compile = $compile;
        this.parentScope = $scope.$parent.$parent.vm;
        this.cmProcessingService = cmProcessingService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.findFormLoaded = {};
        this.stateName = $state.current.name;
        this.isFromUIConfig = false;

        // CM Process Grid
        this.cmProcessingGridData = [];
        this.cmProcessingGridContainer = this.enums.CM_PROCESSING_GRID_CONTAINER;
        this.cmProcessingGridGenericName = this.enums.CM_PROCESSING_GRID_GENERIC_NAME;
        this.currentProcessingGridRecord = null;
        this.currentProcessingGridOriginalRecord = null;
        this.currentProcessingGridRecordIndex = null;
        this.domain.processingGridDataEdited = false;
        this.isCreatingNewGridRecord = false;

        let self = this;
        if (this.stateName.includes('cmtypeuiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.cmRecord = {};
            this.cmTypeDomain = cmTypeDomain;
            this.domain.setCmType(this.cmTypeDomain.currentSelectedRecord);
        }

        $scope.$on( 'tip:logout', () => {
            $log.info( "cmList tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        $scope.$on('CM_TYPE_RECORD_CHANGED', (event, recordSaved) => {
            this.domain.setCmType(this.cmTypeDomain.currentSelectedRecord);
            if (recordSaved) {
                this.saveConfiguration();
            } else {
                this.populateDropdownLists();
                this.initializeUILayout();
            }
        });

        $scope.$on(this.BROADCAST_MESSAGES.CM_RECORD_CHANGED, () => {
            this.subscribeForRecordLockNotification();
            this.initializeCmProcessingFields();
        });

        $scope.$on('CANCEL_CM_TYPE_CHANGES', () => {
            this.domain.setCmType(this.cmTypeDomain.currentSelectedRecord);
            this.populateDropdownLists();
            this.initializeUILayout();
        });

        $scope.$on(this.BROADCAST_MESSAGES.MAKE_SCREEN_VIEW_ONLY, () => {
            this.setScreenViewOnly();
        });

        $scope.$on(this.BROADCAST_MESSAGES.SAVE_CM, () => {
            this.saveData();
        });

        this.initializeCmProcessingFields();
        let displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("CMProcessingParentId", displayAdminPane);
        this.domain.currentTab = this.name;

        $scope.$on("UI_CONFIG_LANGUAGE_CHANGED", () => {
            this.setLanguageFromUiConfiguration();
        });
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "cmTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
    }

    initializeUILayout() {
        this.loadUILayout().then(()=> {
            this.getCmTaskPlanList().then(()=>{
                this.initAttachmentBars();
                this.initUISortingOptions();
                this.assignUILayoutDataSources(this.adminDrawerView);
                this.assignUILayoutDataSources(this.engineeringSectionView);
                this.assignUILayoutDataSources(this.standardView);
                if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || this.cmTypeDomain.isScreenReadOnly) {
                    this.disableValidationIcons(this.adminDrawerView);
                    this.disableValidationIcons(this.engineeringSectionView);
                    this.disableValidationIcons(this.standardView);
                }
                this.lookUpUIElementById = super.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
                this.enableDisableField();
                this.initCmProcessingGrid();
                if (this.isFromUIConfig) {
                    this.cmRecord = {};
                    this.uiConfigSetup();
                } else {
                    this.loadCustomElementsData(this.cmRecord);
                    this.loadMemoTextOfProcessingTab();
                    this.getAllAttachments();
                }
                if (this.isProcessingViewOnly()) {
                    this.setScreenViewOnly();
                }
                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
            });
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.engineeringSectionView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.standardView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    isProcessingViewOnly() {
        return this.isFromUIConfig || this.isScreenReadOnly() || !this.isCmStatusNewOrWp();
    }

    isCmStatusNewOrWp() {
        return (this.domain.getCmRecord() && [ 'NEW', 'WP' ].includes(this.domain.getCmRecord().cmStatus));
    }

    isCmStatusWp() {
        return (this.domain.getCmRecord() && this.domain.getCmRecord().cmStatus == 'WP');
    }

    isCmStatusNew() {
        return (this.domain.getCmRecord() && this.domain.getCmRecord().cmStatus == 'NEW');
    }

    isViewOnlyForNewStatus() {
        return (this.isProcessingViewOnly() || this.isCmStatusNew());
    }

    getCmRecordForProcessing() {
        this.cmRecord = angular.copy(this.domain.getCmRecord() ? this.domain.getCmRecord() : {});
    }

    getCombinedArrayOfAllSection() {
        return [ this.adminDrawerView, this.standardView, this.engineeringSectionView ];
    }

    initAttachmentBars () {
        this.changeDescCommentAttachSettings = {
            "isViewOnly":          this.isProcessingViewOnly(),
            "moduleType":          "CM",
            "canInsertAttachment": !this.isProcessingViewOnly(),
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.processingCommentAttachSettings = {
            "isViewOnly":          this.isViewOnlyForNewStatus(),
            "moduleType":          "CM",
            "canInsertAttachment": !this.isViewOnlyForNewStatus(),
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.reasonForChangeCommentAttachSettings = {
            "isViewOnly":          this.isViewOnlyForNewStatus(),
            "moduleType":          "CM",
            "canInsertAttachment": !this.isViewOnlyForNewStatus(),
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.processingCommentAttachSettings );
        this.setupAttachBars( this.changeDescCommentAttachSettings );
        this.setupAttachBars( this.reasonForChangeCommentAttachSettings );
    }

    /** Disable and enable field based on CM type */
    enableDisableField() {
        if (this.domain.getCmType()) {
            this.setElementState("owner", "F", this.domain.getCmType().ownerValidate, null);
            this.setElementState("changeDisposition", this.isViewOnlyForNewStatus() ? "T" : "F", null, this.domain.getCmType().forceChangeDisposition);
        }
    }

    setElementState(element, readOnlyValue, validateValue, forceRequired) {
        let uiElement = this.lookUpUIElementById[element];
        if (!uiElement) {
            return;
        }
        uiElement.isReadOnly = (readOnlyValue == 'T');
        uiElement.validationType = validateValue;
        uiElement.isRequired = (validateValue == 'V' || this.isTrueValue(forceRequired));
        uiElement.forceRequired = this.isTrueValue(forceRequired);

        if (!this.isFromUIConfig && element == 'changeDisposition') {
            uiElement.isRequired = uiElement.isRequired && this.isCmStatusWp();
            uiElement.forceRequired = uiElement.forceRequired && this.isCmStatusWp();
        }
    }

    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    activateTypeCodeSetup() {
        super.activateTypeCodeSetup(this.getCombinedArrayOfAllSection());
    }

    assignTypeCodeChangeEvent() {
        super.assignTypeCodeChangeEvent(this.getCombinedArrayOfAllSection(), this.updateCmType);
    }

    updateCmType(scope) {
        let self = scope;
        if (self.isWebAdminAndFromUiConfig()) {
            self.removeFieldsFromAdminDrawerView();
            self.updateCustomElementsValidations(self);
            self.cmTypeDomain.recordEdited = true;
            self.cmTypeDomain.saveDataDisable = false;
            self.domain.getCmType().ownerValidate = self.lookUpUIElementById.owner.validationType;
            self.domain.getCmType().forceChangeDisposition = self.lookUpUIElementById.changeDisposition.forceRequired;
        }
    }

    loadUILayout() {
        this.defaultUiFields();
        if (!this.objectIsEmpty(this.domain.getCmType()) && this.domain.getCmType().typeRev) {
            return this.loadCustomElements().then(() => {
                let params = {
                    "loginId":      this.userData.loginId,
                    "screenName":   this.name,
                    "typeCode":     this.domain.getCmType().type,
                    "typeRev":      this.domain.getCmType().typeRev,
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
            });
        }
        return Promise.resolve();
    }

    processUILayoutString(uiLayoutObj) {
        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.adminDrawerView, uiLayoutObj.standardView, uiLayoutObj.engineeringSectionView ]);
        let allDefaultElements = super.createAndLoadLookUpMap([ this.adminDrawerView, this.standardView, this.engineeringSectionView ]);
        let viewList = [ 'adminDrawerView', 'standardView', 'engineeringSectionView' ];
        viewList.forEach(item => {
            this.mergeUiLayout(item, uiLayoutObj, allSavedElements, allDefaultElements);
        });
    }

    mergeUiLayout(viewName, uiLayoutObj, allSavedElements, allDefaultElements) {
        if (uiLayoutObj[viewName]) {
            this[viewName] = super.mergeUiLayout(uiLayoutObj[viewName], this[viewName], allSavedElements, allDefaultElements);
        }
    }

    saveConfiguration() {
        this.updateRecordsToElementsRelation();

        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);
        let standardView = this.getViewWithoutDataSources(this.standardView);
        let engineeringSectionView = this.getViewWithoutDataSources(this.engineeringSectionView);
        let uiLayout = { "adminDrawerView": adminDrawerView, "standardView": standardView, "engineeringSectionView": engineeringSectionView };
        let uiLayoutString = angular.toJson(uiLayout);

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     this.domain.getCmType().type,
            "typeRev":      this.domain.getCmType().typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                let warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    getSortableOptionsProperties(viewName) {
        return {
            "connectWith": '#CMProcessingParentId .tipitem',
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
                    this.updateCmType(this);
                }
                this.updating = false;
            }
        };
    }

    disableSortableOptions() {
        this.sortableOptionsAdminDrawer = {
            "disabled": true
        };
        this.sortableOptionsStandardView = {
            "disabled": true
        };
        this.sortableOptionsEngineeringSectionView = {
            "disabled": true
        };
    }

    initUISortingOptions() {
        this.sortableOptionsAdminDrawer = this.getSortableOptionsProperties('adminDrawerView');
        this.sortableOptionsStandardView = this.getSortableOptionsProperties('standardView');
        this.sortableOptionsEngineeringSectionView = this.getSortableOptionsProperties('engineeringSectionView');
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig()) {
            this.disableSortableOptions();
        }
    }

    /* Set all fields of the scrren in view only mode */
    setScreenViewOnly() {
        super.setScreenViewOnly(this.getCombinedArrayOfAllSection());
    }

    initializeCmProcessingFields() {
        this.getCmRecordForProcessing();
        this.populateDropdownLists();
        this.populateDefaultFields();
        this.populateStatusFields();
        this.initializeUILayout();
        this.initializeGridCanEdit();
    }

    initializeGridCanEdit() {
        this.gridCanEdit = this.canEditCmProcessingGrid();
    }

    populateStatusFields() {
        this.populateDmStatus();
        this.populateNcStatus();
        this.populateCaStatus();
        this.populateChStatus();
        this.populateCmStatus();
    }

    populateDropdownLists() {
        this.getCategoryList();
        this.getChangeDispositionList();
        this.getChangeClassificationList();
        this.getChangePriorityList();
    }

    populateDefaultFields() {
        let cmType = this.domain.getCmType();

        if (!this.cmRecord.dueDate && this.isCmStatusNew() && lodash.get(cmType, "defaultDateDue", 0) > 0) {
            this.dataService.getCurrentDBTime().then(result => {
                if (!result.data.message) {
                    let currentDate = new Date(result.data.currentDate);
                    this.cmRecord.dueDate = moment(currentDate).add(cmType.defaultDateDue, "days").toDate();
                    this.dataModified();
                }
            });
        }
    }

    getCategoryList() {
        this.cmRecord.categoryList = angular.copy(this.domain.categoryList)
            .map(item => ({
                "id":   item.category,
                "name": item.category + (item.categoryDesc ? (' - ' + item.categoryDesc) : '')
            }))
            .sort((item1, item2) => item1.name < item2.name);
    }

    getChangeDispositionList() {
        this.cmRecord.changeDispositionList = angular.copy(this.domain.changeDispositionList)
            .map(item => ({
                "id":   item.changeDisposition,
                "name": item.changeDisposition + (item.changeDispositionDesc ? (' - ' + item.changeDispositionDesc) : '')
            }))
            .sort((item1, item2) => item1.name < item2.name);
    }

    getChangeClassificationList() {
        this.cmRecord.changeClassificationList = angular.copy(this.domain.changeClassificationList)
            .map(item => ({
                "id":   item.changeClassification,
                "name": item.changeClassification + (item.changeClassificationDesc ? (' - ' + item.changeClassificationDesc) : '')
            }))
            .sort((item1, item2) => item1.name < item2.name);
    }

    getChangePriorityList() {
        this.cmRecord.changePriorityList = angular.copy(this.domain.changePriorityList)
            .map(item => ({
                "id":   item.changePriority,
                "name": item.changePriority + (item.changePriorityDesc ? (' - ' + item.changePriorityDesc) : '')
            }))
            .sort((item1, item2) => item1.name < item2.name);
    }

    loadMemoTextOfProcessingTab() {
        this.cmRecord.processingComment = null;
        this.cmRecord.changeDescComment = null;
        this.cmRecord.reasonForChangeComment = null;

        this.getMemoTextByMtsn(this.cmRecord.processingMtsn).then(data => {
            this.cmRecord.processingComment = data.text;
        });

        this.getMemoTextByMtsn(this.cmRecord.changeDescMtsn).then(data => {
            this.cmRecord.changeDescComment = data.text;
        });

        this.getMemoTextByMtsn(this.cmRecord.reasonChangeMtsn).then(data => {
            this.cmRecord.reasonForChangeComment = data.text;
        });
    }

    getAllAttachments() {
        this.processingCommentAttachSettings.attachmentGrp = this.cmRecord.processingAttachGrp;
        this.changeDescCommentAttachSettings.attachmentGrp = this.cmRecord.changeDescAttachGrp;
        this.reasonForChangeCommentAttachSettings.attachmentGrp = this.cmRecord.reasonChangeAttachGrp;
    }

    getReadOnlyCmRecordOnThisScreen() {
        return angular.copy(this.cmRecord);
    }

    saveData(userAcceptedAllWarnings) {
        if (!this.validateRequiredCustomFields()) {
            return;
        }

        let cmRecordParams = {
            "cmRecord":                   this.getReadOnlyCmRecordOnThisScreen(),
            "isCreating":                 this.domain.isCmCreating,
            "isUpdating":                 this.domain.isCmUpdating,
            "isDeleting":                 false,
            "userAcceptedAllWarnings":    userAcceptedAllWarnings,
            "businessUnit":               this.userData.businessUnit,
            "conditions":                 this.getListQueryConditions(),
            "processingCommentText":      this.cmRecord.processingComment,
            "changeDescCommentText":      this.cmRecord.changeDescComment,
            "reasonForChangeCommentText": this.cmRecord.reasonForChangeComment,
        };
        this.formatDatesToString(cmRecordParams.cmRecord);

        this.changeManagementService.saveOrUpdateCmRecord(cmRecordParams).then(data => {
            $log.info('Received: ', data);
            let message = data.message;
            if (message) {
                if (data.validationFailed) {
                    this.handleValidationErrors(message);
                } else {
                    this.showWarningMessage(message);
                }
            } else {
                this.saveDataCompleted(data.cmData, data.cmListRow, cmRecordParams.isCreating);
                this.subscribeForRecordLockNotification();
                this.cmRecord = angular.copy(this.domain.getCmRecord());
                this.saveCustomElementsData(this.domain.getCmRecord())
                    .then(() => this.initializeCmProcessingFields());
            }
        });
    }

    validateRequiredCustomFields() {
        let viewList = [ 'standardView', 'engineeringSectionView' ];
        return super.validateRequiredCustomFields(viewList);
    }

    validateCommentFields() {
        let cmType = this.domain.getCmType();
        let errorMsg = null;

        if (cmType && cmType.reqChangeDesc == 'T' && this.isNullOrEmptyString(this.cmRecord.changeDescComment)) {
            errorMsg = 'ENTER_VALID_CHANGE_DESC_COMMENT';
        } else if (this.isCmStatusWp() && cmType && cmType.reqReasonForChange == 'T' && this.isNullOrEmptyString(this.cmRecord.reasonForChangeComment)) {
            errorMsg = 'ENTER_VALID_REASON_FOR_CHANGE_COMMENT';
        }

        if (errorMsg) {
            this.messageDialogBoxService.show(this.getVariMessage(errorMsg), this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    handleValidationErrors(message) {
        let errorAndWarningMessageObj = super.handleValidationErrors(message);
        let errorMessage = errorAndWarningMessageObj['errorMessage'];
        let warningMessage = errorAndWarningMessageObj['warningMessage'];

        this.isUserAcceptedWarning(errorMessage, warningMessage).then(accept => {
            if (accept) {
                this.saveData(accept);
            }
        });
    }

    saveProcessingCommentAttachments (attachmentGrp) {
        this.cmRecord.processingAttachGrp = attachmentGrp;
        this.cmRecord.isProcessingAttachRevised = 'T';
        this.dataModified();
    }

    updateProcessingCommentText () {
        this.cmRecord.isProcessingTextRevised = 'T';
        this.dataModified();
    }

    saveChangeDescCommentAttachments (attachmentGrp) {
        this.cmRecord.changeDescAttachGrp = attachmentGrp;
        this.cmRecord.isChangeDescAttachRevised = 'T';
        this.dataModified();
    }

    updateChangeDescCommentText () {
        this.cmRecord.isChangeDescTextRevised = 'T';
        this.dataModified();
    }

    saveReasonForChangeCommentAttachments (attachmentGrp) {
        this.cmRecord.reasonChangeAttachGrp = attachmentGrp;
        this.cmRecord.isReasonChangeAttachRevised = 'T';
        this.dataModified();
    }

    updateReasonForChangeCommentText () {
        this.cmRecord.isReasonChangeTextRevised = 'T';
        this.dataModified();
    }

    openZoomMemoForm ( element ) {
        this.zoomElement = element;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    removeFieldsFromAdminDrawerView() {
        let removeableFields = this.getRemoveableFieldsFromAdminDrawer();
        let removeElement = this.adminDrawerView.find(item => Object.keys(removeableFields).includes(item.id));
        let index = this.adminDrawerView.indexOf(removeElement);
        if (!this.isNullOrEmpty(removeElement) && index > -1) {
            this.adminDrawerView.splice(index, 1);
            this[removeableFields[removeElement.id]].push(removeElement);
        }
    }

    getRemoveableFieldsFromAdminDrawer() {
        return {
            'dueDate':  'standardView',
            'category': 'standardView',
        };
    }

    getCmTaskPlanList() {
        let params = {
            "cmsn":         this.cmRecord.cmsn,
            "businessUnit": this.cmRecord.businessUnit
        };

        return this.cmProcessingService.getCmTaskPlanList(params).then(data => {
            this.domain.cmTaskPlanGridData = data.cmTaskPlanList ? data.cmTaskPlanList : [];
        });
    }

    showNonEngineeringRequestFields() {
        return this.domain.getCmType() && this.domain.getCmType().cmStyle != 'engineeringChangeRequest';
    }

    defaultUiFields() {
        this.adminDrawerView = [];
        this.standardView = [
            {
                "id":                      "dueDate",
                "elementType":             "tipDate",
                "displayLabelID":          "DATE_DUE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              true,
                "drawRedBorder":           true,
                "dataSourceName":          "cmRecord",
                "bindValue":               "dueDate",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_DUE"
            },
            {
                "id":                      "cmExtension",
                "elementType":             "tipDate",
                "displayLabelID":          "DATE_EXTENDED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "cmExtension",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_EXTENDED"
            },
            {
                "id":                      "owner",
                "elementType":             "lowercasesearchableinput",
                "displayLabelID":          "OWNER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              true,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "owner",
                "ngChangeEventName":       "dataModified",
                "ngBlurEventName":         "validateOwner",
                "ngClickEventName":        "openPersonApprovalGroupModal",
                "maxlength":               8,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "OWNER"
            },
            {
                "id":                      "changePriority",
                "elementType":             "dropdownExtended",
                "displayLabelID":          "CHANGE_PRIORITY",
                "isVisible":               true,
                "isRequired":              this.domain.getCmType() && this.domain.getCmType().reqChangePriority == 'T',
                "isReadOnly":              false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "changePriority",
                "dropdownselection":       "changePriorityList",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CHANGE_PRIORITY"
            },
            {
                "id":                      "whoModified",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "whoModified",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownRevisedBy",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":                      "dateModified",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_REVISED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "dateModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":                      "changeDescComment",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CHANGE_DESC",
                "isVisible":               true,
                "isReadOnly":              this.isProcessingViewOnly(),
                "attachmentSettingsName":  "changeDescCommentAttachSettings",
                "attachmentSaveEventName": "saveChangeDescCommentAttachments",
                "dataSourceName":          "cmRecord",
                "bindValue":               "changeDescComment",
                "width":                   "col-md-12",
                "ngChangeEventName":       "updateChangeDescCommentText",
                "zoomMemoEventName":       "openZoomMemoForm",
                "disableResize":           this.isProcessingViewOnly(),
                "drawRedBorder":           this.domain.getCmType() && this.domain.getCmType().reqChangeDesc == 'T',
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMENTS_GLOBAL"
            }
        ];
        this.engineeringSectionView = [
            {
                "id":                      "processingComment",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "COMMENTS",
                "isVisible":               true,
                "isReadOnly":              this.isViewOnlyForNewStatus(),
                "attachmentSettingsName":  "processingCommentAttachSettings",
                "attachmentSaveEventName": "saveProcessingCommentAttachments",
                "dataSourceName":          "cmRecord",
                "bindValue":               "processingComment",
                "width":                   "col-md-12",
                "ngChangeEventName":       "updateProcessingCommentText",
                "zoomMemoEventName":       "openZoomMemoForm",
                "disableResize":           this.isViewOnlyForNewStatus(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMENTS_GLOBAL"
            },
            {
                "id":                      "reasonForChangeComment",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "REASON_FOR_CHANGE",
                "isVisible":               true,
                "isReadOnly":              this.isViewOnlyForNewStatus(),
                "attachmentSettingsName":  "reasonForChangeCommentAttachSettings",
                "attachmentSaveEventName": "saveReasonForChangeCommentAttachments",
                "dataSourceName":          "cmRecord",
                "bindValue":               "reasonForChangeComment",
                "width":                   "col-md-12",
                "ngChangeEventName":       "updateReasonForChangeCommentText",
                "zoomMemoEventName":       "openZoomMemoForm",
                "disableResize":           this.isViewOnlyForNewStatus(),
                "drawRedBorder":           this.isCmStatusWp() && this.domain.getCmType() && this.domain.getCmType().reqReasonForChange == 'T',
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMENTS_GLOBAL"
            },
            {
                "id":                      "changeClassification",
                "elementType":             "dropdownExtended",
                "displayLabelID":          "CHANGE_CLASSIFICATION",
                "isVisible":               this.showNonEngineeringRequestFields(),
                "isRequired":              this.isCmStatusWp() && this.domain.getCmType() && this.domain.getCmType().reqChangeClassification == 'T',
                "isReadOnly":              this.isViewOnlyForNewStatus(),
                "dataSourceName":          "cmRecord",
                "bindValue":               "changeClassification",
                "dropdownselection":       "changeClassificationList",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CHANGE_CLASSIFICATION"
            },
            {
                "id":                      "changeDisposition",
                "elementType":             "dropdownExtended",
                "displayLabelID":          "CHANGE_DISPOSITION",
                "isVisible":               this.showNonEngineeringRequestFields(),
                "isRequired":              false,
                "isReadOnly":              false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "changeDisposition",
                "dropdownselection":       "changeDispositionList",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CHANGE_DISPOSITION"
            },
            {
                "id":                      "category",
                "elementType":             "dropdownExtended",
                "displayLabelID":          "CATEGORY_CODE",
                "isVisible":               this.showNonEngineeringRequestFields(),
                "isRequired":              this.isCmStatusWp() && this.domain.getCmType() && this.domain.getCmType().reqCategoryCode == 'T',
                "isReadOnly":              this.isViewOnlyForNewStatus(),
                "dataSourceName":          "cmRecord",
                "bindValue":               "category",
                "dropdownselection":       "categoryList",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CATEGORY_CODE"
            },
            {
                "id":                      "dmNum",
                "elementType":             "searchableInputWithStatus",
                "displayLabelID":          "DM_NUMBER",
                "isVisible":               this.showNonEngineeringRequestFields(),
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "dmNum",
                "bindValue2":              "dmStatus",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openDmNumberFindForm",
                "maxlength":               9,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "clearEventName":          "clearSearchableInputWithStatusField",
                "helpdoc_key":             "DM_NUMBER"
            },
            {
                "id":                      "ncNum",
                "elementType":             "searchableInputWithStatus",
                "displayLabelID":          "NC_NUMBER",
                "isVisible":               this.showNonEngineeringRequestFields(),
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "ncNum",
                "bindValue2":              "ncStatus",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openNcNumberFindForm",
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "clearEventName":          "clearSearchableInputWithStatusField",
                "helpdoc_key":             "NC_NUMBER"
            },
            {
                "id":                      "caNum",
                "elementType":             "searchableInputWithStatus",
                "displayLabelID":          "CA_NUMBER",
                "isVisible":               this.showNonEngineeringRequestFields(),
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "caNum",
                "bindValue2":              "caStatus",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openCaNumberFindForm",
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "externalLinkEventName":   "navigateToCorrectiveAction",
                "clearEventName":          "clearSearchableInputWithStatusField",
                "helpdoc_key":             "CA_NUMBER"
            },
            {
                "id":                      "chNum",
                "elementType":             "searchableInputWithStatus",
                "displayLabelID":          "CH_NUMBER",
                "isVisible":               this.showNonEngineeringRequestFields(),
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "chNum",
                "bindValue2":              "chStatus",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openChNumberFindForm",
                "maxlength":               10,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "clearEventName":          "clearSearchableInputWithStatusField",
                "helpdoc_key":             "CH_NUMBER"
            },
            {
                "id":                      "cmNum",
                "elementType":             "searchableInputWithStatus",
                "displayLabelID":          "CM_NUMBER",
                "isVisible":               this.showNonEngineeringRequestFields(),
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "cmNum",
                "bindValue2":              "cmNumStatus",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openChangeManagementFindForm",
                "maxlength":               12,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "clearEventName":          "clearSearchableInputWithStatusField",
                "helpdoc_key":             "CM_NUMBER"
            }
        ];

        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || this.cmTypeDomain.isScreenReadOnly) {
            this.disableValidationIcons(this.adminDrawerView);
            this.disableValidationIcons(this.engineeringSectionView);
            this.disableValidationIcons(this.standardView);
        }
        if (this.isFromUIConfig && this.cmTypeDomain) {
            [ ...this.adminDrawerView,
                ...this.engineeringSectionView,
                ...this.standardView,
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "cmTypeDomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    openTaskPlanning() {
        this.$state.go('app.changemanagement.cmtaskplan');
    }

    openPersonApprovalGroupModal() {
        angular.element('#reassignModel').modal('show');
        this.findFormLoaded.owner = true;
        openPersonApprovalGroupModal(this, 'LOGIN_OR_APPROVAL_GROUP');
    }

    approvalGroupFindFormGridClickOK(selectedRows) {
        angular.element('#reassignModel').modal('hide');
        if (selectedRows && selectedRows[0]) {
            if (selectedRows[0].apprGrp) {
                this.cmRecord.owner = selectedRows[0].apprGrp;
            } else if (selectedRows[0].loginId) {
                this.cmRecord.owner = selectedRows[0].loginId;
            }
            this.findFormLoaded.owner = false;
            this.dataModified();
        }
    }

    openDmNumberFindForm(processingGridRowIndex) {
        if (this.isFindFormValidlyOpenedFromInputField(processingGridRowIndex)) {
            openDmNumberFindForm(this);
        } else if (this.isFindFormValidlyOpenedFromGridCell(processingGridRowIndex)) {
            this.currentProcessingGridRecordIndex = processingGridRowIndex;
            openDmNumberFindForm(this, { 'dmStatus': 'REL', 'filterNullCmRecordPk': true });
        }
    }

    dmNumberFindFormGridClickOK(data) {
        if (data) {
            if (this.currentProcessingGridRecordIndex >= 0) {
                this.setProcessingGridRowValuesFromFindForm(data, [ 'dmsn', 'dmStatus', 'docRev', 'dmCategory' ], [ 'dmNum', 'dmStatus', 'docRev', 'dmCategoryCode' ]);
            } else {
                this.cmRecord.dmNum = data.dmsn;
                this.cmRecord.dmStatus = data.dmStatus;
                this.dataModified();
            }
        }
    }

    openNcNumberFindForm(processingGridRowIndex) {
        if (this.isFindFormValidlyOpenedFromInputField(processingGridRowIndex) || this.isFindFormValidlyOpenedFromGridCell(processingGridRowIndex)) {
            this.currentProcessingGridRecordIndex = processingGridRowIndex;
            angular.element('#nonconformanceQuery').modal('show');
            openNonconformanceFindForm(this);
        }
    }

    nonconformanceFindFormGridClickOK(rowData) {
        angular.element('#nonconformanceQuery').modal('hide');
        if (rowData) {
            if (this.currentProcessingGridRecordIndex >= 0) {
                this.setProcessingGridRowValuesFromFindForm(rowData, [ 'ncnumber', 'ncStatus' ], [ 'ncNum', 'ncStatus' ]);
            } else {
                this.cmRecord.ncNum = rowData.ncnumber;
                this.cmRecord.ncStatus = rowData.ncStatus;
                this.dataModified();
            }
        }
    }

    openCaNumberFindForm (processingGridRowIndex) {
        if (this.isFindFormValidlyOpenedFromInputField(processingGridRowIndex) || this.isFindFormValidlyOpenedFromGridCell(processingGridRowIndex)) {
            this.currentProcessingGridRecordIndex = processingGridRowIndex;
            angular.element( '#correctiveActionQuery' ).modal( 'show' );
            openCorrectiveActionFindForm(this, 'CM', null);
        }
    }

    correctiveActionFindFormGridClickOK ( row ) {
        angular.element( '#correctiveActionQuery' ).modal( 'hide' );
        if ( row) {
            if (this.currentProcessingGridRecordIndex >= 0) {
                this.setProcessingGridRowValuesFromFindForm(row, [ 'canumber', 'caStatus' ], [ 'caNum', 'caStatus' ]);
            } else {
                this.cmRecord.caNum = row.canumber;
                this.cmRecord.caStatus = row.caStatus;
                this.dataModified();
            }
        }
    }

    openChNumberFindForm(processingGridRowIndex) {
        if (this.isFindFormValidlyOpenedFromInputField(processingGridRowIndex) || this.isFindFormValidlyOpenedFromGridCell(processingGridRowIndex)) {
            this.currentProcessingGridRecordIndex = processingGridRowIndex;
            openComplaintFindForm(this);
        }
    }

    complaintFindFormGridClickOK(selectedRow) {
        if (selectedRow) {
            if (this.currentProcessingGridRecordIndex >= 0) {
                this.setProcessingGridRowValuesFromFindForm(selectedRow, [ 'chnumber', 'chStatus' ], [ 'chNum', 'chStatus' ]);
            } else {
                this.cmRecord.chNum = selectedRow.chnumber;
                this.cmRecord.chStatus = selectedRow.chStatus;
                this.dataModified();
            }
        }
    }

    openChangeManagementFindForm(processingGridRowIndex) {
        if (this.isFindFormValidlyOpenedFromInputField(processingGridRowIndex) || this.isFindFormValidlyOpenedFromGridCell(processingGridRowIndex)) {
            this.currentProcessingGridRecordIndex = processingGridRowIndex;
            openChangeManagementFindForm(this);
        }
    }

    changeManagementFindFormGridClickOK(selectedRow) {
        if (selectedRow) {
            if (this.currentProcessingGridRecordIndex >= 0) {
                this.setProcessingGridRowValuesFromFindForm(selectedRow, [ 'cmnumber', 'cmStatus' ], [ 'cmNum', 'cmStatus' ]);
            } else {
                this.cmRecord.cmNum = selectedRow.cmnumber;
                this.cmRecord.cmNumStatus = selectedRow.cmStatus;
                this.dataModified();
            }
        }
    }

    openPartNumberFindForm(processingGridRowIndex) {
        if (this.isFindFormValidlyOpenedFromGridCell(processingGridRowIndex)) {
            this.currentProcessingGridRecordIndex = processingGridRowIndex;
            openPartNumberFindForm(this, true);
        }
    }

    partNumberFindFormGridClickOK(selectedRow) {
        angular.element('#partNumberQuery').modal('hide');
        if (selectedRow && selectedRow.length > 0 && selectedRow[0]) {
            this.setProcessingGridRowValuesFromFindForm(selectedRow[0], [ 'partNumber' ], [ 'partNumber' ]);
        }
    }

    isFindFormValidlyOpenedFromInputField(processingGridRowIndex) {
        return this.isNullOrUndefined(processingGridRowIndex) && !this.isViewOnlyForNewStatus();
    }

    isFindFormValidlyOpenedFromGridCell(processingGridRowIndex) {
        return processingGridRowIndex >= 0 && (this.domain.processingGridDataEdited == false || processingGridRowIndex == this.currentProcessingGridRecordIndex) && this.canEditCmProcessingGrid();
    }

    populateDmStatus() {
        if (this.cmRecord && this.cmRecord.dmNum) {
            let params = {
                "dmsn":         this.cmRecord.dmNum,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.findDmNumberList(params).then(data => {
                if (data.data.dmDocumentList && data.data.dmDocumentList.length > 0) {
                    this.cmRecord.dmStatus = data.data.dmDocumentList[0].dmStatus;
                }
            });
        }
    }

    populateNcStatus() {
        if (this.cmRecord && this.cmRecord.ncNum) {
            let params = {
                "ncNumber":     this.cmRecord.ncNum,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.findNonconformanceList(params).then(data =>{
                if (data.data.nonconformanceList && data.data.nonconformanceList.length > 0) {
                    this.cmRecord.ncStatus = data.data.nonconformanceList[0].ncStatus;
                }
            });
        }
    }

    populateCaStatus() {
        if (this.cmRecord && this.cmRecord.caNum) {
            let params = {
                "caNumber":     this.cmRecord.caNum,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.findCorrectiveAction(params).then(data =>{
                if (data.data.correctiveActionList && data.data.correctiveActionList.length > 0) {
                    this.cmRecord.caStatus = data.data.correctiveActionList[0].caStatus;
                }
            });
        }
    }

    populateChStatus() {
        if (this.cmRecord && this.cmRecord.chNum) {
            let params = {
                "chnumber":     this.cmRecord.chNum,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.findFormGetComplaintList(params).then(data => {
                if (data.data.complaintList && data.data.complaintList.length > 0) {
                    this.cmRecord.chStatus = data.data.complaintList[0].chStatus;
                }
            });
        }
    }

    populateCmStatus() {
        if (this.cmRecord && this.cmRecord.cmNum) {
            let params = {
                "cmnumber":     this.cmRecord.cmNum,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.findChangeManagement(params).then(data => data.data).then(data => {
                if (data.changeManagementList && data.changeManagementList.length > 0) {
                    this.cmRecord.cmNumStatus = data.changeManagementList[0].cmStatus;
                }
            });
        }
    }

    validateOwner() {
        if (this.cmRecord.owner) {
            let params = {
                "loginId":      this.cmRecord.owner,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.validateAssignToData(params).then(data => {
                if (data.data.message) {
                    if (data.data.message.includes("INVALID")) {
                        this.messageDialogBoxService.show(this.getVariMessage('THE_LOGIN_ID_OR_APPROVAL_GROUP_ENTERED_IS_NOT_VALID'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.cmRecord.owner = null;
                            this.timeout(() => {
                                $("#owner").focus();
                            }, 100);
                        });
                    }
                }
            });
        }
    }

    navigateToCorrectiveAction() {
        if (this.getUserCanViewPage(this, this.userData.menuAccessMap.CAfrmCaProcess1)) {
            let casn = this.getSnFromNumber(this.cmRecord.caNum);
            this.$state.go('app.correctiveaction.caidentification', { "casn": casn, "caReturnState": this.$state.current.name });
        } else {
            this.messageDialogBoxService.show("NOT_AUTHORIZED_CA_NEW", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    setProcessingGridRowValuesFromFindForm(recordCopyFrom, copyFromFields, copyToFields) {
        this.currentProcessingGridRecordIndex = this.cmProcessingGridData.findIndex(row => row.cmEngChngReqRelPk == this.currentProcessingGridRecord.cmEngChngReqRelPk);
        if (recordCopyFrom && copyFromFields && copyFromFields.length > 0) {
            for (let i = 0; i < copyFromFields.length; ++i) {
                let copyFrom = copyFromFields[i];
                let copyTo = copyToFields[i];
                this.cmProcessingGridData[this.currentProcessingGridRecordIndex][copyTo] = recordCopyFrom[copyFrom];
            }

            let datagrid = getGridInstance(this.cmProcessingGridContainer);
            datagrid.refresh();
            datagrid.repaint();

            this.processingGridDataModified();
        }
    }

    showCmProcessingGrid() {
        return this.domain.getCmType() && this.domain.getCmType().cmStyle == 'engineeringChangeRequest';
    }

    canEditCmProcessingGrid() {
        return !this.isProcessingViewOnly() && this.isCmStatusWp();
    }

    initCmProcessingGrid() {
        if (this.showCmProcessingGrid()) {
            this.cmProcessingGridConfig = this.getCmProcessingGridConfig();

            this.cmProcessingGridData = [];
            this.clearGridSelection();
            this.loadCmProcessingGridList();
        }
    }

    processingGridDataModified() {
        this.domain.processingGridDataEdited = true;
        this.lockCm(this.cmRecord.cmsn);
    }

    getCmProcessingGridConfig() {
        let self = this;
        let upperCaseColumns = [ "oldRev", "newRev" ];
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.cmProcessingService.getCmProcessingGridColumns(this, this.vari[0], this.scope, this.compile);
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            "editing.allowUpdating": 'vm.gridcanedit'
        };
        gridConfig.height = 400;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            if (self.cmProcessingGridData.length > 0) {
                let selectedKeys = e.component.getSelectedRowKeys();
                if (selectedKeys.length == 0 && this.isNullOrUndefined(self.currentProcessingGridRecordIndex)) {
                    e.component.selectRowsByIndexes(0);
                    self.currentProcessingGridRecordIndex = 0;
                } else {
                    e.component.selectRowsByIndexes(self.currentProcessingGridRecordIndex);
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);

                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    e.component.selectRowsByIndexes(0);
                }
            }
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            superOnRowScroll(e);
            if (self.domain.processingGridDataEdited == false) {
                self.currentProcessingGridRecordIndex = self.cmProcessingGridData.indexOf(e.selectedRowsData[0]);
                self.currentProcessingGridRecord = self.cmProcessingGridData[self.currentProcessingGridRecordIndex];
            } else {
                e.component.selectRows(self.currentProcessingGridRecord);
            }
        };

        gridConfig.onCellClick = (e) => {
            if (self.domain.processingGridDataEdited == false) {
                if (e.data) {
                    self.currentProcessingGridRecordIndex = self.cmProcessingGridData.indexOf(e.data);
                    e.component.selectRows(self.currentProcessingGridRecord);
                }
                self.currentProcessingGridOriginalRecord = angular.copy(self.currentProcessingGridRecord);
            } else {
                e.cancel = true;
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            if (upperCaseColumns.includes(e.dataField)) {
                e.editorElement.addClass("uppercase");
            }
            e.editorOptions.onValueChanged = function(args) {
                if (self.domain.processingGridDataEdited == false) {
                    if (e.row.data) {
                        self.currentProcessingGridRecordIndex = self.cmProcessingGridData.indexOf(e.row.data);
                        e.component.selectRows(self.currentProcessingGridRecord);
                    }
                    self.currentProcessingGridOriginalRecord = angular.copy(self.currentProcessingGridRecord);
                }
                if (upperCaseColumns.includes(e.dataField)) {
                    args.value = args.value.toUpperCase();
                }
                e.row.data[e.dataField] = args.value;
                self.processingGridDataModified();
            };
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = self.cmProcessingGridData.indexOf(e.data);
            if (self.domain.processingGridDataEdited == true && index != self.currentProcessingGridRecordIndex) {
                e.cancel = true;
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.cmProcessingGridContainer, self.cmProcessingGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.cmProcessingGridContainer, self.cmProcessingGridGenericName, self.gridConfigList, self.vari[0]);
        };

        return gridConfig;
    }

    clearGridSelection() {
        this.currentProcessingGridRecord = null;
        this.currentProcessingGridRecordIndex = null;
        let dataGrid = getGridInstance(this.cmProcessingGridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    getElementIdList() {
        let elementIdList = [];
        if (this.lookUpUIElementById) {
            for (let key in this.lookUpUIElementById) {
                if (this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isCustomElement) {
                    elementIdList.push(this.lookUpUIElementById[key].elementId);
                }
            }
        }
        return elementIdList;
    }

    loadCmProcessingGridList() {
        let elementIdList = this.getElementIdList();

        if (this.cmRecord && this.cmRecord.cmsn) {
            let params = {
                "cmsn":          this.cmRecord.cmsn,
                "businessUnit":  this.userData.businessUnit,
                "screenName":    this.name,
                "elementIdList": elementIdList
            };

            this.cmProcessingService.getCmProcessingGridList(params).then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else if (data.cmEngChngReqRelList) {
                    this.cmProcessingGridData = data.cmEngChngReqRelList;
                    this.addCustomElementDataToCmProcessingGridRecords();
                    this.addCustomElementColumnsToCmProcessingGrid();
                }
            });
        }
    }

    saveCmProcessingRelationChanges() {
        let record = angular.copy(this.currentProcessingGridRecord);
        if (this.validateGridRecordBeforeSave(record)) {
            let params = {
                "cmEngChngReqRel": this.prepareProcessingRecordCustomElementDataBeforeSave(record),
                "businessUnit":    this.userData.businessUnit
            };

            this.cmProcessingService.saveDeleteCmEngChngReqRel(params).then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else if (data.cmEngChngReqRel) {
                    let index = this.cmProcessingGridData.indexOf(this.currentProcessingGridRecord);
                    if (index != -1) {
                        this.cmProcessingGridData[index] = data.cmEngChngReqRel;
                    }
                    this.clearFlags();
                    this.addCustomElementDataToCmProcessingGridRecords();
                }
            });
        }
    }

    openDeleteRelationConfirmation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteCmProcessingRelationRecord();
            }
        });
    }

    deleteCmProcessingRelationRecord() {
        let record = angular.copy(this.currentProcessingGridRecord);
        let params = {
            "cmEngChngReqRel": this.prepareProcessingRecordCustomElementDataBeforeSave(record),
            "businessUnit":    this.userData.businessUnit,
            "isDeleting":      "T"
        };

        this.cmProcessingService.saveDeleteCmEngChngReqRel(params).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.removeFromRelationGrid();
            }
        });
    }

    getSelectedRow() {
        let selectedRow = gridGetSelectedRowsData(this.cmProcessingGridContainer);
        return selectedRow;
    }

    getSelectedRowIndex() {
        let selectedKey = this.getSelectedRow();
        return gridGetRowIndexByKey(this.cmProcessingGridContainer, selectedKey);
    }

    removeFromRelationGrid() {
        if (this.cmProcessingGridData && this.cmProcessingGridData.length > 0) {
            let index = this.cmProcessingGridData.indexOf(this.currentProcessingGridRecord);
            if (index != -1) {
                this.cmProcessingGridData.splice(index, 1);
                if (this.cmProcessingGridData.length > 0) {
                    let selectedIndex = this.getSelectedRowIndex();
                    if (selectedIndex > 0) {
                        selectedIndex--;
                    }
                    let dataGrid = getGridInstance(this.cmProcessingGridContainer);
                    dataGrid.selectRowsByIndexes(selectedIndex);
                } else {
                    this.currentProcessingGridRecordIndex = null;
                    this.currentProcessingGridRecord = null;
                }
            }
        }
    }

    addNewRecordIntoProcessingGrid() {
        this.isCreatingNewGridRecord = true;
        this.processingGridDataModified();

        let nullFields = [
            "partNumber", "newRevision", "oldRevision", "dmNum", "dmStatus", "docRev", "ncNum", "caNum", "chNum", "cmNum",
            "whoModified", "dateModified"
        ];

        let newRecord = {
            "cmEngChngReqRelPk": 0,
            "cmsn":              this.cmRecord.cmsn,
            "businessUnit":      this.userData.businessUnit
        };

        nullFields.forEach(field => newRecord[field] = null);

        let elementIdList = this.getElementIdList();
        elementIdList.forEach(elementId => {
            newRecord[elementId] = null;
        });

        this.cmProcessingGridData.push(newRecord);
        this.currentProcessingGridRecord = newRecord;
        this.currentProcessingGridRecordIndex = this.cmProcessingGridData.length - 1;
        let dataGrid = getGridInstance(this.cmProcessingGridContainer);
        dataGrid.selectRows(this.currentProcessingGridRecord);
    }

    cancelProcessingGridChanges() {
        if (this.isCreatingNewGridRecord) {
            this.cmProcessingGridData.splice(this.cmProcessingGridData.length - 1, 1);
            if (this.cmProcessingGridData.length > 0) {
                this.currentProcessingGridRecordIndex = 0;
                let dataGrid = getGridInstance(this.cmProcessingGridContainer);
                dataGrid.selectRowsByIndexes(this.currentProcessingGridRecordIndex);
            } else {
                this.currentProcessingGridRecordIndex = null;
                this.currentProcessingGridRecord = null;
            }
        } else {
            this.currentProcessingGridRecord = this.currentProcessingGridOriginalRecord;
            this.cmProcessingGridData[this.currentProcessingGridRecordIndex] = this.currentProcessingGridOriginalRecord;
        }

        this.clearFlags();
    }

    clearFlags() {
        this.isCreatingNewGridRecord = false;
        this.domain.processingGridDataEdited = false;
        this.unlockCm(this.cmRecord.cmsn);
    }

    addCustomElementDataToCmProcessingGridRecords() {
        let elementIds = this.getElementIdList();
        for (let i = 0; i < this.cmProcessingGridData.length; i++) {
            elementIds.forEach(key => {
                switch (this.lookUpUIElementById[key].elementType) {
                    case 'input':
                    case 'checkbox':
                    case 'dropdown':
                        this.cmProcessingGridData[i][key] = this.cmProcessingGridData[i].customElementDataMap[key].textValue;
                        break;
                    case 'number':
                        this.cmProcessingGridData[i][key] = this.cmProcessingGridData[i].customElementDataMap[key].numberValue;
                        break;
                    case 'date':
                        this.cmProcessingGridData[i][key] = this.cmProcessingGridData[i].customElementDataMap[key].dateValue;
                        break;
                    default:
                        break;
                }
            });
        }
    }

    addCustomElementColumnsToCmProcessingGrid() {
        let dataGrid = getGridInstance(this.cmProcessingGridContainer);
        let columns = this.cmProcessingService.getCmProcessingGridColumns(this, this.vari[0], this.scope, this.compile);

        let elementIdList = this.getElementIdList();
        elementIdList.forEach(key => {
            let columnObj = null;
            switch (this.lookUpUIElementById[key].elementType) {
                case 'input':
                    columnObj = {
                        "alignment":    'center',
                        "minWidth":     120,
                        "dataField":    this.lookUpUIElementById[key].elementId.toString(),
                        "caption":      this.lookUpUIElementById[key].label,
                        "allowEditing": this.canEditCmProcessingGrid(),
                        "visible":      true
                    };
                    break;
                case 'number':
                    columnObj = {
                        "alignment":    'center',
                        "minWidth":     120,
                        "dataType":     'number',
                        "dataField":    this.lookUpUIElementById[key].elementId.toString(),
                        "caption":      this.lookUpUIElementById[key].label,
                        "allowEditing": this.canEditCmProcessingGrid(),
                        "visible":      true
                    };
                    break;
                case 'date':
                    columnObj = {
                        "alignment":    'center',
                        "minWidth":     120,
                        "dataType":     'date',
                        "dataField":    this.lookUpUIElementById[key].elementId.toString(),
                        "caption":      this.lookUpUIElementById[key].label,
                        "allowEditing": this.canEditCmProcessingGrid(),
                        "visible":      true
                    };
                    break;
                case 'dropdown':
                    columnObj = {
                        "alignment":    'center',
                        "minWidth":     120,
                        "dataField":    this.lookUpUIElementById[key].elementId.toString(),
                        "caption":      this.lookUpUIElementById[key].label,
                        "allowEditing": this.canEditCmProcessingGrid(),
                        "visible":      true,
                        "lookup":       {
                            "dataSource": this.lookUpUIElementById[key].dropdownselection
                        }
                    };
                    break;
                case 'checkbox':
                    columnObj = {
                        "alignment":          'center',
                        "minWidth":           120,
                        "dataType":           'boolean',
                        "dataField":          this.lookUpUIElementById[key].elementId.toString(),
                        "caption":            this.lookUpUIElementById[key].label,
                        "allowEditing":       this.canEditCmProcessingGrid(),
                        "visible":            true,
                        "calculateCellValue": function (data) {
                            let cellvalue = (data[key] == 'T' || data[key] == true) ? true : false;
                            return cellvalue;
                        }
                    };
                    break;
                default:
                    break;
            }
            let editorOptions = {};
            if (!this.isNullOrUndefined(this.lookUpUIElementById[key].maxlength)) {
                editorOptions.maxLength = this.lookUpUIElementById[key].maxlength;
            }
            if (!this.isNullOrUndefined(this.lookUpUIElementById[key].numMinValue)) {
                editorOptions.min = Number(this.lookUpUIElementById[key].numMinValue);
            }
            if (!this.isNullOrUndefined(this.lookUpUIElementById[key].numMaxValue)) {
                editorOptions.max = Number(this.lookUpUIElementById[key].numMaxValue);
            }
            if (columnObj) {
                if (!this.objectIsEmpty(editorOptions)) {
                    columnObj = {
                        ...columnObj,
                        "editorOptions": editorOptions
                    };
                }
                columns.push(columnObj);
            }
        });

        let state = dataGrid.state();
        dataGrid.option("columns", columns);
        dataGrid.state(state);
        dataGrid.refresh();
    }

    prepareProcessingRecordCustomElementDataBeforeSave(record) {
        if (!record.customElementDataMap) {
            record.customElementDataMap = {};
        }
        let elementIds = this.getElementIdList();
        elementIds.forEach(key => {
            if (!record.customElementDataMap[key]) {
                record.customElementDataMap[key] = {};
            }
            switch (this.lookUpUIElementById[key].elementType) {
                case 'input':
                case 'dropdown':
                    record.customElementDataMap[key].textValue = record[key];
                    break;
                case 'checkbox':
                    record.customElementDataMap[key].textValue = (record[key] == true || record[key] == 'T') ? 'T' : 'F';
                    break;
                case 'number':
                    record.customElementDataMap[key].numberValue = record[key];
                    break;
                case 'date':
                    record.customElementDataMap[key].dateValue = this.frmtDateDetailedToDate(record[key], true);
                    break;
                default:
                    break;
            }
            record.customElementDataMap[key].screenName = this.name;
            record.customElementDataMap[key].businessUnit = this.userData.businessUnit;
            record.customElementDataMap[key].elementId = this.lookUpUIElementById[key].elementId;
            record.customElementDataMap[key].guiElementsFk = this.lookUpUIElementById[key].guiElementsPk;
        });
        return record;
    }

    setRequiredCustomElementFieldLabelForWarning(key, value) {
        if (this.lookUpUIElementById[key] && this.lookUpUIElementById[key].isRequired && this.isNullOrEmptyZeroAsNotNull(value)) {
            let message = this.getVariMessage("ENTER_VALUE_FOR_REQUIRED_CUSTOM_DATA_FIELD").replace("%1%", this.lookUpUIElementById[key].label);
            if (!this.validationWarningMessage.includes(message)) {
                this.validationWarningMessage += message + '\n';
            }
        }
    }

    validateGridRequiredCustomFields(record) {
        let elementIds = this.getElementIdList();
        elementIds.forEach(id => {
            if (this.lookUpUIElementById[id].elementType != 'checkbox') {
                this.setRequiredCustomElementFieldLabelForWarning(id, record[id]);
            }
        });
    }

    validateGridRequiredNonCustomFields(record) {
        let fieldsToValidate = [
            { 'field': 'dmNum', 'typeParam': 'reqDmNumber', 'lang': 'DM_NUMBER' },
            { 'field': 'changeClassification', 'typeParam': 'reqChangeClassification', 'lang': 'CHANGE_CLASSIFICATION' },
            { 'field': 'category', 'typeParam': 'reqCategoryCode', 'lang': 'CATEGORY_CODE' },
            { 'field': 'changeDisposition', 'typeParam': 'forceChangeDisposition', 'lang': 'CHANGE_DISPOSITION' },
            { 'field': 'changeEffectivity', 'typeParam': 'reqChangeEffectivity', 'lang': 'CHANGE_EFFECTIVITY' }
        ];

        let cmType = this.domain.getCmType();

        fieldsToValidate.forEach(element => {
            if (this.isNullOrEmptyString(record[element.field]) && cmType && cmType[element.typeParam] == 'T') {
                let message = this.getVariMessage("ENTER_VALID_VARIABLE").replace("%1%", this.getVariMessage(element.lang));
                this.validationWarningMessage += message + '\n';
            }
        });
    }

    validateGridRecordBeforeSave(record) {
        this.validationWarningMessage = "";

        this.validateGridRequiredCustomFields(record);
        this.validateGridRequiredNonCustomFields(record);

        if (!this.isNullOrEmptyString(this.validationWarningMessage)) {
            this.showWarningMessage(this.validationWarningMessage);
            return false;
        }

        return true;
    }

    clearProcessingGridFieldsValues(processingGridRowIndex, columnFieldName) {
        if (this.isFindFormValidlyOpenedFromGridCell(processingGridRowIndex)) {
            if (!this.domain.processingGridDataEdited) {
                this.changeRowSelectionByIndex(processingGridRowIndex);
                this.setCurrentProcessingGridOriginalRecord();
            }
            let copyFromFields = [];
            let copyToFields = [];
            switch (columnFieldName) {
                case 'dmNum':
                    copyFromFields = [ 'dmsn', 'dmStatus', 'docRev', 'dmCategory' ];
                    copyToFields = [ 'dmNum', 'dmStatus', 'docRev', 'dmCategoryCode' ];
                    break;
                case 'ncNum':
                    copyFromFields = [ 'ncnumber', 'ncStatus' ];
                    copyToFields = [ 'ncNum', 'ncStatus' ];
                    break;
                case 'caNum':
                    copyFromFields = [ 'canumber', 'caStatus' ];
                    copyToFields = [ 'caNum', 'caStatus' ];
                    break;
                case 'chNum':
                    copyFromFields = [ 'chnumber', 'chStatus' ];
                    copyToFields = [ 'chNum', 'chStatus' ];
                    break;
                case 'cmNum':
                    copyFromFields = [ 'cmnumber', 'cmStatus' ];
                    copyToFields = [ 'cmNum', 'cmStatus' ];
                    break;
                default:
                    break;
            }
            this.setProcessingGridRowValuesFromFindForm({}, copyFromFields, copyToFields);
        }
    }

    setCurrentProcessingGridOriginalRecord() {
        this.currentProcessingGridOriginalRecord = angular.copy(this.currentProcessingGridRecord);
    }

    changeRowSelectionByIndex(processingGridRowIndex) {
        let dataGrid = getGridInstance(this.cmProcessingGridContainer);
        if (dataGrid) {
            dataGrid.selectRowsByIndexes(processingGridRowIndex);
            this.currentProcessingGridRecord = this.cmProcessingGridData[processingGridRowIndex];
            this.currentProcessingGridRecordIndex = processingGridRowIndex;
        }
    }

    clearSearchableInputWithStatusField(element) {
        if ((element.dataSource[element.bindValue] || element.dataSource[element.bindValue2])
                && this.isFindFormValidlyOpenedFromInputField()) {
            element.dataSource[element.bindValue] = "";
            element.dataSource[element.bindValue2] = "";
            this.dataModified();
        }
    }
}

export default CmProcessingController;
