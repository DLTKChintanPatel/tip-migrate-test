// LINT_TAG DF5B8D41E1BD9B8C77E0B1A93EA651F3BD0D590E6A46ED8F5072666795D2AAB
'use strict';
import $log from 'hlog';
import AdvProductQualityController from '../advProductQuality.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';

class ApqClosureController extends AdvProductQualityController {
    constructor (apqClosureService, dataService, $state, advProductQualityDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService, apqTypeDomain, advProductQualityService, notificationService) {
        super('apqClosure', dataService, advProductQualityDomain, advProductQualityService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);
        this.stateName = $state.current.name;
        this.apqClosureService = apqClosureService;
        this.isFromUIConfig = false;
        this.defaultContacts = [];
        if (this.stateName.includes('apqtypeuiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.apqRecord = {};
            this.apqTypeDomain = apqTypeDomain;
            this.domain.setApqType(this.apqTypeDomain.currentSelectedRecord);
        }

        $scope.$on(this.BROADCAST_MESSAGES.APQ_RECORD_CHANGED, () => {
            this.subscribeForRecordLockNotification();
            this.initializeApqClosureFields();
        });

        $scope.$on('APQ_TYPE_RECORD_CHANGED', (event, recordSaved) => {
            this.domain.setApqType(this.apqTypeDomain.currentSelectedRecord);
            if (recordSaved) {
                this.saveConfiguration();
            } else {
                this.initializeUILayout();
            }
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

        this.initializeApqClosureFields();
        let displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("APQClosureParentId", displayAdminPane);
        this.domain.currentTab = this.name;
    }

    initializeUILayout() {
        this.loadUILayout().then(()=> {
            this.initAttachmentBars();
            this.initUISortingOptions();
            this.assingViewDataSources( this.adminDrawerView, this.generalView );
            this.lookUpUIElementById = this.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
            if (this.isFromUIConfig) {
                this.apqRecord = {};
                this.uiConfigSetup();
            } else {
                this.loadCustomElementsData(this.apqRecord);
                this.loadMemoTextOfClosureTab();
                this.getAllAttachments();
            }
            if (this.isClosureViewOnly()) {
                this.setScreenViewOnly();
            }
        });
    }

    isClosureViewOnly() {
        return this.isFromUIConfig || this.isScreenReadOnly() || !this.isApqStatusWCL();
    }

    isApqStatusWCL() {
        return (this.domain.getApqRecord() && this.domain.getApqRecord().apqStatus == 'WCL');
    }

    getApqRecordForClosure() {
        this.apqRecord = angular.copy(this.domain.getApqRecord() ? this.domain.getApqRecord() : {});
    }

    getCombinedArrayOfAllSection() {
        return [ this.adminDrawerView, this.generalView ];
    }

    processUILayoutString(uiLayoutObj) {
        let allSavedElements = this.createAndLoadLookUpMap([ uiLayoutObj.adminDrawerView, uiLayoutObj.generalView ]);
        let allDefaultElements = this.createAndLoadLookUpMap([ this.adminDrawerView, this.generalView ]);
        let viewList = [ 'adminDrawerView', 'generalView' ];
        viewList.forEach(item => {
            this.mergeUiLayout(item, uiLayoutObj, allSavedElements, allDefaultElements);
        });
    }

    mergeUiLayout(viewName, uiLayoutObj, allSavedElements, allDefaultElements) {
        if (uiLayoutObj[viewName]) {
            this[viewName] = super.mergeUiLayout(uiLayoutObj[viewName], this[viewName], allSavedElements, allDefaultElements);
        }
    }

    getSortableOptionsProperties(viewName) {
        return {
            "connectWith": '#APQClosureParentId .tipitem',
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
        this.sortableOptionsGeneralView = {
            "disabled": true
        };
    }

    initUISortingOptions () {
        this.sortableOptionsAdminDrawer = this.getSortableOptionsProperties('adminDrawerView');
        this.sortableOptionsGeneralView = this.getSortableOptionsProperties('generalView');
        if (!this.isWebAdminAndFromUiConfig()) {
            this.disableSortableOptions();
        }
    }

    initAttachmentBars () {
        let isViewOnly = this.isClosureViewOnly();
        this.closureAttachSettings = {
            "isViewOnly":          isViewOnly,
            "moduleType":          "APQ",
            "canInsertAttachment": !isViewOnly,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.closureAttachSettings );
    }

    assingViewDataSources ( adminDrawerView, generalView ) {
        this.assignUILayoutDataSources( adminDrawerView );
        this.assignUILayoutDataSources( generalView );
    }

    setScreenViewOnly () {
        super.setScreenViewOnly( this.getCombinedArrayOfAllSection() );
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
                        if (uiLayoutObj) {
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

    /**Prepare for Apq Type setup. This function will be called only if user is coming from Apq Type setup */
    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    updateApqType(scope) {
        let self = scope;
        self.updateCustomElementsValidations(self);
        self.apqTypeDomain.recordEdited = true;
        self.apqTypeDomain.saveDataDisable = false;
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        // let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.partView, this.NCDrawerView];
        // super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the ncType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        // let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.partView, this.NCDrawerView];
        // super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateApqType);
    }

    saveConfiguration () {
        this.updateRecordsToElementsRelation();

        let generalView = this.getViewWithoutDataSources(this.generalView);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);
        let uiLayout = { "generalView": generalView, "adminDrawerView": adminDrawerView };
        let uiLayoutString = angular.toJson(uiLayout);

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     this.domain.getApqType().type,
            "typeRev":      this.domain.getApqType().typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.messageDialogBoxService.show(this.getVariMessage(result.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    initializeApqClosureFields() {
        this.getApqRecordForClosure();
        this.initializeUILayout();
    }

    loadMemoTextOfClosureTab() {
        this.apqRecord.closureComment = null;
        this.getMemoTextByMtsn(this.apqRecord.closureMtsn).then(data => {
            this.apqRecord.closureComment = data.text;
        });
    }

    getAllAttachments() {
        this.closureAttachSettings.attachmentGrp = this.apqRecord.closureAttachmentGrp;
    }

    saveClosureAttachments ( attachmentGrp ) {
        this.apqRecord.closureAttachmentGrp = attachmentGrp;
        this.apqRecord.isClosureAttachmentRevised = 'T';
        this.dataModified();
    }

    updateClosureComment () {
        this.apqRecord.isClosureTextRevised = 'T';
        this.dataModified();
    }

    saveData(userAcceptedAllWarnings) {
        if (!this.validateRequiredCustomFields()) {
            return;
        }

        let apqRecordParams = {
            "apqRecord":               this.getReadOnlyApqRecordOnThisScreen(),
            "isCreating":              this.domain.isApqCreating,
            "isUpdating":              this.domain.isApqUpdating,
            "isDeleting":              false,
            "userAcceptedAllWarnings": userAcceptedAllWarnings,
            "businessUnit":            this.userData.businessUnit,
            "conditions":              this.getListQueryConditions(),
            "closureCommentText":      this.apqRecord.closureComment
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
                    .then( () => this.initializeApqClosureFields() );
            }
        });
    }

    getReadOnlyApqRecordOnThisScreen() {
        return angular.copy(this.apqRecord);
    }

    validateRequiredCustomFields() {
        let viewList = [ 'generalView' ];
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

    openZoomMemoForm ( element ) {
        this.zoomElement = element;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    defaultUiFields () {
        this.adminDrawerView = [];
        this.generalView = [
            {
                "id":                      "whoModified",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "apqRecord",
                "bindValue":               "whoModified",
                "width":                   "col-xs-6 col-sm-3 col-md-2",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownRevisedBy",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "dateModified",
                "elementType":             "datetime",
                "displayLabelID":          "DATE_REVISED",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "apqRecord",
                "bindValue":               "dateModified",
                "width":                   "col-xs-6 col-sm-3 col-md-2",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "apqDocumentCompleted",
                "elementType":             "checkbox",
                "displayLabelID":          "APQP_DOCUMENT_COMPLETE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "apqRecord",
                "bindValue":               "apqDocumentCompleted",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "closureComment",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CLOSURE_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              this.isClosureViewOnly(),
                "attachmentSettingsName":  "closureAttachSettings",
                "attachmentSaveEventName": "saveClosureAttachments",
                "dataSourceName":          "apqRecord",
                "bindValue":               "closureComment",
                "width":                   "col-md-12",
                "ngChangeEventName":       "updateClosureComment",
                "zoomMemoEventName":       "openZoomMemoForm",
                "disableResize":           this.isClosureViewOnly(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            }
        ];
        if (this.isViewOnlyUIConfig()) {
            this.disableValidationIcons(this.adminDrawerView);
            this.disableValidationIcons(this.generalView);
        }
    }
}

export default ApqClosureController;
