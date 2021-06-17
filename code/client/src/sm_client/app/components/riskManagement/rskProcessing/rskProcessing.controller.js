// LINT_TAG 972AA58705E8E8958B8074EB16438DD2778AC84681D099421BAF2786BA1581D2
'use strict';
import $log from 'hlog';
import RiskManagementController from '../riskManagement.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';

class RskProcessingController extends RiskManagementController {
    constructor(rskProcessingService, dataService, $state, riskManagementDomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, rskTypeDomain, riskManagementService, notificationService) {
        super('rskProcessing', dataService, riskManagementDomain, riskManagementService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);
        this.state = $state;
        this.fromState = $stateParams.fromState;
        this.scope = $scope;
        this.parentScope = $scope.$parent.$parent.vm;
        this.compile = $compile;
        this.location = $location;
        this.rskProcessingService = rskProcessingService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.findFormLoaded = {};
        this.stateName = $state.current.name;
        this.isFromUIConfig = false;
        let self = this;
        if (this.stateName.includes('rsktypeuiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.rskRecord = {};
            this.rskTypeDomain = rskTypeDomain;
            this.domain.setRskType(this.rskTypeDomain.currentSelectedRecord);
        }

        $scope.$on( 'tip:logout', () => {
            $log.info( "rskList tip:logout" );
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
            this.domain.setRskType(this.rskTypeDomain.currentSelectedRecord);
            if (recordSaved) {
                this.saveConfiguration();
            } else {
                this.initializeUILayout();
            }
        });

        $scope.$on(this.BROADCAST_MESSAGES.APQ_RECORD_CHANGED, () => {
            this.subscribeForRecordLockNotification();
            this.initializeRskProcessingFields();
        });

        $scope.$on('CANCEL_APQ_TYPE_CHANGES', () => {
            this.domain.setRskType(this.rskTypeDomain.currentSelectedRecord);
            this.initializeUILayout();
        });

        $scope.$on(this.BROADCAST_MESSAGES.MAKE_SCREEN_VIEW_ONLY, () => {
            this.setScreenViewOnly();
        });

        $scope.$on(this.BROADCAST_MESSAGES.SAVE_APQ, () => {
            this.saveData();
        });

        this.initializeRskProcessingFields();
        let displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("APQProcessingParentId", displayAdminPane);
        this.domain.currentTab = this.name;
    }

    initializeUILayout() {
        this.loadUILayout().then(()=> {
            this.getRskTaskPlanList().then(()=>{
                this.initAttachmentBars();
                this.initUISortingOptions();
                this.assignUILayoutDataSources(this.adminDrawerView);
                //this.assignUILayoutDataSources(this.riskAssessmentView);
                this.assignUILayoutDataSources(this.standardView);
                this.lookUpUIElementById = super.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
                this.enableDisableField();
                this.setBackgroundColorForScheduleStatus();
                if (this.isFromUIConfig) {
                    this.rskRecord = {};
                    this.uiConfigSetup();
                } else {
                    this.loadCustomElementsData(this.rskRecord);
                    this.loadMemoTextOfProcessingTab();
                    this.getAllAttachments();
                }
                if (this.isProcessingViewOnly()) {
                    this.setScreenViewOnly();
                }
            });
        });
    }

    isProcessingViewOnly() {
        return this.isFromUIConfig || this.isScreenReadOnly() || !this.isRskStatusNewOrWp();
    }

    isRskStatusNewOrWp() {
        return (this.domain.getRskRecord() && [ 'NEW', 'WP' ].includes(this.domain.getRskRecord().rskStatus));
    }

    isRskStatusWp() {
        return (this.domain.getRskRecord() && this.domain.getRskRecord().rskStatus == 'WP');
    }

    isViewOnlyForNewStatus() {
        return (this.isProcessingViewOnly() || !this.isRskStatusWp());
    }

    getRskRecordForProcessing() {
        this.rskRecord = angular.copy(this.domain.getRskRecord() ? this.domain.getRskRecord() : {});
    }

    getCombinedArrayOfAllSection() {
        //return [ this.adminDrawerView, this.standardView, this.riskAssessmentView ];
        return [ this.adminDrawerView, this.standardView ];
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
        if (this.domain.getRskType()) {
            this.setElementState("owner", "F", this.domain.getRskType().ownerValidate);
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
        super.assignTypeCodeChangeEvent(this.getCombinedArrayOfAllSection(), this.updateRskType);
    }

    updateRskType(scope) {
        let self = scope;
        if (self.isWebAdminAndFromUiConfig()) {
            self.removeFieldsFromAdminDrawerView();
            self.updateCustomElementsValidations(self);
            self.rskTypeDomain.recordEdited = true;
            self.rskTypeDomain.saveDataDisable = false;
            self.domain.getRskType().ownerValidate = self.lookUpUIElementById.owner.validationType;
        }
    }

    loadUILayout() {
        this.defaultUiFields();
        if (!this.objectIsEmpty(this.domain.getRskType()) && this.domain.getRskType().typeRev) {
            return this.loadCustomElements().then(() => {
                let params = {
                    "loginId":      this.userData.loginId,
                    "screenName":   this.name,
                    "typeCode":     this.domain.getRskType().type,
                    "typeRev":      this.domain.getRskType().typeRev,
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
            "typeCode":     this.domain.getRskType().type,
            "typeRev":      this.domain.getRskType().typeRev,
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
                    this.updateRskType(this);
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
        //  this.sortableOptionsRiskAssessmentView = this.getSortableOptionsProperties('riskAssessmentView');
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig()) {
            this.disableSortableOptions();
        }
    }

    /* Set all fields of the scrren in view only mode */
    setScreenViewOnly() {
        super.setScreenViewOnly(this.getCombinedArrayOfAllSection());
    }

    initializeRskProcessingFields() {
        this.getRskRecordForProcessing();
        this.getScheduleStatusList();
        this.getCategoryList();
        this.getRiskAssessmentLevelList();
        this.initializeUILayout();
    }

    getScheduleStatusList() {
        this.rskRecord.scheduleStatusList = [
            {
                "id":       'Green',
                "name":     'Green',
                "disabled": this.domain.getRskType().scheduleAutomation == "A"
            },
            {
                "id":       'Red',
                "name":     'Red',
                "disabled": this.domain.getRskType().scheduleAutomation == "A"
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
        this.rskRecord.categoryList = angular.copy(this.domain.getCategoryList())
            .map(item => ({
                "id":   item.category,
                "name": item.category + (item.categoryDesc ? (' - ' + item.categoryDesc) : '')
            }))
            .sort((item1, item2) => item1.name < item2.name);
    }

    getRiskAssessmentLevelList() {
        this.rskRecord.riskAssessmentLevelList = angular.copy(this.domain.getRiskAssessmentLevelList());
    }

    loadMemoTextOfProcessingTab() {
        this.rskRecord.processingComment = null;
        this.rskRecord.riskAssessmentComment = null;
        this.getMemoTextByMtsn(this.rskRecord.processingMtsn).then(data => {
            this.rskRecord.processingComment = data.text;
        });

        this.getMemoTextByMtsn(this.rskRecord.riskMtsn).then(data => {
            this.rskRecord.riskAssessmentComment = data.text;
        });
    }

    getAllAttachments() {
        this.processingCommentAttachSettings.attachmentGrp = this.rskRecord.processingAttachGrp;
        this.riskAssessmentAttachSettings.attachmentGrp = this.rskRecord.riskAttachmentGrp;
    }

    getReadOnlyRskRecordOnThisScreen() {
        return angular.copy(this.rskRecord);
    }

    saveData(userAcceptedAllWarnings) {
        if (!this.validateRequiredCustomFields()) {
            return;
        }

        let rskRecordParams = {
            "rskRecord":                 this.getReadOnlyRskRecordOnThisScreen(),
            "isCreating":                this.domain.isRskCreating,
            "isUpdating":                this.domain.isRskUpdating,
            "isDeleting":                false,
            "userAcceptedAllWarnings":   userAcceptedAllWarnings,
            "businessUnit":              this.userData.businessUnit,
            "conditions":                this.getListQueryConditions(),
            "processingCommentText":     this.rskRecord.processingComment,
            "riskAssessmentCommentText": this.rskRecord.riskAssessmentComment
        };
        this.formatDatesToString(rskRecordParams.rskRecord);

        this.riskManagementService.saveOrUpdateRskRecord(rskRecordParams).then(data => {
            $log.info('Received: ', data);
            let message = data.message;
            if (message) {
                if (data.validationFailed) {
                    this.handleValidationErrors(message);
                } else {
                    this.showWarningMessage(message);
                }
            } else {
                this.saveDataCompleted(data.rskData, data.rskListRow, rskRecordParams.isCreating);
                this.subscribeForRecordLockNotification();
                this.rskRecord = angular.copy(this.domain.getRskRecord());
                this.saveCustomElementsData(this.domain.getRskRecord())
                    .then(() => this.initializeRskProcessingFields());
            }
        });
    }

    validateRequiredCustomFields() {
        //let viewList = [ 'standardView', 'riskAssessmentView' ];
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
                this.rskRecord.owner = selectedRows[0].apprGrp;
            } else if (selectedRows[0].loginId) {
                this.rskRecord.owner = selectedRows[0].loginId;
            }
            this.findFormLoaded.owner = false;
            this.dataModified();
        }
    }

    saveProcessingCommentAttachments (attachmentGrp) {
        this.rskRecord.processingAttachGrp = attachmentGrp;
        this.rskRecord.isProcessingAttachRevised = 'T';
        this.dataModified();
    }

    updateProcessingCommentText () {
        this.rskRecord.isProcessingTextRevised = 'T';
        this.dataModified();
    }

    saveRiskAssessCommentAttachments (attachmentGrp) {
        this.rskRecord.riskAttachmentGrp = attachmentGrp;
        this.rskRecord.isRiskAttachmentRevised = 'T';
        this.dataModified();
    }

    updateRiskAssessCommentText () {
        this.rskRecord.isRiskTextRevised = 'T';
        this.dataModified();
    }

    setBackgroundColorForScheduleStatus() {
        let key = this.rskRecord ? this.rskRecord.scheduleStatus : null;
        switch (key) {
            case 'Green':
                this.lookUpUIElementById['scheduleStatus'].cssClass = 'tip-green-background rsk-schedule-status';
                break;
            case 'Yellow':
                this.lookUpUIElementById['scheduleStatus'].cssClass = 'tip-yellow-background rsk-schedule-status';
                break;
            case 'Red':
                this.lookUpUIElementById['scheduleStatus'].cssClass = 'tip-red-background-dropdown rsk-schedule-status';
                break;
            case 'Suspended':
                this.lookUpUIElementById['scheduleStatus'].cssClass = 'tip-orange-background-dropdown rsk-schedule-status';
                break;
            default:
                this.lookUpUIElementById['scheduleStatus'].cssClass = 'rsk-schedule-status';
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
            //   'riskAssessmentLevel': 'riskAssessmentView'
        };
    }

    // setResetRiskAssessment () {
    //     let shouldUpdateRiskCompletedFieldPromise = Promise.resolve(true);
    //     if (this.rskRecord.riskCompleted == 'T') {
    //         shouldUpdateRiskCompletedFieldPromise = this.isValidForRiskComplete();
    //     }
    //     shouldUpdateRiskCompletedFieldPromise
    //         .then(updateAllowed => {
    //             if (!updateAllowed) {
    //                 this.rskRecord.riskCompleted = this.rskRecord.riskCompleted == "T" ? "F" : "T";
    //             } else {
    //                 this.rskRecord.riskCompletedBy = this.rskRecord.riskCompleted == 'T' ? this.userData.loginId : null;
    //                 this.setDateRiskCompleted();
    //                 this.dataModified();
    //             }
    //         });
    // }

    getRskTaskPlanList() {
        let params = {
            "rsksn":        this.rskRecord.rsksn,
            "businessUnit": this.rskRecord.businessUnit
        };
        return this.rskProcessingService.getRskTaskPlanList(params)
            .then(data => {
                this.domain.rskTaskPlanGridData = data.rskTaskPlanList ? data.rskTaskPlanList : [];
            });
    }

    // setDateRiskCompleted() {
    //     if (this.rskRecord.riskCompleted == 'F') {
    //         this.rskRecord.dateRiskCompleted = null;
    //     } else {
    //         this.dataService.getCurrentDBTime()
    //             .then(result => result.data)
    //             .then(data => {
    //                 if (data.currentDate) {
    //                     this.rskRecord.dateRiskCompleted = this.frmtDateToDate(data.currentDate);
    //                 }
    //             });
    //     }
    // }

    // isValidForRiskComplete() {
    //     let valid = true;
    //     let errorMessage = '';
    //     if (this.isNotCompletedTaskPlanExist(this.domain.rskTaskPlanGridData)) {
    //         errorMessage += this.getVariMessage('RISK_ASSESSMENT_CANNOT_BE_COMPLETED_AS_ONE_OR_MORE_TASK_PLAN_NOT_COMPLETE') + '\n';
    //         this.focusId = 'riskCompleted';
    //     }
    //     if (!this.isNonHeaderTaskExist(this.domain.rskTaskPlanGridData)) {
    //         errorMessage += this.getVariMessage('RISK_ASSESSMENT_CANNOT_BE_COMPLETED_AS_NO_TASK_PLAN_EXISTS') + '\n';
    //         this.focusId = 'riskCompleted';
    //     }
    //     if (!this.isNullOrEmpty(errorMessage)) {
    //         this.showErrorMessageForInvalidFields(errorMessage);
    //         valid = false;
    //     }
    //     return valid;
    // }

    // isNotCompletedTaskPlanExist(rskTaskPlanList) {
    //     return rskTaskPlanList.filter(item => item.taskComplete != 'T' && item.isHeader != 'T').length > 0;
    // }

    // isNonHeaderTaskExist(rskTaskPlanList) {
    //     return rskTaskPlanList.filter(item => item.isHeader != 'T').length > 0;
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
                "dataSourceName":          "rskRecord",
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
                "id":                      "rskExtension",
                "elementType":             "date",
                "displayLabelID":          "DATE_EXTENDED",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "rskExtension",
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
                "dataSourceName":          "rskRecord",
                "bindValue":               "scheduleStatus",
                "dropdownselection":       "scheduleStatusList",
                "ngChangeEventName":       "scheduleStatusChanged",
                "cssClass":                "rsk-schedule-status",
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
                "dataSourceName":          "rskRecord",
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
                "dataSourceName":          "rskRecord",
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
                "id":                      "owner",
                "elementType":             "lowercasesearchableinput",
                "displayLabelID":          "OWNER",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSourceName":          "rskRecord",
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
                "dataSourceName":          "rskRecord",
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
        //         "dataSourceName":          "rskRecord",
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
        //         "dataSourceName":          "rskRecord",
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
        //         "isRequired":              this.isRskStatusWp(),
        //         "isReadOnly":              !this.isRskStatusWp(),
        //         "dataSourceName":          "rskRecord",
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
        //         "dataSourceName":          "rskRecord",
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
        //         "isReadOnly":              !this.isRskStatusWp(),
        //         "isRequired":              this.isRskStatusWp(),
        //         "dataSourceName":          "rskRecord",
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

    openTaskPlanning() {
        this.$state.go('app.advproductquality.rsktaskplan');
    }
}

export default RskProcessingController;
