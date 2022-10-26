// LINT_TAG B5F8ED3CD02BD008C432E90CCF5B66FC17ED685D01E57F59F3614475BB0F942E
'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
// import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import lodash from 'lodash';

class CaClosureController extends CorrectiveActionController {
    constructor ( caClosureService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $location, $timeout, caTypeDomain, messageDialogBoxService, $compile, notificationService ) {
        super( 'caClosure', dataService, correctiveactiondomain, caClosureService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService, $compile, notificationService );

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

        this.domain.sName = $state.current.name;

        this.domain.defaultContacts = [];

        if (this.$state.current.name.includes('catypeuiconfig')) {
            this.isFromCaUIConfig = true;
            this.domain.clear();
            this.caTypeDomain = caTypeDomain;
            this.domain.setCaType(this.caTypeDomain.currentSelectedRecord);
            this.caType = this.domain.getCaType();
            // this.caTypeOrig = angular.copy(this.caType);

            $scope.$on('CANCEL_CA_TYPE_CHANGES', () => {
                // this.caTypeDomain.currentSelectedRecord = angular.merge(this.caTypeDomain.currentSelectedRecord, this.caTypeOrig);
                this.$state.go( this.stateName, {}, { "reload": this.stateName } );
            });

            $scope.$on('CA_TYPE_RECORD_CHANGED', () => {
                // this.caTypeOrig = angular.copy(this.caTypeDomain.currentSelectedRecord);
            });

            $scope.$on('CA_TYPE_RECORD_CHANGED_CHILD', () => {
                this.$state.go( this.stateName, {}, { "reload": this.stateName } );
            });

            this.setLanguageFromUiConfiguration();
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
            self.domain.clearMemoText();
            self.activate();
        } );

        $scope.$on( 'CA_RECORD_SAVE', function () {
            self.saveData().then(data => {
                self.resetMemoTextFlags();
            });
        } );

        $scope.$on('SAVE_CONFIGURATION', function () {
            self.saveConfiguration();
        });

        $scope.$on( 'CA_RECORD_PROCESS', function (event, opt) {
            if (opt && opt.assignTo) {
                console.log("child", opt.assignTo);
                self.process(opt.assignTo);
            } else {
                self.process();
            }
        } );

        $scope.$on('CA_REASSIGNED', function () {
            self.$state.go(self.stateName, {}, { "reload": self.stateName });
        });

        $scope.$on('UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("CAClosureParentId", displayAdminPane);
        this.populateDateEffectivenessDueVaule();

        this.activate();
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "caTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
    }

    activate () {
        super.activate();
        this.initAttachmentBars();
        this.initUISortingOptions();
        this.bindDataToScreen();
        if ( this.caRecord && this.caRecord.casn > 0 ) {
            // super.lockCa( this.caRecord.casn );
            super.setHeaderInfo(this.caRecord, this.parentScope);
        }
    }

    populateEscalationDate() {
        if (this.caType && this.caRecord && this.caType.caTypeExt && this.caType.effectiveness == 'T'
        && this.caRecord.caStatus == "WCL" && this.caType.caTypeExt.useDateEffectivenessDue && this.caType.caTypeExt.useDateEffectivenessDue == 'T') {
            this.caRecord.nextEscDate = this.caRecord.dateEffectivenessDue;
            this.caRecord.lastEscLoginid = null;
        }
    }

    DateEffectivenessDueModified() {
        this.populateEscalationDate();
        this.dataModified();
    }

    populateDateEffectivenessDueVaule() {
        if (this.caType && this.caRecord && this.caType.effectiveness == 'T'
            && this.caRecord.caStatus == "WCL" && !this.caRecord.dateEffectivenessDue) {
            let targetDate = new Date();
            targetDate.setDate(targetDate.getDate() + (this.caType.caTypeExt.dfltEffectivenessDays ? this.caType.caTypeExt.dfltEffectivenessDays  : 0));
            this.caRecord.dateEffectivenessDue = targetDate;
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
        this.caRecord.effectAttachmentGrp = attachmentGrp;
        this.caRecord.isEffectAttachmentRevised = 'T';
        this.dataModified();
    }

    setResetEffectiveness () {
        let today = new Date();
        this.caRecord.effectVerified === 'T' ? this.caRecord.dateEffectVerified = today : this.caRecord.dateEffectVerified = null;
        this.caRecord.effectVerified === 'T' ? this.caRecord.effectVerifiedBy = this.userData.loginId : this.caRecord.effectVerifiedBy = null;
        this.dataModified();
    }

    updateEffectivenessText () {
        this.caRecord.isEffectTextRevised = 'T';
        this.dataModified();
    }

    defaultUiFields () {
        this.adminDrawerView = [

        ];
        this.d7EffectivenessView = [
            {
                "id":                      "effectVerified",
                "elementType":             "checkbox",
                "displayLabelID":          "CA_EFFECTIVENESS_VERIFIED",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caRecord",
                "bindValue":               "effectVerified",
                "isRequired":              this.caType && this.caType.effectiveness === 'T',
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
                "elementType":             "input",
                "displayLabelID":          "DATE_EFFECTIVENESS_DUE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caRecord",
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
                "dataSourceName":          "caRecord",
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
                "dataSourceName":          "caRecord",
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
                "dataSourceName":          "caRecord",
                "attachmentSettingsName":  "effectivenessAttachSettings",
                "attachmentSaveEventName": "saveEffectivenessAttachments",
                "isRequired":              this.caType && this.caType.mustEnterEffectivenessText === 'T' && this.caType.effectiveness === 'T',
                "drawRedBorder":           false,
                "ngChangeEventName":       "updateEffectivenessText",
                "bindValue":               "effectivenessText",
                "zoomMemoEventName":       "openZoomMemoForm",
                "disableResize":           this.isFromCaUIConfig || this.isViewOnlyUIConfig(),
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
                "id":                      "caLetter",
                "elementType":             "input",
                "displayLabelID":          "LETTER",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "caLineItem",
                "bindValue":               "caLetter",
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
                "dataSourceName":          "caLineItem",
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
                "dataSourceName":          "caLineItem",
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
                "isReadOnly":              false,
                "attachmentSettingsName":  "closureAttachSettings",
                "attachmentSaveEventName": "saveClosureAttachments",
                "dataSourceName":          "caLineItem",
                "bindValue":               "closureComment",
                "width":                   "col-md-12", //default is 'col-xs-12 col-sm-6 col-md-4'
                "ngChangeEventName":       "updateClosureComment",
                "zoomMemoEventName":       "openZoomMemoForm",
                "disableResize":           this.isFromCaUIConfig || this.isViewOnlyUIConfig(),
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
                "dataSourceName":          "caLineItem",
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
                "dataSourceName":          "caLineItem",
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

        if (this.isFromCaUIConfig && this.caTypeDomain) {
            [ ...this.d7EffectivenessView,
                ...this.generalView,
                ...this.teamRecognitionView
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "caTypeDomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    drilldownRevisedBy () {
        if (this.caRecord && this.caLineItem) {
            this.findFormLoaded.infoDrillDown = true;
            this.timeout(() => { //Timeout will push the execution until find form is loaded in DOM
                this.viewInfoDrilldown( this.caLineItem.revisedBy, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
            }, 0);
        }
    }

    drilldownTeamRecognizedBy () {
        if (this.caRecord && this.caLineItem) {
            this.findFormLoaded.infoDrillDown = true;
            this.timeout(() => { //Timeout will push the execution until find form is loaded in DOM
                this.viewInfoDrilldown( this.caLineItem.teamRecognizedBy, this.vari[0].RECOGNITION_PERFORMED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
            }, 0);
        }
    }

    drilldownEffectVerifiedBy () {
        if (this.caRecord) {
            this.findFormLoaded.infoDrillDown = true;
            this.timeout(() => { //Timeout will push the execution until find form is loaded in DOM
                this.viewInfoDrilldown( this.caRecord.effectVerifiedBy, this.vari[0].EFFECTIVENESS_VERIFIED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
            }, 0);
        }
    }

    initAttachmentBars () {
        let isViewOnly = this.isFromCaUIConfig || this.isViewOnlyUIConfig() || !this.domain.relatedCaTypeAllowsEdit;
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

        this.effectivenessAttachSettings = {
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
        this.setupAttachBars( this.effectivenessAttachSettings );
    }

    assingViewDataSources ( adminDrawerView, generalView, teamRecognitionView, d7EffectivenessView) {
        this.assignUILayoutDataSources( adminDrawerView );
        this.assignUILayoutDataSources( generalView );
        this.assignUILayoutDataSources( teamRecognitionView );
        this.assignUILayoutDataSources( d7EffectivenessView);
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.generalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.teamRecognitionView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.d7EffectivenessView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    /** bindDataToScreen binds the CADiscrepancy information to the UI: Fields, grids and the CADiscrepancy Objective attachment bar. */
    bindDataToScreen () {
        this.caData = this.domain.getCaData();
        this.caLineItem = this.getCALine( this.caData.caClosure, this.getLowestCALine( this.caData.caClosure ).caLetter );
        if ( !this.objectIsEmpty( this.caLineItem ) ) {
            this.scope.currentNumber = 0;
            this.scope.letterHighest = this.getHighestCALine( this.caData.caClosure ).caLetter;
            this.caLineItemOrig = jQuery.extend( true, {}, this.caLineItem );
        } else if (this.caData.caClosure) {
            this.scope.currentNumber = 0;
            this.scope.letterHighest = this.getHighestCALine( this.caData.caClosure ).caLetter;
        }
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

    saveData ( cleanup ) {
        return new Promise((resolve, reject) => {
            let dataSegmentSaved = this.saveCustomElementsData(this.caLineItem.caLetter);
            dataSegmentSaved.then(() => {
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
                    return super.saveAndCleanup( params, cleanup );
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
                                angular.element( '#warningMessCaClo' ).modal( 'show' );
                                reject('unable to save CA Closure');
                            } else {
                                this.caData.caClosure = data.calineClsList;
                                this.caLineItem = this.getCALineItem( this.getLetterFromNumber( this.scope.currentNumber ) );
                                this.domain.setIsCaCreating(false);
                                this.domain.setIsCaUpdating(false);
                                if (this.domain.getCaRecord() && this.domain.getCaRecord().casn && !this.domain.lockedByOther) {
                                    this.unlockCa(this.domain.getCaRecord().casn);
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
            //if auto processing flags are not resetting properly. setting default to false as closure does not have follow  up editability.
            this.caRecord.isFollowupTextRevised = "F";
            this.caRecord.isFollowupAttachmentRevised = "F";
            let coRecordParams = angular.copy( this.caRecord );
            coRecordParams.correct = angular.copy(this.caRecord);
            this.formatDatesDB ( coRecordParams );
            this.formatDatesDB ( coRecordParams.correct );
            coRecordParams.loginId = this.userData.loginId;
            coRecordParams.isCaCreating = false;
            coRecordParams.isCaUpdating = true;
            coRecordParams.userAcceptedAllWarnings = true; // don't want server to validate Identification values again, which has both client & server warning validations
            coRecordParams.businessUnit = this.userData.businessUnit;
            coRecordParams.followupText = this.caRecord.followupText;
            coRecordParams.effectivenessText = this.caRecord.effectivenessText;
            this.caClosureService.saveCaRecord( coRecordParams )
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
                        this.caRecord = this.caData.caResults = angular.copy( data.caRecord );
                        this.formatDatesUX(this.caRecord);
                        this.domain.setCaRecord( this.caRecord );
                        if (this.domain.getCaRecord() && this.domain.getCaRecord().casn && !this.domain.lockedByOther) {
                            this.unlockCa(this.domain.getCaRecord().casn);
                        }
                        super.setHeaderInfo( this.caRecord, this.parentScope );
                        this.updateViews();
                        resolve([]);
                    }
                } );
        });
    }

    clickPrevious () {
        $log.info( 'clickPrevious' );
        let nextLine = this.getPrevCaLine(this.caData.caClosure, this.caLineItem.caLetter);
        if ( this.scope.currentNumber <= 0 || (!nextLine || !nextLine.caLetter)) {
            return;
        }
        let self = this;
        this.saveData().then( () => {
            self.scope.currentNumber--;
            // self.caLineItem = nextLine;
            self.caLineItem = self.getCALineItem( self.getLetterFromNumber( self.scope.currentNumber ) );
            self.updateViews();
        } );
    }

    clickNext () {
        $log.info( 'clickNext' );
        let nextLine = this.getNextCaLine(this.caData.caClosure, this.caLineItem.caLetter);
        if ( this.scope.currentNumber < 0 || this.scope.currentNumber >= 701 || (!nextLine || !nextLine.caLetter) ) {
            return;
        }
        let self = this;
        this.saveData().then( () => {
            self.scope.currentNumber++;
            // self.caLineItem = nextLine;
            self.caLineItem = self.getCALineItem( self.getLetterFromNumber( self.scope.currentNumber ) );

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
            //self.caLineItem = self.getCALine( self.caData.caClosure, self.getLetterFromNumber( self.scope.currentNumber ) );
            self.caLineItem = self.getLowestCALine( self.caData.caClosure );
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
            //self.caLineItem = self.getCALine( self.caData.caClosure, self.scope.letterHighest );
            self.caLineItem = self.getHighestCALine( self.caData.caClosure );
            self.updateViews();
        } );
    }

    clickCancel () {
        $log.info( 'clickCancel' );
        this.caLineItem = this.caData.caClosure[this.scope.currentNumber] = jQuery.extend( true, {}, this.caLineItemOrig );
        this.domain.clearMemoText();
        this.updateViews();
    }

    getCALineItem ( currentLetter ) {
        if ( currentLetter != '' ) {
            if ( this.caData.caClosure && this.caData.caClosure.length > 0 ) {
                for ( let i = 0; i < this.caData.caClosure.length; i++ ) {
                    if ( this.caData.caClosure[i].caLetter === currentLetter ) {
                        return this.caData.caClosure[i];
                    }
                }
            }
        }
        return {};
    }

    getLetterFromNumber ( currentNumber ) {
        if ( currentNumber < 0 ) {
            return '';
        }
        let firstLetter = '';
        let secondLetter = '';
        if ( currentNumber / 26 < 1 ) {
            firstLetter = '';
        } else {
            firstLetter = String.fromCharCode( ( currentNumber / 26 ) + 64 );
        }
        secondLetter = String.fromCharCode( ( currentNumber % 26 ) + 65 );
        return firstLetter + secondLetter;
    }

    updateViews () {
        $log.info( 'updateViews' );
        this.caLineItemOrig = jQuery.extend( true, {}, this.caLineItem );
        this.effectivenessAttachSettings.attachmentGrp = this.caRecord ? this.caRecord.effectAttachmentGrp : 0;
        if (this.caRecord && this.caLineItem) {
            this.loadCustomElementsData(this.caLineItem.caLetter);
        }
        this.closureAttachSettings.attachmentGrp = this.caRecord ? this.caLineItem.attachmentGrp : 0;
        if (this.caRecord && this.caLineItem) {
            this.caRecord.dateEffectivenessDue = this.caRecord.dateEffectivenessDue ? this.dateToFrmtDate( this.caRecord.dateEffectivenessDue ) : null;
            this.resetMemoTextFlags();
            this.timeout(() => {
                this.loadMemoTextForLetter();
            }, 100);
        }
        this.assingViewDataSources( this.adminDrawerView, this.generalView, this.teamRecognitionView, this.d7EffectivenessView);
        this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
    }

    updateMemosTextForLetter () {
        if ( this.caLineItem.isTextRevised == 'T' ) {
            this.domain.setMemoText( this.caLineItem.closureMtsn, this.caLineItem.closureComment );
        }

        if ( this.caLineItem.isCaTextRevised == 'T' ) {
            this.domain.setMemoText( this.caRecord.effectMtsn, this.caRecord.effectivenessText );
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
                this.caClosureService.getMemoText( closureMemoReqDto )
                    .then( data => {
                        this.caLineItem.closureComment = data.text;
                        // this.domain.setMemoText( closureMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.caLineItem.closureComment = '';
        }

        let effectivenessMemoReqDto = {
            "moduleType":   "CA",
            "rStatus":      "A",
            "mtsn":         this.caRecord.effectMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( effectivenessMemoReqDto.mtsn != null && effectivenessMemoReqDto.mtsn != 0 ) {
            let effectMemoText = this.domain.getMemoText( effectivenessMemoReqDto.followupMtsn );

            if ( effectMemoText != null ) {
                this.caRecord.followupText = effectMemoText;
            } else {
                this.caClosureService.getMemoText( effectivenessMemoReqDto )
                    .then( data => {
                        this.caRecord.effectivenessText = data.text;
                        this.domain.setMemoText( effectivenessMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.caRecord.effectivenessText = '';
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
        for (let i = 0; i < this.caData.caClosure.length; i++) {
            if (this.caLineItem.calineClsPk === this.caData.caClosure[i].calineClsPk) {
                this.caData.caClosure[i].teamRecognized = this.caLineItem.teamRecognized;
                this.caData.caClosure[i].dateTeamRecognized = this.caLineItem.dateTeamRecognized;
                this.caData.caClosure[i].teamRecognizedBy = this.caLineItem.teamRecognizedBy;
                break;
            }
        }
        this.dataModified();
    }

    updateClosureComment () {
        this.caLineItem.isTextRevised = 'T';
        this.dataModified();
    }

    resetMemoTextFlags () {
        if ( this.caData.caClosure ) {
            for ( let i = 0; i < this.caData.caClosure.length; i++ ) {
                this.caData.caClosure[i].isTextRevised = 'F';
                this.caData.caClosure[i].isAttachmentRevised = 'F';
            }
        }
        this.caRecord.isEffectAttachmentRevised = 'F';
    }

    getIsStatusViewOnly () {
        return this.isCaViewOnly || super.objectIsEmpty( this.caRecord );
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
        disabled = disabled || !this.domain.relatedCaTypeAllowsEdit;
        this.isCaViewOnly = disabled;
        if ((this.caRecord && this.caRecord.caStatus != "WCL") || this.domain.getCaPwadmin().allowProcWcl != "T") {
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
                this.warningMessage = this.vari[0].NOT_AUTHORIZED_CA_CLS;
                this.$state.go( 'error', { "data": this.warningMessage } );
            }
        }
    }

    process (reassignTo) {
        let self = this;
        if (this.validateCaData()) {
            self.saveData().then( () =>{
                let promise1 = self.loadCustomElementsDataForValidation(self.caData.caClosure);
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
            } else if ( element.id === 'caFlwOk' && this.caRecord.caFlwOk === 'F' ) {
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
        if ( this.caRecord.effectVerified === 'F' && this.caType.effectiveness === 'T' ) {
            this.warningMessage = this.vari[0].EFFECTIVENESS_NOT_CONFIRMED;
        } else if ( !this.caRecord.effectivenessText && this.caType.mustEnterEffectivenessText === 'T' && this.caType.effectiveness === 'T' ) {
            this.warningMessage = this.vari[0].ENTER_EFFECTIVENESS_TEXT_WARN;
        }
        this.d7EffectivenessView.forEach(function (element) {
            self.isElementValid(element);
        });
        this.lookUpUIElementById.effectVerified.drawRedBorder = false;
        if ( this.lookUpUIElementById.effectVerified.isRequired && (this.isNullOrEmpty( this.caRecord.effectVerified ) || this.caRecord.effectVerified == "F") ) {
            this.lookUpUIElementById.effectVerified.drawRedBorder = true;
        }
        this.lookUpUIElementById.effectivenessText.drawRedBorder = false;
        if ( this.lookUpUIElementById.effectivenessText.isRequired && this.isNullOrEmpty( this.caRecord.effectivenessText ) ) {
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
        for ( let i = 0; i < this.caData.caClosure.length; i++ ) {
            if ( this.caData.caClosure[i].teamRecognized === 'F' && this.caType.typeStyle === 'T' ) {
                this.warningMessage = this.vari[0].CHECK_TEAM_RECOGNITION_WARN;
            }
            this.validData = true;
            /* Custom Element validation starts */
            //Include all view except adminDrawerView
            this.generalView.forEach(function (element) {
                self.isCustomElementValid(element, self.caData.caClosure[i].caLetter);
            });
            this.teamRecognitionView.forEach(function (element) {
                self.isCustomElementValid(element, self.caData.caClosure[i].caLetter);
            });

            if (!this.validData) {
                //TODO - Navigate to letter where error is occurred
                // this.loadCustomElementsData(this.caLineItem.caLetter);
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
        this.lookUpUIElementById.teamRecognized.isRequired = ((this.caType && this.caType.typeStyle === 'T') ? true : false);
    }

    processToCLS (reassignTo) {
        let params = {
            "nextState":    'CLS',
            "currentState": this.caRecord.caStatus,
            "casn":         this.caRecord.casn,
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
                this.caData.caResults = data.caRecord;
                this.caRecord = data.caRecord;
                this.setScreenViewOnly();
                this.domain.setIsCaCreating(false);
                this.domain.setIsCaUpdating(false);
                if (this.domain.getCaRecord() && this.domain.getCaRecord().casn && !this.domain.lockedByOther) {
                    this.unlockCa(this.domain.getCaRecord().casn);
                }
                this.domain.currentGridResults[this.domain.currentCaRecordIndex] = this.caData.caResults;
                this.domain.setSelectedListRow(this.caData.caResults);
                super.setHeaderInfo( this.caData.caResults, this.parentScope );
                if (this.domain.getCaReturnState()) {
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
                "typeCode":     this.caType ? this.caType.type : null,
                "typeRev":      this.caType ? this.caType.typeRev : null,
                "businessUnit": this.caType ? this.caType.businessUnit : null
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
                    let caTypeLocal = this.caType && this.caType.type ? this.caType.type : "";
                    $log.info("using default UI Layout for screen:" + params.screenName + " type:" + caTypeLocal);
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
                } else if (this.caRecord) {
                    if ((this.caRecord.caStatus && this.caRecord.caStatus != 'WCL') || this.caData.recordAlreadyLocked) {
                        this.setScreenViewOnly();
                    } else if (this.userData.restrictSupplier) {
                        this.isValidUserForSupplierSite(this.caRecord.caSupplier, this.caRecord.siteCode, this.userData.businessUnitObj.activateSupplierBySiteCode, this.caRecord.caWhoResp,
                            this.userData.businessUnit, this.enums.MODULE_NAME.CA, this.userData.loginId).then(data => {
                            if (!data) {
                                this.setScreenViewOnly();
                            }
                        });
                    }

                    if (!this.canEditThisRecord(this.caRecord)) {
                        this.setScreenViewOnly();
                    }
                }
                this.showHideFieldsBasedOnCaType();
                if (this.caRecord && this.caRecord.casn > 0) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(this.caRecord.casn).then( data => {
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
                                    this.notificationService.subscribe("CA" + this.caRecord.casn + this.userData.businessUnit, this);
                                }
                            }
                        }
                    });
                }
                let userCanEdit = (this.domain.userHasEditAccess && this.caRecord && this.caRecord.caStatus && !this.caData.recordAlreadyLocked && this.domain.relatedCaTypeAllowsEdit);
                let canEditWithoutReverse = this.caRecord && this.caRecord.caStatus != 'VD' && ((this.caRecord.caStatus != 'CLS' && this.domain.getCaPwadmin().alwEditWoRev == 'T') ||
                                                (this.caRecord.caStatus == 'CLS' && this.domain.getCaPwadmin().alwEditWoRevCls == 'T'));
                this.canEditThisStatus = userCanEdit && (this.caRecord.caStatus == "WCL" || canEditWithoutReverse);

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
            this.lookUpUIElementById[element].isReadOnly = !( (this.canEditThisStatus && this.caRecord.caStatus.match(/^(WCL)$/) ) || ( editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse ) );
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
        if (this.caType) {
            this.caType.typeStyle === 'T' ? this.lookUpUIElementById.effectivenessText.displayLabelID = "D7_EFFECTIVENESS_COMMENTS" : this.lookUpUIElementById.effectivenessText.displayLabelID = "EFFECTIVENESS_COMMENTS";
            this.setElementState( "effectivenessText", "F", "O", this.caType.mustEnterEffectivenessText, "F");
        } else {
            this.lookUpUIElementById["effectivenessText"].isReadOnly = true;
            this.lookUpUIElementById["closureComment"].isReadOnly = true;
        }
        if (this.isFromCaUIConfig || !this.domain.relatedCaTypeAllowsEdit ) {
            this.lookUpUIElementById["effectVerified"].isReadOnly = true;
            this.lookUpUIElementById["teamRecognized"].isReadOnly = true;
            this.lookUpUIElementById["dateEffectivenessDue"].isReadOnly = true;
            this.lookUpUIElementById["effectivenessText"].isReadOnly = true;
            this.lookUpUIElementById["closureComment"].isReadOnly = true;
        }
        setTimeout(() =>{
            $('#effectivenessText').attr('contenteditable', !this.lookUpUIElementById["effectivenessText"].isReadOnly);
            $('#closureComment').attr('contenteditable', !this.lookUpUIElementById["closureComment"].isReadOnly);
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
        // this.saveCaType().then(success => {
        //     if (success) {
        this.domain.setCaType(this.caTypeDomain.currentSelectedRecord);
        this.caType = this.domain.getCaType();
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
            "typeCode":     this.caType.type,
            "typeRev":      this.caType.typeRev,
            "businessUnit": this.caType.businessUnit,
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
        if ( this.caRecord && this.caRecord.caSupplier ) {
            let params = {
                "supplier":     this.caRecord.caSupplier,
                "siteCode":     this.isNullOrEmpty( this.caRecord.siteCode ) ? this.userData.businessUnitObj.defaultSiteCode : this.caRecord.siteCode,
                "businessUnit": this.caRecord.businessUnit
            };
            this.dataService.getSupplierDefaultContacts( params ).then( data =>{
                if ( data.data.message ) {
                    this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP;
                    angular.element( '#warningMessCaClo' ).modal( 'show' );
                } else {
                    if ( data.data.contactList.length > 0 ) {
                        this.domain.defaultContacts[0] = data.data.contactList[0];
                        if ( data.data.contactList[1] ) {
                            this.domain.defaultContacts[1] = data.data.contactList[1];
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
    //             angular.element( '#warningMessCaClo' ).modal( 'show' );
    //         } else {
    //             angular.element( '#reassignModel' ).modal( 'show' );
    //             openReassignModal( this.caType, this, "CA" );
    //         }
    //     } else {
    //         this.warningMessage = this.vari[0].SAVE_CA_FIRST;
    //         angular.element( '#warningMessCaClo' ).modal( 'show' );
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
    //                 angular.element( '#warningMessCaClo' ).modal( 'show' );
    //             } else {
    //                 this.updateCaRecordFieldAfterReassign( data.data.caRecord );
    //                 this.warningMessage = this.vari[0].CA_REASSIGNED_TO + " " + data.data.caRecord.caWhoResp;
    //                 angular.element( '#warningMessCaClo' ).modal( 'show' );
    //             }
    //         } );
    //     } else {
    //         this.warningMessage = this.vari[0].SAVE_CA_FIRST;
    //         angular.element( '#warningMessCaClo' ).modal( 'show' );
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

    contWithoutSave() {
        this.continueWithoutSaving = true;
        angular.element('#warnOnUnSavedData').modal('hide');
        if (this.goingToStateWithoutSaving) {
            cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                this.$state.go(this.goingToStateWithoutSaving, {});
                this.domain.setIsCaCreating( false );
                this.domain.setIsCaUpdating( false );
                if (this.caRecord) {
                    this.caLineItem = this.caData.caClosure[this.scope.currentNumber] = jQuery.extend( true, {}, this.caLineItemOrig );
                }
            });
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                if (event) {
                    //Warn user if leaving without saving
                    if ((!this.isFromCaUIConfig && this.caRecord && this.caRecord.casn && this.domain.getIsCaUpdating() && !this.continueWithoutSaving) ||
                        (this.isFromCaUIConfig && this.caTypeDomain.recordEdited && !this.continueWithoutSaving)) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        this.warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        angular.element('#warnOnUnSavedData').modal('show');
                        break;
                    } else if (this.isFromCaUIConfig && this.caTypeDomain.recordEdited && this.continueWithoutSaving) {
                        this.caTypeDomain.currentSelectedRecord = angular.merge(this.caTypeDomain.currentSelectedRecord, this.caTypeDomain.currentSelectedRecordOriginalData);
                        this.caTypeDomain.clearFlags();
                    }
                }
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                // this.saveData();
                if ( ( !super.getGoingToState().includes( "app.correctiveaction" ) || super.getGoingToState().includes( "app.correctiveaction.calist" ) ) && this.caRecord && this.caRecord.casn > 0 ) {
                    super.unlockCa( this.caRecord.casn );
                } else {
                    this.updateMemosTextForLetter();
                }
                if ( !super.getGoingToState().includes( "app.correctiveaction" ) ) {
                    this.domain.setCaReturnState(null);
                    this.domain.clearPreviousStateData();
                }
                this.domain.lockedByOther = false;
                if (this.caRecord) {
                    this.notificationService.unsubscribe("CA" + this.caRecord.casn + this.userData.businessUnit, this);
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
                if ( this.caRecord && this.caRecord.casn > 0 ) {
                    this.saveData( true );
                    super.unlockCa( this.caRecord.casn );
                    if (this.caRecord) {
                        this.notificationService.unsubscribe("CA" + this.caRecord.casn + this.userData.businessUnit, this);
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
        if (this.domain.lockedSn != this.caRecord.casn) {
            super.lockCa(this.caRecord.casn);
        }
    }

    openZoomMemoForm ( element ) {
        if (this.caRecord) {
            this.zoomElement = element;
            angular.element( "#zoomMemo" ).modal( "show" );
            openZoomMemoForm( this );
        }
    }

    displayErrorMessage ( message ) {
        this.warningMessage = message;
        angular.element( '#warningMessCaClo' ).modal( 'show' );
    }
}

export default CaClosureController;
