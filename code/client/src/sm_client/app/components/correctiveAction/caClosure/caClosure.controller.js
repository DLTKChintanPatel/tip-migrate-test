// LINT_TAG 73612064FDF262E2A9246A1174FBF77430B372D5BFB70CB05AC6F43AA1911AC7
'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
// import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';

class CaClosureController extends CorrectiveActionController {
    constructor ( caClosureService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $location, $timeout, caTypeDomain ) {
        super( 'caClosure', dataService, correctiveactiondomain, caClosureService, $state, $stateParams, $q, $scope, $timeout, $location );

        this.stateName = $state.current.name;
        this.caClosureService = caClosureService;
        this.lookUp = {};
        this.caData = this.domain.getCaData();
        this.caType = this.caData.caTypes ? this.caData.caTypes : this.domain.getCaType();
        this.caPwadmin = this.domain.getCaPwadmin();
        this.caRecord = this.caData.caResults;
        this.scope = {};
        this.caLineItem = {};
        this.scope.currentNumber = 0;
        this.scope.letterHighest = 'A';
        this.isCaViewOnly = false;
        this.isFromCaUIConfig = false;

        this.defaultContacts = [];

        if (this.$state.current.name.includes('catypeuiconfig')) {
            this.isFromCaUIConfig = true;
            this.domain.clear();
            this.caTypeDomain = caTypeDomain;
            this.domain.setCaType(this.caTypeDomain.currentSelectedRecord);
            this.caType = this.domain.getCaType();
            
            $scope.$on('CA_TYPE_RECORD_CHANGED', () => {
                this.$state.go( this.stateName, {}, { "reload": this.stateName } );
            });
        }

         if ( this.userData.restrictSupplier ) {
            this.getDefaultContacts();
        }
        this.parentScope = $scope.$parent.$parent.vm;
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

        $scope.$on( 'CA_RECORD_CHANGED', function () {
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
            self.activate();
        } );
        $scope.$on( 'CA_RECORD_SAVE', function () {
            self.saveData();
        } );
        $scope.$on( 'CA_RECORD_PROCESS', function () {
            self.process();
        } );

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("CAClosureParentId",displayAdminPane);

        this.activate();
    }

    activate () {
        super.activate();
        this.initAttachmentBars();
        this.initUISortingOptions();
        this.bindDataToScreen();
        if ( this.caRecord && this.caRecord.casn > 0 ) {
            super.lockCa( this.caRecord.casn );
        }
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions () {
        this.sortableOptionsAdminDrawer = {
            "connectWith": '#CAClosureParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.adminDrawerView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };
        this.sortableOptionsGeneralView = {
            "connectWith": '#CAClosureParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.generalView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };
        this.sortableOptionsTeamRecognitionView = {
            "connectWith": '#CAClosureParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.teamRecognitionView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };
        this.sortableOptionsTeamRecognitionView = {
            "disabled": true
        };
        //Disable drag and drop when accessType is 'N' or 'V'
        if ( this.userData.isWebAdmin == false ) {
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
                "id":             "caLetter",
                "elementType":    "input",
                "displayLabelID": "LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "caLineItem",
                "bindValue":      "caLetter",
                "width":          "col-xs-6 col-sm-3 col-md-2",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":             "letterHighest",
                "elementType":    "input",
                "displayLabelID": "HIGHEST_LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "scope",
                "bindValue":      "letterHighest",
                "width":          "col-xs-6 col-sm-3 col-md-2",
                "cssClass":       "uppercase",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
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
                "id":             "revisedDate",
                "elementType":    "input",
                "displayLabelID": "DATE_REVISED",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "caLineItem",
                "bindValue":      "revisedDate",
                "width":          "col-xs-6 col-sm-3 col-md-2",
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
                "isReadOnly":              false,
                "attachmentSettingsName":  "closureAttachSettings",
                "attachmentSaveEventName": "saveClosureAttachments",
                "dataSourceName":          "caLineItem",
                "bindValue":               "closureComment",
                "width":                   "col-md-12", //default is 'col-xs-12 col-sm-6 col-md-4'
                "ngChangeEventName":       "updateClosureComment",
                "zoomMemoEventName":       "openZoomMemoForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            }
        ];
        this.teamRecognitionView = [
            {
                "id":                "teamRecognized",
                "elementType":       "checkbox",
                "displayLabelID":    "TEAM_RECOGNIZED",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "caLineItem",
                "bindValue":         "teamRecognized",
                "ngChangeEventName": "setResetTeamRecognition",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":             "dateTeamRecognized",
                "elementType":    "input",
                "displayLabelID": "DATE_RECOGNITION_COMPLETE",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "caLineItem",
                "bindValue":      "dateTeamRecognized",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "teamRecognizedBy",
                "elementType":             "input",
                "displayLabelID":          "RECOGNITION_PERFORMED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "caLineItem",
                "bindValue":               "teamRecognizedBy",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownTeamRecognizedBy",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            }
        ];
    }

    drilldownRevisedBy () {
        this.viewInfoDrilldown( this.caLineItem.revisedBy, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

    drilldownTeamRecognizedBy () {
        this.viewInfoDrilldown( this.caLineItem.revisedBy, this.vari[0].RECOGNITION_PERFORMED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

    initAttachmentBars () {
        this.closureAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "CA",
            "canInsertAttachment": true,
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

    /** bindDataToScreen binds the CAClosure information to the UI: Fields, grids and the CAClosure Objective attachment bar. */
    bindDataToScreen () {
        this.loadUILayout();
    }

    /** bindDataToScreen binds the CADiscrepancy information to the UI: Fields, grids and the CADiscrepancy Objective attachment bar. */
    bindDataToScreen () {
        this.caData = this.domain.getCaData();
        this.caLineItem = this.getCALine( this.caData.caClosure, 'A' );
        if ( !this.objectIsEmpty( this.caLineItem ) ) {
            this.scope.currentNumber = 0;
            this.scope.letterHighest = this.getHighestCALine( this.caData.caClosure ).caLetter;
            this.caLineItemOrig = jQuery.extend( true, {}, this.caLineItem );
        }
        this.loadUILayout();
    }

    /**This function will update the properties in UI layout based on setup*/
    showHideFieldsBasedOnCaType () {
        if ( this.caType.typeStyle === 'T' ) {
            this.lookUpUIElementById.teamRecognized.isVisible = true;
            this.lookUpUIElementById.dateTeamRecognized.isVisible = true;
            this.lookUpUIElementById.teamRecognizedBy.isVisible = true;
        } else {
            this.lookUpUIElementById.teamRecognized.isVisible = false;
            this.lookUpUIElementById.dateTeamRecognized.isVisible = false;
            this.lookUpUIElementById.teamRecognizedBy.isVisible = false;
        }
    }

    saveData ( cleanup ) {
        let caClosureList = angular.copy( this.caData.caClosure );
        for ( var i = 0; i < caClosureList.length; i++ ) {
            caClosureList[i].revisedDate = this.dateToFrmtDate( caClosureList[i].revisedDate );
        }
        let params = {
            "calineClsList": caClosureList,
            "casn":          this.caRecord.casn,
            "businessUnit":  this.userData.businessUnit,
            "loginId":       this.userData.loginId
        };

        this.domain.clearMemoText();

        if ( cleanup ) {
            super.saveAndCleanup( params, cleanup );
        } else {
            return this.caClosureService.saveCaClosure( params )
                .then( data => {
                    $log.info( 'Received: ', data );
                    let message = data.message;
                    if ( message ) {
                        if ( message.indexOf( "exception" ) >= 0 ) {
                            this.warningMessage = message;
                        } else {
                            this.warningMessage = this.vari[0][message];
                        }
                        angular.element( '#warningMess' ).modal( 'show' );
                    } else {
                        this.caData.caClosure = data.calineClsList;
                    }
                } );
        }
    }

    clickPrevious () {
        $log.info( 'clickPrevious' );
        if ( this.scope.currentNumber <= 0 ) {
            return;
        }
        let self = this;
        this.saveData().then( () => {
            self.scope.currentNumber--;
            self.caLineItem = self.getCALine( self.caData.caClosure, self.getLetterFromNumber( self.scope.currentNumber ) );
            self.updateViews();
        } );
    }

    clickNext () {
        $log.info( 'clickNext' );
        if ( this.scope.currentNumber < 0 || this.scope.currentNumber >= 701 || this.scope.currentNumber >= this.getNumberFromLetter( this.scope.letterHighest ) ) {
            return;
        }
        let self = this;
        this.saveData().then( () => {
            self.scope.currentNumber++;
            self.caLineItem = self.getCALine( self.caData.caClosure, self.getLetterFromNumber( self.scope.currentNumber ) );
            self.updateViews();
        } );
    }

    clickFirst () {
        $log.info( 'clickFirst' );
        if ( this.scope.currentNumber <= 0 ) {
            return;
        }
        let self = this;
        this.saveData().then( () => {
            self.scope.currentNumber = 0;
            self.caLineItem = self.getCALine( self.caData.caClosure, self.getLetterFromNumber( self.scope.currentNumber ) );
            self.updateViews();
        } );
    }

    clickLast () {
        $log.info( 'clickLast' );
        if ( this.scope.currentNumber < 0 || this.scope.currentNumber == 701 || this.scope.currentNumber == this.getNumberFromLetter( this.scope.letterHighest ) ) {
            return;
        }
        let self = this;
        this.saveData().then( () => {
            self.scope.currentNumber = self.getNumberFromLetter( self.scope.letterHighest );
            self.caLineItem = self.getCALine( self.caData.caClosure, self.scope.letterHighest );
            self.updateViews();
        } );
    }

    clickCancel () {
        $log.info( 'clickCancel' );
        this.caLineItem = this.caData.caClosure[this.scope.currentNumber] = jQuery.extend( true, {}, this.caLineItemOrig );
        this.updateViews();
    }

    objectIsEmpty ( obj ) {
        return Object.keys( obj ).length <= 0;
    }

    updateViews () {
        $log.info( 'updateViews' );
        this.caLineItemOrig = jQuery.extend( true, {}, this.caLineItem );
        this.closureAttachSettings.attachmentGrp = this.caLineItem.attachmentGrp;
        this.resetMemoTextFlags();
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
                this.caLineItem.descriptionText = closeMemoText;
            } else {
                this.caClosureService.getMemoText( closureMemoReqDto )
                    .then( data => {
                        this.caLineItem.closureComment = data.text;
                        this.domain.setMemoText( closureMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.caLineItem.closureComment = '';
        }
    }

    saveClosureAttachments ( attachmentGrp ) {
        this.caLineItem.attachmentGrp = attachmentGrp;
        this.caLineItem.isAttachmentRevised = 'T';
    }

    setResetTeamRecognition () {
        let today = new Date();
        this.caLineItem.teamRecognized === 'T' ? this.caLineItem.dateTeamRecognized = this.dateToFrmtDate( today ) : this.caLineItem.dateTeamRecognized = null;
        this.caLineItem.teamRecognized === 'T' ? this.caLineItem.teamRecognizedBy = this.userData.loginId : this.caLineItem.teamRecognizedBy = null;
    }

    updateClosureComment () {
        this.caLineItem.isTextRevised = 'T';
    }

    resetMemoTextFlags () {
        if ( this.caData.caClosure ) {
            for ( let i = 0; i < this.caData.caClosure.length; i++ ) {
                this.caData.caClosure[i].isTextRevised = 'F';
                this.caData.caClosure[i].isAttachmentRevised = 'F';
            }
        }
    }

    setScreenViewOnly () {
        this.isCaViewOnly = true;
        this.closureAttachSettings.isViewOnly = true;
        let combinedArrayOfAllSection = [ this.adminDrawerView, this.generalView, this.teamRecognitionView ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
    }

    applyMenuItemAccess () {
        this.domain.userHasEditAccess = false;
        if ( this.isFromCaUIConfig == false ) {
            if ( super.getUserCanViewPage( this, this.userData.menuAccessMap.PStsClosure336, this.userData.menuAccessMap.CAtsClosure336 ) ) {
                if ( super.getUserHasEditAccess( this, this.userData.menuAccessMap.PStsClosure336, this.userData.menuAccessMap.CAtsClosure336 ) ) {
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

    process () {
        if ( this.validateCaLines() ) {
            let self = this;
            this.saveData().then( () =>{
                self.processToCLS();
            } );
        }
    }

    validateCaLines () {
        this.warningMessage = '';
        for ( let i = 0; i < this.caData.caClosure.length; i++ ) {
            if ( this.caData.caClosure[i].teamRecognized === 'F' && this.caType.typeStyle === 'T' ) {
                this.warningMessage = this.vari[0].CHECK_TEAM_RECOGNITION_WARN;
            }
        }
        if ( this.warningMessage ) {
            angular.element( '#warningMess' ).modal( 'show' );
            return false;
        }
        return true;
    }

    /**Draw red asterisk after field label */
    drawAsterisks () {
        this.lookUpUIElementById.teamRecognized.isRequired = this.caType.typeStyle === 'T' ? true : false;
    }

    processToCLS () {
        let params = {
            "nextState":    'CLS',
            "currentState": this.caRecord.caStatus,
            "casn":         this.caRecord.casn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId
        };
        this.processCa( params ).then( data => {
            let message = data.message;
            if ( message ) {
                if ( message.indexOf( "exception" ) >= 0 ) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message];
                }
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                this.caData.caResults = data.caRecord;
                this.caRecord = data.caRecord;
                super.setHeaderInfo( this.caData.caResults, this.parentScope );
            }
        } );
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout () {
        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     this.caType ? this.caType.type : null,
            "typeRev":      this.caType ? this.caType.typeRev : null,
            "businessUnit": this.userData.businessUnit
        };
        super.loadUILayout( params ).then( result =>{
            if ( result && angular.isString( result.layoutObject ) ) {
                this.defaultUiFields();
                let uiLayoutObj = angular.fromJson( result.layoutObject );
                if ( uiLayoutObj ) {
                    $log.info( "Loading custom layout from server" );
                    let allSavedElements = super.createAndLoadLookUpMap( [ uiLayoutObj.generalView, uiLayoutObj.teamRecognitionView, uiLayoutObj.adminDrawerView ] );
                    let allDefaultElements = super.createAndLoadLookUpMap( [ this.generalView, this.teamRecognitionView, this.adminDrawerView ] );
                    if ( uiLayoutObj.generalView ) {
                        this.generalView = this.mergeUiLayout( uiLayoutObj.generalView, this.generalView, allSavedElements, allDefaultElements );
                    }
                    if ( uiLayoutObj.teamRecognitionView ) {
                        this.teamRecognitionView = this.mergeUiLayout( uiLayoutObj.teamRecognitionView, this.teamRecognitionView, allSavedElements, allDefaultElements );
                    }
                    if ( uiLayoutObj.adminDrawerView ) {
                        this.adminDrawerView = this.mergeUiLayout( uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements );
                    }
                }
            } else {
                this.defaultUiFields();
                $log.info( "using default UI Layout for screen:" + params.screenName + " type:" + this.caType.type );
                if ( result && result.message ) {
                    $log.warn( "Error from server on uiLoad: ", result.message );
                }
            }
            this.assingViewDataSources( this.generalView, this.teamRecognitionView, this.adminDrawerView );
            let combinedArrayOfAllSection = [ this.generalView, this.teamRecognitionView, this.adminDrawerView ];
            this.lookUpUIElementById = super.createAndLoadLookUpMap( combinedArrayOfAllSection );
            if ( this.isFromCaUIConfig ) {
                // this.setScreenViewOnly();
                this.setIsStatusViewOnly( true );
                this.uiConfigSetup(); //Only for CaType maintenance
            } else if ( this.caRecord ) {
                if ( ( ( this.caRecord.caStatus && this.caRecord.caStatus !== 'WCL' ) || !this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, this.caRecord.caWhoResp, this.enums.MODULE_NAME.CA ) ) || this.caData.recordAlreadyLocked ) {
                    this.setScreenViewOnly();
                }
            }
            this.showHideFieldsBasedOnCaType();
            this.drawAsterisks();
            this.updateViews();
            this.applyMenuItemAccess();
        } );
    }

        /**Prepare for Nc Type setup. This function will be called only if user is coming from NC Type setup */
    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
    }

    /**When user click on validation icons for NcType setup, it doesn't update the actual value in NcType object. So we have to manualy update the NcType in domain object */
    updateCaType(scope) {
        let self = scope;
        // self.caType.binLocationValidate = self.lookUpUIElementById.binLocationCode.validationType;
        // self.caType.custNcNumberValidate = self.lookUpUIElementById.customerNcnumber.validationType;
        // self.caType.customerNumberValidate = self.lookUpUIElementById.customerNumber.validationType;
        // self.caType.lockCustomerNumber = self.lookUpUIElementById.customerNumber.isLocked ? "T" : "F";
        // self.caType.lockDueDate = self.lookUpUIElementById.dueDate.isLocked ? "T" : "F";
        // self.caType.validateFracasIdentifier = self.lookUpUIElementById.fracasIdentifier.validationType;
        // self.caType.mfgValidate = self.lookUpUIElementById.manufacturer.validationType;
        // self.caType.lockMfgFld = self.lookUpUIElementById.manufacturer.isLocked ? "T" : "F";
        // self.caType.manPartNumValidate = self.lookUpUIElementById.mfgPartNumber.validationType;
        // self.caType.mslLevelValidate = self.lookUpUIElementById.mslLevel.validationType;
        // self.caType.buyerValidate = self.lookUpUIElementById.ncBuyer.validationType;
        // self.caType.lockBuyerFld = self.lookUpUIElementById.ncBuyer.isLocked ? "T" : "F";
        // self.caType.contractValidate = self.lookUpUIElementById.ncContract.validationType;
        // self.caType.lockContractFld = self.lookUpUIElementById.ncContract.isLocked ? "T" : "F";
        // self.caType.lockDateCreFld = self.lookUpUIElementById.ncDateCreat.isLocked ? "T" : "F";
        // self.caType.drawingNumValidate = self.lookUpUIElementById.ncDrawNum.validationType;
        // self.caType.forceDrawingNum = self.lookUpUIElementById.ncDrawNum.forceRequired ? "T" : "F";
        // self.caType.drawingRevValidate = self.lookUpUIElementById.ncDrawRev.validationType;
        // self.caType.forceDrawingRev = self.lookUpUIElementById.ncDrawRev.forceRequired ? "T" : "F";
        // self.caType.enditemSnValidate = self.lookUpUIElementById.ncEndItemSn.validationType;
        // self.caType.factryCdValidate = self.lookUpUIElementById.ncFactoryCode.validationType;
        // self.caType.locationValidate = self.lookUpUIElementById.ncLocation.validationType;
        // self.caType.lockLocationFld = self.lookUpUIElementById.ncLocation.isLocked ? "T" : "F";
        // self.caType.lockNcLotQty = self.lookUpUIElementById.ncLotQty.isLocked ? "T" : "F";
        // self.caType.partCriticalityValidate = self.lookUpUIElementById.ncPartCriticality.validationType;
        // self.caType.lockPartCriticality = self.lookUpUIElementById.ncPartCriticality.isLocked ? "T" : "F";
        // self.caType.priorityValidate = self.lookUpUIElementById.ncPriority.validationType;
        // self.caType.lockPriorityFld = self.lookUpUIElementById.ncPriority.isLocked ? "T" : "F";
        // self.caType.programValidate = self.lookUpUIElementById.ncProgramcode.validationType;
        // self.caType.lockProgramFld = self.lookUpUIElementById.ncProgramcode.isLocked ? "T" : "F";
        // self.caType.projectValidate = self.lookUpUIElementById.ncProject.validationType;
        // self.caType.lockProjectFld = self.lookUpUIElementById.ncProject.isLocked ? "T" : "F";
        // self.caType.forceInspectQty = self.lookUpUIElementById.ncQtyInsp.forceRequired ? "T" : "F";
        // self.caType.rNmbrValidate = self.lookUpUIElementById.ncRecNum.validationType;
        // self.caType.refDocValidate = self.lookUpUIElementById.ncReferenceDoc.validationType;
        // self.caType.forceReferenceDoc = self.lookUpUIElementById.ncReferenceDoc.forceRequired ? "T" : "F";
        // self.caType.forceNcSummary = self.lookUpUIElementById.ncSummary.forceRequired ? "T" : "F";
        // self.caType.snValidate = self.lookUpUIElementById.ncSupplier.validationType;
        // self.caType.lockSupplierFld = self.lookUpUIElementById.ncSupplier.isLocked ? "T" : "F";
        // self.caType.supplierPartValidate = self.lookUpUIElementById.ncSupPn.validationType;
        // self.caType.lockOperFld = self.lookUpUIElementById.operationCode.isLocked ? "T" : "F";
        // self.caType.operValidate = self.lookUpUIElementById.operationCode.validationType;
        // self.caType.partFamilyValidate = self.lookUpUIElementById.partFamily.validationType;
        // self.caType.plannerValidate = self.lookUpUIElementById.planner.validationType;
        // self.caType.lockPlannerFld = self.lookUpUIElementById.planner.isLocked ? "T" : "F";
        // self.caType.processValidate = self.lookUpUIElementById.processCode.validationType;
        // self.caType.lockProcessFld = self.lookUpUIElementById.processCode.isLocked ? "T" : "F";
        // self.caType.productGroupValidate = self.lookUpUIElementById.productGroup.validationType;
        // self.caType.productSubGroupValidate = self.lookUpUIElementById.productSubgroup.validationType;
        // self.caType.salesOrdLineNumValidate = self.lookUpUIElementById.salesOrderLineNumber.validationType;
        // self.caType.salesOrdNumValidate = self.lookUpUIElementById.salesOrderNumber.validationType;
        // self.caType.stepOrderValidate = self.lookUpUIElementById.stepOrder.validationType;
        // self.caType.requireStepOrder = self.lookUpUIElementById.stepOrder.forceRequired ? "T" : "F";
        // self.caType.stepOrderSubValidate = self.lookUpUIElementById.stepOrderSub.validationType;
        // self.caType.requireStepOrderSub = self.lookUpUIElementById.stepOrderSub.forceRequired ? "T" : "F";
        // self.caType.unitOfMeasureValidate = self.lookUpUIElementById.unitOfMeasure.validationType;
        // self.caType.wcValidate = self.lookUpUIElementById.workCenter.validationType;
        // self.caType.lockWorkCntrFld = self.lookUpUIElementById.workCenter.isLocked ? "T" : "F";
        // self.caType.workSupervisorValidate = self.lookUpUIElementById.workSupervisor.validationType;
        // self.caType.lockWorkSupervisorFld = self.lookUpUIElementById.workSupervisor.isLocked ? "T" : "F";
        // self.caType.woValidate = self.lookUpUIElementById.workOrder.validationType;
        // self.caType.lockSiteCode = self.lookUpUIElementById.siteCode.isLocked ? "T" : "F";
        // self.caType.failureChainValidate = self.lookUpUIElementById.ncFailChain.validationType;
        // self.caType.poNumberValidate = self.lookUpUIElementById.ncPo.validationType;
        // self.caType.lockPoFld = self.lookUpUIElementById.ncPo.isLocked ? "T" : "F";
        // self.caType.lockPoLineFld = self.lookUpUIElementById.ncLn.isLocked ? "T" : "F";
        // self.caType.pnValidate = self.lookUpUIElementById.ncPn.validationType;
        // self.caType.lockPnFldGen = self.lookUpUIElementById.ncPn.isLocked ? "T" : "F";
        // self.caType.forcePartRevision = self.lookUpUIElementById.ncPnRev.forceRequired ? "T" : "F";
        // self.caType.gageValidate = self.lookUpUIElementById.ncToolNum.validationType;
        // self.caType.lockGageCode = self.lookUpUIElementById.ncToolNum.isLocked ? "T" : "F";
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
        this.saveCaType().then(success => {
            if (success) {
                // this.updateRecordsToElementsRelation();
                let generalView = this.getViewWithoutDataSources(this.generalView);
                let teamRecognitionView = this.getViewWithoutDataSources(this.teamRecognitionView);
                let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);

                let uiLayout = { "generalView": generalView, "teamRecognitionView": teamRecognitionView, "adminDrawerView": adminDrawerView };
                let uiLayoutString = angular.toJson(uiLayout); //Angular toJson strips out any $$ properties.

                let params = {
                    "loginId": this.userData.loginId,
                    "screenName": this.name,
                    "typeCode": this.caType.type,
                    "typeRev": this.caType.typeRev,
                    "businessUnit": this.userData.businessUnit,
                    "layoutObject": uiLayoutString
                };
                $log.info("UI Layout save obj:", params);
                super.saveUILayout(params).then(result => {
                    if (result.message) {
                        this.warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
                        angular.element('#warningMess').modal('show');
                    }
                });
            }
        });
    }

    getDefaultContacts () {
        if ( this.caRecord ) {
            let params = {
                "supplier":     this.caRecord.caSupplier,
                "siteCode":     this.caRecord.siteCode,
                "businessUnit": this.caRecord.businessUnit
            };
            this.dataService.getSupplierDefaultContacts( params ).then( data =>{
                if ( data.data.message ) {
                    this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP;
                    angular.element( '#warningMess' ).modal( 'show' );
                } else {
                    if ( data.data.contactList.length > 0 ) {
                        this.defaultContacts[0] = data.data.contactList[0];
                        if ( data.data.contactList[1] ) {
                            this.defaultContacts[1] = data.data.contactList[1];
                        }
                    }
                }
            } );
        }
    }

    // ToDo: all this needs to be moved to correctiveAction html & js
    // reassignCaPrompt () {
    //     if ( !this.isNullOrEmpty( this.caRecord.casn ) && this.caRecord.casn != 0 ) {
    //         if ( this.userData.restrictSupplier && this.defaultContacts.length == 0 ) {
    //             this.warningMessage = this.vari[0].NO_CONTACT_FOR_REASSIGN;
    //             angular.element( '#warningMess' ).modal( 'show' );
    //         } else {
    //             angular.element( '#reassignModel' ).modal( 'show' );
    //             openReassignModal( this.caType, this, "CA" );
    //         }
    //     } else {
    //         this.warningMessage = this.vari[0].SAVE_CA_FIRST;
    //         angular.element( '#warningMess' ).modal( 'show' );
    //     }
    // }

    // reassignCa ( newWhoResp ) {
    //     if ( !this.isNullOrEmpty( this.caRecord.casn ) && this.caRecord.casn != 0 ) {
    //         let params = {
    //             "businessUnit":      this.userData.businessUnit,
    //             "supplierNumber":    this.caRecord.caSupplier,
    //             "casn":              this.caRecord.casn,
    //             "reassignComntText": this.reassignComntText ? this.reassignComntText : null,
    //             "newCaWhoResp":      newWhoResp,
    //             "isSupplier":        this.userData.restrictSupplier ? true : false
    //         };
    //         this.dataService.reassignCa( params ).then( data =>{
    //             if ( data.data.message ) {
    //                 this.warningMessage = data.data.message;
    //                 angular.element( '#warningMess' ).modal( 'show' );
    //             } else {
    //                 this.updateCaRecordFieldAfterReassign( data.data.caRecord );
    //                 this.warningMessage = this.vari[0].CA_REASSIGNED_TO + " " + data.data.caRecord.caWhoResp;
    //                 angular.element( '#warningMess' ).modal( 'show' );
    //             }
    //         } );
    //     } else {
    //         this.warningMessage = this.vari[0].SAVE_CA_FIRST;
    //         angular.element( '#warningMess' ).modal( 'show' );
    //     }
    // }

    // updateCaRecordFieldAfterReassign ( caRecord ) {
    //     this.caRecord.whoModified = caRecord.whoModified;
    //     this.caRecord.dateModified = caRecord.dateModified;
    //     this.caRecord.revision = caRecord.revision;
    //     this.caRecord.nextEscDate = caRecord.nextEscDate;
    //     this.caRecord.lastEscLoginId = caRecord.lastEscLoginId;
    //     this.caRecord.caWhoResp = caRecord.caWhoResp;
    //     this.caRecord.correctPk = caRecord.correctPk;
    //     super.setHeaderInfo( this.caRecord, this.parentScope );
    // }

    cleanup ( eventType ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                // this.saveData();
                if ( ( !super.getGoingToState().includes( "app.correctiveaction" ) || super.getGoingToState().includes( "app.correctiveaction.calist" ) ) && this.caRecord && this.caRecord.casn > 0 ) {
                    super.unlockCa( this.caRecord.casn );
                } else {
                    this.updateMemosTextForLetter();
                }
                doLogout = false;
                break;
            case "tip:download":
                if ( this.closureAttachSettings.viewingDoc ) {
                    this.closureAttachSettings.viewingDoc = false;
                    doLogout = false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup();
                if ( this.caRecord && this.caRecord.casn > 0 ) {
                    this.saveData( true );
                    super.unlockCa( this.caRecord.casn );
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    openZoomMemoForm ( element ) {
        this.zoomElement = element;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }
}

export default CaClosureController;
