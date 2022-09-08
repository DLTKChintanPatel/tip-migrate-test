// LINT_TAG 99732351B367A39F2A3CEDC149F0934D138C850E0CCB1335BC94DFAABABD03F7
'use strict';
import $log from 'hlog';
import AdvProductQualityController from '../advProductQuality.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import lodash from 'lodash';

class ApqProcessingController extends AdvProductQualityController {
    constructor(apqProcessingService, dataService, $state, advProductQualityDomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, apqTypeDomain, advProductQualityService, notificationService) {
        super('apqProcessing', dataService, advProductQualityDomain, advProductQualityService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);
        this.state = $state;
        this.fromState = $stateParams.fromState;
        this.scope = $scope;
        this.parentScope = $scope.$parent.$parent.vm;
        this.compile = $compile;
        this.location = $location;
        this.apqProcessingService = apqProcessingService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.findFormLoaded = {};
        this.stateName = $state.current.name;
        this.isFromUIConfig = false;
        let self = this;
        if (this.stateName.includes('apqtypeuiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.apqRecord = {};
            this.apqTypeDomain = apqTypeDomain;
            this.domain.setApqType(this.apqTypeDomain.currentSelectedRecord);
            this.setLanguageFromUiConfiguration();
        }

        $scope.$on( 'tip:logout', () => {
            $log.info( "apqList tip:logout" );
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

        $scope.$on('APQ_TYPE_RECORD_CHANGED', (event, recordSaved) => {
            this.domain.setApqType(this.apqTypeDomain.currentSelectedRecord);
            if (recordSaved) {
                this.saveConfiguration();
            } else {
                this.initializeUILayout();
            }
        });

        $scope.$on(this.BROADCAST_MESSAGES.APQ_RECORD_CHANGED, () => {
            this.subscribeForRecordLockNotification();
            this.initializeApqProcessingFields();
        });

        $scope.$on('CANCEL_APQ_TYPE_CHANGES', () => {
            this.domain.setApqType(this.apqTypeDomain.currentSelectedRecord);
            this.initializeUILayout();
        });

        $scope.$on(this.BROADCAST_MESSAGES.MAKE_SCREEN_VIEW_ONLY, () => {
            this.setScreenViewOnly();
        });

        $scope.$on(this.BROADCAST_MESSAGES.SAVE_APQ, () => {
            this.saveData();
        });

        $scope.$on("UI_CONFIG_LANGUAGE_CHANGED", () => {
            this.setLanguageFromUiConfiguration();
        });

        this.initializeApqProcessingFields();
        let displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("APQProcessingParentId", displayAdminPane);
        this.domain.currentTab = this.name;
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "apqTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
    }

    initializeUILayout() {
        this.loadUILayout().then(()=> {
            this.getApqTaskPlanList().then(()=>{
                this.initAttachmentBars();
                this.initUISortingOptions();
                this.assignUILayoutDataSources(this.adminDrawerView);
                this.assignUILayoutDataSources(this.riskAssessmentView);
                this.assignUILayoutDataSources(this.standardView);
                this.lookUpUIElementById = super.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
                this.enableDisableField();
                this.setBackgroundColorForScheduleStatus();
                if (this.isFromUIConfig) {
                    this.apqRecord = {};
                    this.uiConfigSetup();
                } else {
                    this.loadCustomElementsData(this.apqRecord);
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
        this.riskAssessmentView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.standardView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    isProcessingViewOnly() {
        return this.isFromUIConfig || this.isScreenReadOnly() || !this.isApqStatusNewOrWp();
    }

    isApqStatusNewOrWp() {
        return (this.domain.getApqRecord() && [ 'NEW', 'WP' ].includes(this.domain.getApqRecord().apqStatus));
    }

    isApqStatusWp() {
        return (this.domain.getApqRecord() && this.domain.getApqRecord().apqStatus == 'WP');
    }

    isViewOnlyForNewStatus() {
        return (this.isProcessingViewOnly() || !this.isApqStatusWp());
    }

    getApqRecordForProcessing() {
        this.apqRecord = angular.copy(this.domain.getApqRecord() ? this.domain.getApqRecord() : {});
    }

    getCombinedArrayOfAllSection() {
        return [ this.adminDrawerView, this.standardView, this.riskAssessmentView ];
    }

    initAttachmentBars () {
        this.processingCommentAttachSettings = {
            "isViewOnly":          this.isProcessingViewOnly(),
            "moduleType":          "APQ",
            "canInsertAttachment": !this.isProcessingViewOnly(),
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.riskAssessmentAttachSettings = {
            "isViewOnly":          this.isViewOnlyForNewStatus(),
            "moduleType":          "APQ",
            "canInsertAttachment": !this.isViewOnlyForNewStatus(),
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.processingCommentAttachSettings );
        this.setupAttachBars( this.riskAssessmentAttachSettings );
    }

    /** Disable and enable field based on APQ type */
    enableDisableField() {
        if (this.domain.getApqType()) {
            this.setElementState("owner", "F", this.domain.getApqType().ownerValidate);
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
    }

    activateTypeCodeSetup() {
        super.activateTypeCodeSetup(this.getCombinedArrayOfAllSection());
    }

    assignTypeCodeChangeEvent() {
        super.assignTypeCodeChangeEvent(this.getCombinedArrayOfAllSection(), this.updateApqType);
    }

    updateApqType(scope) {
        let self = scope;
        if (self.isWebAdminAndFromUiConfig() && self.apqTypeDomain && !self.apqTypeDomain.isScreenReadOnly) {
            self.removeFieldsFromAdminDrawerView();
            self.updateCustomElementsValidations(self);
            self.apqTypeDomain.recordEdited = true;
            self.apqTypeDomain.saveDataDisable = false;
            self.domain.getApqType().ownerValidate = self.lookUpUIElementById.owner.validationType;
        }
    }

    loadUILayout() {
        this.defaultUiFields();
        if (!this.objectIsEmpty(this.domain.getApqType()) && this.domain.getApqType().typeRev) {
            return this.loadCustomElements().then(() => {
                let params = {
                    "loginId":      this.userData.loginId,
                    "screenName":   this.name,
                    "typeCode":     this.domain.getApqType().type,
                    "typeRev":      this.domain.getApqType().typeRev,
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
        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.adminDrawerView, uiLayoutObj.standardView, uiLayoutObj.riskAssessmentView ]);
        let allDefaultElements = super.createAndLoadLookUpMap([ this.adminDrawerView, this.standardView, this.riskAssessmentView ]);
        let viewList = [ 'adminDrawerView', 'standardView', 'riskAssessmentView' ];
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
        let riskAssessmentView = this.getViewWithoutDataSources(this.riskAssessmentView);
        let uiLayout = { "adminDrawerView": adminDrawerView, "standardView": standardView, "riskAssessmentView": riskAssessmentView };
        let uiLayoutString = angular.toJson(uiLayout);

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     this.domain.getApqType().type,
            "typeRev":      this.domain.getApqType().typeRev,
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
            "connectWith": '#APQProcessingParentId .tipitem',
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
                    this.updateApqType(this);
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
        this.sortableOptionsRiskAssessmentView = {
            "disabled": true
        };
    }

    initUISortingOptions() {
        this.sortableOptionsAdminDrawer = this.getSortableOptionsProperties('adminDrawerView');
        this.sortableOptionsStandardView = this.getSortableOptionsProperties('standardView');
        this.sortableOptionsRiskAssessmentView = this.getSortableOptionsProperties('riskAssessmentView');
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || (this.apqTypeDomain && this.apqTypeDomain.isScreenReadOnly)) {
            this.disableSortableOptions();
        }
    }

    /* Set all fields of the scrren in view only mode */
    setScreenViewOnly() {
        super.setScreenViewOnly(this.getCombinedArrayOfAllSection());
    }

    initializeApqProcessingFields() {
        this.getApqRecordForProcessing();
        this.getScheduleStatusList();
        this.getCategoryList();
        this.getRiskAssessmentLevelList();
        this.initializeUILayout();
    }

    getScheduleStatusList() {
        this.apqRecord.scheduleStatusList = [
            {
                "id":       'Green',
                "name":     'Green',
                "disabled": this.domain.getApqType() && this.domain.getApqType().scheduleAutomation == "A"
            },
            {
                "id":       'Red',
                "name":     'Red',
                "disabled": this.domain.getApqType() && this.domain.getApqType().scheduleAutomation == "A"
            },
            {
                "id":       'Suspended',
                "name":     'Suspended',
                "disabled": false
            },
            {
                "id":       'Yellow',
                "name":     'Yellow',
                "disabled": false
            }
        ];
    }

    getCategoryList() {
        this.apqRecord.categoryList = angular.copy(this.domain.getCategoryList())
            .map(item => ({
                "id":   item.category,
                "name": item.category + (item.categoryDesc ? (' - ' + item.categoryDesc) : '')
            }))
            .sort((item1, item2) => item1.name < item2.name);
    }

    getRiskAssessmentLevelList() {
        this.apqRecord.riskAssessmentLevelList = angular.copy(this.domain.getRiskAssessmentLevelList());
    }

    loadMemoTextOfProcessingTab() {
        this.apqRecord.processingComment = null;
        this.apqRecord.riskAssessmentComment = null;
        this.getMemoTextByMtsn(this.apqRecord.processingMtsn).then(data => {
            this.apqRecord.processingComment = data.text;
        });

        this.getMemoTextByMtsn(this.apqRecord.riskMtsn).then(data => {
            this.apqRecord.riskAssessmentComment = data.text;
        });
    }

    getAllAttachments() {
        this.processingCommentAttachSettings.attachmentGrp = this.apqRecord.processingAttachGrp;
        this.riskAssessmentAttachSettings.attachmentGrp = this.apqRecord.riskAttachmentGrp;
    }

    getReadOnlyApqRecordOnThisScreen() {
        return angular.copy(this.apqRecord);
    }

    saveData(userAcceptedAllWarnings) {
        if (!this.validateRequiredCustomFields()) {
            return;
        }

        let apqRecordParams = {
            "apqRecord":                 this.getReadOnlyApqRecordOnThisScreen(),
            "isCreating":                this.domain.isApqCreating,
            "isUpdating":                this.domain.isApqUpdating,
            "isDeleting":                false,
            "userAcceptedAllWarnings":   userAcceptedAllWarnings,
            "businessUnit":              this.userData.businessUnit,
            "conditions":                this.getListQueryConditions(),
            "processingCommentText":     this.apqRecord.processingComment,
            "riskAssessmentCommentText": this.apqRecord.riskAssessmentComment
        };
        this.formatDatesToString(apqRecordParams.apqRecord);

        this.advProductQualityService.saveOrUpdateApqRecord(apqRecordParams).then(data => {
            $log.info('Received: ', data);
            let message = data.message;
            if (message) {
                if (data.validationFailed) {
                    this.handleValidationErrors(message);
                } else {
                    this.showWarningMessage(message);
                }
            } else {
                this.saveDataCompleted(data.apqData, data.apqListRow, apqRecordParams.isCreating);
                this.subscribeForRecordLockNotification();
                this.apqRecord = angular.copy(this.domain.getApqRecord());
                this.saveCustomElementsData(this.domain.getApqRecord())
                    .then(() => this.initializeApqProcessingFields());
            }
        });
    }

    validateRequiredCustomFields() {
        let viewList = [ 'standardView', 'riskAssessmentView' ];
        return super.validateRequiredCustomFields(viewList);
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

    openPersonApprovalGroupModal() {
        angular.element('#reassignModel').modal('show');
        this.findFormLoaded.owner = true;
        openPersonApprovalGroupModal(this, 'LOGIN_OR_APPROVAL_GROUP');
    }

    approvalGroupFindFormGridClickOK(selectedRows) {
        angular.element('#reassignModel').modal('hide');
        if (selectedRows && selectedRows[0]) {
            if (selectedRows[0].apprGrp) {
                this.apqRecord.owner = selectedRows[0].apprGrp;
            } else if (selectedRows[0].loginId) {
                this.apqRecord.owner = selectedRows[0].loginId;
            }
            this.findFormLoaded.owner = false;
            this.dataModified();
        }
    }

    saveProcessingCommentAttachments (attachmentGrp) {
        this.apqRecord.processingAttachGrp = attachmentGrp;
        this.apqRecord.isProcessingAttachRevised = 'T';
        this.dataModified();
    }

    updateProcessingCommentText () {
        this.apqRecord.isProcessingTextRevised = 'T';
        this.dataModified();
    }

    saveRiskAssessCommentAttachments (attachmentGrp) {
        this.apqRecord.riskAttachmentGrp = attachmentGrp;
        this.apqRecord.isRiskAttachmentRevised = 'T';
        this.dataModified();
    }

    updateRiskAssessCommentText () {
        this.apqRecord.isRiskTextRevised = 'T';
        this.dataModified();
    }

    setBackgroundColorForScheduleStatus() {
        let key = this.apqRecord ? this.apqRecord.scheduleStatus : null;
        switch (key) {
            case 'Green':
                this.lookUpUIElementById['scheduleStatus'].cssClass = 'tip-green-background apq-schedule-status';
                break;
            case 'Yellow':
                this.lookUpUIElementById['scheduleStatus'].cssClass = 'tip-yellow-background apq-schedule-status';
                break;
            case 'Red':
                this.lookUpUIElementById['scheduleStatus'].cssClass = 'tip-red-background-dropdown apq-schedule-status';
                break;
            case 'Suspended':
                this.lookUpUIElementById['scheduleStatus'].cssClass = 'tip-orange-background-dropdown apq-schedule-status';
                break;
            default:
                this.lookUpUIElementById['scheduleStatus'].cssClass = 'apq-schedule-status';
                break;
        }
    }

    scheduleStatusChanged() {
        this.setBackgroundColorForScheduleStatus();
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
            'dueDate':             'standardView',
            'category':            'standardView',
            'riskAssessmentLevel': 'riskAssessmentView'
        };
    }

    setResetRiskAssessment () {
        let shouldUpdateRiskCompletedFieldPromise = Promise.resolve(true);
        if (this.apqRecord.riskCompleted == 'T') {
            shouldUpdateRiskCompletedFieldPromise = this.isValidForRiskComplete();
        }
        shouldUpdateRiskCompletedFieldPromise
            .then(updateAllowed => {
                if (!updateAllowed) {
                    this.apqRecord.riskCompleted = this.apqRecord.riskCompleted == "T" ? "F" : "T";
                } else {
                    this.apqRecord.riskCompletedBy = this.apqRecord.riskCompleted == 'T' ? this.userData.loginId : null;
                    this.setDateRiskCompleted();
                    this.dataModified();
                }
            });
    }

    getApqTaskPlanList() {
        let params = {
            "apqsn":        this.apqRecord.apqsn,
            "businessUnit": this.apqRecord.businessUnit
        };
        return this.apqProcessingService.getApqTaskPlanList(params)
            .then(data => {
                this.domain.apqTaskPlanGridData = data.apqTaskPlanList ? data.apqTaskPlanList : [];
            });
    }

    setDateRiskCompleted() {
        if (this.apqRecord.riskCompleted == 'F') {
            this.apqRecord.dateRiskCompleted = null;
        } else {
            this.dataService.getCurrentDBTime()
                .then(result => result.data)
                .then(data => {
                    if (data.currentDate) {
                        this.apqRecord.dateRiskCompleted = this.frmtDateToDate(data.currentDate);
                    }
                });
        }
    }

    isValidForRiskComplete() {
        let deferred = this.$q.defer();
        let valid = true;
        let errorMessage = '';
        if (this.isNotCompletedTaskPlanExist(this.domain.apqTaskPlanGridData) || this.isNotTaskPlansApproved(this.domain.apqTaskPlanGridData)) {
            errorMessage += this.getVariMessage('RISK_ASSESMENT_CANNOT_COMPLETED_AS_TASK_PLAN_NOT_COMPLETED_OR_APPROVED') + '\n';
            this.focusId = 'riskCompleted';
        }
        if (!this.isTaskExist(this.domain.apqTaskPlanGridData)) {
            errorMessage += this.getVariMessage('RISK_ASSESSMENT_CANNOT_BE_COMPLETED_AS_NO_TASK_PLAN_EXISTS') + '\n';
            this.focusId = 'riskCompleted';
        }
        if (!this.isNullOrEmpty(errorMessage)) {
            this.showErrorMessageForInvalidFields(errorMessage);
            valid = false;
        }
        deferred.resolve(valid);
        return deferred.promise;
    }

    isNotCompletedTaskPlanExist(apqTaskPlanList) {
        return apqTaskPlanList.filter(item => item.taskComplete != 'T').length > 0;
    }

    isNotTaskPlansApproved(apqTaskPlanList) {
        let self = this;
        return lodash.find(apqTaskPlanList, function(item) {
            return item.approvalRequired == 'T' && self.isNullOrEmpty(item.dateApproved);
        }) != undefined;
    }

    isTaskExist(apqTaskPlanList) {
        return apqTaskPlanList.length > 0;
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
                "dataSourceName":          "apqRecord",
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
                "id":                      "apqExtension",
                "elementType":             "tipDate",
                "displayLabelID":          "DATE_EXTENDED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqExtension",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_EXTENSION"
            },
            {
                "id":                      "scheduleStatus",
                "elementType":             "dropdownWithDisabledOptions",
                "displayLabelID":          "SCHEDULE_STATUS",
                "isVisible":               true,
                "isRequired":              false,
                "isReadOnly":              false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "scheduleStatus",
                "dropdownselection":       "scheduleStatusList",
                "ngChangeEventName":       "scheduleStatusChanged",
                "cssClass":                "apq-schedule-status",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SCHEDULE_STATUS"
            },
            {
                "id":                      "category",
                "elementType":             "dropdownExtended",
                "displayLabelID":          "CATEGORY_CODE",
                "isVisible":               true,
                "isRequired":              true,
                "isReadOnly":              false,
                "dataSourceName":          "apqRecord",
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
                "dataSourceName":          "apqRecord",
                "bindValue":               "dateModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":                      "owner",
                "elementType":             "lowercasesearchableinput",
                "displayLabelID":          "OWNER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "owner",
                "ngChangeEventName":       "dataModified",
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
                "id":                      "processingComment",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "COMMENTS",
                "isVisible":               true,
                "isReadOnly":              this.isProcessingViewOnly(),
                "attachmentSettingsName":  "processingCommentAttachSettings",
                "attachmentSaveEventName": "saveProcessingCommentAttachments",
                "dataSourceName":          "apqRecord",
                "bindValue":               "processingComment",
                "width":                   "col-md-12",
                "ngChangeEventName":       "updateProcessingCommentText",
                "zoomMemoEventName":       "openZoomMemoForm",
                "disableResize":           this.isProcessingViewOnly(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMENTS_GLOBAL"
            }
        ];
        this.riskAssessmentView = [
            {
                "id":                      "riskAssessmentComment",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "RISK_ASSESSMENT_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              this.isViewOnlyForNewStatus(),
                "attachmentSettingsName":  "riskAssessmentAttachSettings",
                "attachmentSaveEventName": "saveRiskAssessCommentAttachments",
                "dataSourceName":          "apqRecord",
                "bindValue":               "riskAssessmentComment",
                "width":                   "col-md-12",
                "ngChangeEventName":       "updateRiskAssessCommentText",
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
                "id":                      "riskCompletedBy",
                "elementType":             "input",
                "displayLabelID":          "RISK_ASSESSMENT_COMPLETED_BY",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0009.29
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "riskCompletedBy",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMPLETED_BY"
            },
            {
                "id":                      "riskAssessmentLevel",
                "elementType":             "dropdown",
                "displayLabelID":          "RISK_ASSESSMENT_LEVEL",
                "isVisible":               true,
                "isRequired":              this.isApqStatusWp(),
                "isReadOnly":              !this.isApqStatusWp(),
                "dataSourceName":          "apqRecord",
                "bindValue":               "riskAssessmentLevel",
                "dropdownselection":       "riskAssessmentLevelList",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RISK_ASSESSMENT_LEVEL"
            },
            {
                "id":                      "dateRiskCompleted",
                "elementType":             "date",
                "displayLabelID":          "DATE_RISK_ASSESSMENT_COMPLETED",
                "isVisible":               true,
                "isReadOnly":              true, //WR-TWJ-783JMW0009.30
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "dateRiskCompleted",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_COMPLETED"
            },
            {
                "id":                      "riskCompleted",
                "elementType":             "checkbox",
                "displayLabelID":          "RISK_ASSESSMENT_COMPLETED",
                "isVisible":               true,
                "isReadOnly":              !this.isApqStatusWp(),
                "isRequired":              this.isApqStatusWp(),
                "dataSourceName":          "apqRecord",
                "bindValue":               "riskCompleted",
                "ngChangeEventName":       "setResetRiskAssessment",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RISK_ASSESSMENT_COMPLETED"
            },

        ];
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || (this.apqTypeDomain && this.apqTypeDomain.isScreenReadOnly)) {
            this.disableValidationIcons(this.adminDrawerView);
            this.disableValidationIcons(this.riskAssessmentView);
            this.disableValidationIcons(this.standardView);
        }
        if (this.isFromUIConfig && this.apqTypeDomain) {
            [ ...this.standardView,
                ...this.riskAssessmentView,
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "apqTypeDomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    openTaskPlanning() {
        this.$state.go('app.advproductquality.apqtaskplan');
    }
}

export default ApqProcessingController;
