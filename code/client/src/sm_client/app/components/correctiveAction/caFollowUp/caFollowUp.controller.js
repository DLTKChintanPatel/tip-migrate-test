// LINT_TAG 6A2D644172A7DCB94FF31B7A7EE046C001536F429F6500D0E7A901D5689EACD0
'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
// import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { openCa6mPopUp } from '../ca6mPopUp/ca6mPopUp.controller';

class CaFollowUpController extends CorrectiveActionController {
    constructor ( caFollowUpService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $location, $timeout, caTypeDomain, messageDialogBoxService, $compile, notificationService ) {
        super( 'caFollowUp', dataService, correctiveactiondomain, caFollowUpService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService, $compile, notificationService );
        this.stateName = $state.current.name;
        this.stateParams = $stateParams;
        this.location = $location;
        this.caFollowUpService = caFollowUpService;
        this.caPwadmin = this.domain.getCaPwadmin();
        this.isFromCaUIConfig = false;
        this.setIsStatusViewOnly( false );
        this.standardTextGridContainer = "standardTextGridContainer";
        this.standardTextGridData = [];
        this.parentScope = $scope.$parent.$parent.vm;
        this.canEditThisStatus = false;
        this.savedDataWarningMsgs = [];
        this.userAcceptedClientWarnings = false;

        this.domain.sName = $state.current.name;

        if (this.$state.current.name.includes('catypeuiconfig')) {
            this.isFromCaUIConfig = true;
            this.domain.clear();
            this.caTypeDomain = caTypeDomain;
            this.domain.setCaType(this.caTypeDomain.currentSelectedRecord);

            $scope.$on('CANCEL_CA_TYPE_CHANGES', () => {
                this.$state.go( this.stateName, {}, { "reload": this.stateName } );
            });

            $scope.$on('CA_TYPE_RECORD_CHANGED_CHILD', () => {
                this.$state.go( this.stateName, {}, { "reload": this.stateName } );
            });
        }

        $scope.$on( 'tip:logout', () => {
            $log.info( "caFollowUp tip:logout" );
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

        $scope.$on('SAVE_CONFIGURATION', function () {
            self.saveConfiguration();
        });

        this.defaultContacts = [];

        this.activate();
        this.initUISortingOptions();
        this.bindDataToScreen();
        if ( this.caRecord && this.caRecord.casn > 0 ) {
            // super.lockCa( this.caRecord.casn );
            super.setHeaderInfo(this.caRecord, this.parentScope);
        }

        this.folStdTextElement = {
            "id":         "tafolstdtext",
            "isReadOnly": true,
            "dataSource": this,
            "bindValue":  "standardTextModalValue"
        };

        let self = this;
        $scope.$on( 'CA_RECORD_CHANGED', function () {
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
            self.activate();
        } );
        $scope.$on( 'CA_RECORD_SAVE', function () {
            self.saveData();
        } );
        $scope.$on( 'CA_RECORD_PROCESS', function (event, opt) {
            if (opt && opt.assignTo) {
                console.log("child", opt.assignTo);
                self.process(opt.assignTo);
            } else {
                self.process();
            }
        } );

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("CAFollowUpParentId", displayAdminPane);
    }

    activate () {
        super.activate();
        this.initAttachmentBars();
        this.lookUp = {};
        this.caRecord = {};
        this.caData = this.domain.getCaData();
        this.caType = this.caData.caTypes ? this.caData.caTypes : this.domain.getCaType();
        this.caPwadmin = this.domain.getCaPwadmin();
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions () {
        let self = this;
        this.sortableOptionsAdminDrawer = {
            "connectWith": '#CAFollowUpParentId .tipitem',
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
        this.sortableOptionsFollowUpView = {
            "connectWith": '#CAFollowUpParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.followUpView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
                self.updateCaType(self);
            }
        };
        this.sortableOptionsReinspectionResultView = {
            "connectWith": '#CAFollowUpParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.reinspectionResultView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
                self.updateCaType(self);
            }
        };
        this.sortableOptionsEffectivityView = {
            "connectWith": '#CAFollowUpParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.effectivityView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
                self.updateCaType(self);
            }
        };
        this.sortableOptionsD6PermanentCorrectiveView = {
            "connectWith": '#CAFollowUpParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.d6PermanentCorrectiveView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
                self.updateCaType(self);
            }
        };
        this.sortableOptionsD7EffectivenessView = {
            "connectWith": '#CAFollowUpParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.d7EffectivenessView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
                self.updateCaType(self);
            }
        };
        this.sortableOptionsPopupView = {
            "connectWith": '#CAFollowUpParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.popupView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
                self.updateCaType(self);
            }
        };
        this.sortableOptionsD6PermanentCorrectiveView = {
            "disabled": true
        };
        this.sortableOptionsD7EffectivenessView = {
            "disabled": true
        };

        //Disable drag and drop when accessType is 'N' or 'V'
        if ( !this.userData.isWebAdmin  || !this.isFromCaUIConfig ||
            (this.isFromCaUIConfig && this.caTypeDomain && this.caTypeDomain.isScreenReadOnly)) {
            this.sortableOptionsAdminDrawer = {
                "disabled": true
            };
            this.sortableOptionsFollowUpView = {
                "disabled": true
            };
            this.sortableOptionsReinspectionResultView = {
                "disabled": true
            };
            this.sortableOptionsEffectivityView = {
                "disabled": true
            };
            this.sortableOptionsPopupView = {
                "disabled": true
            };
        }
    }

    initAttachmentBars () {
        let isViewOnly = this.isViewOnlyUIConfig();
        this.followupAttachSettings = {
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

        this.standardTextAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "CA",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.followupAttachSettings );
        this.setupAttachBars( this.effectivenessAttachSettings );
        this.setupAttachBars( this.standardTextAttachSettings );
    }

    assingViewDataSources ( followUpView, reinspectionResultView, effectivityView, d6PermanentCorrectiveView, d7EffectivenessView, adminDrawerView, popupView ) {
        this.assignUILayoutDataSources( followUpView );
        this.assignUILayoutDataSources( reinspectionResultView );
        this.assignUILayoutDataSources( effectivityView );
        this.assignUILayoutDataSources( d6PermanentCorrectiveView );
        this.assignUILayoutDataSources( d7EffectivenessView );
        this.assignUILayoutDataSources( adminDrawerView );
        this.assignUILayoutDataSources( popupView );
    }

    defaultUiFields () {
        this.adminDrawerView = [

        ];
        this.popupView = [];
        this.followUpView = [
            {
                "id":                      "caFlwOk",
                "elementType":             "checkbox",
                "displayLabelID":          "VERIFIED",
                "isVisible":               true,
                "isReadOnly":              this.isViewOnlyUIConfig(),
                "dataSourceName":          "caRecord",
                "bindValue":               "caFlwOk",
                "isRequired":              true,
                "drawRedBorder":           false,
                "embeddedHtml":            false,
                "ngChangeEventName":       "setResetVerified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "caFlwDate",
                "elementType":             "date",
                "displayLabelID":          "DATE_VERIFIED",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "caRecord",
                "bindValue":               "caFlwDate",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "caFlwWho",
                "elementType":             "input",
                "displayLabelID":          "VERIFIED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "caRecord",
                "bindValue":               "caFlwWho",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownCaFlwWho",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "caFlwActionDue",
                "elementType":             "date",
                "displayLabelID":          "DATE_ACTION_DUE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caRecord",
                "bindValue":               "caFlwActionDue",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "flwWhoModified",
                "elementType":             "input",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "caRecord",
                "bindValue":               "flwWhoModified",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownWhoModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "flwDateModified",
                "elementType":             "date",
                "displayLabelID":          "DATE_REVISED",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "caRecord",
                "bindValue":               "flwDateModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "followupText",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "FOLLOW_UP_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-12 col-md-8',
                "attachmentSettingsName":  "followupAttachSettings",
                "attachmentSaveEventName": "saveFollowupAttachments",
                "ngChangeEventName":       "updateFollowupText",
                "dataSourceName":          "caRecord",
                "bindValue":               "followupText",
                "zoomMemoEventName":       "openZoomMemoForm",
                "disableResize":           this.isViewOnlyUIConfig(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
        ];
        this.reinspectionResultView = [
            {
                "id":                      "caReinOh",
                "elementType":             "number",
                "displayLabelID":          "ON_HAND",
                "isVisible":               true,
                "isReadOnly":              this.isFromCaUIConfig && this.caTypeDomain && this.caTypeDomain.isScreenReadOnly ? true : false,
                "dataSourceName":          "caRecord",
                "bindValue":               "caReinOh",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "caReinAcc",
                "elementType":             "number",
                "displayLabelID":          "ACCEPTED",
                "isVisible":               true,
                "isReadOnly":              this.isFromCaUIConfig && this.caTypeDomain && this.caTypeDomain.isScreenReadOnly ? true : false,
                "dataSourceName":          "caRecord",
                "bindValue":               "caReinAcc",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "caReinDiscr",
                "elementType":             "number",
                "displayLabelID":          "DISCREPANT",
                "isVisible":               true,
                "isReadOnly":              this.isFromCaUIConfig && this.caTypeDomain && this.caTypeDomain.isScreenReadOnly ? true : false,
                "dataSourceName":          "caRecord",
                "bindValue":               "caReinDiscr",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },

        ];
        this.effectivityView = [
            {
                "id":                      "caDateEff",
                "elementType":             "date",
                "displayLabelID":          "DATE_EFFECTIVE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caRecord",
                "bindValue":               "caDateEff",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "caEffectQty",
                "elementType":             "number",
                "displayLabelID":          "QUANTITY_EFFECTIVE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caRecord",
                "bindValue":               "caEffectQty",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "caEffectUnit",
                "elementType":             "input",
                "displayLabelID":          "UNIT_EFFECTIVE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caRecord",
                "bindValue":               "caEffectUnit",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },

        ];

        this.d6PermanentCorrectiveView = [
            {
                "id":                      "pcaEffectivityVerified",
                "elementType":             "checkbox",
                "displayLabelID":          "PCA_EFFECTIVITY_VERI",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caRecord",
                "bindValue":               "pcaEffectivityVerified",
                "isRequired":              this.caType.effectiveness === 'T' && this.caType.typeStyle === 'T',
                "drawRedBorder":           false,
                "ngChangeEventName":       "setResetPca",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "pcaVerifiedBy",
                "elementType":             "input",
                "displayLabelID":          "PCA_VERIFIED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "caRecord",
                "bindValue":               "pcaVerifiedBy",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownPCAVerifiedBy",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "datePcaVerified",
                "elementType":             "date",
                "displayLabelID":          "DATE_PCA_VERIFIED",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "caRecord",
                "bindValue":               "datePcaVerified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },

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
                "isRequired":              this.caType.effectiveness === 'T',
                "drawRedBorder":           false,
                "ngChangeEventName":       "setResetEffectiveness",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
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
                "isValidationIconVisible": false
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
                "isValidationIconVisible": false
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
                "isRequired":              this.caType.mustEnterEffectivenessText === 'T' && this.caType.effectiveness === 'T',
                "drawRedBorder":           false,
                "ngChangeEventName":       "updateEffectivenessText",
                "bindValue":               "effectivenessText",
                "zoomMemoEventName":       "openZoomMemoForm",
                "disableResize":           this.isViewOnlyUIConfig(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },

        ];
        if (this.isViewOnlyUIConfig()) {
            this.disableValidationIcons(this.adminDrawerView);
            this.disableValidationIcons(this.followUpView);
            this.disableValidationIcons(this.reinspectionResultView);
            this.disableValidationIcons(this.effectivityView);
            this.disableValidationIcons(this.d6PermanentCorrectiveView);
            this.disableValidationIcons(this.d7EffectivenessView);
            this.disableValidationIcons(this.popupView);
        }
    }

    drilldownCaFlwWho () {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown( this.caRecord.caFlwWho, this.vari[0].VERIFIED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
        }, 0);
    }

    drilldownWhoModified () {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown( this.caRecord.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
        }, 0);
    }

    drilldownPCAVerifiedBy () {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown( this.caRecord.pcaVerifiedBy, this.vari[0].PCA_REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
        }, 0);
    }

    drilldownEffectVerifiedBy () {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown( this.caRecord.effectVerifiedBy, this.vari[0].EFFECTIVENESS_VERIFIED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
        }, 0);
    }

    /** bindDataToScreen binds the CA information to the UI: Fields, grids and the CA Objective attachment bar. */
    bindDataToScreen () {
        this.caRecord = this.caData.caResults ? this.caData.caResults : this.caRecord;
        this.loadUILayout();
        if ( this.userData.restrictSupplier ) {
            this.getDefaultContacts();
        }
    }

    dataModified () {
        this.userAcceptedClientWarnings = false;
        this.domain.setIsCaUpdating( true );
        //Lock the record
        if (this.domain.lockedSn != this.caRecord.casn) {
            super.lockCa(this.caRecord.casn);
        }
    }

    /**This function will update the properties in UI layout based on setup*/
    setElementState ( element, readOnlyValue, validateValue, forceRequired, editWoRevValue ) {
        if ( readOnlyValue == 'T' || this.getIsStatusViewOnly() ) {
            this.lookUpUIElementById[element].isReadOnly = true;
        } else {
            this.lookUpUIElementById[element].isReadOnly = !( (this.canEditThisStatus && this.caRecord.caStatus.match(/^(WFL)$/) ) || ( editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse ) );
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

            this.setElementState( "caDateEff", "F", "O", "F", this.caType.editDateEffOnFlwTab );
            this.setElementState( "caEffectQty", "F", "O", "F", this.caType.editQtyEffOnFlwTab );
            this.setElementState( "caEffectUnit", "F", "O", "F", this.caType.editUnitEffOnFlwTab );
            this.setElementState( "caFlwActionDue", this.domain.getCaPwadmin().allowDateActionEdit == 'T' ? 'F' : 'T', "O", this.caType.forceDateActionDue, this.caType.editDateActDueOnFlwTab );
            this.setElementState( "followupText", "F", "O", this.caType.reqFollowupComment == "P" ? "T" : "F", this.caType.editFlwCommOnFlwTab );
            this.setElementState( "effectVerified", "F", "O", this.caType.effectiveness, "F" );
            this.setElementState( "effectivenessText", "F", "O", this.caType.mustEnterEffectivenessText, "F");
            setTimeout(() =>{
                $('#followupText').attr('contenteditable', !this.lookUpUIElementById["followupText"].isReadOnly);
                $('#effectivenessText').attr('contenteditable', !this.lookUpUIElementById["effectivenessText"].isReadOnly);
            });
        }
    }

    /**Show task plan button if one or more ca line item has task planning enabled*/
    showHideTaskPlanningButton () {
        this.hasTaskPlans = false;
        if ( this.isFromCaUIConfig == false && this.caData.calineCaCo ) {
            for ( var i = 0; i < this.caData.calineCaCo.length && !this.hasTaskPlans; i++ ) {
                this.hasTaskPlans = this.caData.calineCaCo[i].detailTaskPlanReq === 'T' ? true : false;
            }
        }
    }

    updateViews () {
        $log.info( 'updateViews' );
        this.caRecordOrig = jQuery.extend( true, {}, this.caRecord );
        this.loadCustomElementsData();
        this.followupAttachSettings.attachmentGrp = this.caRecord.attachGrpFlw;
        this.effectivenessAttachSettings.attachmentGrp = this.caRecord.effectAttachmentGrp;
        this.formatDatesUX( this.caRecord );
        this.loadMemoText();
        this.resetMemoTextFlags();
        this.assingViewDataSources( this.followUpView, this.reinspectionResultView, this.effectivityView, this.d6PermanentCorrectiveView, this.d7EffectivenessView, this.adminDrawerView, this.popupView );
    }

    validateRequiredFields () {
        this.warningMessage = '';
        this.savedDataWarningMsgs = [];

        if ( this.lookUpUIElementById.caFlwActionDue.isRequired && this.isNullOrEmpty( this.caRecord.caFlwActionDue ) ) {
            this.warningMessage = this.vari[0].ENTER_ACTION_DUE_DATE;
        }
        if ( this.lookUpUIElementById.followupText.isRequired && this.isNullOrEmpty( this.caRecord.followupText ) ) {
            this.warningMessage = this.vari[0].FOLLOW_UP_COMMENTS_REQUIRED;
        }
        if ( this.warningMessage ) {
            angular.element( '#warningMessCaFlw' ).modal( 'show' );
            return false;
        }

        // now create warning message list for "M" (warning message) types that can be skipped by user
        if ( !this.userAcceptedClientWarnings ) {
            if ( this.caType.reqFollowupComment == "M" && this.isNullOrEmpty( this.caRecord.followupText ) ) {
                this.savedDataWarningMsgs.push( "followupText" );
            }
        }

        if ( this.savedDataWarningMsgs.length > 0 ) {
            this.showNextWarningMessage();
            return false;
        }

        return true;
    }

    clickWarningYes () {
        let index = this.savedDataWarningMsgs.indexOf( this.focusId );
        if ( index > -1 ) {
            this.savedDataWarningMsgs.splice( index, 1 );
        }

        angular.element( '#warningMessYesNoCaFlw' ).modal( 'hide' );
        this.showNextWarningMessage();
    }

    clickWarningNo () {
        angular.element( '#warningMessYesNoCaFlw' ).modal( 'hide' );
        this.doFocus();
    }

    doFocus () {
        if ( this.focusId ) { //set focus for validation.
            $( '#' + this.focusId ).focus();
            this.focusId = "";
        }
    }

    showNextWarningMessage () {
        if ( this.savedDataWarningMsgs.length ) {
            let key = this.savedDataWarningMsgs[0];
            this.focusId = key;
            this.warningMessage = (key == "followupText") ? this.vari[0].YES_NO_VARIABLE_EMPTY : this.vari[0].YES_NO_VARIABLE;
            this.warningMessage = this.warningMessage.replace( "%1%", this.vari[0][this.lookUpUIElementById[key].displayLabelID] );
            angular.element( '#warningMessYesNoCaFlw' ).modal( 'show' );
            return false;
        } else {
            this.userAcceptedClientWarnings = true;
            this.saveData();
            return true;
        }
    }

    saveData ( cleanup ) {
        if ( this.validateRequiredFields() ) {
            return new Promise((resolve, reject) => {
                let dataSegmentSaved = this.saveCustomElementsData();
                dataSegmentSaved.then(() => {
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

                    this.domain.clearMemoText();

                    if ( cleanup ) {
                        super.saveAndCleanup( coRecordParams, cleanup );
                    } else {
                        return this.caFollowUpService.saveCaRecord( coRecordParams )
                            .then( data => {
                                let message = data.message;
                                if ( message ) {
                                    if (this.vari[0][message]) {
                                        this.warningMessage = this.vari[0][message];
                                    } else {
                                        this.warningMessage = message;
                                    }
                                    angular.element( '#warningMessCaFlw' ).modal( 'show' );
                                    reject('unable to save CA Followup');
                                } else {
                                    this.domain.setIsCaCreating( false );
                                    this.domain.setIsCaUpdating( false );
                                    this.caRecord = this.caData.caResults = angular.copy( data.caRecord );
                                    this.domain.setCaRecord( this.caRecord );
                                    if (this.domain.getCaRecord() && this.domain.getCaRecord().casn && !this.domain.lockedByOther) {
                                        this.unlockCa(this.domain.getCaRecord().casn);
                                    }
                                    super.setHeaderInfo( this.caRecord, this.parentScope );
                                    this.updateViews();
                                    resolve([]);
                                }
                            } );
                    }
                });
            });
        }
    }

    clickCancel () {
        this.caRecord = this.caData.caResults = angular.copy( this.caRecordOrig );
        this.updateViews();
    }

    /**Set scrren in view only mode */
    setScreenViewOnly () {
        this.setIsStatusViewOnly( true );
        this.followupAttachSettings.isViewOnly = true;
        this.effectivenessAttachSettings.isViewOnly = true;
        this.standardTextAttachSettings.isViewOnly = true;
        setTimeout(() =>{
            $('#followupText').attr('contenteditable', false);
            $('#effectivenessText').attr('contenteditable', false);
            if (this.customDataDivArray) {
                this.customDataDivArray.map(e =>{
                    $("#" + e).attr('contenteditable', false);
                });
            }
        });
        let combinedArrayOfAllSection = [ this.followUpView, this.reinspectionResultView, this.effectivityView, this.d6PermanentCorrectiveView, this.d7EffectivenessView, this.adminDrawerView, this.popupView ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
    }

    setIsStatusViewOnly ( disabled ) {
        this.isStatusViewOnly = disabled;
        if (this.caRecord && this.caRecord.caStatus != "WFL" || this.domain.getCaPwadmin().allowProcWfl !== "T") {
            disabled = true;
        }
        this.domain.setProcessEnabled( !disabled );
    }

    getIsStatusViewOnly () {
        return this.isStatusViewOnly || super.objectIsEmpty( this.caRecord );
    }

    applyMenuItemAccess () {
        this.domain.userHasEditAccess = false;
        if ( this.isFromCaUIConfig == false ) {
            if ( super.getUserCanViewPage( this, this.userData.menuAccessMap.CAtsFollowup336 ) ) {
                if ( super.getUserHasEditAccess( this, this.userData.menuAccessMap.CAtsFollowup336 ) ) {
                    this.setIsStatusViewOnly( false );
                    this.domain.userHasEditAccess = true;
                } else {
                    this.setScreenViewOnly();
                }
            } else {
                this.setScreenViewOnly();
                this.warningMessage = this.vari[0].NOT_AUTHORIZED_CA_WFL;
                this.$state.go( 'error', { "data": this.warningMessage } );
            }
        }
    }

    // /** Convert all string date into javascript object to display in UI*/
    // formatDate () {
    //     this.caRecord.caDateEff = this.caRecord.caDateEff ? this.frmtDateToDate( this.caRecord.caDateEff ) : null;
    //     this.caRecord.caFlwActionDue = this.caRecord.caFlwActionDue ? this.frmtDateToDate( this.caRecord.caFlwActionDue ) : null;
    //     this.caRecord.dateModified = this.caRecord.dateModified ? this.frmtDateToDate ( this.caRecord.dateModified ) : null;
    //     this.caRecord.caFlwDate = this.caRecord.caFlwDate ? this.frmtDateToDate ( this.caRecord.caFlwDate ) : null;
    // }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout () {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let caType = this.caType ? this.caType.type : null;
            let caTypeRev = this.caType ? this.caType.typeRev : null;
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     caType,
                "typeRev":      caTypeRev,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && angular.isString(result.layoutObject)) {
                    let uiLayoutObj = angular.fromJson(result.layoutObject);
                    if (uiLayoutObj) {
                        $log.info("Loading custom layout from server");
                        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.followUpView, uiLayoutObj.reinspectionResultView, uiLayoutObj.effectivityView, uiLayoutObj.d6PermanentCorrectiveView, uiLayoutObj.d7EffectivenessView, uiLayoutObj.adminDrawerView ]);
                        let allDefaultElements = super.createAndLoadLookUpMap([ this.followUpView, this.reinspectionResultView, this.effectivityView, this.d6PermanentCorrectiveView, this.d7EffectivenessView, this.adminDrawerView ]);
                        if (uiLayoutObj.followUpView) {
                            this.followUpView = this.mergeUiLayout(uiLayoutObj.followUpView, this.followUpView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.reinspectionResultView) {
                            this.reinspectionResultView = this.mergeUiLayout(uiLayoutObj.reinspectionResultView, this.reinspectionResultView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.effectivityView) {
                            this.effectivityView = this.mergeUiLayout(uiLayoutObj.effectivityView, this.effectivityView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.d6PermanentCorrectiveView) {
                            this.d6PermanentCorrectiveView = this.mergeUiLayout(uiLayoutObj.d6PermanentCorrectiveView, this.d6PermanentCorrectiveView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.d7EffectivenessView) {
                            this.d7EffectivenessView = this.mergeUiLayout(uiLayoutObj.d7EffectivenessView, this.d7EffectivenessView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.popupView) {
                            this.popupView = this.mergeUiLayout(uiLayoutObj.popupView, this.popupView, allSavedElements, allDefaultElements);
                        }
                    }
                } else {
                    $log.info("using default UI Layout for screen:" + params.screenName + " type:" + caType);
                    if (result && result.message) {
                        $log.warn("Error from server on uiLoad: ", result.message);
                    }
                }

                this.applyMenuItemAccess();
                this.assingViewDataSources(this.followUpView, this.reinspectionResultView, this.effectivityView, this.d6PermanentCorrectiveView, this.d7EffectivenessView, this.adminDrawerView, this.popupView);
                let combinedArrayOfAllSection = [ this.followUpView, this.reinspectionResultView, this.effectivityView, this.d6PermanentCorrectiveView, this.d7EffectivenessView, this.adminDrawerView, this.popupView ];
                this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                if (this.isFromCaUIConfig) {
                    // this.setScreenViewOnly();
                    this.setIsStatusViewOnly(true);
                    this.uiConfigSetup(); //Only for CaType maintenance
                } else if (this.caRecord) {
                    if (!this.caRecord.caStatus.match(/^(WFL)$/)) {
                        this.setScreenViewOnly();
                    }
                    // rjw: following NC pattern as we will be layering in other things like edit without reversing soon
                    let userCanEdit = (this.domain.userHasEditAccess && this.caRecord && this.caRecord.caStatus && !this.caData.recordAlreadyLocked);
                    let canEditWithoutReverse = this.caRecord.caStatus != 'VD' && ((this.caRecord.caStatus != 'CLS' && this.domain.getCaPwadmin().alwEditWoRev == 'T') ||
                                                (this.caRecord.caStatus == 'CLS' && this.domain.getCaPwadmin().alwEditWoRevCls == 'T'));
                    this.canEditThisStatus = userCanEdit && (this.caRecord.caStatus == "WFL" || canEditWithoutReverse);
                    this.setIsStatusViewOnly(!this.canEditThisStatus);
                    this.canEditWithoutReverse = canEditWithoutReverse;
                    if (!userCanEdit || !this.canEditThisStatus || (this.userData.restrictSupplier && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, this.caRecord.caWhoResp, this.enums.MODULE_NAME.CA))) {
                        this.setScreenViewOnly();
                    }

                    if (!this.canEditThisRecord(this.caRecord)) {
                        this.setScreenViewOnly();
                    }
                }
                // this.showHideFieldsBasedOnCaType();
                // this.drawAsterisks();
                this.enableDisableFields();
                if (this.caRecord && this.caRecord.casn > 0) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(this.caRecord.casn).then( data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.warningMessage = this.getVariMessage(data.message);
                                angular.element('#warningMessCaFlw').modal('show');
                            } else if ( data.isLocked && this.domain.lockedByOther) {
                                this.setScreenViewOnly(true);
                                if (data.lockedBy != this.userData.loginId) {
                                    this.warningMessage = this.generateRecordLockInfoMessage(data);
                                    angular.element('#warningMessCaFlw').modal('show');
                                }
                            } else {
                                if (this.notificationService) {
                                    this.notificationService.subscribe("CA" + this.caRecord.casn + this.userData.businessUnit, this);
                                }
                            }
                        }
                    });
                }
                this.showHideTaskPlanningButton();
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
    updateCaType(scope) {
        let self = scope;
        // if (self.userData.isWebAdmin) {
        // }
        self.caTypeDomain.currentSelectedRecord.forceDateActionDue = self.lookUpUIElementById.caFlwActionDue.forceRequired ? "T" : "F";
        self.updateCustomElementsValidations(self);
        self.caTypeDomain.recordEdited = true;
        self.caTypeDomain.saveDataDisable = false;
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.followUpView, this.reinspectionResultView, this.effectivityView, this.d6PermanentCorrectiveView, this.d7EffectivenessView, this.adminDrawerView, this.popupView ];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the caType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.followUpView, this.reinspectionResultView, this.effectivityView, this.d6PermanentCorrectiveView, this.d7EffectivenessView, this.adminDrawerView, this.popupView ];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateCaType);
    }

    /** Save UI layout configuration into the database */
    saveConfiguration () {
        // this.saveCaType().then(success => {
    //     if (success) {
        this.domain.setCaType(this.caTypeDomain.currentSelectedRecord);
        this.caType = this.domain.getCaType();
        this.updateRecordsToElementsRelation();
        let caType = this.caType.type;
        let typeRev = this.caType.typeRev;
        let followUpView = this.getViewWithoutDataSources(this.followUpView);
        let reinspectionResultView = this.getViewWithoutDataSources(this.reinspectionResultView);
        let effectivityView = this.getViewWithoutDataSources(this.effectivityView);
        let d6PermanentCorrectiveView = this.getViewWithoutDataSources(this.d6PermanentCorrectiveView);
        let d7EffectivenessView = this.getViewWithoutDataSources(this.d7EffectivenessView);
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);
        let popupView = this.getViewWithoutDataSources(this.popupView);

        let uiLayout = { "followUpView": followUpView, "reinspectionResultView": reinspectionResultView, "effectivityView": effectivityView, "d6PermanentCorrectiveView": d6PermanentCorrectiveView, "d7EffectivenessView": d7EffectivenessView, "adminDrawerView": adminDrawerView, "popupView": popupView };
        let uiLayoutString = angular.toJson(uiLayout); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     caType,
            "typeRev":      typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info("UI Layout save obj:", params);
        super.saveUILayout(params).then(result => {
            if (result.message) {
                this.warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
                angular.element('#warningMessCaFlw').modal('show');
            }
        });
        //     }
        // });
    }

    processToWCL (reassignTo) {
        let params = {
            "nextState":    'WCL',
            "currentState": this.caRecord.caStatus,
            "casn":         this.caRecord.casn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "reassignTo":   reassignTo,
        };
        this.processCa( params ).then( data => {
            let message = data.message;
            if (message === "ASSIGN_LOGIN") {
                this.parentScope.forceLoginIdOpen(data.loginIdList);
            } else if ( message && data.messageType === 'ERROR' ) {
                this.warningMessage = this.getMessageOrException( message );
                angular.element( '#warningMessCaFlw' ).modal( 'show' );
            } else {
                this.caData.caResults = data.caRecord;
                this.caData.caClosure = data.calineCls;
                this.domain.currentGridResults[this.domain.currentCaRecordIndex] = this.caData.caResults;
                this.domain.setSelectedListRow(this.caData.caResults);
                super.setHeaderInfo( this.caData.caResults, this.parentScope );
                if (this.objectIsEmpty(this.userData.menuAccessMap.CAtsClosure336) || this.userData.menuAccessMap.CAtsClosure336 == 'N') {
                    this.$state.go( this.$state.current.name, {}, { "reload": this.$state.current.name } );
                } else {
                    this.$state.go( 'app.correctiveaction.caclosure', {} );
                }
            }
        } );
    }

    updateMemosTextForLetter () {
        if ( this.caLineItem ) {
            if ( this.caLineItem.isCauseTextRevised == 'T' ) {
                this.domain.setMemoText( this.caRecord.followupMtsn, this.caRecord.followupText );
            }

            if ( this.caLineItem.isCaTextRevised == 'T' ) {
                this.domain.setMemoText( this.caRecord.effectMtsn, this.caRecord.effectivenessText );
            }
        }
    }

    loadMemoText () {
        let followupMemoReqDto = {
            "moduleType":   "CA",
            "rStatus":      "A",
            "mtsn":         this.caRecord.followupMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( followupMemoReqDto.mtsn != null && followupMemoReqDto.mtsn != 0 ) {
            let followMemoText = this.domain.getMemoText( followupMemoReqDto.followupMtsn );

            if ( followMemoText != null ) {
                this.caRecord.followupText = followMemoText;
            } else {
                this.caFollowUpService.getMemoText( followupMemoReqDto )
                    .then( data => {
                        this.caRecord.followupText = data.text;
                        this.domain.setMemoText( followupMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.caRecord.followupText = '';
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
                this.caFollowUpService.getMemoText( effectivenessMemoReqDto )
                    .then( data => {
                        this.caRecord.effectivenessText = data.text;
                        this.domain.setMemoText( effectivenessMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.caRecord.effectivenessText = '';
        }
    }

    saveFollowupAttachments ( attachmentGrp ) {
        this.caRecord.attachGrpFlw = attachmentGrp;
        this.caRecord.isFollowupAttachmentRevised = 'T';
        this.dataModified();
    }

    saveEffectivenessAttachments ( attachmentGrp ) {
        this.caRecord.effectAttachmentGrp = attachmentGrp;
        this.caRecord.isEffectAttachmentRevised = 'T';
        this.dataModified();
    }

    async setResetVerified () {
        if ( this.caRecord.caFlwOk == 'F' || (this.caRecord.caFlwOk == 'T' && await this.isTaskPlansCompleted()) ) {
            let today = new Date();
            this.caRecord.caFlwOk === 'T' ? this.caRecord.caFlwDate = today : this.caRecord.caFlwDate = null;
            this.caRecord.caFlwOk === 'T' ? this.caRecord.caFlwWho = this.userData.loginId : this.caRecord.caFlwWho = null;
            this.dataModified();
            setTimeout(() => {
                this.cascope.$apply();
            });
        } else if ( this.caRecord.caFlwOk == 'T' ) {
            this.caRecord.caFlwOk = 'F';
            this.warningMessage = this.vari[0].CAN_NOT_VERIFY_CA;
            angular.element( '#warningMessCaFlw' ).modal( 'show' );
            setTimeout(() => {
                this.cascope.$apply();
            });
        }
    }

    setResetPca () {
        let today = new Date();
        this.caRecord.pcaEffectivityVerified === 'T' ? this.caRecord.datePcaVerified = today : this.caRecord.datePcaVerified = null;
        this.caRecord.pcaEffectivityVerified === 'T' ? this.caRecord.pcaVerifiedBy = this.userData.loginId : this.caRecord.pcaVerifiedBy = null;
        this.dataModified();
    }

    setResetEffectiveness () {
        let today = new Date();
        this.caRecord.effectVerified === 'T' ? this.caRecord.dateEffectVerified = today : this.caRecord.dateEffectVerified = null;
        this.caRecord.effectVerified === 'T' ? this.caRecord.effectVerifiedBy = this.userData.loginId : this.caRecord.effectVerifiedBy = null;
        this.dataModified();
    }

    updateFollowupText () {
        this.caRecord.isFollowupTextRevised = 'T';
        this.dataModified();
    }

    updateEffectivenessText () {
        this.caRecord.isEffectTextRevised = 'T';
        this.dataModified();
    }

    resetMemoTextFlags () {
        this.caRecord.isFollowupTextRevised = 'F';
        this.caRecord.isEffectTextRevised = 'F';
        this.caRecord.isFollowupAttachmentRevised = 'F';
        this.caRecord.isEffectAttachmentRevised = 'F';
    }

    process (reassignTo) {
        if ( this.validateCaFlw() ) {
            this.saveData().then( () => {
                this.processToWCL(reassignTo);
            } );
        }
    }

    async isTaskPlansCompleted() {
        if (this.caData && this.caData.calineCaCo && this.caData.calineCaCo.length > 0) {
            let cont = false;
            for (let caLine of this.caData.calineCaCo) {
                if (caLine.detailTaskPlanReq == 'T') {
                    cont = true;
                    break;
                }
            }
            if (cont) {
                let params = {
                    "businessUnit": this.caRecord.businessUnit,
                    "casn":         this.caRecord.casn
                };
                let data = await this.caFollowUpService.isTaskPlansCompleted( params );
                if ( data && data.data ) {
                    return true;
                } else {
                    return false;
                }
            } else {
                return true;
            }
        } else {
            return false;
        }
    }

    validateCaFlw () {
        let self = this;
        this.warningMessage = '';
        if ( this.caRecord.caFlwOk !== 'T' ) {
            this.warningMessage = this.vari[0].CHECK_VERIFIED_WARN;
            this.lookUpUIElementById['caFlwOk'].drawRedBorder = true;
        } else if ( this.caRecord.effectVerified === 'F' && this.caType.effectiveness === 'T' ) {
            this.warningMessage = this.vari[0].CHECK_EFFECTIVNESS_VERIFIED_WARN;
        } else if ( this.caRecord.pcaEffectivityVerified === 'F' && this.caType.effectiveness === 'T' && this.caType.typeStyle === 'T' ) {
            this.warningMessage = this.vari[0].CHECK_PCA_VERIFIED_WARN;
        } else if ( !this.caRecord.effectivenessText && this.caType.mustEnterEffectivenessText === 'T' && this.caType.effectiveness === 'T' ) {
            this.warningMessage = this.vari[0].ENTER_EFFECTIVENESS_TEXT_WARN;
        }
        this.followUpView.forEach(function (element) {
            self.isElementValid(element);
        });
        this.reinspectionResultView.forEach(function (element) {
            self.isElementValid(element);
        });
        this.effectivityView.forEach(function (element) {
            self.isElementValid(element);
        });
        this.d6PermanentCorrectiveView.forEach(function (element) {
            self.isElementValid(element);
        });
        this.d7EffectivenessView.forEach(function (element) {
            self.isElementValid(element);
        });
        this.popupView.forEach(function (element) {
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
        this.lookUpUIElementById.pcaEffectivityVerified.drawRedBorder = false;
        if ( this.lookUpUIElementById.pcaEffectivityVerified.isRequired && (this.isNullOrEmpty( this.caRecord.pcaEffectVerified ) || this.caRecord.pcaEffectVerified == "F")) {
            this.lookUpUIElementById.pcaEffectivityVerified.drawRedBorder = true;
        }

        if ( this.warningMessage ) {
            angular.element( '#warningMessCaFlw' ).modal( 'show' );
            self.warningMessage = self.warningMessage + "";
            setTimeout(() => {
                self.cascope.$apply();
            });
            return false;
        }
        return true;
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

    openTaskPlanning () {
        let params = {
            "fromState":      this.$state.current.name,
            "screenReadOnly": !this.domain.userHasEditAccess
        };
        this.$state.go( 'app.correctiveaction.cataskplan', params );
    }

    getDefaultContacts () {
        let params = {
            "supplier":     this.caRecord.caSupplier,
            "siteCode":     this.caRecord.siteCode,
            "businessUnit": this.caRecord.businessUnit
        };
        this.dataService.getSupplierDefaultContacts( params ).then( data => {
            if ( data.data.message ) {
                this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP;
                angular.element( '#warningMessCaFlw' ).modal( 'show' );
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

    showStandardText () {
        this.standardTextGridConfig = this.geStandardTextGridConfig();
        let params = {
            "businessUnit":   this.userData.businessUnit,
            "caType":         this.caType.type,
            "useCaToStdText": this.caType.useCaToStdText
        };
        this.caFollowUpService.getStandardText( params )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.standardTextGridData = data.standardTexts;
                    let params1 = {
                        "standardText": {
                            "appliesToCaFollowup": 'T',
                            "businessUnit":        this.userData.businessUnit,
                            "RStatus":             'A'
                        },
                        "businessUnit": this.userData.businessUnit,
                        "rStatus":      'A'
                    };
                    this.caFollowUpService.getStandardTextList(params1).then(data1 => {
                        if ( data1.message ) {
                            this.$state.go( 'error', { "data": data1.message } );
                        } else {
                            for (let standardText of data1.standardTextList) {
                                if (standardText.appliesToCaFollowup == 'T') {
                                    //Avoid duplicate insertions into the array
                                    if (!this.standardTextGridData.some(e => (
                                        e.messagenum === standardText.shortDesc &&
                                            e.businessUnit === standardText.businessUnit))) {
                                        this.standardTextGridData.push({
                                            "moduleType":             "G",
                                            "messagenum":             standardText.shortDesc,
                                            "standMessMtsn":          standardText.standardTextMtsn,
                                            "attachmentGrp":          standardText.attachmentGrp,
                                            "attachmentGrpTemmplate": standardText.attachmentGrpTemplate,
                                            "businessUnit":           standardText.businessUnit
                                        });
                                    }
                                }
                            }
                        }
                    });
                    // if ( data.standardTexts ) {
                    //     this.standardTextGridData = data.standardTexts;
                    // } else {
                    //     this.standardTextGridData = [];
                    // }
                }
            } );
        angular.element( '#standardTextSelect' ).modal( 'show' );
    }

    geStandardTextGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.caFollowUpService.getStandardTextGridColumns( this.vari[0] );
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            e.component.selectRowsByIndexes( 0 );
            let keys = e.component.getSelectedRowKeys();
            if (keys && keys.length > 0) {
                this.getStandardTextMemo( keys[0] );
            }
        };
        gridConfig.paging = {
            "pageSize": 3
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if ( angular.isObject( e ) && angular.isObject( e.selectedRowsData[0] ) ) {
                this.getStandardTextMemo( e.selectedRowsData[0] );
            }
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    getStandardTextMemo ( selectedRowData ) {
        $log.info( 'getStandardTextMemo()', angular.toJson( selectedRowData ) );
        let standardTextMemoReqDto = {
            "moduleType":   selectedRowData.moduleType || "CA",
            "rStatus":      "A",
            "mtsn":         selectedRowData.standMessMtsn,
            "businessUnit": selectedRowData.businessUnit
        };
        if ( standardTextMemoReqDto.mtsn != null && standardTextMemoReqDto.mtsn != 0 ) {
            this.caFollowUpService.getMemoText( standardTextMemoReqDto )
                .then( data => {
                    this.standardTextModalValue = data.text;
                } );
        } else {
            this.standardTextModalValue = '';
        }
        this.standardTextAttachSettings.businessUnit = selectedRowData.businessUnit;
        this.standardTextAttachSettings.moduleType = selectedRowData.moduleType || "CA";
        this.standardTextAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
    }

    appendStandardText() {
        let currentText = angular.copy(this.caRecord.followupText || "");
        currentText = currentText.replace(/<[^>]*>/g, '');
        if (currentText && this.standardTextModalValue) {
            angular.element("#appendReplaceModal").modal("show");
        } else if (!this.standardTextModalValue) {
            this.actuallyAppendStandardText('C');
        } else {
            this.actuallyAppendStandardText('R');
        }
    }

    actuallyAppendStandardText (appendOrReplace) {
        if ( this.standardTextAttachSettings.attachmentGrp != 0 ) {
            var copyAttachmentsDTO = {
                "copyFromAttachmentDTO": {},
                "copyToAttachmentDTO":   {}
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.standardTextAttachSettings.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.standardTextAttachSettings.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.standardTextAttachSettings.attachmentGrp;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.followupAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.followupAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.followupAttachSettings.attachmentGrp;

            this.dataService.copyAttachments( copyAttachmentsDTO )
                .then( result => {
                    this.caRecord.attachGrpFlw = this.followupAttachSettings.attachmentGrp = result.data;
                    this.caRecord.isFollowupAttachmentRevised = 'T';
                } );
        }

        switch (appendOrReplace) {
            case "A":
                this.caRecord.followupText = ( this.caRecord.followupText  || '' ) + '\n' + ( this.standardTextModalValue || '' );
                break;
            case "R":
                this.caRecord.followupText =  ( this.standardTextModalValue || '' );
                break;
            default:
                break;
        }
        this.updateFollowupText();
    }

    contWithoutSave() {
        this.continueWithoutSaving = true;
        angular.element('#warnOnUnSavedData').modal('hide');
        if (this.goingToStateWithoutSaving) {
            this.$state.go(this.goingToStateWithoutSaving, {});
            this.domain.setIsCaCreating( false );
            this.domain.setIsCaUpdating( false );
            this.caRecord = this.caData.caResults = angular.copy( this.caRecordOrig );
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                if (event) {
                    //Warn user if leaving without saving
                    if (!this.isFromCaUIConfig && this.caRecord && this.caRecord.casn && this.domain.getIsCaUpdating() && !this.continueWithoutSaving) {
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
                if ( this.followupAttachSettings.viewingDoc || this.effectivenessAttachSettings.viewingDoc ) {
                    this.followupAttachSettings.viewingDoc = false;
                    this.effectivenessAttachSettings.viewingDoc = false;
                    doLogout = false;
                }
                break;
            case "unloadHandler":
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

    reassignInfoOkClick () {
        this.$state.go( 'app.correctiveaction.cafollowup', {}, { "reload": 'app.correctiveaction.cafollowup' } );
    }

    openZoomMemoForm ( element ) {
        this.zoomElement = element;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    displayErrorMessage ( message ) {
        this.warningMessage = message;
        angular.element( '#warningMessCaFlw' ).modal( 'show' );
    }

    showFlwPopUp() {
        if (this.caData.caTypes.typeFlwPopup != null && this.caData.caTypes.typeFlwPopup > 0) {
            if (this.caData.caTypes.typeFlwPopup == 81) {
                this.ca6mPopUpLoaded = true;
                setTimeout(() => {
                    angular.element('#ca6mPopUpForm').modal('show');
                    openCa6mPopUp(this, false);
                }, 0);
            }
        }
    }

    getEditorConfigContent() {
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.standardTextModalValue',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default CaFollowUpController;
