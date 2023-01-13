// LINT_TAG 395EA1E6B0F30B7C6430450A8C55B8B87585712D9EFB95663A292895A946CC08
'use strict';
import $log from 'hlog';
import FailureModeEffectsController from '../failureModeEffects.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import lodash from 'lodash';

class FmeClosureController extends FailureModeEffectsController {
    constructor (fmeClosureService, dataService, $state, failureModeEffectsDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService, fmeTypeDomain, failureModeEffectsService, notificationService) {
        super('fmeClosure', dataService, failureModeEffectsDomain, failureModeEffectsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);
        this.stateName = $state.current.name;
        this.fmeClosureService = fmeClosureService;
        this.isFromUIConfig = false;
        this.defaultContacts = [];
        let self = this;
        if (this.stateName.includes('fmetypeuiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.fmeRecord = {};
            this.fmeTypeDomain = fmeTypeDomain;
            this.domain.setFmeType(this.fmeTypeDomain.currentSelectedRecord);
            this.setLanguageFromUiConfiguration();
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

        $scope.$on(this.BROADCAST_MESSAGES.FME_RECORD_CHANGED, () => {
            this.subscribeForRecordLockNotification();
            this.initializeFmeClosureFields();
        });

        $scope.$on('FME_TYPE_RECORD_CHANGED', (event, recordSaved) => {
            this.domain.setFmeType(this.fmeTypeDomain.currentSelectedRecord);
            if (recordSaved) {
                this.saveConfiguration();
            } else {
                this.initializeUILayout();
            }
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

        $scope.$on(this.BROADCAST_MESSAGES.VALIDATE_REQUIRED_CUSTOM_FIELDS, (event, args) => {
            this.validateRequiredCustomFields(args.approvalOrLoginId);
        });

        this.initializeFmeClosureFields();
        let displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("FMEClosureParentId", displayAdminPane);
        this.domain.currentTab = this.name;
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "fmeTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
    }

    initializeUILayout() {
        this.loadUILayout().then(()=> {
            this.disableAllValidationIcons();
            this.initAttachmentBars();
            this.initUISortingOptions();
            this.assingViewDataSources( this.adminDrawerView, this.generalView );
            this.lookUpUIElementById = this.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
            if (this.isFromUIConfig) {
                this.fmeRecord = {};
            } else {
                this.loadCustomElementsData(this.fmeRecord);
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
        return this.isFromUIConfig || this.isScreenReadOnly() || !this.isFmeStatusWCL();
    }

    isFmeStatusWCL() {
        return (this.domain.getFmeRecord() && this.domain.getFmeRecord().fmeStatus == 'WCL');
    }

    getFmeRecordForClosure() {
        this.fmeRecord = angular.copy(this.domain.getFmeRecord() ? this.domain.getFmeRecord() : {});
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
            "connectWith": '#FMEClosureParentId .tipitem',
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
            "moduleType":          "FME",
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

    updateFmeType(scope) {
        let self = scope;
        self.updateCustomElementsValidations(self);
        self.removeFieldsFromAdminDrawerView();
        self.fmeTypeDomain.recordEdited = true;
        self.fmeTypeDomain.saveDataDisable = false;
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
            "typeCode":     this.domain.getFmeType().type,
            "typeRev":      this.domain.getFmeType().typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.messageDialogBoxService.show(this.getVariMessage(result.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    initializeFmeClosureFields() {
        this.getFmeRecordForClosure();
        this.initializeUILayout();
    }

    loadMemoTextOfClosureTab() {
        this.fmeRecord.closureComment = null;
        this.getMemoTextByMtsn(this.fmeRecord.closureMtsn).then(data => {
            this.fmeRecord.closureComment = data.text;
        });
    }

    getAllAttachments() {
        this.closureAttachSettings.attachmentGrp = this.fmeRecord.closureAttachmentGrp;
    }

    saveClosureAttachments ( attachmentGrp ) {
        this.fmeRecord.closureAttachmentGrp = attachmentGrp;
        this.fmeRecord.isClosureAttachmentRevised = 'T';
        this.dataModified();
    }

    updateClosureComment () {
        this.fmeRecord.isClosureTextRevised = 'T';
        this.dataModified();
    }

    saveData(userAcceptedAllWarnings) {
        let fmeRecordParams = {
            "fmeRecord":               this.getReadOnlyFmeRecordOnThisScreen(),
            "isCreating":              this.domain.isFmeCreating,
            "isUpdating":              this.domain.isFmeUpdating,
            "isDeleting":              false,
            "userAcceptedAllWarnings": userAcceptedAllWarnings,
            "businessUnit":            this.userData.businessUnit,
            "conditions":              this.getListQueryConditions(),
            "closureCommentText":      this.fmeRecord.closureComment
        };
        this.formatDatesToString(fmeRecordParams.fmeRecord);

        this.failureModeEffectsService.saveOrUpdateFmeRecord(fmeRecordParams).then(data => {
            $log.info('Received: ', data);
            let message = data.message;
            if (message) {
                if (data.validationFailed) {
                    this.handleSaveValidationErrors(message);
                } else {
                    this.showWarningMessage(message);
                }
            } else {
                this.saveDataCompleted(data.fmeData, data.fmeListRow, fmeRecordParams.isCreating);
                this.subscribeForRecordLockNotification();
                this.fmeRecord = angular.copy(this.domain.getFmeRecord());
                this.saveCustomElementsData(this.domain.getFmeRecord())
                    .then( () => this.initializeFmeClosureFields() );
            }
        });
    }

    getReadOnlyFmeRecordOnThisScreen() {
        return angular.copy(this.fmeRecord);
    }

    validateRequiredCustomFields(approvalOrLoginId) {
        let viewList = [ 'generalView' ];
        if (super.validateRequiredCustomFields(viewList)) {
            this.scope.$emit(this.BROADCAST_MESSAGES.CUSTOM_FIELDS_VALIDATION_SUCCESS, {
                "approvalOrLoginId": approvalOrLoginId
            });
        }
    }

    handleSaveValidationErrors(message) {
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
            'fmeDocumentCompleted': 'generalView'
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
                "dataSourceName":          "fmeRecord",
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
                "dataSourceName":          "fmeRecord",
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
                "id":                      "fmeDocumentCompleted",
                "elementType":             "checkbox",
                "displayLabelID":          "FMEA_DOCUMENT_COMPLETE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              true,
                "dataSourceName":          "fmeRecord",
                "bindValue":               "fmeDocumentCompleted",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "FMEA_DOCUMENT_COMPLETE"
            },
            {
                "id":                      "closureComment",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CLOSURE_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              this.isClosureViewOnly(),
                "attachmentSettingsName":  "closureAttachSettings",
                "attachmentSaveEventName": "saveClosureAttachments",
                "dataSourceName":          "fmeRecord",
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

        if (this.isFromUIConfig && this.fmeTypeDomain) {
            [ ...this.generalView,
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "fmeTypeDomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }
    disableAllValidationIcons() {
        if (!this.isWebAdminAndFromUiConfig() || this.isViewOnlyUIConfig()) {
            this.disableValidationIcons(this.adminDrawerView);
            this.disableValidationIcons(this.generalView);
        }
    }
}

export default FmeClosureController;
