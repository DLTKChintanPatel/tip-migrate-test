// LINT_TAG EB85C4C67DFA5841C9AC43F587B9728C96C2ABA0D913032D44EA30141609231
'use strict';
import $log from 'hlog';
import RiskManagementController from '../riskmanagement.controller';
// import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';

class RskClosureController extends RiskManagementController {
    constructor ( rskClosureService, dataService, $state, $stateParams, $q, $scope, $location, $timeout, rskTypeDomain, messageDialogBoxService, $compile, notificationService ) {
        super( 'rskClosure', dataService, riskManagementDomain, riskManagementService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService );

        this.stateName = $state.current.name;
        this.rskClosureService = rskClosureService;
        this.lookUp = {};
        this.rskData = this.domain.getRskData();
        this.rskType = this.rskData.rskTypes ? this.rskData.rskTypes : this.domain.getRskType();
        this.rskPwadmin = this.domain.getRskPwadmin();
        this.rskRecord = this.rskData.rskResults;
        this.scope = {};
        this.rskLineItem = {};
        this.scope.currentNumber = 0;
        this.scope.letterHighest = 'A';
        this.isRskViewOnly = false;
        this.isFromCaUIConfig = false;

        this.domain.sName = $state.current.name;

        this.defaultContacts = [];

        if (this.$state.current.name.includes('rsktypeuiconfig')) {
            this.isFromCaUIConfig = true;
            this.domain.clear();
            this.rskTypeDomain = rskTypeDomain;
            this.domain.setCaType(this.rskTypeDomain.currentSelectedRecord);
            this.rskType = this.domain.getRskType();

            $scope.$on('CANCEL_RSK_TYPE_CHANGES', () => {
                this.$state.go( this.stateName, {}, { "reload": this.stateName } );
            });

            $scope.$on('RSK_TYPE_RECORD_CHANGED_CHILD', () => {
                this.$state.go( this.stateName, {}, { "reload": this.stateName } );
            });
        }

        if ( this.userData.restrictSupplier ) {
            this.getDefaultContacts();
        }
        this.parentScope = $scope.$parent.$parent.vm;
        let self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info( "rskClosure tip:logout" );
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

        $scope.$on( 'RSK_RECORD_CHANGED', function () {
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
            self.domain.clearMemoText();
            self.activate();
        } );

        $scope.$on( 'RSK_RECORD_SAVE', function () {
            self.saveData().then(data => {
                self.resetMemoTextFlags();
            });
        } );

        $scope.$on('SAVE_CONFIGURATION', function () {
            self.saveConfiguration();
        });

        $scope.$on( 'RSK_RECORD_PROCESS', function (event, opt) {
            if (opt && opt.assignTo) {
                console.log("child", opt.assignTo);
                self.process(opt.assignTo);
            } else {
                self.process();
            }
        } );

        $scope.$on('RSK_REASSIGNED', function () {
            self.$state.go(self.stateName, {}, { "reload": self.stateName });
        });

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("RSKClosureParentId", displayAdminPane);
        this.populateDateEffectivenessDueVaule();

        this.activate();
    }

    activate () {
        super.activate();
        this.initAttachmentBars();
        this.initUISortingOptions();
        this.bindDataToScreen();
        if ( this.rskRecord && this.rskRecord.rsksn > 0 ) {
            // super.lockCa( this.rskRecord.rsksn );
            super.setHeaderInfo(this.rskRecord, this.parentScope);
        }
    }

    populateEscalationDate() {
        if (this.rskType && this.rskRecord && this.rskType.rskTypeExt && this.rskType.effectiveness == 'T'
        && this.rskRecord.rskStatus == "WCL" && this.rskType.rskTypeExt.useDateEffectivenessDue && this.rskType.rskTypeExt.useDateEffectivenessDue == 'T') {
            this.rskRecord.nextEscDate = this.rskRecord.dateEffectivenessDue;
            this.rskRecord.lastEscLoginid = null;
        }
    }

    DateEffectivenessDueModified() {
        this.populateEscalationDate();
        this.dataModified();
    }

    populateDateEffectivenessDueVaule() {
        if (this.rskType && this.rskRecord && this.rskType.effectiveness == 'T'
            && this.rskRecord.rskStatus == "WCL" && !this.rskRecord.dateEffectivenessDue) {
            let targetDate = new Date();
            targetDate.setDate(targetDate.getDate() + (this.rskType.rskTypeExt.dfltEffectivenessDays ? this.rskType.rskTypeExt.dfltEffectivenessDays  : 0));
            this.rskRecord.dateEffectivenessDue = targetDate;
            this.populateEscalationDate();
        }
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions () {
        let self = this;
        this.sortableOptionsAdminDrawer = {
            "connectWith": '#CAClosureParentId .tipitem',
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
            "connectWith": '#CAClosureParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.generalView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
                self.updateCaType(self);
            }
        };
        this.sortableOptionsTeamRecognitionView = {
            "connectWith": '#CAClosureParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.teamRecognitionView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
                self.updateCaType(self);
            }
        };

        this.sortableOptionsD7EffectivenessView = {
            "connectWith": '#CAClosureParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.d7EffectivenessView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
                self.updateCaType(self);
            }
        };

        this.sortableOptionsTeamRecognitionView = {
            "disabled": true
        };

        this.sortableOptionsD7EffectivenessView = {
            "disabled": true
        };

        //Disable drag and drop when accessType is 'N' or 'V'
        if (  !this.userData.isWebAdmin  || !this.isFromCaUIConfig || this.isViewOnlyUIConfig()) {
            this.sortableOptionsAdminDrawer = {
                "disabled": true
            };
            this.sortableOptionsGeneralView = {
                "disabled": true
            };
        }
    }

    saveEffectivenessAttachments ( attachmentGrp ) {
        this.rskRecord.effectAttachmentGrp = attachmentGrp;
        this.rskRecord.isEffectAttachmentRevised = 'T';
        this.dataModified();
    }

    setResetEffectiveness () {
        let today = new Date();
        this.rskRecord.effectVerified === 'T' ? this.rskRecord.dateEffectVerified = today : this.rskRecord.dateEffectVerified = null;
        this.rskRecord.effectVerified === 'T' ? this.rskRecord.effectVerifiedBy = this.userData.loginId : this.rskRecord.effectVerifiedBy = null;
        this.dataModified();
    }

    updateEffectivenessText () {
        this.rskRecord.isEffectTextRevised = 'T';
        this.dataModified();
    }

    defaultUiFields () {
        this.adminDrawerView = [

        ];
        this.d7EffectivenessView = [
            {
                "id":                      "effectVerified",
                "elementType":             "checkbox",
                "displayLabelID":          "RSK_EFFECTIVENESS_VERIFIED",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "effectVerified",
                "isRequired":              this.rskType.effectiveness === 'T',
                "drawRedBorder":           false,
                "ngChangeEventName":       "setResetEffectiveness",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "VERIFIED"
            },
            {
                "id":                      "dateEffectivenessDue",
                "elementType":             "date",
                "displayLabelID":          "DATE_EFFECTIVENESS_DUE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "rskRecord",
                "bindValue":               "dateEffectivenessDue",
                "ngChangeEventName":       "DateEffectivenessDueModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_DUE"
            },
            {
                "id":                      "effectVerifiedBy",
                "elementType":             "input",
                "displayLabelID":          "EFFECTIVENESS_VERIFIED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "rskRecord",
                "bindValue":               "effectVerifiedBy",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownEffectVerifiedBy",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "VERIFIED_BY"
            },
            {
                "id":                      "dateEffectVerified",
                "elementType":             "date",
                "displayLabelID":          "DATE_EFFECTIVITY_VERIFIED",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "rskRecord",
                "bindValue":               "dateEffectVerified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_VERIFIED"
            },
            {
                "id":                      "effectivenessText",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "EFFECTIVENESS_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-12 col-md-12',
                "dataSourceName":          "rskRecord",
                "attachmentSettingsName":  "effectivenessAttachSettings",
                "attachmentSaveEventName": "saveEffectivenessAttachments",
                "isRequired":              this.rskType.mustEnterEffectivenessText === 'T' && this.rskType.effectiveness === 'T',
                "drawRedBorder":           false,
                "ngChangeEventName":       "updateEffectivenessText",
                "bindValue":               "effectivenessText",
                "zoomMemoEventName":       "openZoomMemoForm",
                "disableResize":           this.isViewOnlyUIConfig(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMMENTS_GLOBAL"
            },

        ];

        this.generalView = [
            {
                "id":                      "rskLetter",
                "elementType":             "input",
                "displayLabelID":          "LETTER",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "rskLineItem",
                "bindValue":               "rskLetter",
                "width":                   "col-xs-6 col-sm-3 col-md-2",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "LETTER"
            },
            {
                "id":                      "letterHighest",
                "elementType":             "input",
                "displayLabelID":          "HIGHEST_LETTER",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "scope",
                "bindValue":               "letterHighest",
                "width":                   "col-xs-6 col-sm-3 col-md-2",
                "cssClass":                "uppercase",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "HIGHEST_LETTER"
            },
            {
                "id":                      "revisedBy",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "rskLineItem",
                "bindValue":               "revisedBy",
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
                "id":                      "revisedDate",
                "elementType":             "input",
                "displayLabelID":          "DATE_REVISED",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "rskLineItem",
                "bindValue":               "revisedDate",
                "width":                   "col-xs-6 col-sm-3 col-md-2",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":                      "closureComment",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CLOSURE_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              this.isViewOnlyUIConfig(),
                "attachmentSettingsName":  "closureAttachSettings",
                "attachmentSaveEventName": "saveClosureAttachments",
                "dataSourceName":          "rskLineItem",
                "bindValue":               "closureComment",
                "width":                   "col-md-12", //default is 'col-xs-12 col-sm-6 col-md-4'
                "ngChangeEventName":       "updateClosureComment",
                "zoomMemoEventName":       "openZoomMemoForm",
                "disableResize":           this.isViewOnlyUIConfig(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CLOSURE_COMMENTS"
            }
        ];
        this.teamRecognitionView = [
            {
                "id":                      "teamRecognized",
                "elementType":             "checkbox",
                "displayLabelID":          "TEAM_RECOGNIZED",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "rskLineItem",
                "bindValue":               "teamRecognized",
                "ngChangeEventName":       "setResetTeamRecognition",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "dateTeamRecognized",
                "elementType":             "input",
                "displayLabelID":          "DATE_RECOGNITION_COMPLETE",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "rskLineItem",
                "bindValue":               "dateTeamRecognized",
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
                "dataSourceName":          "rskLineItem",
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
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown( this.rskLineItem.revisedBy, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
        }, 0);
    }

    drilldownTeamRecognizedBy () {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown( this.rskLineItem.revisedBy, this.vari[0].RECOGNITION_PERFORMED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
        }, 0);
    }

    initAttachmentBars () {
        let isViewOnly = this.isViewOnlyUIConfig();
        this.closureAttachSettings = {
            "isViewOnly":          isViewOnly,
            "moduleType":          "RSK",
            "canInsertAttachment": !isViewOnly,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.effectivenessAttachSettings = {
            "isViewOnly":          isViewOnly,
            "moduleType":          "RSK",
            "canInsertAttachment": !isViewOnly,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.closureAttachSettings );
        this.setupAttachBars( this.effectivenessAttachSettings );
    }

    assingViewDataSources ( adminDrawerView, generalView, teamRecognitionView, d7EffectivenessView) {
        this.assignUILayoutDataSources( adminDrawerView );
        this.assignUILayoutDataSources( generalView );
        this.assignUILayoutDataSources( teamRecognitionView );
        this.assignUILayoutDataSources( d7EffectivenessView);
    }

    /** bindDataToScreen binds the CADiscrepancy information to the UI: Fields, grids and the CADiscrepancy Objective attachment bar. */
    bindDataToScreen () {
        this.rskData = this.domain.getRskData();
        this.rskLineItem = this.getRSKLine( this.rskData.rskClosure, this.getLowestCALine( this.rskData.rskClosure ).rskLetter );
        if ( !this.objectIsEmpty( this.rskLineItem ) ) {
            this.scope.currentNumber = 0;
            this.scope.letterHighest = this.getHighestCALine( this.rskData.rskClosure ).rskLetter;
            this.rskLineItemOrig = jQuery.extend( true, {}, this.rskLineItem );
        } else if (this.rskData.rskClosure) {
            this.scope.currentNumber = 0;
            this.scope.letterHighest = this.getHighestCALine( this.rskData.rskClosure ).rskLetter;
        }
        this.loadUILayout();
    }

    /**This function will update the properties in UI layout based on setup*/
    showHideFieldsBasedOnCaType () {
        if ( this.rskType && this.rskType.typeStyle === 'T' ) {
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
        return new Promise((resolve, reject) => {
            let dataSegmentSaved = this.saveCustomElementsData(this.rskLineItem.rskLetter);
            dataSegmentSaved.then(() => {
                let rskClosureList = angular.copy( this.rskData.rskClosure );
                for ( var i = 0; i < rskClosureList.length; i++ ) {
                    rskClosureList[i].revisedDate = this.dateToFrmtDate( rskClosureList[i].revisedDate );
                }
                let params = {
                    "rsklineClsList": rskClosureList,
                    "rsksn":          this.rskRecord.rsksn,
                    "businessUnit":   this.userData.businessUnit,
                    "loginId":        this.userData.loginId
                };

                this.domain.clearMemoText();

                if ( cleanup ) {
                    return super.saveAndCleanup( params, cleanup );
                } else {
                    return this.rskClosureService.saveRskClosure( params )
                        .then( data => {
                            $log.info( 'Received: ', data );
                            let message = data.message;
                            if ( message ) {
                                if ( message.indexOf( "exception" ) >= 0 ) {
                                    this.warningMessage = message;
                                } else {
                                    this.warningMessage = this.vari[0][message];
                                }
                                angular.element( '#warningMessCaClo' ).modal( 'show' );
                                reject('unable to save CA Closure');
                            } else {
                                this.rskData.rskClosure = data.rsklineClsList;
                                this.domain.setIsCaCreating(false);
                                this.domain.setIsCaUpdating(false);
                                if (this.domain.getRskRecord() && this.domain.getRskRecord().rsksn && !this.domain.lockedByOther) {
                                    this.unlockCa(this.domain.getRskRecord().rsksn);
                                }
                                this.updateEffectivenessText ();
                                this.saveCAData().then( () => {
                                    this.resetMemoTextFlags();
                                    resolve([]);
                                });
                            }
                        } );
                }
            });
        });
    }

    saveCAData() {
        return new Promise( (resolve, reject) => {
            let coRecordParams = angular.copy( this.rskRecord );
            coRecordParams.correct = angular.copy(this.rskRecord);
            this.formatDatesDB ( coRecordParams );
            this.formatDatesDB ( coRecordParams.correct );
            coRecordParams.loginId = this.userData.loginId;
            coRecordParams.isCaCreating = false;
            coRecordParams.isCaUpdating = true;
            coRecordParams.userAcceptedAllWarnings = true; // don't want server to validate Identification values again, which has both client & server warning validations
            coRecordParams.businessUnit = this.userData.businessUnit;
            coRecordParams.followupText = this.rskRecord.followupText;
            coRecordParams.effectivenessText = this.rskRecord.effectivenessText;
            this.rskClosureService.saveCaRecord( coRecordParams )
                .then( data => {
                    let message = data.message;
                    if ( message ) {
                        if (this.vari[0][message]) {
                            this.warningMessage = this.vari[0][message];
                        } else {
                            this.warningMessage = message;
                        }
                        angular.element( '#warningMessCaClo' ).modal( 'show' );
                        reject('unable to save CA Closure');
                    } else {
                        this.domain.setIsCaCreating( false );
                        this.domain.setIsCaUpdating( false );
                        this.rskRecord = this.rskData.rskResults = angular.copy( data.rskRecord );
                        this.domain.setCaRecord( this.rskRecord );
                        if (this.domain.getRskRecord() && this.domain.getRskRecord().rsksn && !this.domain.lockedByOther) {
                            this.unlockCa(this.domain.getRskRecord().rsksn);
                        }
                        super.setHeaderInfo( this.rskRecord, this.parentScope );
                        this.updateViews();
                        resolve([]);
                    }
                } );
        });
    }

    clickPrevious () {
        $log.info( 'clickPrevious' );
        let nextLine = this.getPrevCaLine(this.rskData.rskClosure, this.rskLineItem.rskLetter);
        if ( this.scope.currentNumber <= 0 || (!nextLine || !nextLine.rskLetter)) {
            return;
        }
        let self = this;
        this.saveData().then( () => {
            self.scope.currentNumber--;
            //self.rskLineItem = self.getRSKLine( self.rskData.rskClosure, self.getLetterFromNumber( self.scope.currentNumber ) );
            self.rskLineItem = nextLine;
            self.updateViews();
        } );
    }

    clickNext () {
        $log.info( 'clickNext' );
        let nextLine = this.getNextCaLine(this.rskData.rskClosure, this.rskLineItem.rskLetter);
        if ( this.scope.currentNumber < 0 || this.scope.currentNumber >= 701 || (!nextLine || !nextLine.rskLetter) ) {
            return;
        }
        let self = this;
        this.saveData().then( () => {
            self.scope.currentNumber++;
            //self.rskLineItem = self.getRSKLine( self.rskData.rskClosure, self.getLetterFromNumber( self.scope.currentNumber ) );
            self.rskLineItem = nextLine;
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
            //self.rskLineItem = self.getRSKLine( self.rskData.rskClosure, self.getLetterFromNumber( self.scope.currentNumber ) );
            self.rskLineItem = self.getLowestCALine( self.rskData.rskClosure );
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
            //self.rskLineItem = self.getRSKLine( self.rskData.rskClosure, self.scope.letterHighest );
            self.rskLineItem = self.getHighestCALine( self.rskData.rskClosure );
            self.updateViews();
        } );
    }

    clickCancel () {
        $log.info( 'clickCancel' );
        this.rskLineItem = this.rskData.rskClosure[this.scope.currentNumber] = jQuery.extend( true, {}, this.rskLineItemOrig );
        this.domain.clearMemoText();
        this.updateViews();
    }

    updateViews () {
        $log.info( 'updateViews' );
        this.rskLineItemOrig = jQuery.extend( true, {}, this.rskLineItem );
        this.effectivenessAttachSettings.attachmentGrp = this.rskRecord.effectAttachmentGrp;
        this.loadCustomElementsData(this.rskLineItem.rskLetter);
        this.closureAttachSettings.attachmentGrp = this.rskLineItem.attachmentGrp;
        this.resetMemoTextFlags();
        this.loadMemoTextForLetter();
        this.assingViewDataSources( this.adminDrawerView, this.generalView, this.teamRecognitionView, this.d7EffectivenessView);
    }

    updateMemosTextForLetter () {
        if ( this.rskLineItem.isTextRevised == 'T' ) {
            this.domain.setMemoText( this.rskLineItem.closureMtsn, this.rskLineItem.closureComment );
        }

        if ( this.rskLineItem.isCaTextRevised == 'T' ) {
            this.domain.setMemoText( this.rskRecord.effectMtsn, this.rskRecord.effectivenessText );
        }
    }

    loadMemoTextForLetter () {
        let closureMemoReqDto = {
            "moduleType":   "RSK",
            "rStatus":      "A",
            "mtsn":         this.rskLineItem.closureMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( closureMemoReqDto.mtsn != null && closureMemoReqDto.mtsn != 0 ) {
            let closeMemoText = this.domain.getMemoText( closureMemoReqDto.mtsn );

            if ( closeMemoText != null ) {
                this.rskLineItem.closureComment = closeMemoText;
            } else {
                this.rskClosureService.getMemoText( closureMemoReqDto )
                    .then( data => {
                        this.rskLineItem.closureComment = data.text;
                        // this.domain.setMemoText( closureMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.rskLineItem.closureComment = '';
        }

        let effectivenessMemoReqDto = {
            "moduleType":   "RSK",
            "rStatus":      "A",
            "mtsn":         this.rskRecord.effectMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( effectivenessMemoReqDto.mtsn != null && effectivenessMemoReqDto.mtsn != 0 ) {
            let effectMemoText = this.domain.getMemoText( effectivenessMemoReqDto.followupMtsn );

            if ( effectMemoText != null ) {
                this.rskRecord.followupText = effectMemoText;
            } else {
                this.rskClosureService.getMemoText( effectivenessMemoReqDto )
                    .then( data => {
                        this.rskRecord.effectivenessText = data.text;
                        this.domain.setMemoText( effectivenessMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.rskRecord.effectivenessText = '';
        }
    }

    saveClosureAttachments ( attachmentGrp ) {
        this.rskLineItem.attachmentGrp = attachmentGrp;
        this.rskLineItem.isAttachmentRevised = 'T';
        this.dataModified();
    }

    setResetTeamRecognition () {
        let today = new Date();
        this.rskLineItem.teamRecognized === 'T' ? this.rskLineItem.dateTeamRecognized = this.dateToFrmtDate( today ) : this.rskLineItem.dateTeamRecognized = null;
        this.rskLineItem.teamRecognized === 'T' ? this.rskLineItem.teamRecognizedBy = this.userData.loginId : this.rskLineItem.teamRecognizedBy = null;
        for (let i = 0; i < this.rskData.rskClosure.length; i++) {
            if (this.rskLineItem.calineClsPk === this.rskData.rskClosure[i].calineClsPk) {
                this.rskData.rskClosure[i].teamRecognized = this.rskLineItem.teamRecognized;
                this.rskData.rskClosure[i].dateTeamRecognized = this.rskLineItem.dateTeamRecognized;
                this.rskData.rskClosure[i].teamRecognizedBy = this.rskLineItem.teamRecognizedBy;
                break;
            }
        }
        this.dataModified();
    }

    updateClosureComment () {
        this.rskLineItem.isTextRevised = 'T';
        this.dataModified();
    }

    resetMemoTextFlags () {
        if ( this.rskData.rskClosure ) {
            for ( let i = 0; i < this.rskData.rskClosure.length; i++ ) {
                this.rskData.rskClosure[i].isTextRevised = 'F';
                this.rskData.rskClosure[i].isAttachmentRevised = 'F';
            }
        }
        this.rskRecord.isEffectAttachmentRevised = 'F';
    }

    getIsStatusViewOnly () {
        return this.isRskViewOnly || super.objectIsEmpty( this.rskRecord );
    }

    setScreenViewOnly () {
        this.setIsStatusViewOnly( true );
        this.closureAttachSettings.isViewOnly = true;
        this.effectivenessAttachSettings.isViewOnly = true;
        setTimeout(() =>{
            $('#closureComment').attr('contenteditable', false);
            $('#effectivenessText').attr('contenteditable', false);
            if (this.customDataDivArray) {
                this.customDataDivArray.map(e =>{
                    $("#" + e).attr('contenteditable', false);
                });
            }
        });
        let combinedArrayOfAllSection = [ this.adminDrawerView, this.generalView, this.teamRecognitionView, this.d7EffectivenessView, ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
    }

    setIsStatusViewOnly ( disabled ) {
        this.isRskViewOnly = disabled;
        if ((this.rskRecord && this.rskRecord.rskStatus != "WCL") || this.domain.getRskPwadmin().allowProcWcl != "T") {
            disabled = true;
        }
        this.domain.setProcessEnabled( !disabled );
    }

    applyMenuItemAccess () {
        this.domain.userHasEditAccess = false;
        if ( this.isFromCaUIConfig == false ) {
            if ( super.getUserCanViewPage( this, this.userData.menuAccessMap.CAtsClosure336 ) ) {
                if ( super.getUserHasEditAccess( this, this.userData.menuAccessMap.CAtsClosure336 ) ) {
                    this.setIsStatusViewOnly( false );
                    this.domain.userHasEditAccess = true;
                } else {
                    this.setScreenViewOnly();
                }
            } else {
                this.setScreenViewOnly();
                this.warningMessage = this.vari[0].NOT_AUTHORIZED_RSK_CLS;
                this.$state.go( 'error', { "data": this.warningMessage } );
            }
        }
    }

    process (reassignTo) {
        let self = this;
        if (this.validateCaData()) {
            self.saveData().then( () =>{
                let promise1 = self.loadCustomElementsDataForValidation(self.rskData.rskClosure);
                Promise.all( [ promise1 ] ).then( () => {
                    if ( self.validateCaLines() ) {
                        self.processToCLS(reassignTo);
                    }
                });
            } );
        }
    }

    isElementValid(element) {
        $log.info("isElementValid");
        if (element.isRequired && (element.isCustomElement && this.isNullOrEmpty(this.customElementData[element.bindValue]))) {
            this.lookUpUIElementById[element.id].drawRedBorder = true;
            this.validData = false;
            if (element.elementType == 'number') {
                this.warningMessage = this.vari[0].ENTER_VALID_QUANTITY;
            } else {
                this.warningMessage = this.vari[0].ENTER_VALID_VARIABLE;
            }
            if (element.isCustomElement) {
                this.warningMessage = this.warningMessage.replace("%1%", element.label);
            } else {
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0][element.displayLabelID]);
            }
        } else if (element.isRequired) {
            if (this.isNullOrEmpty(element.dataSource[element.bindValue])) {
                this.lookUpUIElementById[element.id].drawRedBorder = true;
            } else if ( element.id === 'caFlwOk' && this.rskRecord.caFlwOk === 'F' ) {
                this.lookUpUIElementById[element.id].drawRedBorder = true;
            } else {
                this.lookUpUIElementById[element.id].drawRedBorder = false;
            }
        } else {
            this.lookUpUIElementById[element.id].drawRedBorder = false;
        }
    }

    validateCaData() {
        let self = this;
        this.warningMessage = "";
        if ( this.rskRecord.effectVerified === 'F' && this.rskType.effectiveness === 'T' ) {
            this.warningMessage = this.vari[0].EFFECTIVENESS_NOT_CONFIRMED;
        } else if ( !this.rskRecord.effectivenessText && this.rskType.mustEnterEffectivenessText === 'T' && this.rskType.effectiveness === 'T' ) {
            this.warningMessage = this.vari[0].ENTER_EFFECTIVENESS_TEXT_WARN;
        }
        this.d7EffectivenessView.forEach(function (element) {
            self.isElementValid(element);
        });
        this.lookUpUIElementById.effectVerified.drawRedBorder = false;
        if ( this.lookUpUIElementById.effectVerified.isRequired && (this.isNullOrEmpty( this.rskRecord.effectVerified ) || this.rskRecord.effectVerified == "F") ) {
            this.lookUpUIElementById.effectVerified.drawRedBorder = true;
        }
        this.lookUpUIElementById.effectivenessText.drawRedBorder = false;
        if ( this.lookUpUIElementById.effectivenessText.isRequired && this.isNullOrEmpty( this.rskRecord.effectivenessText ) ) {
            this.lookUpUIElementById.effectivenessText.drawRedBorder = true;
        }
        if ( this.warningMessage ) {
            angular.element( '#warningMessCaClo' ).modal( 'show' );
            this.warningMessage = self.warningMessage + "";
            setTimeout(() => {
                this.cascope.$apply();
            });
            return false;
        }
        return true;
    }

    validateCaLines () {
        this.warningMessage = '';
        let self = this;
        for ( let i = 0; i < this.rskData.rskClosure.length; i++ ) {
            if ( this.rskData.rskClosure[i].teamRecognized === 'F' && this.rskType.typeStyle === 'T' ) {
                this.warningMessage = this.vari[0].CHECK_TEAM_RECOGNITION_WARN;
            }
            this.validData = true;
            /* Custom Element validation starts */
            //Include all view except adminDrawerView
            this.generalView.forEach(function (element) {
                self.isCustomElementValid(element, self.rskData.rskClosure[i].rskLetter);
            });
            this.teamRecognitionView.forEach(function (element) {
                self.isCustomElementValid(element, self.rskData.rskClosure[i].rskLetter);
            });

            if (!this.validData) {
                //TODO - Navigate to letter where error is occurred
                // this.loadCustomElementsData(this.rskLineItem.rskLetter);
                // this.checkModifyNcline();
                // this.checkViewUpdate();
            }
            /* Custom Element validation ends */
        }

        if ( this.warningMessage ) {
            angular.element( '#warningMessCaClo' ).modal( 'show' );
            self.cascope.$apply(function () {
                self.warningMessage = self.warningMessage + "";
            });
            return false;
        }
        return true;
    }

    /**Draw red asterisk after field label */
    drawAsterisks () {
        this.lookUpUIElementById.teamRecognized.isRequired = ((this.rskType && this.rskType.typeStyle === 'T') ? true : false);
    }

    processToCLS (reassignTo) {
        let params = {
            "nextState":    'CLS',
            "currentState": this.rskRecord.rskStatus,
            "rsksn":        this.rskRecord.rsksn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "reassignTo":   reassignTo,
        };
        this.processCa( params ).then( data => {
            let message = data.message;
            if ( message ) {
                if (message === "ASSIGN_LOGIN") {
                    this.parentScope.forceLoginIdOpen(data.loginIdList);
                } else if ( message.indexOf( "exception" ) >= 0 ) {
                    this.warningMessage = message;
                    angular.element( '#warningMessCaClo' ).modal( 'show' );
                } else {
                    this.warningMessage = this.vari[0][message];
                    angular.element( '#warningMessCaClo' ).modal( 'show' );
                }
            } else {
                this.rskData.rskResults = data.rskRecord;
                this.rskRecord = data.rskRecord;
                this.setScreenViewOnly();
                this.domain.setIsCaCreating(false);
                this.domain.setIsCaUpdating(false);
                if (this.domain.getRskRecord() && this.domain.getRskRecord().rsksn && !this.domain.lockedByOther) {
                    this.unlockCa(this.domain.getRskRecord().rsksn);
                }
                this.domain.currentGridResults[this.domain.currentCaRecordIndex] = this.rskData.rskResults;
                this.domain.setSelectedListRow(this.rskData.rskResults);
                super.setHeaderInfo( this.rskData.rskResults, this.parentScope );
                if (this.domain.getRskReturnState()) {
                    super.returnToParent();
                }
            }
        } );
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout() {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     this.rskType ? this.rskType.type : null,
                "typeRev":      this.rskType ? this.rskType.typeRev : null,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && angular.isString(result.layoutObject)) {
                    let uiLayoutObj = angular.fromJson(result.layoutObject);
                    if (uiLayoutObj) {
                        $log.info("Loading custom layout from server");
                        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.generalView, uiLayoutObj.teamRecognitionView, uiLayoutObj.adminDrawerView, uiLayoutObj.d7EffectivenessView ]);
                        let allDefaultElements = super.createAndLoadLookUpMap([ this.generalView, this.teamRecognitionView, this.adminDrawerView, this.d7EffectivenessView ]);
                        if (uiLayoutObj.generalView) {
                            this.generalView = this.mergeUiLayout(uiLayoutObj.generalView, this.generalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.teamRecognitionView) {
                            this.teamRecognitionView = this.mergeUiLayout(uiLayoutObj.teamRecognitionView, this.teamRecognitionView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.d7EffectivenessView) {
                            this.d7EffectivenessView = this.mergeUiLayout(uiLayoutObj.d7EffectivenessView, this.d7EffectivenessView, allSavedElements, allDefaultElements);
                        }
                    }
                } else {
                    let rskTypeLocal = this.rskType && this.rskType.type ? this.rskType.type : "";
                    $log.info("using default UI Layout for screen:" + params.screenName + " type:" + rskTypeLocal);
                    if (result && result.message) {
                        $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }

                this.assingViewDataSources(this.generalView, this.teamRecognitionView, this.adminDrawerView, this.d7EffectivenessView);
                let combinedArrayOfAllSection = [ this.generalView, this.teamRecognitionView, this.adminDrawerView, this.d7EffectivenessView ];
                this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                setTimeout(() =>{
                    $('#closureComment').attr('contenteditable', !this.lookUpUIElementById["closureComment"].isReadOnly);
                });
                if (this.isFromCaUIConfig) {
                    // this.setScreenViewOnly();
                    this.setIsStatusViewOnly(true);
                    this.uiConfigSetup(); //Only for CaType maintenance
                } else if (this.rskRecord) {
                    if (((this.rskRecord.rskStatus && this.rskRecord.rskStatus != 'WCL') || (this.userData.restrictSupplier && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.rskRecord.caWhoResp, this.enums.MODULE_NAME.CA))) || this.rskData.recordAlreadyLocked) {
                        this.setScreenViewOnly();
                    }

                    if (!this.canEditThisRecord(this.rskRecord)) {
                        this.setScreenViewOnly();
                    }
                }
                this.showHideFieldsBasedOnCaType();
                if (this.rskRecord && this.rskRecord.rsksn > 0) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(this.rskRecord.rsksn).then( data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.warningMessage = this.getVariMessage(data.message);
                                angular.element('#warningMessCaClo').modal('show');
                            } else if ( data.isLocked && this.domain.lockedByOther) {
                                this.setScreenViewOnly(true);
                                if (data.lockedBy != this.userData.loginId) {
                                    this.warningMessage = this.generateRecordLockInfoMessage(data);
                                    angular.element('#warningMessCaClo').modal('show');
                                }
                            } else {
                                if (this.notificationService) {
                                    this.notificationService.subscribe("RSK" + this.rskRecord.rsksn + this.userData.businessUnit, this);
                                }
                            }
                        }
                    });
                }
                let userCanEdit = (this.domain.userHasEditAccess && this.rskRecord && this.rskRecord.rskStatus && !this.rskData.recordAlreadyLocked);
                let canEditWithoutReverse = this.rskRecord.rskStatus != 'VD' && ((this.rskRecord.rskStatus != 'CLS' && this.domain.getRskPwadmin().alwEditWoRev == 'T') ||
                                                (this.rskRecord.rskStatus == 'CLS' && this.domain.getRskPwadmin().alwEditWoRevCls == 'T'));
                this.canEditThisStatus = userCanEdit && (this.rskRecord.rskStatus == "WCL" || canEditWithoutReverse);

                this.enableDisableFields();
                if (this.isViewOnlyUIConfig()) {
                    this.disableValidationIcons(this.adminDrawerView);
                    this.disableValidationIcons(this.generalView);
                    this.disableValidationIcons(this.teamRecognitionView);
                    this.disableValidationIcons(this.d7EffectivenessView);
                }
                this.drawAsterisks();
                this.updateViews();
                this.applyMenuItemAccess();
            });
        });
    }

    setElementState ( element, readOnlyValue, validateValue, forceRequired, editWoRevValue ) {
        if ( readOnlyValue == 'T' || this.getIsStatusViewOnly() ) {
            this.lookUpUIElementById[element].isReadOnly = true;
        } else {
            this.lookUpUIElementById[element].isReadOnly = !( (this.canEditThisStatus && this.rskRecord.rskStatus.match(/^(WCL)$/) ) || ( editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse ) );
        }
        this.lookUpUIElementById[element].validationType = validateValue;
        this.lookUpUIElementById[element].isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById[element].forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById[element].isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById[element].isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById[element].isViewOnlyUser = this.domain.userHasViewAccessCaType;

        //If field is disabled then move that field to side drawer instead of hiding it completely
        if (validateValue == 'D') {
            let alreadyHidden = false;
            for (let i = 0; i < this.adminDrawerView.length; i++) {
                let hiddenElement = this.adminDrawerView[i];
                if (hiddenElement.id === element) {
                    //Field is already in side drawer, then don't do anything
                    alreadyHidden = true;
                    this.lookUpUIElementById[element].isVisible = true;
                }
            }
            if (!alreadyHidden) {
                //Field is on screen, then move field to side drawer
                let elmentToMove = angular.copy(this.lookUpUIElementById[element]);
                delete this.lookUpUIElementById[element];
                elmentToMove.isVisible = true;
                this.criticalView = this.criticalView.filter(function (el) {
                    return el.id != element;
                });
                this.quantityView = this.quantityView.filter(function (el) {
                    return el.id != element;
                });
                this.standardView = this.standardView.filter(function (el) {
                    return el.id != element;
                });
                this.partView = this.partView.filter(function (el) {
                    return el.id != element;
                });
                this.adminDrawerView.push(elmentToMove);
                this.lookUpUIElementById[elmentToMove.id] = elmentToMove;
            }
        }
    }

    enableDisableFields () {
        if (this.rskType) {
            this.rskType.typeStyle === 'T' ? this.lookUpUIElementById.effectivenessText.displayLabelID = "D7_EFFECTIVENESS_COMMENTS" : this.lookUpUIElementById.effectivenessText.displayLabelID = "EFFECTIVENESS_COMMENTS";
            this.setElementState( "effectivenessText", "F", "O", this.rskType.mustEnterEffectivenessText, "F");
            setTimeout(() =>{
                $('#effectivenessText').attr('contenteditable', !this.lookUpUIElementById["effectivenessText"].isReadOnly);
            });
        }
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
        self.rskTypeDomain.recordEdited = true;
        self.rskTypeDomain.saveDataDisable = false;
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
        // this.saveCaType().then(success => {
        //     if (success) {
        this.domain.setCaType(this.rskTypeDomain.currentSelectedRecord);
        this.rskType = this.domain.getRskType();
        this.updateRecordsToElementsRelation();
        let generalView = this.getViewWithoutDataSources(this.generalView);
        let teamRecognitionView = this.getViewWithoutDataSources(this.teamRecognitionView);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);
        let d7EffectivenessView = this.getViewWithoutDataSources(this.d7EffectivenessView);

        let uiLayout = { "generalView": generalView, "teamRecognitionView": teamRecognitionView, "adminDrawerView": adminDrawerView, "d7EffectivenessView": d7EffectivenessView };
        let uiLayoutString = angular.toJson(uiLayout); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     this.rskType.type,
            "typeRev":      this.rskType.typeRev,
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
        //     }
        // });
    }

    getDefaultContacts () {
        if ( this.rskRecord && this.rskRecord.caSupplier ) {
            let params = {
                "supplier":     this.rskRecord.caSupplier,
                "siteCode":     this.isNullOrEmpty( this.rskRecord.siteCode ) ? 'N/A' : this.rskRecord.siteCode,
                "businessUnit": this.rskRecord.businessUnit
            };
            this.dataService.getSupplierDefaultContacts( params ).then( data =>{
                if ( data.data.message ) {
                    this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP;
                    angular.element( '#warningMessCaClo' ).modal( 'show' );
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
    //     if ( !this.isNullOrEmpty( this.rskRecord.rsksn ) && this.rskRecord.rsksn != 0 ) {
    //         if ( this.userData.restrictSupplier && this.defaultContacts.length == 0 ) {
    //             this.warningMessage = this.vari[0].NO_CONTACT_FOR_REASSIGN;
    //             angular.element( '#warningMessCaClo' ).modal( 'show' );
    //         } else {
    //             angular.element( '#reassignModel' ).modal( 'show' );
    //             openReassignModal( this.rskType, this, "RSK" );
    //         }
    //     } else {
    //         this.warningMessage = this.vari[0].SAVE_RSK_FIRST;
    //         angular.element( '#warningMessCaClo' ).modal( 'show' );
    //     }
    // }

    // reassignCa ( newWhoResp ) {
    //     if ( !this.isNullOrEmpty( this.rskRecord.rsksn ) && this.rskRecord.rsksn != 0 ) {
    //         let params = {
    //             "businessUnit":      this.userData.businessUnit,
    //             "supplierNumber":    this.rskRecord.caSupplier,
    //             "rsksn":              this.rskRecord.rsksn,
    //             "reassignComntText": this.reassignComntText ? this.reassignComntText : null,
    //             "newCaWhoResp":      newWhoResp,
    //             "isSupplier":        this.userData.restrictSupplier ? true : false
    //         };
    //         this.dataService.reassignCa( params ).then( data =>{
    //             if ( data.data.message ) {
    //                 this.warningMessage = data.data.message;
    //                 angular.element( '#warningMessCaClo' ).modal( 'show' );
    //             } else {
    //                 this.updateCaRecordFieldAfterReassign( data.data.rskRecord );
    //                 this.warningMessage = this.vari[0].RSK_REASSIGNED_TO + " " + data.data.rskRecord.caWhoResp;
    //                 angular.element( '#warningMessCaClo' ).modal( 'show' );
    //             }
    //         } );
    //     } else {
    //         this.warningMessage = this.vari[0].SAVE_RSK_FIRST;
    //         angular.element( '#warningMessCaClo' ).modal( 'show' );
    //     }
    // }

    // updateCaRecordFieldAfterReassign ( rskRecord ) {
    //     this.rskRecord.whoModified = rskRecord.whoModified;
    //     this.rskRecord.dateModified = rskRecord.dateModified;
    //     this.rskRecord.revision = rskRecord.revision;
    //     this.rskRecord.nextEscDate = rskRecord.nextEscDate;
    //     this.rskRecord.lastEscLoginId = rskRecord.lastEscLoginId;
    //     this.rskRecord.caWhoResp = rskRecord.caWhoResp;
    //     this.rskRecord.correctPk = rskRecord.correctPk;
    //     super.setHeaderInfo( this.rskRecord, this.parentScope );
    // }

    contWithoutSave() {
        this.continueWithoutSaving = true;
        angular.element('#warnOnUnSavedData').modal('hide');
        if (this.goingToStateWithoutSaving) {
            this.$state.go(this.goingToStateWithoutSaving, {});
            this.domain.setIsCaCreating( false );
            this.domain.setIsCaUpdating( false );
            this.rskLineItem = this.rskData.rskClosure[this.scope.currentNumber] = jQuery.extend( true, {}, this.rskLineItemOrig );
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                if (event) {
                    //Warn user if leaving without saving
                    if (!this.isFromCaUIConfig && this.rskRecord && this.rskRecord.rsksn && this.domain.getIsCaUpdating() && !this.continueWithoutSaving) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        this.warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        angular.element('#warnOnUnSavedData').modal('show');
                        break;
                    }
                }
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                // this.saveData();
                if ( ( !super.getGoingToState().includes( "app.correctiveaction" ) || super.getGoingToState().includes( "app.correctiveaction.calist" ) ) && this.rskRecord && this.rskRecord.rsksn > 0 ) {
                    super.unlockCa( this.rskRecord.rsksn );
                } else {
                    this.updateMemosTextForLetter();
                }
                if ( !super.getGoingToState().includes( "app.correctiveaction" ) ) {
                    this.domain.setCaReturnState(null);
                    this.domain.clearPreviousStateData();
                }
                this.domain.lockedByOther = false;
                if (this.rskRecord) {
                    this.notificationService.unsubscribe("RSK" + this.rskRecord.rsksn + this.userData.businessUnit, this);
                }
                doLogout = false;
                break;
            case "tip:download":
                if ( this.closureAttachSettings.viewingDoc || this.effectivenessAttachSettings.viewingDoc) {
                    this.closureAttachSettings.viewingDoc = false;
                    this.effectivenessAttachSettings.viewingDoc = false;
                    doLogout = false;
                }
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                if ( this.rskRecord && this.rskRecord.rsksn > 0 ) {
                    this.saveData( true );
                    super.unlockCa( this.rskRecord.rsksn );
                    if (this.rskRecord) {
                        this.notificationService.unsubscribe("RSK" + this.rskRecord.rsksn + this.userData.businessUnit, this);
                    }
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    dataModified () {
        this.userAcceptedClientWarnings = false;
        this.domain.setIsCaUpdating( true );
        //Lock the record
        if (this.domain.lockedSn != this.rskRecord.rsksn) {
            super.lockCa(this.rskRecord.rsksn);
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

export default RskClosureController;
