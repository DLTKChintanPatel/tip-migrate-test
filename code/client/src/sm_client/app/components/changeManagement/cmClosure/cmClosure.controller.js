// LINT_TAG 180BB16830F73E30B0FF64492D7D2488F2D9475891EB3EC3628A945891624E21
'use strict';
import $log from 'hlog';
import ChangeManagementController from '../changeManagement.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import lodash from 'lodash';

class CmClosureController extends ChangeManagementController {
    constructor (cmClosureService, dataService, $state, changeManagementDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService, cmTypeDomain, changeManagementService, notificationService) {
        super('cmClosure', dataService, changeManagementDomain, changeManagementService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService, cmTypeDomain);
        this.stateName = $state.current.name;
        this.cmClosureService = cmClosureService;
        this.isFromUIConfig = false;
        this.defaultContacts = [];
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

        $scope.$on(this.BROADCAST_MESSAGES.CM_RECORD_CHANGED, () => {
            this.subscribeForRecordLockNotification();
            this.initializeCmClosureFields();
        });

        $scope.$on('CM_TYPE_RECORD_CHANGED', (event, recordSaved) => {
            this.domain.setCmType(this.cmTypeDomain.currentSelectedRecord);
            if (recordSaved) {
                this.saveConfiguration();
            } else {
                this.initializeUILayout();
            }
        });

        $scope.$on('CANCEL_CM_TYPE_CHANGES', () => {
            this.domain.setCmType(this.cmTypeDomain.currentSelectedRecord);
            this.initializeUILayout();
        });

        $scope.$on(this.BROADCAST_MESSAGES.MAKE_SCREEN_VIEW_ONLY, () => {
            this.setScreenViewOnly();
        });

        $scope.$on(this.BROADCAST_MESSAGES.SAVE_CM, () => {
            this.saveData();
        });

        this.initializeCmClosureFields();
        let displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("CMClosureParentId", displayAdminPane);
        this.domain.currentTab = this.name;

        $scope.$on('UI_CONFIG_LANGUAGE_CHANGED', () => {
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
            this.initAttachmentBars();
            this.initUISortingOptions();
            this.assingViewDataSources( this.adminDrawerView, this.generalView );
            if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || this.cmTypeDomain.isScreenReadOnly) {
                this.disableValidationIcons(this.adminDrawerView);
                this.disableValidationIcons(this.generalView);
            }
            this.lookUpUIElementById = this.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
            if (this.isFromUIConfig) {
                this.cmRecord = {};
            } else {
                this.loadCustomElementsData(this.cmRecord);
                this.loadMemoTextOfClosureTab();
                this.getAllAttachments();
            }
            if (this.isClosureViewOnly()) {
                this.setScreenViewOnly();
            }
            this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.generalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    isClosureViewOnly() {
        return this.isFromUIConfig || this.isScreenReadOnly() || !this.isCmStatusWCL() || this.isClsAssignedToUser(this.domain.getCmRecord(), this.domain.getCmType());
    }

    isCmStatusWCL() {
        return (this.domain.getCmRecord() && this.domain.getCmRecord().cmStatus == 'WCL');
    }

    getCmRecordForClosure() {
        this.cmRecord = angular.copy(this.domain.getCmRecord() ? this.domain.getCmRecord() : {});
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
            "connectWith": '#CMClosureParentId .tipitem',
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
        this.sortableOptionsGeneralView = {
            "disabled": true
        };
    }

    initUISortingOptions () {
        this.sortableOptionsAdminDrawer = this.getSortableOptionsProperties('adminDrawerView');
        this.sortableOptionsGeneralView = this.getSortableOptionsProperties('generalView');
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig()) {
            this.disableSortableOptions();
        }
    }

    initAttachmentBars () {
        let isViewOnly = this.isClosureViewOnly();
        this.closureAttachSettings = {
            "isViewOnly":          isViewOnly,
            "moduleType":          "CM",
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

    updateCmType(scope) {
        let self = scope;
        self.updateCustomElementsValidations(self);
        self.removeFieldsFromAdminDrawerView();
        self.cmTypeDomain.recordEdited = true;
        self.cmTypeDomain.saveDataDisable = false;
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
            "typeCode":     this.domain.getCmType().type,
            "typeRev":      this.domain.getCmType().typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.messageDialogBoxService.show(this.getVariMessage(result.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    initializeCmClosureFields() {
        this.getCmRecordForClosure();
        this.initializeUILayout();
    }

    loadMemoTextOfClosureTab() {
        this.cmRecord.closureComment = null;
        this.getMemoTextByMtsn(this.cmRecord.closureMtsn).then(data => {
            this.cmRecord.closureComment = data.text;
        });
    }

    getAllAttachments() {
        this.closureAttachSettings.attachmentGrp = this.cmRecord.closureAttachmentGrp;
    }

    saveClosureAttachments ( attachmentGrp ) {
        this.cmRecord.closureAttachmentGrp = attachmentGrp;
        this.cmRecord.isClosureAttachmentRevised = 'T';
        this.dataModified();
    }

    updateClosureComment () {
        this.cmRecord.isClosureTextRevised = 'T';
        this.dataModified();
    }

    saveData(userAcceptedAllWarnings) {
        if (!this.validateRequiredCustomFields()) {
            return;
        }

        let cmRecordParams = {
            "cmRecord":                this.getReadOnlyCmRecordOnThisScreen(),
            "isCreating":              this.domain.isCmCreating,
            "isUpdating":              this.domain.isCmUpdating,
            "isDeleting":              false,
            "userAcceptedAllWarnings": userAcceptedAllWarnings,
            "businessUnit":            this.userData.businessUnit,
            "conditions":              this.getListQueryConditions(),
            "closureCommentText":      this.cmRecord.closureComment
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
                    .then( () => this.initializeCmClosureFields() );
            }
        });
    }

    getReadOnlyCmRecordOnThisScreen() {
        return angular.copy(this.cmRecord);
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
            'cmDocumentCompleted': 'generalView'
        };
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
                "dataSourceName":          "cmRecord",
                "bindValue":               "whoModified",
                "width":                   "col-xs-6 col-sm-3 col-md-2",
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
                "dataSourceName":          "cmRecord",
                "bindValue":               "dateModified",
                "width":                   "col-xs-6 col-sm-3 col-md-2",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":                      "cmDocumentCompleted",
                "elementType":             "checkbox",
                "displayLabelID":          "CM_DOCUMENT_COMPLETE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "cmRecord",
                "bindValue":               "cmDocumentCompleted",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                // "drawRedBorder":           true,
                "isRequired":              true,
                "helpdoc_key":             "CM_DOCUMENT_COMPLETE"
            },
            {
                "id":                      "closureComment",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CLOSURE_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              this.isClosureViewOnly(),
                "attachmentSettingsName":  "closureAttachSettings",
                "attachmentSaveEventName": "saveClosureAttachments",
                "dataSourceName":          "cmRecord",
                "bindValue":               "closureComment",
                "width":                   "col-md-12",
                "ngChangeEventName":       "updateClosureComment",
                "zoomMemoEventName":       "openZoomMemoForm",
                "disableResize":           this.isClosureViewOnly(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CLOSURE_COMMENTS"
            }
        ];
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig() || this.cmTypeDomain.isScreenReadOnly) {
            this.disableValidationIcons(this.adminDrawerView);
            this.disableValidationIcons(this.generalView);
        }
        if (this.isFromUIConfig && this.cmTypeDomain) {
            [ ...this.adminDrawerView,
                ...this.generalView,
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "cmTypeDomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }
}

export default CmClosureController;
