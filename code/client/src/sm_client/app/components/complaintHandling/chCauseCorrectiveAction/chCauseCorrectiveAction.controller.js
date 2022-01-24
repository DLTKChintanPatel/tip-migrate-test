// LINT_TAG 7B548B45EF2BDD05B07EF6B2D446D4294F67547DCF62496028FD26A4D98B4840
'use strict';
import $log from 'hlog';
import ComplaintHandlingController from '../complainthandling.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance } from '../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
// import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { openStandardTextFindForm } from '../../common/standardTextFindForm/standardTextFindForm.controller';
import lodash from 'lodash';

class chCauseCorrectiveActionController extends ComplaintHandlingController {
    constructor ( chCauseCorrectiveActionService, dataService, $state, complainthandlingdomain, $stateParams, $q, $scope, $compile, $location, $timeout, chTypeDomain, messageDialogBoxService, notificationService ) {
        super( 'chCauseCorrectiveAction', dataService, complainthandlingdomain, chCauseCorrectiveActionService, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService, notificationService );
        this.stateName = $state.current.name;
        this.chScope = $scope;
        this.siState = this.domain.getSiStateData();
        this.processClick = false;
        this.chCaCoService = chCauseCorrectiveActionService;
        this.lookUp = {};
        this.parentScope = $scope.$parent.$parent.vm;
        this.loginIdContainer = 'loginIdContainer';
        this.location = $location;
        this.scope = {};
        this.chLineItem = {};
        this.scope.currentNumber = 0;
        this.scope.letterHighest = 'A';
        this.isFromChUIConfig = false;
        this.domain.sName = this.lastDotName(this.$state.current.name);
        if ( this.$state.current.name.includes('chtypeuiconfig') ) {
            this.isFromChUIConfig = true;
            this.domain.clear();
            this.chTypeDomain = chTypeDomain;
            this.domain.setChType(this.chTypeDomain.currentSelectedRecord);
            $scope.$on('CANCEL_CH_TYPE_CHANGES', () => {
                this.$state.go(this.stateName, {}, { "reload": this.stateName });
            });

            $scope.$on('CH_TYPE_RECORD_CHANGED_CHILD', () => {
                this.$state.go(this.stateName, {}, { "reload": this.stateName });
            });

            $scope.$on('CH_SHOW_HISTORY_CHANGED', () => {
                this.$state.go(this.stateName, {}, { "reload": this.stateName });
            });

            this.setLanguageFromUiConfiguration();
        } else {
            if (this.domain.isAuthorizedAccess) {
                this.validateUnAuthorizedAccess("CHtsCause503");
            }
        }
        this.defaultContacts = [];
        this.hasDependency = true;
        this.internalUser = ( this.userData.restrictSupplier == null ? true : false );
        this.setIsStatusViewOnly( false );
        this.loadData( this );

        $scope.$on( 'tip:logout', () => {
            $log.info( "chCauseCorrective tip:logout" );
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
        $scope.$on( 'CH_RECORD_CHANGED', function () {
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
            // self.activate();
        } );

        $scope.$on( 'RECORD_CHANGED', function () {
            //Called from UI config tab of CH Type Setup
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
        } );

        $scope.$on( 'CH_RECORD_SAVE', function () {
            self.saveCustomElementsData( self.chLineItem.chLetter );
            self.saveData();
        } );
        //        $scope.$on( 'CH_RECORD_REVERSE', ( event, args ) => {
        //            self.reverseRecord( args.newChStatus );
        //        } );
        $scope.$on( 'CH_RECORD_PROCESS', function () {
            self.process();
        } );

        $scope.$on('SAVE_CONFIGURATION', function () {
            self.saveConfiguration();
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.domain.isChUpdating) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element( '#warningMessChCause' ).modal( 'show' );
            }
        });

        $scope.$on( 'CREATE_LINKED_CA', function () {
            //Called from UI config tab of CH Type Setup
            self.createCa(self.scope.currentNumber);
        } );

        $scope.$on( 'CREATE_LINKED_NC', function () {
            //Called from UI config tab of CH Type Setup
            self.createNc(self.scope.currentNumber);
        } );

        $scope.$on('UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("CHCauseParentId", displayAdminPane);
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "chTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
    }

    loadData ( self ) {
        // No need to check where it came from, chList always loads current record
        self.dataLoading = true;
        self.chData = self.domain.getChData();
        self.chRecord = self.chData.chRecord;
        self.chType = self.chData.chTypeObject ? self.chData.chTypeObject : self.domain.getChType();
        self.chPwAdmin = self.domain.getPwadmin();
        if ( self.userData.restrictSupplier ) {
            self.getDefaultContacts();
        }

        if ( ( self.chRecord && self.chRecord.chsn ) || self.isFromChUIConfig ) {
            self.activate();
        }
        // else {
        //     if (this.domain.isChUpdating || this.domain.isChCreating) {
        //         self.warningMessage = self.vari[0].SAVE_IDENTIFICATION_FIRST;
        //         angular.element( '#warningMessChCause' ).modal( 'show' );
        //     }
        // }
        setTimeout( function () {
            self.dataLoading = false;
        }, 250 );
    }

    activate () {
        super.activate();
        this.initAttachmentBars();
        this.initUISortingOptions();
        this.loadChDomainData();
        this.updateViews();
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions () {
        let self = this;
        this.sortableOptionsAdminDrawerView = {
            "connectWith": '#CHCauseParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        () => {
                self.chTypeDomain.recordEdited = true;
            },
        };
        this.sortableOptionsGeneralView = {
            "connectWith": '#CHCauseParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        () => {
                self.chTypeDomain.recordEdited = true;
            },
        };

        if ( !this.userData.isWebAdmin || !this.isFromChUIConfig || this.userData.menuAccessMap.CHfrmChType506.accessType != 'E' || (this.chTypeDomain && this.chTypeDomain.isScreenReadOnly)) {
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
            "moduleType":          "CH",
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
            "moduleType":          "CH",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.preventiveActionAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "CH",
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
        this.setupAttachBars( this.preventiveActionAttachSettings );
    }

    assignViewDataSources ( generalView, adminDrawerView ) {
        this.assignUILayoutDataSources( generalView );
        this.assignUILayoutDataSources( adminDrawerView );
    }

    dataModified () {
        if ( this.chRecord.chsn && !this.dataLoading ) {
            this.domain.isChUpdating = true;
            //Lock the record
            if (this.domain.lockedChsn != this.chRecord.chsn) {
                super.lockCh(this.chRecord.chsn);
            }
        }
    }

    drilldownRevisedBy() {
        this.domain.findFormLoaded.tipinfodrilldownform = true;
        this.timeout(() => {
            this.viewInfoDrilldown(this.chLineItem.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    defaultUiFields () {
        this.CHDrawerView = [];

        this.generalView = [
            {
                "id":             "chLetter",
                "elementType":    "input",
                "displayLabelID": "LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName": "chLineItem",
                "bindValue":      "chLetter",
                "helpdoc_key":    "LETTER"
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
                "helpdoc_key":    "HIGHEST_LEVEL"
            },
            {
                "id":                      "whoModified",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName":          "chLineItem",
                "bindValue":               "whoModified",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownRevisedBy",
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":             "dateModified",
                "elementType":    "input",
                "displayLabelID": "DATE_REVISED",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName": "chLineItem",
                "bindValue":      "dateModified",
                "helpdoc_key":    "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":                      "causeCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "CAUSE_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "chLineItem",
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dropdownselection":       "causeCodeList",
                "bindValue":               "causeCode",
                "codePropertyName":        "causeCode",
                "descriptionPropertyName": "causeLongDesc",
                "ngChangeEventName":       "causeCodeModified",
                "drawRedBorder":           false,
                "helpdoc_key":             "CAUSE_CODE"
            },
            {
                "id":                      "correctCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "CORRECTIVE_ACTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "chLineItem",
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dropdownselection":       "correctCodeList",
                "bindValue":               "correctCode",
                "codePropertyName":        "correctCode",
                "descriptionPropertyName": "correctLongDesc",
                "ngChangeEventName":       "correctCodeModified",
                "drawRedBorder":           false,
                "helpdoc_key":             "CORRECTIVE_ACTION"
            },
            {
                "id":                      "causeDescription",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CAUSE_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-6 col-md-6',
                "dataSourceName":          "chLineItem",
                "bindValue":               "causeDescription",
                "attachmentSettingsName":  "causeAttachSettings",
                "attachmentSaveEventName": "saveCauseAttachments",
                "ngChangeEventName":       "updateCauseDescription",
                "zoomMemoEventName":       "openZoomMemoForm",
                "helpdoc_key":             "CAUSE_DESCRIPTION"
            },
            {
                "id":                      "correctiveActionDescription",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CORRECTIVE_ACTION_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-6 col-md-6',
                "dataSourceName":          "chLineItem",
                "bindValue":               "correctiveActionDescription",
                "attachmentSettingsName":  "correctiveActionAttachSettings",
                "attachmentSaveEventName": "saveCorrectiveActionAttachments",
                "ngChangeEventName":       "updateCorrectiveActionDescription",
                "zoomMemoEventName":       "openZoomMemoForm",
                "helpdoc_key":             "CORRECTIVE_ACTION_DESCRIPTION"
            },
            {
                "id":                      "preventiveActionDescription",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "PREVENTIVE_ACTION_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-6 col-md-6',
                "dataSourceName":          "chLineItem",
                "bindValue":               "preventiveActionDescription",
                "attachmentSettingsName":  "preventiveActionAttachSettings",
                "attachmentSaveEventName": "savePreventiveActionAttachments",
                "ngChangeEventName":       "updatePreventiveActionDescription",
                "zoomMemoEventName":       "openZoomMemoForm",
                "helpdoc_key":             "PREVENTATIVE_ACTION_DESCRIPTION"
            }
        ];

        if (this.isFromChUIConfig && this.chTypeDomain) {
            [ ...this.generalView
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "chTypeDomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    loadChDomainData () {
        this.bindDataToScreen();
    }

    //  /** bindDataToScreen binds the CACause information to the UI: Fields, grids and the CACause Objective attachment bar. */
    bindDataToScreen () {
        this.chDomainData = this.domain.getChData();
        // this.caLineItem = this.caDomainData.calineCaCo[0];
        this.chLineItem = this.getCHLine( this.chDomainData.causeCorrectiveActions, 'A' );
        if ( !this.objectIsEmpty( this.chLineItem ) ) {
            this.scope.currentNumber = 0;
            this.scope.letterHighest = this.getHighestCHLine( this.chDomainData.causeCorrectiveActions ).chLetter;
            this.chLineItemOrig = jQuery.extend( true, {}, this.chLineItem );
        }
        this.updateWithChRecord(this.chDomainData.chRecord);
        //If user is coming from CH Type then don't worry about the CH data
        if ( this.chRecord ) {
            // this.checkModifyChlineC();   TODO
        }
        this.loadUILayout();
    }

    populateCodes () {
        this.chLineItem.causeCodeList = [];
        if ( !super.objectIsEmpty( this.chLineItem ) ) {
            this.chLineItem.causeCodeList = this.chData.causeCodes;
            this.chLineItem.correctCodeList = this.chData.correctiveActionCodes;
            if (this.chLineItem.causeCodeList) {
                this.chLineItem.causeCodeList.sort((a, b) => (a.causeCode > b.causeCode) ? 1 : -1);
            }
            if (this.chLineItem.correctCodeList) {
                this.chLineItem.correctCodeList.sort((a, b) => (a.correctCode > b.correctCode) ? 1 : -1);
            }
        }
    }

    saveData ( cleanup ) {
        let chLineList = angular.copy( this.chDomainData.causeCorrectiveActions );
        let self = this;
        let params = {
            "causeCorrectiveActions": chLineList,
            "chsn":                   this.chRecord.chsn,
            "businessUnit":           this.userData.businessUnit,
            "loginId":                this.userData.loginId
        };

        this.domain.clearMemoText();

        if ( cleanup ) {
            super.saveAndCleanup( params, cleanup );
        } else {
            return this.chCaCoService.saveCaCoForCh( params )
                .then( data => {
                    $log.info( 'Received: ', data );
                    let message = data.message;
                    if ( message ) {
                        self.warningMessage = this.getVariMessage(message);
                        angular.element( '#warningMessChCause' ).modal( 'show' );
                    } else {
                        self.chDomainData.causeCorrectiveActions = data.causeCorrectiveActions;
                        super.chDataWasSaved ();
                        self.dataLoading = true;
                        self.chLineItem = self.getCHLine( self.chDomainData.causeCorrectiveActions, self.getLetterFromNumber( self.scope.currentNumber ) );
                        // self.checkModifyChlineC();   //TODO
                        self.updateViews();
                        self.resetMemoTextFlags();
                        if ( !self.processClick ) {
                            self.checkFromState();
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
        } else if (this.siState == "app.shopfloorexecution.sfeipinspect.sfeipinspectresult") {
            this.$state.go('app.shopfloorexecution.sfeipinspect.sfeipinspectresult');
        }
    }

    setActiveRecord ( index ) {
        this.scope.currentNumber = index;
        this.chLineItem = this.getCHLine( this.chDomainData.causeCorrectiveActions, this.getLetterFromNumber( this.scope.currentNumber ) );
        this.loadCustomElementsData( this.chLineItem.chLetter );
        // No need to hit the server if we can't edit the data
        if ( this.isStatusViewOnly ) {
            // this.checkModifyChlineC();   //TODO
            this.updateViews();
        } else {
            this.saveData().then( () => {
                // this.checkModifyChlineC();   //TODO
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

    allowPrev() {
        return this.scope && this.scope.currentNumber > 0;
    }

    allowNext() {
        return this.scope && this.chDomainData && this.chDomainData.causeCorrectiveActions && this.scope.currentNumber  <  this.chDomainData.causeCorrectiveActions.length - 1;
    }

    clickCancel () {
        $log.info( 'clickCancel' );
        this.chLineItem = this.chDomainData.causeCorrectiveActions[this.scope.currentNumber] = jQuery.extend( true, {}, this.chLineItemOrig );
        this.loadCustomElementsData( this.chLineItem.chLetter );
        // this.checkModifyChlineC();       //TODO
        this.updateViews();
    }

    checkModifyChlineC() {
        if (this.chLineItem) {
            this.hasDependency = true;
            this.enableDisableFields();
            let params = {
                "chsn":         this.chRecord.chsn,
                "businessUnit": this.chRecord.businessUnit,
                "chLetter":     this.chLineItem.chLetter
            };
            this.chCaCoService.checkModifyChlineC(params).then(data => {
                this.hasDependency = !data.modifiable;
                this.enableDisableFields();
            });
        }
    }

    updateViews () {
        $log.info( 'updateViews' );
        this.chLineItemOrig = jQuery.extend( true, {}, this.chLineItem );
        // this.formatDate();
        this.populateCodes();
        this.causeAttachSettings.attachmentGrp = this.chLineItem.attachGrpCause;
        this.correctiveActionAttachSettings.attachmentGrp = this.chLineItem.attachGrpCorr;
        this.preventiveActionAttachSettings.attachmentGrp = this.chLineItem.attachGrpPrev;
        this.resetMemoTextFlags();
        this.loadMemoTextForLetter();
        this.assignViewDataSources( this.generalView, this.CHDrawerView );
    }

    updateMemosTextForLetter () {
        if ( this.chLineItem.isCauseTextRevised == 'T' ) {
            this.domain.setMemoText( this.chLineItem.causeMtsn, this.chLineItem.causeDescription );
        }

        if ( this.chLineItem.isCaTextRevised == 'T' ) {
            this.domain.setMemoText( this.chLineItem.correctMtsn, this.chLineItem.correctiveActionDescription );
        }

        if ( this.chLineItem.isPaTextRevised == 'T' ) {
            this.domain.setMemoText( this.chLineItem.preventMtsn, this.chLineItem.preventiveActionDescription );
        }
    }

    loadMemoTextForLetter () {
        let self = this;
        let causeMemoReqDto = {
            "moduleType":   "CH",
            "rStatus":      "A",
            "mtsn":         this.chLineItem.causeMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( causeMemoReqDto.mtsn != null && causeMemoReqDto.mtsn != 0 ) {
            let caMemoText = this.domain.getMemoText( causeMemoReqDto.mtsn );

            if ( caMemoText != null ) {
                this.chLineItem.causeDescription = caMemoText;
            } else {
                this.chCaCoService.getMemoText( causeMemoReqDto )
                    .then( data => {
                        self.chLineItem.causeDescription = data.text;
                        self.domain.setMemoText( causeMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.chLineItem.causeDescription = '';
        }

        let correctMemoReqDto = {
            "moduleType":   "CH",
            "rStatus":      "A",
            "mtsn":         this.chLineItem.correctMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( correctMemoReqDto.mtsn != null && correctMemoReqDto.mtsn != 0 ) {
            let coMemoText = this.domain.getMemoText( correctMemoReqDto.mtsn );

            if ( coMemoText != null ) {
                this.chLineItem.correctiveActionDescription = coMemoText;
            } else {
                this.chCaCoService.getMemoText( correctMemoReqDto )
                    .then( data => {
                        self.chLineItem.correctiveActionDescription = data.text;
                        self.domain.setMemoText( correctMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.chLineItem.correctiveActionDescription = '';
        }

        let preventMemoReqDto = {
            "moduleType":   "CH",
            "rStatus":      "A",
            "mtsn":         this.chLineItem.preventMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( preventMemoReqDto.mtsn != null && preventMemoReqDto.mtsn != 0 ) {
            let coMemoText = this.domain.getMemoText( preventMemoReqDto.mtsn );

            if ( coMemoText != null ) {
                this.chLineItem.preventiveActionDescription = coMemoText;
            } else {
                this.chCaCoService.getMemoText( preventMemoReqDto )
                    .then( data => {
                        self.chLineItem.preventiveActionDescription = data.text;
                        self.domain.setMemoText( preventMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.chLineItem.preventiveActionDescription = '';
        }
    }

    saveCauseAttachments ( attachmentGrp ) {
        console.log( "saveCauseAttachments" );
        this.chLineItem.attachGrpCause = attachmentGrp;
        this.chLineItem.isCauseAttachmentRevised = 'T';
        this.dataModified();
    }

    saveCorrectiveActionAttachments ( attachmentGrp ) {
        console.log( "saveCorrectiveActionAttachments" );
        this.chLineItem.attachGrpCorr = attachmentGrp;
        this.chLineItem.isCaAttachmentRevised = 'T';
        this.dataModified();
    }

    savePreventiveActionAttachments ( attachmentGrp ) {
        console.log( "savePreventiveActionAttachments" );
        this.chLineItem.attachGrpPrev = attachmentGrp;
        this.chLineItem.isPaAttachmentRevised = 'T';
        this.dataModified();
    }

    updateCauseDescription () {
        console.log( "updateCauseDescription" );
        this.chLineItem.isCauseTextRevised = 'T';
        this.dataModified();
    }

    updateCorrectiveActionDescription () {
        console.log( "updateCorrectiveActionDescription" );
        this.chLineItem.isCaTextRevised = 'T';
        this.dataModified();
    }

    updatePreventiveActionDescription () {
        console.log( "updatePreventiveActionDescription" );
        this.chLineItem.isPaTextRevised = 'T';
        this.dataModified();
    }

    resetMemoTextFlags () {
        console.log( "resetMemoTextFlags" );
        if ( this.chDomainData.causeCorrectiveActions ) {
            for ( let i = 0; i < this.chDomainData.causeCorrectiveActions.length; i++ ) {
                this.chDomainData.causeCorrectiveActions[i].isCauseTextRevised = 'F';
                this.chDomainData.causeCorrectiveActions[i].isCaTextRevised = 'F';
                this.chDomainData.causeCorrectiveActions[i].isPaTextRevised = 'F';
                this.chDomainData.causeCorrectiveActions[i].isCauseAttachmentRevised = 'F';
                this.chDomainData.causeCorrectiveActions[i].isCaAttachmentRevised = 'F';
                this.chDomainData.causeCorrectiveActions[i].isPaAttachmentRevised = 'F';
            }
        }
    }

    setScreenViewOnly () {
        this.setIsStatusViewOnly( true );
        this.causeAttachSettings.isViewOnly = true;
        this.correctiveActionAttachSettings.isViewOnly = true;
        this.preventiveActionAttachSettings.isViewOnly = true;
        $('#causeDescription').attr('contenteditable', false);
        $('#correctiveActionDescription').attr('contenteditable', false);
        $('#preventiveActionDescription').attr('contenteditable', false);
        let combinedArrayOfAllSection = [ this.generalView, this.CHDrawerView ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
    }

    setIsStatusViewOnly ( disabled ) {
        this.isStatusViewOnly = disabled;
        this.domain.setProcessEnabled( !disabled );
        if (this.isStatusViewOnly) {
            if (this.chRecord && this.chRecord.chsn > 0) {
                super.unlockCh(this.chRecord.chsn);
            }
        }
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
        this.saveCustomElementsData( this.chLineItem.chLetter );
        this.saveData().then( () => {
            if ( this.validateChLinesCaCo() ) {
                this.processToNextChStatus();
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
            this.warningMessage = message + ": " + this.chLineItem.chLetter;
            this.focusId = element;
            angular.element( '#warningMessChCause' ).modal( 'show' );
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

    validateChLinesCaCo () {
        this.warningMessage = '';
        this.origIdx = this.scope.currentNumber;

        for ( let i = 0; i < this.chDomainData.causeCorrectiveActions.length; i++ ) {
            if ( this.scope.currentNumber != i ) {
                this.scope.currentNumber = i;
                this.chLineItem = this.getCHLine( this.chDomainData.causeCorrectiveActions, this.getLetterFromNumber( this.scope.currentNumber ) );
            }

            if ( this.isRequired( "causeCode", this.chLineItem.causeCode, this.vari[0].CAUSE_CODE_REQUIRED ) ) {
                // this.checkModifyChlineC();       //TODO
                return false;
            }
            if ( this.isRequired( "correctCode", this.chLineItem.correctCode, this.vari[0].CORRECTIVE_ACTION_REQUIRED ) ) {
                // this.checkModifyChlineC();       //TODO
                return false;
            }
        }
        if ( this.scope.currentNumber != this.origIdx ) {
            this.scope.currentNumber = this.origIdx;
            this.chLineItem = this.getCHLine( this.chDomainData.causeCorrectiveActions, this.getLetterFromNumber( this.scope.currentNumber ) );
            this.loadCustomElementsData( this.chLineItem.chLetter );
        }
        return true;
    }

    processToNextChStatus () {
        let self = this;
        let params = {
            "chsn":                       this.chRecord.chsn,
            "businessUnit":               this.userData.businessUnit,
            "enableApprovalByLocateCode": this.chType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.chRecord.chLocation,
            "isCreateApprovalGroup":      false,
            "loginId":                    this.userData.loginId
        };
        this.chCaCoService.getNextStatusAssignTo( params ).then( data => {
            if ( data.message ) {
                self.warningMessage = data.message;
                angular.element( '#warningMessChCause' ).modal( 'show' );
            } else {
                if ( data.approvalGroup && data.approvalGroup.length > 0 ) {
                    self.nextStatusAssignee = data.approvalGroup;
                    if ( self.nextStatusAssignee === self.nextStatusAssignee.toLowerCase() ) {
                        self.chRecord.chWhoResp = self.nextStatusAssignee;
                        self.processToNextStatus();
                    } else {
                        params = {
                            "businessUnit":  self.userData.businessUnit,
                            "approvalGroup": self.nextStatusAssignee
                        };
                        self.chCaCoService.getApprovalData( params )
                            .then( result => {
                                if ( result.message ) {
                                    if (self.vari[0][result.message]) {
                                        self.warningMessage = self.vari[0][result.message];
                                    } else {
                                        self.warningMessage = result.message;
                                    }
                                    angular.element( '#warningMessChCause' ).modal( 'show' );
                                } else {
                                    self.loginIdGridData = result.loginIdList;
                                    if ( self.loginIdGridData && self.loginIdGridData.length > 0 ) {
                                        self.loginIdGridConfig = self.getLoginIdGridConfig();
                                        angular.element( '#loginIdModal' ).modal( 'show' );
                                    } else {
                                        self.chRecord.chWhoResp = result.approvalGroup;
                                        self.processToNextStatus();
                                    }
                                }
                            } );
                    }
                } else {
                    self.processToNextStatus();
                }
            }
        } );
    }

    clickOkWarnModal () {
        angular.element( '#warningMessChCause' ).modal( 'hide' );
        if ( this.warningMessage == this.vari[0].SAVE_IDENTIFICATION_FIRST ) {
            // this.$state.go('app.complainthandling.chidentification');
            // super.navigateToPage( 'chidentification' );
        } else {
            this.doFocus();
        }
    }

    loginIdModalClickOk () {
        this.chRecord.chWhoResp = this.assignToTemp;
        angular.element( '#loginIdModal' ).modal( 'hide' );
        this.processToNextStatus();
    }

    loginIdModalClickCancel () {
        this.assignToTemp = null;
        angular.element( '#loginIdModal' ).modal( 'hide' );
    }

    processToNextStatus () {
        let self = this;
        let params = {
            "chsn":                       this.chRecord.chsn,
            "businessUnit":               this.userData.businessUnit,
            "enableApprovalByLocateCode": this.chType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.chRecord.chLocation,
            "loginId":                    this.userData.loginId,
            "chWhoResp":                  this.chRecord.chWhoResp
        };
        this.chCaCoService.processToNextChStatus( params )
            .then( data => {
                if ( data.message && data.message != "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                    self.warningMessage = self.vari[0].COULD_NOT_MOVE_TO_NEXT_CH_STATUS;
                    angular.element( '#warningMessChCause' ).modal( 'show' );
                } else {
                    if (data.message == "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                        this.chScope.$emit("SET_WARNING_MESS", this.vari[0].IP_MOD_LINK_CAN_NOT_BE_COMPLETED);
                        angular.element('#warningMess').modal('show');
                    }
                    if ( data.isCreateApprovalGroup ) {
                        this.domain.findFormLoaded.tipreassigneefindform = true;
                        this.timeout(() => {
                            self.isCreateApprovalGroup = data.isCreateApprovalGroup;
                            openPersonApprovalGroupModal( this, "CH_APPROVALS" );
                        }, 0);
                    } else {
                        let reqParams = {
                            "chnumber":       data.chRecord.chnumber,
                            "loginId":        self.userData.loginId,
                            "businessUnit":   self.userData.businessUnit,
                            "chsn":           data.chRecord.chsn,
                            "siteCode":       data.chRecord.siteCode,
                            "supplierNumber": data.chRecord.chSupplier,
                            "securityGroups": self.userData.securityGroups
                        };
                        self.chCaCoService.getChRecord( reqParams )
                            .then( chData => {
                                if ( chData.message ) {
                                    if (self.vari[0][chData.message]) {
                                        self.warningMessage = self.vari[0][chData.message];
                                    } else {
                                        self.warningMessage = chData.message;
                                    }
                                    angular.element( '#warningMessChCause' ).modal( 'show' );
                                } else {
                                    self.domain.setChData( chData );
                                    self.chRecord = chData.chRecord;
                                    this.updateWithChRecord(self.chRecord);
                                    // self.eraseRedBorders();
                                    // Based on CH status change the state
                                    self.changeState();
                                }
                            } );
                    }
                }
            } );
    }

    changeState () {
        if ( this.chRecord.chStatus == 'WPD' ) {
            // this.$state.go('app.complainthandling.chdiscrepancy');
            super.navigateToPage( 'chdiscrepancy' );
        } else if ( this.chRecord.chStatus == 'WD' ) {
            if (this.domain.pwAdmin.allowViewWdPriorToWcl == 'F' ) {
                // this.$state.go('app.complainthandling.chidentification');
                super.navigateToPage( 'chidentification' );
            } else {
                super.navigateToPage( 'chdisposition' );
            }
        } else if ( this.chRecord.chStatus == 'WA' ) {
            // this.$state.go('app.complainthandling.chapprovals');
            super.navigateToPage( 'chapprovals' );
        } else if ( this.chRecord.chStatus == 'WCL' || this.chRecord.chStatus == 'CLS' ) {
            // this.$state.go('app.complainthandling.chclosure');
            super.navigateToPage( 'chclosure' );
        }
    }

    // /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout () {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all( [ loadCustomElementPromise ] ).then( () => {
            let chType = this.chType.chType;
            let typeRev = this.chType.typeRev;
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     chType,
                "typeRev":      typeRev,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout( params ).then( result => {
                if ( result && angular.isString( result.layoutObject ) ) {
                    let uiLayoutObj = angular.fromJson( result.layoutObject );
                    if ( uiLayoutObj ) {
                        $log.info( "Loading custom layout from server" );
                        let allSavedElements = super.createAndLoadLookUpMap( [ uiLayoutObj.generalView, uiLayoutObj.adminDrawerView ] );
                        let allDefaultElements = super.createAndLoadLookUpMap( [ this.generalView, this.CHDrawerView ] );
                        if ( uiLayoutObj.adminDrawerView ) {
                            this.CHDrawerView = this.mergeUiLayout( uiLayoutObj.adminDrawerView, this.CHDrawerView, allSavedElements, allDefaultElements );
                        }
                        if ( uiLayoutObj.generalView ) {
                            this.generalView = this.mergeUiLayout( uiLayoutObj.generalView, this.generalView, allSavedElements, allDefaultElements );
                        }
                    }
                } else {
                    $log.info( "using default UI Layout for screen:" + params.screenName + " type:" + chType );
                    if ( result && result.message ) {
                        $log.warn( "Error from server on uiLoad: ", result.message );
                    }
                }
                this.assignViewDataSources( this.generalView, this.CHDrawerView );
                let combinedArrayOfAllSection = [ this.generalView, this.CHDrawerView ];
                this.lookUpUIElementById = super.createAndLoadLookUpMap( combinedArrayOfAllSection );
                super.setHeaderInfo( this.chRecord, this.parentScope );
                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
                if ( this.isFromChUIConfig ) {
                    this.setIsStatusViewOnly( true );
                    this.scope.letterHighest = '';
                } else {
                    let userCanEdit = ( this.domain.userHasEditAccess && this.userCanEditCauseCorrective() && this.chRecord
                                            && this.chRecord.chStatus && !this.chData.recordAlreadyLocked
                                            && this.domain.relatedChTypeAllowsEdit );
                    this.canEditWithoutReverse = false;
                    this.canEditThisStatus = false;
                    if ( userCanEdit ) {
                        this.canEditThisStatus = ( this.chRecord.chStatus == "WCA" );
                        if ( !this.canEditThisStatus ) {
                            switch ( this.chRecord.chStatus ) {
                                case "VD":
                                    this.canEditWithoutReverse = false;
                                    break;
                                default:
                                    this.canEditWithoutReverse = ( this.chPwAdmin.alwEditWoRev == 'T' ) ? true : false;
                            }
                        }
                    }
                    if ( !userCanEdit || !this.canEditThisStatus || ( this.userData.restrictSupplier && !this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, this.chRecord.chWhoResp, this.enums.MODULE_NAME.CH ) ) ) {
                        this.setScreenViewOnly();
                    }
                }

                if (!this.canEditThisRecord(this.chRecord)) {
                    this.setScreenViewOnly();
                }

                if (this.chRecord && this.chRecord.chsn > 0) {
                    this.checkRecordLockStatus(this.chRecord.chsn).then( data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.warningMessage = this.getVariMessage(data.message);
                                angular.element('#warningMessChCause').modal('show');
                            } else if ( data.isLocked && this.domain.lockedByOther) {
                                this.setScreenViewOnly();
                                if (data.lockedBy != this.userData.loginId) {
                                    this.warningMessage = this.generateRecordLockInfoMessage(data);
                                    angular.element('#warningMessChCause').modal('show');
                                }
                            } else {
                                this.subscribeRecordLockUpdate(this.chRecord);
                            }
                        }
                    });
                }
                this.enableDisableFields();
                $('#causeDescription').attr('contenteditable', !this.lookUpUIElementById["causeDescription"].isReadOnly);
                $('#correctiveActionDescription').attr('contenteditable', !this.lookUpUIElementById["correctiveActionDescription"].isReadOnly);
                $('#preventiveActionDescription').attr('contenteditable', !this.lookUpUIElementById["preventiveActionDescription"].isReadOnly);
                if ( this.isFromChUIConfig ) {
                    this.uiConfigSetup(); //Only for ChType maintenance
                } else {
                    this.loadCustomElementsData( this.chLineItem.chLetter );
                }
                // this.updateViews();
            } );
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.generalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    setElementState ( element, readOnlyValue, validateValue, forceRequired, editWoRevValue ) {
        if ( readOnlyValue == 'T' || this.getIsStatusViewOnly() ) {
            this.lookUpUIElementById[element].isReadOnly = true;
        } else {
            this.lookUpUIElementById[element].isReadOnly = !( this.canEditThisStatus || ( editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse ) );
        }
        this.lookUpUIElementById[element].isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById[element].validationType = validateValue;
        this.lookUpUIElementById[element].isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById[element].forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById[element].isRequired = ( readOnlyValue != 'T' ) && ( validateValue == 'V' || ( validateValue != 'D' && forceRequired == 'T' ) ) ? true : false;
        this.lookUpUIElementById[element].isViewOnlyUser = this.domain.userHasViewAccessForChType;
    }

    enableDisableFields () {
        if (this.lookUpUIElementById) {
            this.setElementState("causeCode", "F", "O", this.chType.fillCcWca);
            this.setElementState("correctCode", "F", "O", this.chType.fillCaWca);
            // this.setElementState("causeDescription", "F", "O", "F", this.chType.editCauseDescOnCauseTab);
            // this.setElementState("correctiveActionDescription", "F", "O", "F", this.chType.editCaDescOnCauseTab);
        } else {
            setTimeout(() => this.enableDisableFields(), 0);
        }
    }

    /**Prepare for Ch Type setup. This function will be called only if user is coming from CH Type setup */
    uiConfigSetup() {
        this.activateTypeCodeSetup();
        this.assignTypeCodeChangeEvent();
        this.setScreenViewOnly();
    }

    /**When user click on validation icons for ChType setup, it doesn't update the actual value in ChType object. So we have to manualy update the ChType in domain object */
    updateChType( scope ) {
        let self = scope;
        // self.chType.subtierSupplierValidate = self.lookUpUIElementById.subtierSupplier.validationType;
        self.chTypeDomain.recordEdited = true;
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.generalView, this.CHDrawerView ];
        super.activateTypeCodeSetup( combinedArrayOfAllSection );
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the ncType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.generalView, this.CHDrawerView ];
        super.assignTypeCodeChangeEvent( combinedArrayOfAllSection, this.updateChType );
    }

    /** Save UI layout configuration into the database */
    saveConfiguration () {
        //First save CH Type then use new revision of CH type to go with UI layout
        //TODO: Need to find a way to save UI layout for all the screen at once so it increment only revision by 1
        // this.saveChType().then( success => {
        //     if (success) {
        this.domain.setChType( this.chTypeDomain.currentSelectedRecord );
        this.chType = this.domain.getChType();
        this.updateRecordsToElementsRelation();
        let CHDrawerView = this.getViewWithoutDataSources( this.CHDrawerView );
        let generalView = this.getViewWithoutDataSources( this.generalView );

        let uiLayout = { "adminDrawerView": CHDrawerView, "generalView": generalView };
        let uiLayoutString = angular.toJson( uiLayout ); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     this.chType.chType,
            "typeRev":      this.chType.typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info( "UI Layout save obj:", params );
        super.saveUILayout( params ).then( result => {
            if ( result.message ) {
                this.warningMessage = this.warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                angular.element( '#warningMessChCause' ).modal( 'show' );
            }
        } );
        //     }
        // });
    }

    openTaskPlanning () {
        let params = {
            "currentLetter": this.chLineItem.chLetter,
            "fromState":     this.$state.current.name
        };
        // this.$state.go('app.complainthandling.chtaskplan', params);
        super.navigateToPage( 'chtaskplan', params );
    }

    getDefaultContacts () {
        if ( this.chRecord && this.chRecord.chSupplier) {
            let self = this;
            let params = {
                "supplier":     this.chRecord.chSupplier,
                "siteCode":     this.isNullOrEmpty( this.chRecord.siteCode ) ? this.userData.businessUnitObj.defaultSiteCode : this.chRecord.siteCode,
                "businessUnit": this.chRecord.businessUnit
            };
            this.dataService.getSupplierDefaultContacts( params ).then( data => {
                if ( data.data.message ) {
                    self.warningMessage = self.vari[0].VIEW_PERSON_APPR_GRP;
                    angular.element( '#warningMessChCause' ).modal( 'show' );
                } else {
                    if ( data.data.contactList.length > 0 ) {
                        self.defaultContacts[0] = data.data.contactList[0];
                        if ( data.data.contactList[1] ) {
                            self.defaultContacts[1] = data.data.contactList[1];
                        }
                    }
                }
            } );
        }
    }

    getLoginIdGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.chCaCoService.getLoginIdGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let dataGrid = getGridInstance( this.loginIdContainer );
            let keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.setData( e.component.getSelectedRowsData( 0 )[0] );
            } else {
                this.setData( e.component.getSelectedRowsData( 0 )[0] );
            }
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick getLoginIdGridConfig', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setData( e.data );
            }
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

    cleanup ( eventType ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        if ( this.chRecord ) {
            switch ( eventType ) {
                case "stateChange":
                    super.cleanup();
                    $log.info( "goingtostate=", super.getGoingToState() );
                    // this.saveData();
                    if ( ( !super.getGoingToState().includes( "app.complainthandling" ) || super.getGoingToState().includes( "app.complainthandling.chlist" ) ) && this.chRecord && this.chRecord.chsn ) {
                        super.unlockCh( this.chRecord.chsn );
                    } else {
                        // this.updateMemosTextForLetter();
                    }
                    this.domain.lockedByOther = false;
                    this.notificationService.unsubscribe("CH" + this.chRecord.chsn + this.userData.businessUnit, this);
                    doLogout = false;
                    break;
                case "tip:download":
                    if ( this.causeAttachSettings.viewingDoc || this.correctiveActionAttachSettings.viewingDoc || this.preventiveActionAttachSettings.viewingDoc) {
                        this.causeAttachSettings.viewingDoc = false;
                        this.correctiveActionAttachSettings.viewingDoc = false;
                        this.preventiveActionAttachSettings.viewingDoc = false;
                        doLogout = false;
                    }
                    break;
                case "unloadHandler":
                    super.cleanup("unloadHandler");
                    break;
                case "tip:logout":
                    super.cleanup();
                    if ( this.chRecord && this.chRecord.chsn > 0 ) {
                        this.saveData( true );
                        super.unlockCh( this.chRecord.chsn );
                        this.domain.lockedByOther = false;
                        this.notificationService.unsubscribe("CH" + this.chRecord.chsn + this.userData.businessUnit, this);
                    }
                    doLogout = false;
                    break;
            }
        }
        return doLogout;
    }

    /**Used when WD status is disabled and while processing from WCA to WA */
    createCHApprovalGroup ( newWhoResp, approvalGroup ) {
        if ( newWhoResp ) {
            let self = this;
            let params = {

                "chsn":                       this.chRecord.chsn,
                "chType":                     this.chType.typeCode,
                "enableApprovalByLocateCode": this.chType.enableApprovalRelation == 'T' ? true : false,
                "locateCode":                 this.chRecord.chLocation,
                "businessUnit":               this.userData.businessUnit,
                "loginId":                    this.userData.loginId,
                "groupId":                    approvalGroup,
                "chWhoResp":                  newWhoResp,
                "isInternalUser":             this.internalUser,
                "isCreateApprovalGroup":      true,

            };
            self.createApproval( params ).then( data => {
                let message = data.message;
                if ( message ) {
                    self.warningMessage = this.getVariMessage(message);
                    angular.element( '#warningMessChCause' ).modal( 'show' );
                } else {
                    angular.element( '#findAssigneeModel' ).modal( 'hide' );
                    self.chRecord = data.chRecord;
                    self.chData.chRecord = data.chRecord;
                    this.updateWithChRecord(self.chRecord);
                    // self.$state.go('app.complainthandling.chapprovals', {}, {reload: 'app.complainthandling.chapprovals'});
                    super.navigateToPage( 'chapprovals', {}, true );
                }
            } );
        }
    }

    createApproval ( params ) {
        return this.dataService.processToNextChStatus( params ).then( result => result.data );
    }

    openZoomMemoForm ( element ) {
        this.zoomElement = element;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    displayErrorMessage ( message ) {
        this.warningMessage = message;
        angular.element( '#warningMessChCause' ).modal( 'show' );
    }

    causeCodeModified() {
        for (var i = 0; i < this.chData.causeCodes.length; i++) {
            if (this.chData.causeCodes[i].causeCode == this.chLineItem.causeCode) {
                this.chLineItem.causeDescription = ( this.chLineItem.causeDescription || '' ) + '\n' + ( this.chData.causeCodes[i].causeLongDesc || '' );
            }
        }
        this.chLineItem.isCauseTextRevised = 'T';
        this.dataModified();
    }

    correctCodeModified() {
        for (var i = 0; i < this.chData.correctiveActionCodes.length; i++) {
            if (this.chData.correctiveActionCodes[i].correctCode == this.chLineItem.correctCode) {
                this.chLineItem.correctiveActionDescription = ( this.chLineItem.correctiveActionDescription || '' ) + '\n' + ( this.chData.correctiveActionCodes[i].correctLongDesc || '' );
            }
        }
        this.chLineItem.isCaTextRevised = 'T';
        this.dataModified();
    }

    openStandardTextFind(insertCauseText, inserCaText, insertPaText) {
        this.domain.findFormLoaded.tipstandardtextfindform = true;
        this.timeout(() => {
            this.insertCauseText = insertCauseText;
            this.inserCaText = inserCaText;
            this.insertPaText = insertPaText;
            angular.element('#standardTextQuery').modal('show');
            if (insertCauseText) {
                let copyToAttachmentDTO = {
                    "moduleType":    this.causeAttachSettings.moduleType,
                    "rStatus":       "A",
                    "businessUnit":  this.causeAttachSettings.businessUnit,
                    "attachmentGrp": this.causeAttachSettings.attachmentGrp
                };
                openStandardTextFindForm(this, this.userData.businessUnit, "appliesToChCause", copyToAttachmentDTO);
            } else if (inserCaText) {
                let copyToAttachmentDTO = {
                    "moduleType":    this.correctiveActionAttachSettings.moduleType,
                    "rStatus":       "A",
                    "businessUnit":  this.correctiveActionAttachSettings.businessUnit,
                    "attachmentGrp": this.correctiveActionAttachSettings.attachmentGrp
                };
                openStandardTextFindForm(this, this.userData.businessUnit, "appliesToChCause", copyToAttachmentDTO);
            } else {
                let copyToAttachmentDTO = {
                    "moduleType":    this.preventiveActionAttachSettings.moduleType,
                    "rStatus":       "A",
                    "businessUnit":  this.preventiveActionAttachSettings.businessUnit,
                    "attachmentGrp": this.preventiveActionAttachSettings.attachmentGrp
                };
                openStandardTextFindForm(this, this.userData.businessUnit, "appliesToChCause", copyToAttachmentDTO);
            }
        }, 0);
    }

    standardTextFindFormGridClickOK ( memo, attachmentGrp, attachmentGrpUpdated ) {
        angular.element( '#standardTextQuery' ).modal( 'hide' );
        if (this.insertCauseText) {
            if ( this.chLineItem.causeDescription ) {
                this.chLineItem.causeDescription = this.chLineItem.causeDescription + "\n" + memo;
            } else {
                this.chLineItem.causeDescription = memo;
            }
            if (attachmentGrpUpdated) {
                this.causeAttachSettings.attachmentGrp = attachmentGrp;
                this.saveCauseAttachments(attachmentGrp);
            }
            this.updateCauseDescription();
        } else if (this.inserCaText) {
            if ( this.chLineItem.correctiveActionDescription ) {
                this.chLineItem.correctiveActionDescription = this.chLineItem.correctiveActionDescription + "\n" + memo;
            } else {
                this.chLineItem.correctiveActionDescription = memo;
            }
            if (attachmentGrpUpdated) {
                this.correctiveActionAttachSettings.attachmentGrp = attachmentGrp;
                this.saveCorrectiveActionAttachments(attachmentGrp);
            }
            this.updateCorrectiveActionDescription();
        } else {
            if ( this.chLineItem.preventiveActionDescription ) {
                this.chLineItem.preventiveActionDescription = this.chLineItem.preventiveActionDescription + "\n" + memo;
            } else {
                this.chLineItem.preventiveActionDescription = memo;
            }
            if (attachmentGrpUpdated) {
                this.preventiveActionAttachSettings.attachmentGrp = attachmentGrp;
                this.savePreventiveActionAttachments(attachmentGrp);
            }
            this.updatePreventiveActionDescription();
        }
    }

    userCanEditCauseCorrective() {
        return this.userData.menuAccessMap.userCanViewCCA && this.userData.menuAccessMap.userCanViewCCA.accessType == 'E';
    }
}

export default chCauseCorrectiveActionController;
