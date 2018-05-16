// LINT_TAG 203394283337F2E40F898D55398994FAA82D13CBB74D442B1DCE569AD795F61F
'use strict';
import $log from 'hlog';
import NonconformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance } from '../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
// import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';

class ncCauseCorrectiveActionController extends NonconformanceController {
    constructor ( ncCauseCorrectiveActionService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'ncCauseCorrectiveAction', dataService, nonconformancedomain, ncCauseCorrectiveActionService, $state, $stateParams, $q, $scope, $timeout, $location );
        this.stateName = $state.current.name;
        this.name = 'ncCauseCorrectiveAction';
        this.siState = this.domain.getSiStateData();
        this.processClick = false;
        this.ncCaCoService = ncCauseCorrectiveActionService;
        this.lookUp = {};
        this.parentScope = $scope.$parent.$parent.vm;
        this.loginIdContainer = 'loginIdContainer';
        this.location = $location;
        this.scope = {};
        this.ncLineItem = {};
        this.scope.currentNumber = 0;
        this.scope.letterHighest = 'A';
        this.isFromNcUIConfig = false;
        this.defaultContacts = [];
        this.internalUser = ( this.userData.restrictSupplier == null ? true : false );
        this.setIsStatusViewOnly( false );
        this.loadData( this );

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "ncCauseCorrective tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );

        let self = this;
        $scope.$on( 'NC_RECORD_CHANGED', function ( event, arg ) {
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
            // self.activate();
        } );
        $scope.$on( 'NC_RECORD_SAVE', function ( event, arg ) {
            self.saveData();
        } );
        $scope.$on( 'NC_RECORD_PROCESS', function ( event, arg ) {
            self.process();
        } );
    }

    loadData ( self ) {
        // No need to check where it came from, ncList always loads current record
        self.dataLoading = true;
        this.ncData = this.domain.getNcData();
        this.ncRecord = this.ncData.ncRecord;
        this.ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject:this.domain.getNcType();
        this.ncPwAdmin = this.domain.getPwadmin();
        if ( this.userData.restrictSupplier ) {
            this.getDefaultContacts();
        }

        if ( ( self.ncRecord && self.ncRecord.ncsn ) || self.domain.getIsStateFromNcUIConfig() == true ) {
            self.activate();
        } else {
            self.warningMessage = self.vari[0].SAVE_IDENTIFICATION_FIRST;
            angular.element( '#warningMess' ).modal( 'show' );
        }
        setTimeout( function () {
            self.dataLoading = false;
        }, 250 );
    }

    activate () {
        super.activate();
        this.initAttachmentBars();
        this.initUISortingOptions();
        this.loadNcDomainData();
        this.updateViews();
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions () {
        this.sortableOptionsAdminDrawerView = {
            "connectWith":   '#NCCauseParentId .tipitem',
            'ui-floating': true,
            "stop":          ( e, ui ) => {
                var logEntry = this.adminDrawerView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };
        this.sortableOptionsGeneralView = {
            "connectWith":   '#NCCauseParentId .tipitem',
            'ui-floating': true,
            "stop":          ( e, ui ) => {
                var logEntry = this.generalView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };

        if ( this.userData.isWebAdmin == false ) {
            this.sortableOptionsAdminDrawerView = {
                "disabled": true
            };
            this.sortableOptionsGeneralView = {
                "disabled": true
            };
        }
    }

    initAttachmentBars () {
        this.causeAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.correctiveActionAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.causeAttachSettings );
        this.setupAttachBars( this.correctiveActionAttachSettings );
    }

    assignViewDataSources ( generalView, adminDrawerView ) {
        this.assignUILayoutDataSources( generalView );
        this.assignUILayoutDataSources( adminDrawerView );
    }

    dataModified () {
        if ( this.ncRecord.ncsn && !this.dataLoading ) {
            this.domain.isNcUpdating = true;
        }
    }

    defaultUiFields () {
        this.adminDrawerView = [];

        this.generalView = [
            {
                "id":             "ncLetter",
                "elementType":    "input",
                "displayLabelID": "LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName": "ncLineItem",
                "bindValue":      "ncLetter",
            },
            {
                "id":             "letterHighest",
                "elementType":    "input",
                "displayLabelID": "HIGHEST_LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName": "scope",
                "bindValue":      "letterHighest",
            },
            {
                "id":             "loginId",
                "elementType":    "input",
                "displayLabelID": "REVISED_BY",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName": "ncLineItem",
                "bindValue":      "loginid",
            },
            {
                "id":             "ndate",
                "elementType":    "input",
                "displayLabelID": "DATE_REVISED",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName": "ncLineItem",
                "bindValue":      "ndate",
            },
            {
                "id":                "caCode",
                "elementType":       "dropdownInputCombo",
                "displayLabelID":    "CAUSE_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "ncLineItem",
                "width":             'col-xs-6 col-sm-3 col-md-3',
                "dropdownselection": "causeCodeList",
                "bindValue":         "caCode",
                "inputBindValue":    "causeCodeDescription",
                "ngChangeEventName": "updateCauseCodeDescription",
                "drawRedBorder":     false
            },
            {
                "id":                "corrCode",
                "elementType":       "dropdownInputCombo",
                "displayLabelID":    "CORRECTIVE_ACTION",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "ncLineItem",
                "width":             'col-xs-6 col-sm-3 col-md-3',
                "dropdownselection": "correctCodeList",
                "bindValue":         "corrCode",
                "inputBindValue":    "correctCodeDescription",
                "ngChangeEventName": "updateCorrectCodeDescription",
                "drawRedBorder":     false
            },
            {
                "id":                "subtierSupplier",
                "elementType":       "dropdown",
                "displayLabelID":    "SUBTIER_SUPPLIER",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "ncLineItem",
                "bindValue":         "subtierSupplier",
                "width":             'col-xs-6 col-sm-3 col-md-3',
                "dropdownselection": "subtierSupplierList"
            },
            {
                "id":                      "causeDescription",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CAUSE_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-6 col-md-6',
                "dataSourceName":          "ncLineItem",
                "bindValue":               "causeDescription",
                "attachmentSettingsName":  "causeAttachSettings",
                "attachmentSaveEventName": "saveCauseAttachments",
                "ngChangeEventName":       "updateCauseDescription",
                "zoomMemoEventName":       "openZoomMemoForm"
            },
            {
                "id":                      "correctiveActionDescription",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CORRECTIVE_ACTION_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-6 col-md-6',
                "dataSourceName":          "ncLineItem",
                "bindValue":               "correctiveActionDescription",
                "attachmentSettingsName":  "correctiveActionAttachSettings",
                "attachmentSaveEventName": "saveCorrectiveActionAttachments",
                "ngChangeEventName":       "updateCorrectiveActionDescription",
                "zoomMemoEventName":       "openZoomMemoForm"
            },

        ];
    }

    loadNcDomainData () {
        this.bindDataToScreen();
        if ( this.ncRecord && this.ncRecord.ncsn > 0 ) {
            super.lockNc( this.ncRecord.ncsn );
        }
    }

    //  /** bindDataToScreen binds the CACause information to the UI: Fields, grids and the CACause Objective attachment bar. */
    bindDataToScreen () {
        this.ncDomainData = this.domain.getNcData();
        // this.caLineItem = this.caDomainData.calineCaCo[0];
        this.ncLineItem = this.getNCLine( this.ncDomainData.nclinesCaCo, 'A' );
        if ( !this.objectIsEmpty( this.ncLineItem ) ) {
            this.scope.currentNumber = 0;
            this.scope.letterHighest = this.getHighestNCLine( this.ncDomainData.nclinesCaCo ).ncLetter;
            this.ncLineItemOrig = jQuery.extend( true, {}, this.ncLineItem );
        }
        this.loadUILayout();
    }

    populateCodes () {
        this.ncLineItem.causeCodeList = [];
        if ( this.ncDomainData.ncCauseCodes ) {
            for ( let i = 0; i < this.ncDomainData.ncCauseCodes.length; i++ ) {
                this.ncLineItem.causeCodeList.push( this.ncDomainData.ncCauseCodes[i].causeCode );
            }
        }
        this.ncLineItem.correctCodeList = [];
        if ( this.ncDomainData.ncCaCodes ) {
            for ( let i = 0; i < this.ncDomainData.ncCaCodes.length; i++ ) {
                this.ncLineItem.correctCodeList.push( this.ncDomainData.ncCaCodes[i].correctCode );
            }
        }
        this.ncLineItem.subtierSupplierList = [];
        if ( this.ncDomainData.subtierSuppliers ) {
            this.ncLineItem.subtierSupplierList.push( "" );
            for ( let i = 0; i < this.ncDomainData.subtierSuppliers.length; i++ ) {
                this.ncLineItem.subtierSupplierList.push( this.ncDomainData.subtierSuppliers[i] );
            }
        }
    }

    updateCauseCodeDescription () {
        if ( this.ncDomainData.ncCauseCodes ) {
            for ( let i = 0; i < this.ncDomainData.ncCauseCodes.length; i++ ) {
                if ( this.ncLineItem.caCode == this.ncDomainData.ncCauseCodes[i].causeCode ) {
                    this.ncLineItem.causeCodeDescription = this.ncDomainData.ncCauseCodes[i].causeLongDesc;
                }
            }
            this.dataModified();
        }
    }

    updateCorrectCodeDescription () {
        if ( this.ncDomainData.ncCaCodes ) {
            for ( let i = 0; i < this.ncDomainData.ncCaCodes.length; i++ ) {
                if ( this.ncLineItem.corrCode == this.ncDomainData.ncCaCodes[i].correctCode ) {
                    this.ncLineItem.correctCodeDescription = this.ncDomainData.ncCaCodes[i].correctLongDesc;
                }
            }
            this.dataModified();
        }
    }

    saveData ( cleanup ) {
        let ncLineList = angular.copy( this.ncDomainData.nclinesCaCo );
        let params = {
            "ncLineCList":  ncLineList,
            "ncsn":         this.ncRecord.ncsn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId
        };

        this.domain.clearMemoText();

        if ( cleanup ) {
            super.saveAndCleanup( params, cleanup );
        } else {
            return this.ncCaCoService.saveCaCoForNc( params )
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
                        let self = this;
                        this.ncDomainData.nclinesCaCo = data.ncLineCList;
                        this.domain.isNcUpdating = false;
                        this.domain.isNcCreating = false;
                        self.dataLoading = true;
                        this.ncLineItem = this.getNCLine( this.ncDomainData.nclinesCaCo, this.getLetterFromNumber( this.scope.currentNumber ) );
                        this.updateViews();
                        this.resetMemoTextFlags();
                        if ( !this.processClick ) {
                            this.checkFromState();
                        }
                        setTimeout( function () {
                            self.dataLoading = false;
                        }, 250 );
                    }
                } );
        }
    }

    checkFromState () {
        if ( this.siState == "app.sourceinspection.sourcenccriteriaselect" ) {
            this.$state.go( 'app.sourceinspection.sourceresults' );
        } else if ( this.siState == "app.shopfloorexecution.sfetestinspect.sfetestinspectnccreate" ) {
            this.$state.go( 'app.shopfloorexecution.sfetestinspect.sfetestinspectcreate' );
        }
    }

    setActiveRecord ( index ) {
        // No need to hit the server if we can't edit the data
        if ( this.isStatusViewOnly ) {
            this.scope.currentNumber = index;
            this.ncLineItem = this.getNCLine( this.ncDomainData.nclinesCaCo, this.getLetterFromNumber( this.scope.currentNumber ) );
            this.updateViews();
        } else {
            this.saveData().then( data => {
                this.scope.currentNumber = index;
                this.ncLineItem = this.getNCLine( this.ncDomainData.nclinesCaCo, this.getLetterFromNumber( this.scope.currentNumber ) );
                this.updateViews();
            } );
        }
    }

    clickPrevious () {
        if ( this.scope.currentNumber <= 0 ) {
            return;
        }
        let index = this.scope.currentNumber - 1;
        this.setActiveRecord( index );
    }

    clickNext () {
        if ( this.scope.currentNumber < 0 || this.scope.currentNumber >= 701 || this.scope.currentNumber >= this.getNumberFromLetter( this.scope.letterHighest ) ) {
            return;
        }
        let index = this.scope.currentNumber + 1;
        this.setActiveRecord( index );
    }

    clickFirst () {
        if ( this.scope.currentNumber <= 0 ) {
            return;
        }
        this.setActiveRecord( 0 );
    }

    clickLast () {
        $log.info( 'clickLast' );
        if ( this.scope.currentNumber < 0 || this.scope.currentNumber == 701 || this.scope.currentNumber == this.getNumberFromLetter( this.scope.letterHighest ) ) {
            return;
        }
        let index = this.getNumberFromLetter( this.scope.letterHighest );
        this.setActiveRecord( index );
    }

    clickCancel () {
        $log.info( 'clickCancel' );
        this.ncLineItem = this.ncDomainData.nclinesCaCo[this.scope.currentNumber] = jQuery.extend( true, {}, this.ncLineItemOrig );
        this.updateViews();
    }

    updateViews () {
        $log.info( 'updateViews' );
        this.ncLineItemOrig = jQuery.extend( true, {}, this.ncLineItem );
        // this.formatDate();
        this.populateCodes();
        this.updateCauseCodeDescription();
        this.updateCorrectCodeDescription();
        this.causeAttachSettings.attachmentGrp = this.ncLineItem.attachGrpCause;
        this.correctiveActionAttachSettings.attachmentGrp = this.ncLineItem.attachGrpCa;
        this.resetMemoTextFlags();
        this.loadMemoTextForLetter();
        this.assignViewDataSources( this.generalView, this.adminDrawerView );
    }

    updateMemosTextForLetter () {
        if ( this.ncLineItem.isCauseTextRevised == 'T' ) {
            this.domain.setMemoText( this.ncLineItem.causeMtsn, this.ncLineItem.causeDescription );
        }

        if ( this.ncLineItem.isCaTextRevised == 'T' ) {
            this.domain.setMemoText( this.ncLineItem.correctMtsn, this.ncLineItem.correctiveActionDescription );
        }
    }

    loadMemoTextForLetter () {
        let causeMemoReqDto = {
            "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         this.ncLineItem.causeMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( causeMemoReqDto.mtsn != null && causeMemoReqDto.mtsn != 0 ) {
            let caMemoText = this.domain.getMemoText( causeMemoReqDto.mtsn );

            if ( caMemoText != null ) {
                this.ncLineItem.causeDescription = caMemoText;
            } else {
                this.ncCaCoService.getMemoText( causeMemoReqDto )
                    .then( data => {
                        this.ncLineItem.causeDescription = data.text;
                        this.domain.setMemoText( causeMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.ncLineItem.causeDescription = '';
        }

        let correctMemoReqDto = {
            "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         this.ncLineItem.correctMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( correctMemoReqDto.mtsn != null && correctMemoReqDto.mtsn != 0 ) {
            let coMemoText = this.domain.getMemoText( correctMemoReqDto.mtsn );

            if ( coMemoText != null ) {
                this.ncLineItem.correctiveActionDescription = coMemoText;
            } else {
                this.ncCaCoService.getMemoText( correctMemoReqDto )
                    .then( data => {
                        this.ncLineItem.correctiveActionDescription = data.text;
                        this.domain.setMemoText( correctMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.ncLineItem.correctiveActionDescription = '';
        }
    }

    saveCauseAttachments ( attachmentGrp ) {
        console.log( "saveCauseAttachments" );
        this.ncLineItem.attachGrpCause = attachmentGrp;
        this.ncLineItem.isCauseAttachmentRevised = 'T';
    }

    saveCorrectiveActionAttachments ( attachmentGrp ) {
        console.log( "saveCorrectiveActionAttachments" );
        this.ncLineItem.attachGrpCa = attachmentGrp;
        this.ncLineItem.isCaAttachmentRevised = 'T';
    }

    updateCauseDescription () {
        console.log( "updateCauseDescription" );
        this.ncLineItem.isCauseTextRevised = 'T';
        this.dataModified();
    }

    updateCorrectiveActionDescription () {
        console.log( "updateCorrectiveActionDescription" );
        this.ncLineItem.isCaTextRevised = 'T';
        this.dataModified();
    }

    resetMemoTextFlags () {
        console.log( "resetMemoTextFlags" );
        if ( this.ncDomainData.nclinesCaCo ) {
            for ( let i = 0; i < this.ncDomainData.nclinesCaCo.length; i++ ) {
                this.ncDomainData.nclinesCaCo[i].isCauseTextRevised = 'F';
                this.ncDomainData.nclinesCaCo[i].isCaTextRevised = 'F';
                this.ncDomainData.nclinesCaCo[i].isCauseAttachmentRevised = 'F';
                this.ncDomainData.nclinesCaCo[i].isCaAttachmentRevised = 'F';
            }
        }
    }

    setScreenViewOnly () {
        this.setIsStatusViewOnly( true );
        this.causeAttachSettings.isViewOnly = true;
        this.correctiveActionAttachSettings.isViewOnly = true;
        let combinedArrayOfAllSection = [ this.generalView, this.adminDrawerView ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
    }

    setIsStatusViewOnly ( disabled ) {
        this.isStatusViewOnly = disabled;
        this.domain.setProcessEnabled( !disabled );
    }

    getIsStatusViewOnly () {
        return this.isStatusViewOnly;
    }

    isNullOrEmpty ( field ) {
        if ( field == '' || field == null || field == 0 ) {
            return true;
        }
        return false;
    }

    process () {
        this.processClick = true;
        this.saveData().then( data => {
            if ( this.validateNcLinesCaCo() ) {
                this.processToNextNcStatus();
            }
        } );
    }

    doFocus () {
        if ( this.focusId ) { //set focus for validation.
            $( '#' + this.focusId ).focus();
            this.focusId = "";
        }
    }

    isRequired ( element, value, message ) {
        $log.info( "isValidField" );
        if ( this.lookUpUIElementById[element].isRequired && this.isNullOrEmpty( value ) ) {
            this.lookUpUIElementById[element].drawRedBorder = true;
            this.warningMessage = message + ": " + this.ncLineItem.ncLetter;
            this.focusId = element;
            angular.element( '#warningMess' ).modal( 'show' );
            this.checkViewUpdate();
            return true;
        } else {
            this.lookUpUIElementById[element].drawRedBorder = false;
            return false;
        }
    }

    checkViewUpdate () {
        if ( this.scope.currentNumber != this.origIdx ) {
            this.updateViews();
        }
    }

    validateNcLinesCaCo () {
        this.warningMessage = '';
        this.origIdx = this.scope.currentNumber;

        for ( let i = 0; i < this.ncDomainData.nclinesCaCo.length; i++ ) {
            if ( this.scope.currentNumber != i ) {
                this.scope.currentNumber = i;
                this.ncLineItem = this.getNCLine( this.ncDomainData.nclinesCaCo, this.getLetterFromNumber( this.scope.currentNumber ) );
            }

            if ( this.isRequired( "caCode", this.ncLineItem.caCode, this.vari[0].CAUSE_CODE_REQUIRED ) ) {
                return false;
            }
            if ( this.isRequired( "corrCode", this.ncLineItem.corrCode, this.vari[0].CORRECTIVE_ACTION_REQUIRED ) ) {
                return false;
            }
            if ( this.isRequired( "subtierSupplier", this.ncLineItem.subtierSupplier, this.vari[0].ENTER_SUBTIER_SUPPLIER_REQUIRED ) ) {
                return false;
            }
        }
        return true;
    }

    processToNextNcStatus () {
        let params = {
            "ncsn":                       this.ncRecord.ncsn,
            "businessUnit":               this.userData.businessUnit,
            "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.ncRecord.ncLocation,
            "isCreateApprovalGroup":      false,
            "loginId":                    this.userData.loginId
        };
        this.ncCaCoService.getNextStatusAssignTo( params ).then( data => {
            if ( data.message ) {
                this.warningMessage = data.message;
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                if ( data.approvalGroup && data.approvalGroup.length > 0 ) {
                    this.nextStatusAssignee = data.approvalGroup;
                    if ( this.nextStatusAssignee === this.nextStatusAssignee.toLowerCase() ) {
                        this.ncRecord.ncWhoResp = this.nextStatusAssignee;
                        this.processToNextStatus();
                    } else {
                        params = {
                            "businessUnit":  this.userData.businessUnit,
                            "approvalGroup": this.nextStatusAssignee
                        };
                        this.ncCaCoService.getApprovalData( params )
                            .then( result => {
                                if ( result.message ) {
                                    this.warningMessage = result.message;
                                    angular.element( '#warningMess' ).modal( 'show' );
                                } else {
                                    this.loginIdGridData = result.loginIdList;
                                    if ( this.loginIdGridData && this.loginIdGridData.length > 0 ) {
                                        this.loginIdGridConfig = this.getLoginIdGridConfig();
                                        angular.element( '#loginIdModal' ).modal( 'show' );
                                    } else {
                                        this.ncRecord.ncWhoResp = result.approvalGroup;
                                        this.processToNextStatus();
                                    }
                                }
                            } );
                    }
                } else {
                    this.processToNextStatus();
                }
            }
        } );
    }

    clickOkWarnModal () {
        angular.element( '#warningMess' ).modal( 'hide' );
        this.doFocus();
    }

    loginIdModalClickOk () {
        this.ncRecord.ncWhoResp = this.assignToTemp;
        angular.element( '#loginIdModal' ).modal( 'hide' );
        this.processToNextStatus();
    }

    loginIdModalClickCancel () {
        this.assignToTemp = null;
        angular.element( '#loginIdModal' ).modal( 'hide' );
    }

    processToNextStatus () {
        let params = {
            "ncsn":                       this.ncRecord.ncsn,
            "businessUnit":               this.userData.businessUnit,
            "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.ncRecord.ncLocation,
            "loginId":                    this.userData.loginId,
            "ncWhoResp":                  this.ncRecord.ncWhoResp
        };
        this.ncCaCoService.processToNextNcStatus( params )
            .then( data => {
                if ( data.message ) {
                    this.warningMessage = this.vari[0].COULD_NOT_MOVE_TO_NEXT_NC_STATUS;
                    angular.element( '#warningMess' ).modal( 'show' );
                } else {
                    if ( data.isCreateApprovalGroup ) {
                        this.isCreateApprovalGroup = data.isCreateApprovalGroup;
                        openPersonApprovalGroupModal( this, "NC_APPROVALS" );
                    } else {
                        let reqParams = {
                            "ncnumber":       data.ncRecord.ncnumber,
                            "loginId":        this.userData.loginId,
                            "businessUnit":   this.userData.businessUnit,
                            "ncsn":           data.ncRecord.ncsn,
                            "siteCode":       data.ncRecord.siteCode,
                            "supplierNumber": data.ncRecord.ncSupplier,
                            "securityGroups": this.userData.securityGroups
                        };
                        this.ncCaCoService.getNcRecord( reqParams )
                            .then( ncData => {
                                if ( ncData.message ) {

                                } else {
                                    this.domain.setNcData( ncData );
                                    this.ncRecord = ncData.ncRecord;
                                    super.setHeaderInfo( this.ncRecord, this.parentScope );
                                    // this.eraseRedBorders();
                                    // Based on NC status change the state
                                    this.changeState();
                                }
                            } );
                    }
                }
            } );
    }

    changeState () {
        if ( this.ncRecord.ncStatus == 'WPD' ) {
            // this.$state.go('app.nonconformance.ncdiscrepancy');
            super.navigateToPage( 'ncdiscrepancy' );
        } else if ( this.ncRecord.ncStatus == 'WD' && this.ncPwadmin.allowViewWdPriorToWcl == 'F' ) {
            // this.$state.go('app.nonconformance.ncidentification');
            super.navigateToPage( 'ncidentification' );
        } else if ( this.ncRecord.ncStatus == 'WA' ) {
            // this.$state.go('app.nonconformance.ncapprovals');
            super.navigateToPage( 'ncapprovals' );
        } else if ( this.ncRecord.ncStatus == 'WCL' || this.ncRecord.ncStatus == 'CLS' ) {
            // this.$state.go('app.nonconformance.ncclosure');
            super.navigateToPage( 'ncclosure' );
        }
    }

    // /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout () {
        let ncType = this.ncType.typeCode;
        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     ncType,
            "businessUnit": this.userData.businessUnit
        };
        super.loadUILayout( params ).then( result => {
            if ( result && angular.isString( result.layoutObject ) ) {
                this.defaultUiFields();
                let uiLayoutObj = angular.fromJson( result.layoutObject );
                if ( uiLayoutObj ) {
                    $log.info( "Loading custom layout from server" );
                    let allSavedElements = super.createAndLoadLookUpMap( [ uiLayoutObj.generalView, uiLayoutObj.adminDrawerView ] );
                    let allDefaultElements = super.createAndLoadLookUpMap( [ this.generalView, this.adminDrawerView ] );
                    if ( uiLayoutObj.adminDrawerView ) {
                        this.adminDrawerView = this.mergeUiLayout( uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements );
                    }
                    if ( uiLayoutObj.generalView ) {
                        this.generalView = this.mergeUiLayout( uiLayoutObj.generalView, this.generalView, allSavedElements, allDefaultElements );
                    }
                }
            } else {
                this.defaultUiFields();
                $log.info( "using default UI Layout for screen:" + params.screenName + " type:" + ncType );
                if ( result && result.message ) {
                    $log.warn( "Error from server on uiLoad: ", result.message );
                }
            }
            this.assignViewDataSources( this.generalView, this.adminDrawerView );
            let combinedArrayOfAllSection = [ this.generalView, this.adminDrawerView ];
            this.lookUpUIElementById = super.createAndLoadLookUpMap( combinedArrayOfAllSection );
            super.setHeaderInfo( this.ncRecord, this.parentScope );
            if ( this.domain.getIsStateFromNcUIConfig() == true ) {
                this.setIsStatusViewOnly( true );
                this.isFromNcUIConfig = true;
                this.scope.letterHighest = '';
            } else {
                let userCanEdit = ( this.domain.userHasEditAccess && this.ncRecord && this.ncRecord.ncStatus && !this.ncData.recordAlreadyLocked );
                this.canEditWithoutReverse = false;
                this.canEditThisStatus = false;
                if ( userCanEdit ) {
                    this.canEditThisStatus = ( this.ncRecord.ncStatus == "WCA" );
                    if ( !this.canEditThisStatus ) {
                        switch ( this.ncRecord.ncStatus ) {
                            case "VD":
                                this.canEditWithoutReverse = false;
                                break;
                            case "CLS":
                                this.canEditWithoutReverse = ( this.ncPwAdmin.alwEditWoRevCls == 'T' ) ? true: false;
                                break;
                            default:
                                this.canEditWithoutReverse = ( this.ncPwAdmin.alwEditWoRev == 'T' ) ? true: false;
                        }
                    }
                }
                if ( !userCanEdit || ( self.userData.restrictSupplier && !self.isSameLoginIdOrValidApprGrpMember( self.userData.loginId, self.ncRecord.ncWhoResp, self.enums.MODULE_NAME.NC ) ) ) {
                    this.setScreenViewOnly();
                }
            }

            // else if (!this.userData.restrictSupplier) {
            //     if (this.ncRecord && this.ncRecord.ncStatus) {
            //         if (!this.domain.userHasEditAccess || this.ncRecord.ncStatus != 'WCA' || this.ncData.recordAlreadyLocked == true) {
            //             this.setScreenViewOnly();
            //         }
            //     }
            //     else {
            //         this.setScreenViewOnly();
            //     }
            // }
            // else if (this.userData.restrictSupplier) {
            //     if (this.ncRecord && this.ncRecord.ncStatus) {
            //         // TODO: Need to add after TUG
            //         // if(!this.userData.menuAccessMap.PStsCauseCorrect349 && this.userData.isWebAdmin != true){
            //         //     this.$state.go('error', { data: "User do not have access to the screen : Cause/Corrective Action (WCA)" });
            //         // }
            //         // else if((this.userData.menuAccessMap.PStsCauseCorrect349.accessType == "V" && this.userData.isWebAdmin != true) || this.ncRecord.ncStatus != 'WCA'){
            //         //     this.setScreenViewOnly();
            //         // }
            //         if (!this.domain.userHasEditAccess || this.ncRecord.ncStatus != 'WCA' || this.ncData.recordAlreadyLocked == true || !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.ncRecord.ncWhoResp, this.enums.MODULE_NAME.NC)) {
            //             this.setScreenViewOnly();
            //         }
            //     }
            //     else {
            //         this.setScreenViewOnly();
            //     }

            // } else {
            //     this.setScreenViewOnly();
            // }

            this.enableDisableFields();
            // this.updateViews();
        } );
    }

    setElementState ( element, readOnlyValue, validateValue, forceRequired, editWoRevValue ) {
        if ( readOnlyValue == 'T' || this.getIsStatusViewOnly() ) {
            this.lookUpUIElementById[element].isReadOnly = true;
        } else {
            this.lookUpUIElementById[element].isReadOnly = !( this.canEditThisStatus || ( editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse ) );
        }
        this.lookUpUIElementById[element].isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById[element].isRequired = ( readOnlyValue != 'T' ) && ( validateValue == 'V' || ( validateValue != 'D' && forceRequired == 'T' ) ) ? true: false;
    }

    enableDisableFields () {
        this.setElementState( "subtierSupplier", "F", this.ncType.subtierSupplierValidate, "F" );
        this.setElementState( "caCode", "F", "O", this.ncType.fillCcWca, this.ncType.editCauseOnCauseTab );
        this.setElementState( "causeDescription", "F", "O", "F", this.ncType.editCauseDescOnCauseTab );
        this.setElementState( "corrCode", "F", "O", this.ncType.fillCaWca, this.ncType.editCaOnCauseTab );
        this.setElementState( "correctiveActionDescription", "F", "O", "F", this.ncType.editCaDescOnCauseTab );
    }

    /** Save UI layout configuration into the database */
    saveConfiguration () {
        let adminDrawerView = this.getViewWithoutDataSources( this.adminDrawerView );
        let generalView = this.getViewWithoutDataSources( this.generalView );

        let uiLayout = { "adminDrawerView": adminDrawerView, "generalView": generalView };
        let uiLayoutString = angular.toJson( uiLayout ); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     this.ncType.typeCode,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info( "UI Layout save obj:", params );
        super.saveUILayout( params ).then( result => {
            if ( result.message ) {
                this.warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
                angular.element( '#warningMess' ).modal( 'show' );
            }
        } );
    }

    openTaskPlanning () {
        let params = {
            "currentLetter": this.ncLineItem.ncLetter,
            "fromState":     this.$state.current.name
        };
        // this.$state.go('app.nonconformance.nctaskplan', params);
        super.navigateToPage( 'nctaskplan', params );
    }

    getDefaultContacts () {
        if ( this.ncRecord ) {
            let params = {
                "supplier":     this.ncRecord.ncSupplier,
                "siteCode":     this.isNullOrEmpty( this.ncRecord.siteCode ) ? 'N/A' : this.ncRecord.siteCode,
                "businessUnit": this.ncRecord.businessUnit
            };
            this.dataService.getSupplierDefaultContacts( params ).then( data => {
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

    getLoginIdGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncCaCoService.getLoginIdGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            let dataGrid = getGridInstance( this.loginIdContainer );
            let keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.setData( e.component.getSelectedRowsData( 0 )[0] );
            } else {
                this.setData( e.component.getSelectedRowsData( 0 ) );
            }
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick getLoginIdGridConfig', e );
            this.setData( e.data );
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    setData ( data ) {
        if ( data ) {
            this.assignToTemp = data.loginid;
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        if ( this.ncRecord ) {
            switch ( eventType ) {
                case "stateChange":
                    super.cleanup();
                    $log.info( "goingtostate=", super.getGoingToState() );
                    // this.saveData();
                    if ( ( !super.getGoingToState().includes( "app.nonconformance" ) || super.getGoingToState().includes( "app.nonconformance.nclist" ) ) && this.ncRecord && this.ncRecord.ncsn ) {
                        super.unlockNc( this.ncRecord.ncsn );
                    } else {
                        // this.updateMemosTextForLetter();
                    }
                    doLogout = false;
                    break;
                case "tip:download":
                    if ( this.causeAttachSettings.viewingDoc || this.correctiveActionAttachSettings.viewingDoc ) {
                        this.causeAttachSettings.viewingDoc = false;
                        this.correctiveActionAttachSettings.viewingDoc = false;
                        doLogout = false;
                    }
                    break;
                case "unloadHandler":
                case "tip:logout":
                    super.cleanup();
                    if ( this.ncRecord && this.ncRecord.ncsn > 0 ) {
                        this.saveData( true );
                        super.unlockNc( this.ncRecord.ncsn );
                    }
                    doLogout = false;
                    break;
            }
        }
        return doLogout;
    }

    /**Used when WD status is disabled and while processing from WCA to WA */
    createNCApprovalGroup ( newWhoResp ) {
        if ( newWhoResp ) {
            let params = {

                "ncsn":                       this.ncRecord.ncsn,
                "ncType":                     this.ncType.typeCode,
                "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
                "locateCode":                 this.ncRecord.ncLocation,
                "businessUnit":               this.userData.businessUnit,
                "loginId":                    this.userData.loginId,
                "groupId":                    newWhoResp,
                "isInternalUser":             this.internalUser,
                "isCreateApprovalGroup":      true,

            };
            this.createApproval( params ).then( data => {
                let message = data.message;
                if ( message ) {
                    if ( message.indexOf( "exception" ) >= 0 ) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.vari[0][message];
                    }
                    angular.element( '#warningMess' ).modal( 'show' );
                } else {
                    angular.element( '#findAssigneeModel' ).modal( 'hide' );
                    this.ncRecord = data.ncRecord;
                    this.ncData.ncRecord = data.ncRecord;
                    super.setHeaderInfo( this.ncRecord, this.parentScope );
                    // this.$state.go('app.nonconformance.ncapprovals', {}, {reload: 'app.nonconformance.ncapprovals'});
                    super.navigateToPage( 'ncapprovals', {}, true );
                }
            } );
        }
    }

    createApproval ( params ) {
        return this.dataService.processToNextNcStatus( params ).then( result => result.data );
    }

    openZoomMemoForm ( element ) {
        this.zoomElement = element;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }
}

export default ncCauseCorrectiveActionController;
