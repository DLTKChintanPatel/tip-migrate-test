// LINT_TAG 57418E85E799AFBFA42728E24DB8009BF0494FAC03D8972A3A0498F4BD56CCFA
'use strict';
import $log from 'hlog';
import AdvProductQualityController from '../advProductQuality.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';

class ApqClosureController extends AdvProductQualityController {
    constructor (apqClosureService, dataService, $state, advProductQualityDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('apqClosure', dataService, advProductQualityDomain, apqClosureService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.stateName = $state.current.name;
        this.apqClosureService = apqClosureService;
        this.caData = {};
        this.caType = {};
        this.caRecord = {};
        this.scope = {};
        this.caLineItem = {};
        this.isCaViewOnly = false;
        this.isFromUIConfig = false;
        this.defaultContacts = [];

        let self = this;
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
        this.bindDataToScreen();
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions () {
        let self = this;
        this.sortableOptionsAdminDrawer = {
            "connectWith": '#APQClosureParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.adminDrawerView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
                self.updateCaType(self);
            },
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                super.checkValidationType(this.adminDrawerView, this.receiving, this.updateCaType, this);
            }
        };
        this.sortableOptionsGeneralView = {
            "connectWith": '#APQClosureParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.generalView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
                self.updateCaType(self);
            }
        };
        this.sortableOptionsTeamRecognitionView = {
            "connectWith": '#APQClosureParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.teamRecognitionView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
                self.updateCaType(self);
            }
        };
        this.sortableOptionsTeamRecognitionView = {
            "disabled": true
        };
        //Disable drag and drop when accessType is 'N' or 'V'
        if ( !this.userData.isWebAdmin  || !this.isFromUIConfig ) {
            this.sortableOptionsAdminDrawer = {
                "disabled": true
            };
            this.sortableOptionsGeneralView = {
                "disabled": true
            };
        }
    }

    defaultUiFields () {
        this.adminDrawerView = [

        ];
        this.generalView = [
            {
                "id":                      "revisedBy",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "caLineItem",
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
                "dataSourceName":          "caLineItem",
                "bindValue":               "revisedDate",
                "width":                   "col-xs-6 col-sm-3 col-md-2",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "apqpDocComplete",
                "elementType":             "checkbox",
                "displayLabelID":          "APQP_DOCUMENT_COMPLETE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caLineItem",
                "bindValue":               "apqpDocComplete",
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
                "dataSourceName":          "caLineItem",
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
        this.teamRecognitionView = [];
        // if (this.isViewOnlyUIConfig()) {
        //     this.disableValidationIcons(this.adminDrawerView);
        //     this.disableValidationIcons(this.generalView);
        //     this.disableValidationIcons(this.teamRecognitionView);
        // }
    }

    drilldownRevisedBy () {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown( this.caLineItem.revisedBy, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
        }, 0);
    }

    drilldownTeamRecognizedBy () {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown( this.caLineItem.revisedBy, this.vari[0].RECOGNITION_PERFORMED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
        }, 0);
    }

    initAttachmentBars () {
        // let isViewOnly = this.isViewOnlyUIConfig();
        let isViewOnly = false;
        this.closureAttachSettings = {
            "isViewOnly":          isViewOnly,
            "moduleType":          "CA",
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

    assingViewDataSources ( adminDrawerView, generalView, teamRecognitionView ) {
        this.assignUILayoutDataSources( adminDrawerView );
        this.assignUILayoutDataSources( generalView );
        this.assignUILayoutDataSources( teamRecognitionView );
    }

    /** bindDataToScreen binds the CADiscrepancy information to the UI: Fields, grids and the CADiscrepancy Objective attachment bar. */
    bindDataToScreen () {
        this.loadUILayout();
    }

    /**This function will update the properties in UI layout based on setup*/
    showHideFieldsBasedOnCaType () {
        if ( this.caType && this.caType.typeStyle === 'T' ) {
            this.lookUpUIElementById.teamRecognized.isVisible = true;
            this.lookUpUIElementById.dateTeamRecognized.isVisible = true;
            this.lookUpUIElementById.teamRecognizedBy.isVisible = true;
        } else {
            this.lookUpUIElementById.teamRecognized.isVisible = false;
            this.lookUpUIElementById.dateTeamRecognized.isVisible = false;
            this.lookUpUIElementById.teamRecognizedBy.isVisible = false;
        }
    }

    updateViews () {
        $log.info( 'updateViews' );
        this.caLineItemOrig = jQuery.extend( true, {}, this.caLineItem );
        // this.loadCustomElementsData(this.caLineItem.caLetter);
        this.closureAttachSettings.attachmentGrp = this.caLineItem.attachmentGrp;
        this.loadMemoTextForLetter();
        this.assingViewDataSources( this.adminDrawerView, this.generalView, this.teamRecognitionView );
    }

    updateMemosTextForLetter () {
        if ( this.caLineItem.isTextRevised == 'T' ) {
            this.domain.setMemoText( this.caLineItem.closureMtsn, this.caLineItem.closureComment );
        }
    }

    loadMemoTextForLetter () {
        let closureMemoReqDto = {
            "moduleType":   "CA",
            "rStatus":      "A",
            "mtsn":         this.caLineItem.closureMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( closureMemoReqDto.mtsn != null && closureMemoReqDto.mtsn != 0 ) {
            let closeMemoText = this.domain.getMemoText( closureMemoReqDto.mtsn );

            if ( closeMemoText != null ) {
                this.caLineItem.closureComment = closeMemoText;
            } else {
                this.apqClosureService.getMemoText( closureMemoReqDto )
                    .then( data => {
                        this.caLineItem.closureComment = data.text;
                        // this.domain.setMemoText( closureMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.caLineItem.closureComment = '';
        }
    }

    saveClosureAttachments ( attachmentGrp ) {
        this.caLineItem.attachmentGrp = attachmentGrp;
        this.caLineItem.isAttachmentRevised = 'T';
        this.dataModified();
    }

    setResetTeamRecognition () {
        let today = new Date();
        this.caLineItem.teamRecognized === 'T' ? this.caLineItem.dateTeamRecognized = this.dateToFrmtDate( today ) : this.caLineItem.dateTeamRecognized = null;
        this.caLineItem.teamRecognized === 'T' ? this.caLineItem.teamRecognizedBy = this.userData.loginId : this.caLineItem.teamRecognizedBy = null;
        this.dataModified();
    }

    updateClosureComment () {
        this.caLineItem.isTextRevised = 'T';
        this.dataModified();
    }

    getIsStatusViewOnly () {
        return this.isCaViewOnly || super.objectIsEmpty( this.caRecord );
    }

    setScreenViewOnly () {
        this.setIsStatusViewOnly( true );
        this.closureAttachSettings.isViewOnly = true;
        setTimeout(() =>{
            $('#closureComment').attr('contenteditable', false);
            if (this.customDataDivArray) {
                this.customDataDivArray.map(e =>{
                    $("#" + e).attr('contenteditable', false);
                });
            }
        });
        let combinedArrayOfAllSection = [ this.adminDrawerView, this.generalView, this.teamRecognitionView ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
    }

    setIsStatusViewOnly ( disabled ) {
        this.isCaViewOnly = disabled;
        if (this.caRecord && this.caRecord.caStatus != "WCL" || this.domain.getCaPwadmin().allowProcWcl != "T") {
            disabled = true;
        }
        this.domain.setProcessEnabled( !disabled );
    }

    applyMenuItemAccess () {
        this.domain.userHasEditAccess = false;
        if ( this.isFromUIConfig == false ) {
            if ( super.getUserCanViewPage( this, this.userData.menuAccessMap.CAtsClosure336 ) ) {
                if ( super.getUserHasEditAccess( this, this.userData.menuAccessMap.CAtsClosure336 ) ) {
                    this.setIsStatusViewOnly( false );
                    this.domain.userHasEditAccess = true;
                } else {
                    this.setScreenViewOnly();
                }
            } else {
                this.setScreenViewOnly();
                this.warningMessage = this.vari[0].NOT_AUTHORIZED_CA_CLS;
                this.$state.go( 'error', { "data": this.warningMessage } );
            }
        }
    }

    /**Draw red asterisk after field label */
    drawAsterisks () {
        this.lookUpUIElementById.teamRecognized.isRequired = ((this.caType && this.caType.typeStyle === 'T') ? true : false);
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout() {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     this.caType ? this.caType.type : null,
                "typeRev":      this.caType ? this.caType.typeRev : null,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && angular.isString(result.layoutObject)) {
                    let uiLayoutObj = angular.fromJson(result.layoutObject);
                    if (uiLayoutObj) {
                        $log.info("Loading custom layout from server");
                        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.generalView, uiLayoutObj.teamRecognitionView, uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements = super.createAndLoadLookUpMap([ this.generalView, this.teamRecognitionView, this.adminDrawerView ]);
                        if (uiLayoutObj.generalView) {
                            this.generalView = this.mergeUiLayout(uiLayoutObj.generalView, this.generalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.teamRecognitionView) {
                            this.teamRecognitionView = this.mergeUiLayout(uiLayoutObj.teamRecognitionView, this.teamRecognitionView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements);
                        }
                    }
                } else {
                    let caTypeLocal = this.caType && this.caType.type ? this.caType.type : "";
                    $log.info("using default UI Layout for screen:" + params.screenName + " type:" + caTypeLocal);
                    if (result && result.message) {
                        $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }
                this.assingViewDataSources(this.generalView, this.teamRecognitionView, this.adminDrawerView);
                let combinedArrayOfAllSection = [ this.generalView, this.teamRecognitionView, this.adminDrawerView ];
                this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                setTimeout(() =>{
                    $('#closureComment').attr('contenteditable', !this.lookUpUIElementById["closureComment"].isReadOnly);
                });
                if (this.isFromUIConfig) {
                    this.setIsStatusViewOnly(true);
                    this.uiConfigSetup(); //Only for CaType maintenance
                } else if (this.caRecord) {
                    if (((this.caRecord.caStatus && this.caRecord.caStatus != 'WCL')
                        || !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.caRecord.caWhoResp, this.enums.MODULE_NAME.CA))
                        || this.caData.recordAlreadyLocked) {
                        this.setScreenViewOnly();
                    }
                }
                this.showHideFieldsBasedOnCaType();
                this.drawAsterisks();
                this.updateViews();
                // this.applyMenuItemAccess();
            });
        });
    }

    /**Prepare for Nc Type setup. This function will be called only if user is coming from NC Type setup */
    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    /**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
    updateCaType(scope) {
        let self = scope;
        self.updateCustomElementsValidations(self);
        self.caTypeDomain.recordEdited = true;
        self.caTypeDomain.saveDataDisable = false;
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        // let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.partView, this.NCDrawerView];
        // super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the ncType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        // let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.partView, this.NCDrawerView];
        // super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateCaType);
    }

    /** Save UI layout configuration into the database */
    saveConfiguration () {
        this.domain.setCaType(this.caTypeDomain.currentSelectedRecord);
        this.caType = this.domain.getCaType();
        this.updateRecordsToElementsRelation();
        let generalView = this.getViewWithoutDataSources(this.generalView);
        let teamRecognitionView = this.getViewWithoutDataSources(this.teamRecognitionView);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);

        let uiLayout = { "generalView": generalView, "teamRecognitionView": teamRecognitionView, "adminDrawerView": adminDrawerView };
        let uiLayoutString = angular.toJson(uiLayout); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     this.caType.type,
            "typeRev":      this.caType.typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
                angular.element('#warningMessCaClo').modal('show');
            }
        });
    }

    dataModified () {
        this.userAcceptedClientWarnings = false;
        this.domain.setIsCaUpdating( true );
        //Lock the record
        if (this.domain.lockedSn != this.caRecord.casn) {
            super.lockCa(this.caRecord.casn);
        }
    }

    openZoomMemoForm ( element ) {
        this.zoomElement = element;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    displayErrorMessage ( message ) {
        this.warningMessage = message;
        angular.element( '#warningMessCaClo' ).modal( 'show' );
    }
}

export default ApqClosureController;
