// LINT_TAG 65D59FAF4075EB4B2D2696E2EBFA9ABEE82362811F280B3D68380239465F2364
'use strict';
import $log from 'hlog';
import FailureModeEffectsController from '../failureModeEffects.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';

class FmeProcessingController extends FailureModeEffectsController {
    constructor(fmeProcessingService, dataService, $state, failureModeEffectsDomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, fmeTypeDomain, failureModeEffectsService, notificationService) {
        super('fmeProcessing', dataService, failureModeEffectsDomain, failureModeEffectsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);
        this.state = $state;
        this.fromState = $stateParams.fromState;
        this.scope = $scope;
        this.parentScope = $scope.$parent.$parent.vm;
        this.compile = $compile;
        this.location = $location;
        this.fmeProcessingService = fmeProcessingService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.findFormLoaded = {};
        this.stateName = $state.current.name;
        this.isFromUIConfig = false;
        let self = this;
        if (this.stateName.includes('fmetypeuiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.fmeRecord = {};
            this.fmeTypeDomain = fmeTypeDomain;
            this.domain.setFmeType(this.fmeTypeDomain.currentSelectedRecord);
        }

        $scope.$on( 'tip:logout', () => {
            $log.info( "fmeList tip:logout" );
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

        $scope.$on('FME_TYPE_RECORD_CHANGED', (event, recordSaved) => {
            this.domain.setFmeType(this.fmeTypeDomain.currentSelectedRecord);
            if (recordSaved) {
                this.saveConfiguration();
            } else {
                this.initializeUILayout();
            }
        });

        $scope.$on(this.BROADCAST_MESSAGES.FME_RECORD_CHANGED, () => {
            this.subscribeForRecordLockNotification();
            this.initializeFmeProcessingFields();
        });

        $scope.$on('CANCEL_FME_TYPE_CHANGES', () => {
            this.domain.setFmeType(this.fmeTypeDomain.currentSelectedRecord);
            this.initializeUILayout();
        });

        $scope.$on(this.BROADCAST_MESSAGES.MAKE_SCREEN_VIEW_ONLY, () => {
            this.setScreenViewOnly();
        });

        $scope.$on(this.BROADCAST_MESSAGES.SAVE_FME, () => {
            this.saveData();
        });

        this.initializeFmeProcessingFields();
        let displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("FMEProcessingParentId", displayAdminPane);
        this.domain.currentTab = this.name;

        if (this.domain.editAfterNavigation) {
            this.domain.editAfterNavigation = false;
            this.dataModified();
        }
    }

    initializeUILayout() {
        this.loadUILayout().then(()=> {
            this.initAttachmentBars();
            this.initUISortingOptions();
            this.assignUILayoutDataSources(this.adminDrawerView);
            this.assignUILayoutDataSources(this.standardView);
            this.lookUpUIElementById = super.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
            this.enableDisableField();
            this.setBackgroundColorForScheduleStatus();
            if (this.isFromUIConfig) {
                this.fmeRecord = {};
                this.uiConfigSetup();
            } else {
                this.loadCustomElementsData(this.fmeRecord);
                this.loadMemoTextOfProcessingTab();
                this.getAllAttachments();
            }
            if (this.isProcessingViewOnly()) {
                this.setScreenViewOnly();
            }
            this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.standardView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    isProcessingViewOnly() {
        return this.isFromUIConfig || this.isScreenReadOnly() || !this.isFmeStatusNewOrWp();
    }

    isFmeStatusNewOrWp() {
        return (this.domain.getFmeRecord() && [ 'NEW', 'WP' ].includes(this.domain.getFmeRecord().fmeStatus));
    }

    isFmeStatusWp() {
        return (this.domain.getFmeRecord() && this.domain.getFmeRecord().fmeStatus == 'WP');
    }

    isViewOnlyForNewStatus() {
        return (this.isProcessingViewOnly() || !this.isFmeStatusWp());
    }

    getFmeRecordForProcessing() {
        this.fmeRecord = angular.copy(this.domain.getFmeRecord() ? this.domain.getFmeRecord() : {});
    }

    getCombinedArrayOfAllSection() {
        // return [ this.adminDrawerView, this.standardView, this.riskAssessmentView ];
        return [ this.adminDrawerView, this.standardView ];
    }

    initAttachmentBars () {
        this.processingCommentAttachSettings = {
            "isViewOnly":          this.isProcessingViewOnly(),
            "moduleType":          "FME",
            "canInsertAttachment": !this.isProcessingViewOnly(),
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        this.userData.businessUnit,
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        // this.riskAssessmentAttachSettings = {
        //     "isViewOnly":          this.isViewOnlyForNewStatus(),
        //     "moduleType":          "FME",
        //     "canInsertAttachment": !this.isViewOnlyForNewStatus(),
        //     "maxAttachmentSize":   0,
        //     "allowProprietary":    false,
        //     "canShowProprietary":  false,
        //     "businessUnit":        this.userData.businessUnit,
        //     "attachmentGrp":       0,
        //     "viewingDoc":          false
        // };

        this.setupAttachBars( this.processingCommentAttachSettings );
        // this.setupAttachBars( this.riskAssessmentAttachSettings );
    }

    /** Disable and enable field based on FME type */
    enableDisableField() {
        if (this.domain.getFmeType()) {
            this.setElementState("owner", "F", this.domain.getFmeType().ownerValidate);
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
        super.assignTypeCodeChangeEvent(this.getCombinedArrayOfAllSection(), this.updateFmeType);
    }

    updateFmeType(scope) {
        let self = scope;
        if (self.isWebAdminAndFromUiConfig()) {
            self.removeFieldsFromAdminDrawerView();
            self.updateCustomElementsValidations(self);
            self.fmeTypeDomain.recordEdited = true;
            self.fmeTypeDomain.saveDataDisable = false;
            self.domain.getFmeType().ownerValidate = self.lookUpUIElementById.owner.validationType;
        }
    }

    loadUILayout() {
        this.defaultUiFields();
        if (!this.objectIsEmpty(this.domain.getFmeType()) && this.domain.getFmeType().typeRev) {
            return this.loadCustomElements().then(() => {
                let params = {
                    "loginId":      this.userData.loginId,
                    "screenName":   this.name,
                    "typeCode":     this.domain.getFmeType().type,
                    "typeRev":      this.domain.getFmeType().typeRev,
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
        // let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.adminDrawerView, uiLayoutObj.standardView, uiLayoutObj.riskAssessmentView ]);
        // let allDefaultElements = super.createAndLoadLookUpMap([ this.adminDrawerView, this.standardView, this.riskAssessmentView ]);
        // let viewList = [ 'adminDrawerView', 'standardView', 'riskAssessmentView' ];
        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.adminDrawerView, uiLayoutObj.standardView ]);
        let allDefaultElements = super.createAndLoadLookUpMap([ this.adminDrawerView, this.standardView ]);
        let viewList = [ 'adminDrawerView', 'standardView' ];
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
        // let riskAssessmentView = this.getViewWithoutDataSources(this.riskAssessmentView);
        // let uiLayout = { "adminDrawerView": adminDrawerView, "standardView": standardView, "riskAssessmentView": riskAssessmentView };
        let uiLayout = { "adminDrawerView": adminDrawerView, "standardView": standardView };
        let uiLayoutString = angular.toJson(uiLayout);

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     this.domain.getFmeType().type,
            "typeRev":      this.domain.getFmeType().typeRev,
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
            "connectWith": '#FMEProcessingParentId .tipitem',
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
                    this.updateFmeType(this);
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
        // this.sortableOptionsRiskAssessmentView = {
        //     "disabled": true
        // };
    }

    initUISortingOptions() {
        this.sortableOptionsAdminDrawer = this.getSortableOptionsProperties('adminDrawerView');
        this.sortableOptionsStandardView = this.getSortableOptionsProperties('standardView');
        // this.sortableOptionsRiskAssessmentView = this.getSortableOptionsProperties('riskAssessmentView');
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig()) {
            this.disableSortableOptions();
        }
    }

    /* Set all fields of the scrren in view only mode */
    setScreenViewOnly() {
        super.setScreenViewOnly(this.getCombinedArrayOfAllSection());
    }

    initializeFmeProcessingFields() {
        this.getFmeRecordForProcessing();
        this.getScheduleStatusList();
        this.getCategoryList();
        // this.getRiskAssessmentLevelList();
        this.initializeUILayout();
    }

    getScheduleStatusList() {
        this.fmeRecord.scheduleStatusList = [ 'Green', 'Yellow', 'Red' ];
    }

    getCategoryList() {
        this.fmeRecord.categoryList = angular.copy(this.domain.getCategoryList())
            .map(item => ({
                "id":   item.category,
                "name": item.category + (item.categoryDesc ? (' - ' + item.categoryDesc) : '')
            }));
        this.fmeRecord.categoryList.sort((item1, item2) => item1.name < item2.name ? -1 : 1);
    }

    // getRiskAssessmentLevelList() {
    //     this.fmeRecord.riskAssessmentLevelList = angular.copy(this.domain.getRiskAssessmentLevelList());
    // }

    loadMemoTextOfProcessingTab() {
        this.fmeRecord.processingComment = null;
        // this.fmeRecord.riskAssessmentComment = null;
        this.getMemoTextByMtsn(this.fmeRecord.processingMtsn).then(data => {
            this.fmeRecord.processingComment = data.text;
        });

        // this.getMemoTextByMtsn(this.fmeRecord.riskMtsn).then(data => {
        //     this.fmeRecord.riskAssessmentComment = data.text;
        // });
    }

    getAllAttachments() {
        this.processingCommentAttachSettings.attachmentGrp = this.fmeRecord.processingAttachGrp;
        // this.riskAssessmentAttachSettings.attachmentGrp = this.fmeRecord.riskAttachmentGrp;
    }

    getReadOnlyFmeRecordOnThisScreen() {
        return angular.copy(this.fmeRecord);
    }

    saveData(userAcceptedAllWarnings) {
        if (!this.validateRequiredCustomFields()) {
            return;
        }

        let fmeRecordParams = {
            "fmeRecord":               this.getReadOnlyFmeRecordOnThisScreen(),
            "isCreating":              this.domain.isFmeCreating,
            "isUpdating":              this.domain.isFmeUpdating,
            "isDeleting":              false,
            "userAcceptedAllWarnings": userAcceptedAllWarnings,
            "businessUnit":            this.userData.businessUnit,
            "conditions":              this.getListQueryConditions(),
            "processingCommentText":   this.fmeRecord.processingComment,
            // "riskAssessmentCommentText": this.fmeRecord.riskAssessmentComment
        };
        this.formatDatesToString(fmeRecordParams.fmeRecord);

        this.failureModeEffectsService.saveOrUpdateFmeRecord(fmeRecordParams).then(data => {
            $log.info('Received: ', data);
            let message = data.message;
            if (message) {
                if (data.validationFailed) {
                    this.handleValidationErrors(message);
                } else {
                    this.showWarningMessage(message);
                }
            } else {
                this.saveDataCompleted(data.fmeData, data.fmeListRow, fmeRecordParams.isCreating);
                this.subscribeForRecordLockNotification();
                this.fmeRecord = angular.copy(this.domain.getFmeRecord());
                this.saveCustomElementsData(this.domain.getFmeRecord())
                    .then(() => this.initializeFmeProcessingFields());
            }
        });
    }

    validateRequiredCustomFields() {
        // let viewList = [ 'standardView', 'riskAssessmentView' ];
        let viewList = [ 'standardView' ];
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
                this.fmeRecord.owner = selectedRows[0].apprGrp;
            } else if (selectedRows[0].loginId) {
                this.fmeRecord.owner = selectedRows[0].loginId;
            }
            this.dataModified();
        }
    }

    saveProcessingCommentAttachments (attachmentGrp) {
        this.fmeRecord.processingAttachGrp = attachmentGrp;
        this.fmeRecord.isProcessingAttachRevised = 'T';
        this.dataModified();
    }

    updateProcessingCommentText () {
        this.fmeRecord.isProcessingTextRevised = 'T';
        this.dataModified();
    }

    // saveRiskAssessCommentAttachments (attachmentGrp) {
    //     this.fmeRecord.riskAttachmentGrp = attachmentGrp;
    //     this.fmeRecord.isRiskAttachmentRevised = 'T';
    //     this.dataModified();
    // }

    // updateRiskAssessCommentText () {
    //     this.fmeRecord.isRiskTextRevised = 'T';
    //     this.dataModified();
    // }

    setBackgroundColorForScheduleStatus() {
        let key = this.fmeRecord ? this.fmeRecord.scheduleStatus : null;
        switch (key) {
            case 'Green':
                this.lookUpUIElementById['scheduleStatus'].cssClass = 'tip-green-background fme-schedule-status';
                break;
            case 'Yellow':
                this.lookUpUIElementById['scheduleStatus'].cssClass = 'tip-yellow-background fme-schedule-status';
                break;
            case 'Red':
                this.lookUpUIElementById['scheduleStatus'].cssClass = 'tip-red-background-dropdown fme-schedule-status';
                break;
            default:
                this.lookUpUIElementById['scheduleStatus'].cssClass = 'fme-schedule-status';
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
            'dueDate':  'standardView',
            'category': 'standardView',
            // 'riskAssessmentLevel': 'riskAssessmentView'
        };
    }

    // setResetRiskAssessment () {
    //     let shouldUpdateRiskCompletedFieldPromise = Promise.resolve(true);
    //     if (this.fmeRecord.riskCompleted == 'T') {
    //         shouldUpdateRiskCompletedFieldPromise = this.isValidForRiskComplete();
    //     }
    //     shouldUpdateRiskCompletedFieldPromise
    //         .then(updateAllowed => {
    //             if (!updateAllowed) {
    //                 this.fmeRecord.riskCompleted = this.fmeRecord.riskCompleted == "T" ? "F" : "T";
    //             } else {
    //                 this.fmeRecord.riskCompletedBy = this.fmeRecord.riskCompleted == 'T' ? this.userData.loginId : null;
    //                 this.setDateRiskCompleted();
    //                 this.dataModified();
    //             }
    //         });
    // }

    getFmeTaskPlanList() {
        let params = {
            "fmesn":        this.fmeRecord.fmesn,
            "businessUnit": this.fmeRecord.businessUnit
        };
        return this.fmeProcessingService.getFmeTaskPlanList(params)
            .then(data => {
                return data.fmeTaskPlanList ? data.fmeTaskPlanList : [];
            });
    }

    // setDateRiskCompleted() {
    //     if (this.fmeRecord.riskCompleted == 'F') {
    //         this.fmeRecord.dateRiskCompleted = null;
    //     } else {
    //         this.dataService.getCurrentDBTime()
    //             .then(result => result.data)
    //             .then(data => {
    //                 if (data.currentDate) {
    //                     this.fmeRecord.dateRiskCompleted = this.frmtDateToDate(data.currentDate);
    //                 }
    //             });
    //     }
    // }

    // isValidForRiskComplete() {
    //     return this.getFmeTaskPlanList()
    //         .then((fmeTaskPlanList = []) => {
    //             let valid = true;
    //             let errorMessage = '';
    //             if (this.isNotCompletedTaskPlanExist(fmeTaskPlanList)) {
    //                 errorMessage += this.getVariMessage('RISK_ASSESSMENT_CANNOT_BE_COMPLETED_AS_ONE_OR_MORE_TASK_PLAN_NOT_COMPLETE') + '\n';
    //                 this.focusId = 'riskCompleted';
    //             }
    //             if (!this.isNonHeaderTaskExist(fmeTaskPlanList)) {
    //                 errorMessage += this.getVariMessage('RISK_ASSESSMENT_CANNOT_BE_COMPLETED_AS_NO_TASK_PLAN_EXISTS') + '\n';
    //                 this.focusId = 'riskCompleted';
    //             }
    //             if (!this.isNullOrEmpty(errorMessage)) {
    //                 this.showErrorMessageForInvalidFields(errorMessage);
    //                 valid = false;
    //             }
    //             return valid;
    //         });
    // }

    // isNotCompletedTaskPlanExist(fmeTaskPlanList) {
    //     return fmeTaskPlanList.filter(item => item.taskComplete != 'T' && item.isHeader != 'T').length > 0;
    // }

    // isNonHeaderTaskExist(fmeTaskPlanList) {
    //     return fmeTaskPlanList.filter(item => item.isHeader != 'T').length > 0;
    // }

    defaultUiFields() {
        this.adminDrawerView = [];
        this.standardView = [
            {
                "id":                      "dueDate",
                "elementType":             "date",
                "displayLabelID":          "DATE_DUE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              true,
                "drawRedBorder":           true,
                "dataSourceName":          "fmeRecord",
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
                "id":                      "fmeExtension",
                "elementType":             "date",
                "displayLabelID":          "DATE_EXTENDED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "fmeRecord",
                "bindValue":               "fmeExtension",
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
                "elementType":             "dropdown",
                "displayLabelID":          "SCHEDULE_STATUS",
                "isVisible":               true,
                "isRequired":              false,
                "isReadOnly":              false,
                "dataSourceName":          "fmeRecord",
                "bindValue":               "scheduleStatus",
                "dropdownselection":       "scheduleStatusList",
                "ngChangeEventName":       "scheduleStatusChanged",
                "cssClass":                "fme-schedule-status",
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
                "drawRedBorder":           true,
                "dataSourceName":          "fmeRecord",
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
                "dataSourceName":          "fmeRecord",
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
                "dataSourceName":          "fmeRecord",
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
                "elementType":             "mixedcasesearchableinput",
                "displayLabelID":          "OWNER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "fmeRecord",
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
                "id":                      "processingComment",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "COMMENTS",
                "isVisible":               true,
                "isReadOnly":              this.isProcessingViewOnly(),
                "attachmentSettingsName":  "processingCommentAttachSettings",
                "attachmentSaveEventName": "saveProcessingCommentAttachments",
                "dataSourceName":          "fmeRecord",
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
        // this.riskAssessmentView = [
        //     {
        //         "id":                      "riskAssessmentComment",
        //         "elementType":             "attachmentbarWithTextarea",
        //         "displayLabelID":          "RISK_ASSESSMENT_COMMENTS",
        //         "isVisible":               true,
        //         "isReadOnly":              this.isViewOnlyForNewStatus(),
        //         "attachmentSettingsName":  "riskAssessmentAttachSettings",
        //         "attachmentSaveEventName": "saveRiskAssessCommentAttachments",
        //         "dataSourceName":          "fmeRecord",
        //         "bindValue":               "riskAssessmentComment",
        //         "width":                   "col-md-12",
        //         "ngChangeEventName":       "updateRiskAssessCommentText",
        //         "zoomMemoEventName":       "openZoomMemoForm",
        //         "disableResize":           this.isViewOnlyForNewStatus(),
        //         "isLockIconVisible":       false,
        //         "isRequiredIconVisible":   false,
        //         "isLookupIconVisible":     false,
        //         "isNullIconVisible":       false,
        //         "isValidationIconVisible": false,
        //         "helpdoc_key":             "COMMENTS_GLOBAL"
        //     },
        //     {
        //         "id":                      "riskCompletedBy",
        //         "elementType":             "input",
        //         "displayLabelID":          "RISK_ASSESSMENT_COMPLETED_BY",
        //         "isVisible":               true,
        //         "isReadOnly":              true, //WR-TWJ-783JMW0009.29
        //         "isRequired":              false,
        //         "drawRedBorder":           false,
        //         "dataSourceName":          "fmeRecord",
        //         "bindValue":               "riskCompletedBy",
        //         "ngChangeEventName":       "dataModified",
        //         "isLockIconVisible":       false,
        //         "isRequiredIconVisible":   false,
        //         "isLookupIconVisible":     false,
        //         "isNullIconVisible":       false,
        //         "isValidationIconVisible": false,
        //         "helpdoc_key":             "COMPLETED_BY"
        //     },
        //     {
        //         "id":                      "riskAssessmentLevel",
        //         "elementType":             "dropdown",
        //         "displayLabelID":          "RISK_ASSESSMENT_LEVEL",
        //         "isVisible":               true,
        //         "isRequired":              this.isFmeStatusWp(),
        //         "isReadOnly":              !this.isFmeStatusWp(),
        //         "dataSourceName":          "fmeRecord",
        //         "bindValue":               "riskAssessmentLevel",
        //         "dropdownselection":       "riskAssessmentLevelList",
        //         "ngChangeEventName":       "dataModified",
        //         "isLockIconVisible":       false,
        //         "isRequiredIconVisible":   false,
        //         "isLookupIconVisible":     false,
        //         "isNullIconVisible":       false,
        //         "isValidationIconVisible": false,
        //         "helpdoc_key":             "RISK_ASSESSMENT_LEVEL"
        //     },
        //     {
        //         "id":                      "dateRiskCompleted",
        //         "elementType":             "date",
        //         "displayLabelID":          "DATE_RISK_ASSESSMENT_COMPLETED",
        //         "isVisible":               true,
        //         "isReadOnly":              true, //WR-TWJ-783JMW0009.30
        //         "isRequired":              false,
        //         "drawRedBorder":           false,
        //         "dataSourceName":          "fmeRecord",
        //         "bindValue":               "dateRiskCompleted",
        //         "ngChangeEventName":       "dataModified",
        //         "isLockIconVisible":       false,
        //         "isRequiredIconVisible":   false,
        //         "isLookupIconVisible":     false,
        //         "isNullIconVisible":       false,
        //         "isValidationIconVisible": false,
        //         "helpdoc_key":             "DATE_COMPLETED"
        //     },
        //     {
        //         "id":                      "riskCompleted",
        //         "elementType":             "checkbox",
        //         "displayLabelID":          "RISK_ASSESSMENT_COMPLETED",
        //         "isVisible":               true,
        //         "isReadOnly":              !this.isFmeStatusWp(),
        //         "isRequired":              this.isFmeStatusWp(),
        //         "dataSourceName":          "fmeRecord",
        //         "bindValue":               "riskCompleted",
        //         "ngChangeEventName":       "setResetRiskAssessment",
        //         "isLockIconVisible":       false,
        //         "isRequiredIconVisible":   false,
        //         "isLookupIconVisible":     false,
        //         "isNullIconVisible":       false,
        //         "isValidationIconVisible": false,
        //         "helpdoc_key":             "RISK_ASSESSMENT_COMPLETED"
        //     },

        // ];
        if (this.isViewOnlyUIConfig()) {
            this.disableValidationIcons(this.adminDrawerView);
            // this.disableValidationIcons(this.riskAssessmentView);
            this.disableValidationIcons(this.standardView);
        }
    }

    validateOwner () {
        if (this.fmeRecord.owner) {
            let params = {
                "loginId":      this.fmeRecord.owner,
                "businessUnit": this.userData.businessUnit
            };
            this.fmeProcessingService.validateAssignToData(params).then( data =>{
                if (data.message) {
                    if (data.message.includes("INVALID")) {
                        this.messageDialogBoxService.show(this.getVariMessage('THE_LOGIN_ID_OR_APPROVAL_GROUP_ENTERED_IS_NOT_VALID'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.timeout(() => {
                                $("#owner").focus();
                            }, 100);
                        });
                    }
                }
            } );
        }
    }

    openTaskPlanning() {
        this.$state.go('app.failuremodeeffects.fmetaskplan');
    }
}

export default FmeProcessingController;
