// LINT_TAG 30CB895461D39688D3D53BD74584C9284056DA23FA45E5D7D2A563B55F15465D
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import moment from 'moment';
import ChangeManagementController from '../changeManagement.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openDmNumberFindForm } from '../../common/dmNumberFindForm/dmNumberFindForm.controller.js';
import { openNonconformanceFindForm } from '../../common/nonconformanceFindForm/nonconformanceFindForm.controller';
import { openCorrectiveActionFindForm } from '../../common/correctiveActionFindForm/correctiveActionFindForm.controller';
import { openChangeManagementFindForm } from '../../common/changeManagementFindForm/changeManagementFindForm.controller';
import { openComplaintFindForm } from '../../common/complaintFindForm/complaintFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';

class CmProcessingController extends ChangeManagementController {
    constructor(cmProcessingService, dataService, changeManagementDomain, changeManagementService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService, cmTypeDomain) {
        super('cmProcessing', dataService, changeManagementDomain, changeManagementService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);
        this.state = $state;
        this.fromState = $stateParams.fromState;
        this.scope = $scope;
        this.parentScope = $scope.$parent.$parent.vm;
        this.cmProcessingService = cmProcessingService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.findFormLoaded = {};
        this.stateName = $state.current.name;
        this.isFromUIConfig = false;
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
    }

    initializeUILayout() {
        this.loadUILayout().then(()=> {
            this.getCmTaskPlanList().then(()=>{
                this.initAttachmentBars();
                this.initUISortingOptions();
                this.assignUILayoutDataSources(this.adminDrawerView);
                this.assignUILayoutDataSources(this.engineeringSectionView);
                this.assignUILayoutDataSources(this.standardView);
                this.lookUpUIElementById = super.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
                this.enableDisableField();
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
        if (!this.validateCommentFields() || !this.validateRequiredCustomFields()) {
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
        return this.isFromUIConfig || (this.domain.getCmType() && this.domain.getCmType().cmStyle != 'engineeringChangeRequest');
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
                "helpdoc_key":             "DATE_EXTENSION"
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
                "isRequiredIconVisible":   true,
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
                "showSearch":              false,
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
                "helpdoc_key":             "CM_NUMBER"
            }
        ];

        if (this.isViewOnlyUIConfig()) {
            this.disableValidationIcons(this.adminDrawerView);
            this.disableValidationIcons(this.engineeringSectionView);
            this.disableValidationIcons(this.standardView);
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

    openDmNumberFindForm() {
        if (!this.isViewOnlyForNewStatus()) {
            openDmNumberFindForm(this);
        }
    }

    dmNumberFindFormGridClickOK(data) {
        if (data) {
            this.cmRecord.dmNum = data.dmsn;
            this.cmRecord.dmStatus = data.dmStatus;
            this.dataModified();
        }
    }

    openNcNumberFindForm() {
        if (!this.isViewOnlyForNewStatus()) {
            angular.element('#nonconformanceQuery').modal('show');
            openNonconformanceFindForm(this);
        }
    }
    nonconformanceFindFormGridClickOK(rowData) {
        angular.element('#nonconformanceQuery').modal('hide');
        if (rowData) {
            this.cmRecord.ncNum = rowData.ncnumber;
            this.cmRecord.ncStatus = rowData.ncStatus;
            this.dataModified();
        }
    }

    openCaNumberFindForm () {
        if (!this.isViewOnlyForNewStatus()) {
            angular.element( '#correctiveActionQuery' ).modal( 'show' );
            openCorrectiveActionFindForm(this, 'CM', null);
        }
    }

    correctiveActionFindFormGridClickOK ( row ) {
        angular.element( '#correctiveActionQuery' ).modal( 'hide' );
        if ( row) {
            this.cmRecord.caNum = row.canumber;
            this.cmRecord.caStatus = row.caStatus;
            this.dataModified();
        }
    }

    openChNumberFindForm() {
        if (!this.isViewOnlyForNewStatus()) {
            openComplaintFindForm(this);
        }
    }

    complaintFindFormGridClickOK(selectedRow) {
        if (selectedRow) {
            this.cmRecord.chNum = selectedRow.chnumber;
            this.cmRecord.chStatus = selectedRow.chStatus;
            this.dataModified();
        }
    }

    openChangeManagementFindForm() {
        if (!this.isViewOnlyForNewStatus()) {
            openChangeManagementFindForm(this);
        }
    }

    changeManagementFindFormGridClickOK(selectedRow) {
        if (selectedRow) {
            this.cmRecord.cmNum = selectedRow.cmnumber;
            this.cmRecord.cmNumStatus = selectedRow.cmStatus;
            this.dataModified();
        }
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
}

export default CmProcessingController;
