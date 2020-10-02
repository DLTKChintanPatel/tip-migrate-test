// LINT_TAG 2ADAA1C8B20B2DFD3DBAA6F410F7A2653622823258A4584AB44750E19AB8A008
'use strict';
import $log from 'hlog';
import AdvProductQualityController from '../advProductQuality.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';

class ApqClosureController extends AdvProductQualityController {
    constructor (apqClosureService, dataService, $state, advProductQualityDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService, apqTypeDomain, advProductQualityService, notificationService) {
        super('apqClosure', dataService, advProductQualityDomain, advProductQualityService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);
        this.stateName = $state.current.name;
        this.apqClosureService = apqClosureService;
        this.advProductQualityService = advProductQualityService;
        this.apqRecord = {};
        this.isFromUIConfig = false;
        this.defaultContacts = [];
        if (this.stateName.includes('apqtypeuiconfig')) {
            this.isFromUIConfig = true;
            this.domain.clear();
            this.apqRecord = {};
            this.apqTypeDomain = apqTypeDomain;
            this.domain.setApqType(this.apqTypeDomain.currentSelectedRecord);
        }

        let self = this;
        $scope.$on(this.BROADCAST_MESSAGES.APQ_RECORD_CHANGED, () => {
            this.subscribeForRecordLockNotification();
        });
        $scope.$on( 'tip:logout', () => {
            $log.info( "caClosure tip:logout" );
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

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("APQClosureParentId", displayAdminPane);
        this.activate();
    }

    activate () {
        super.activate();
        this.initAttachmentBars();
        this.initUISortingOptions();
        this.loadUILayout();
    }

    getApqRecordForClosure() {
        this.apqRecord = angular.copy(this.domain.getApqRecord());
    }

    getCombinedArrayOfAllSection() {
        return [ this.adminDrawerView, this.generalView ];
    }

    processUILayoutString(uiLayoutObj) {
        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.adminDrawerView, uiLayoutObj.generalView ]);
        let allDefaultElements = super.createAndLoadLookUpMap([ this.adminDrawerView, this.generalView ]);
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

    drilldownRevisedBy () {
        this.findFormLoaded.infoDrillDown = true;
        this.viewInfoDrilldown( this.apqRecord.revisedBy, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

    initAttachmentBars () {
        // let isViewOnly = this.isViewOnlyUIConfig();
        let isViewOnly = false;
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

    updateViews () {
        $log.info( 'updateViews' );
        // this.loadCustomElementsData(this.apqRecord.caLetter);
        this.closureAttachSettings.attachmentGrp = this.apqRecord.attachmentGrp;
        this.loadMemoTextForLetter();
        this.assingViewDataSources( this.adminDrawerView, this.generalView );
    }

    updateMemosTextForLetter () {
        if ( this.apqRecord.isTextRevised == 'T' ) {
            this.domain.setMemoText( this.apqRecord.closureMtsn, this.apqRecord.closureComment );
        }
    }

    loadMemoTextForLetter () {
        let closureMemoReqDto = {
            "moduleType":   "APQ",
            "rStatus":      "A",
            "mtsn":         this.apqRecord.closureMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( closureMemoReqDto.mtsn != null && closureMemoReqDto.mtsn != 0 ) {
            let closeMemoText = this.domain.getMemoText( closureMemoReqDto.mtsn );

            if ( closeMemoText != null ) {
                this.apqRecord.closureComment = closeMemoText;
            } else {
                this.apqClosureService.getMemoText( closureMemoReqDto )
                    .then( data => {
                        this.apqRecord.closureComment = data.text;
                        // this.domain.setMemoText( closureMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.apqRecord.closureComment = '';
        }
    }

    saveClosureAttachments ( attachmentGrp ) {
        this.apqRecord.attachmentGrp = attachmentGrp;
        this.apqRecord.isAttachmentRevised = 'T';
        this.dataModified();
    }

    updateClosureComment () {
        this.apqRecord.isTextRevised = 'T';
        this.dataModified();
    }

    setScreenViewOnly () {
        // this.setIsStatusViewOnly( true );
        this.closureAttachSettings.isViewOnly = true;
        setTimeout(() =>{
            $('#closureComment').attr('contenteditable', false);
            if (this.customDataDivArray) {
                this.customDataDivArray.map(e =>{
                    $("#" + e).attr('contenteditable', false);
                });
            }
        });
        super.setScreenViewOnly( this.getCombinedArrayOfAllSection() );
    }

    // setIsStatusViewOnly ( disabled ) {
    //     this.isCaViewOnly = disabled;
    //     if (this.caRecord && this.caRecord.caStatus != "WCL" || this.domain.getCaPwadmin().allowProcWcl != "T") {
    //         disabled = true;
    //     }
    //     this.domain.setProcessEnabled( !disabled );
    // }

    drawAsterisks () {
        // this.lookUpUIElementById.teamRecognized.isRequired = ((this.domain.getApqType() && this.domain.getApqType().typeStyle === 'T') ? true : false);
    }

    loadUILayout() {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     this.domain.getApqType() ? this.domain.getApqType().type : null,
                "typeRev":      this.domain.getApqType() ? this.domain.getApqType().typeRev : null,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout(params).then(result => {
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
                this.assingViewDataSources(this.adminDrawerView, this.generalView);
                this.lookUpUIElementById = super.createAndLoadLookUpMap(this.getCombinedArrayOfAllSection());
                setTimeout(() =>{
                    $('#closureComment').attr('contenteditable', !this.lookUpUIElementById["closureComment"].isReadOnly);
                });
                if (this.isFromUIConfig) {
                    this.setScreenViewOnly();
                    this.uiConfigSetup();
                }
                this.drawAsterisks();
                this.updateViews();
            });
        });
    }

    /**Prepare for Nc Type setup. This function will be called only if user is coming from NC Type setup */
    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    /**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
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
        this.domain.setApqType(this.apqTypeDomain.currentSelectedRecord);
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

    dataModified () {
        // this.userAcceptedClientWarnings = false;
        // this.domain.setIsCaUpdating( true );
        // //Lock the record
        // if (this.domain.lockedSn != this.caRecord.casn) {
        //     super.lockCa(this.caRecord.casn);
        // }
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
                "id":                      "revisedBy",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "apqRecord",
                "bindValue":               "revisedBy",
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
                "id":                      "revisedDate",
                "elementType":             "input",
                "displayLabelID":          "DATE_REVISED",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "apqRecord",
                "bindValue":               "revisedDate",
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
                // "isReadOnly":              this.isViewOnlyUIConfig(),
                "isReadOnly":              false,
                "attachmentSettingsName":  "closureAttachSettings",
                "attachmentSaveEventName": "saveClosureAttachments",
                "dataSourceName":          "apqRecord",
                "bindValue":               "closureComment",
                "width":                   "col-md-12", //default is 'col-xs-12 col-sm-6 col-md-4'
                "ngChangeEventName":       "updateClosureComment",
                "zoomMemoEventName":       "openZoomMemoForm",
                // "disableResize":           this.isViewOnlyUIConfig(),
                "disableResize":           false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            }
        ];
        // if (this.isViewOnlyUIConfig()) {
        //     this.disableValidationIcons(this.adminDrawerView);
        //     this.disableValidationIcons(this.generalView);
        // }
    }
}

export default ApqClosureController;
