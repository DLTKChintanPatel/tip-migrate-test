'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';

class CaFollowUpController extends CorrectiveActionController {
    constructor ( caFollowUpService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'caFollowUp', dataService, correctiveactiondomain, caFollowUpService, $state, $stateParams, $q, $scope, $timeout, $location );
        this.stateName = $state.current.name;
        this.stateParams = $stateParams;
        this.location = $location;
        this.caFollowUpService = caFollowUpService;
        this.caPwadmin = this.domain.getCaPwadmin();
        this.isFromCaUIConfig = false;
        this.isCaViewOnly = false;
        this.standardTextGridContainer = "standardTextGridContainer";
        this.standardTextGridData = [];
        this.parentScope = $scope.$parent.$parent.vm;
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

        this.defaultContacts = [];

        this.activate();
        this.initUISortingOptions();
        this.bindDataToScreen();
        if ( this.caRecord && this.caRecord.casn > 0 ) {
            super.lockCa( this.caRecord.casn );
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
    }

    activate () {
        super.activate();
        this.initAttachmentBars();
        this.lookUp = {};
        this.caRecord = {};
        this.caDomainData = this.domain.getDomainData();
        this.caType = this.caDomainData.caTypes ? this.caDomainData.caTypes : this.domain.getCaType();
        this.caPwadmin = this.domain.getCaPwadmin();
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions () {
        this.sortableOptionsAdminDrawer = {
            "connectWith": '#CAFollowUpParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.adminDrawerView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };
        this.sortableOptionsFollowUpView = {
            "connectWith": '#CAFollowUpParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.followUpView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };
        this.sortableOptionsReinspectionResultView = {
            "connectWith": '#CAFollowUpParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.reinspectionResultView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };
        this.sortableOptionsEffectivityView = {
            "connectWith": '#CAFollowUpParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.effectivityView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };
        this.sortableOptionsD6PermanentCorrectiveView = {
            "connectWith": '#CAFollowUpParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.d6PermanentCorrectiveView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };
        this.sortableOptionsD7EffectivenessView = {
            "connectWith": '#CAFollowUpParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.d7EffectivenessView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };

        this.sortableOptionsD6PermanentCorrectiveView = {
            "disabled": true
        };
        this.sortableOptionsD7EffectivenessView = {
            "disabled": true
        };

        //Disable drag and drop when accessType is 'N' or 'V'
        if ( this.userData.isWebAdmin == false ) {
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
        }
    }

    initAttachmentBars () {
        this.followupAttachSettings = {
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
        this.effectivenessAttachSettings = {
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

    assingViewDataSources ( followUpView, reinspectionResultView, effectivityView, d6PermanentCorrectiveView, d7EffectivenessView, adminDrawerView ) {
        this.assignUILayoutDataSources( followUpView );
        this.assignUILayoutDataSources( reinspectionResultView );
        this.assignUILayoutDataSources( effectivityView );
        this.assignUILayoutDataSources( d6PermanentCorrectiveView );
        this.assignUILayoutDataSources( d7EffectivenessView );
        this.assignUILayoutDataSources( adminDrawerView );
    }

    defaultUiFields () {
        this.adminDrawerView = [

        ];
        this.followUpView = [
            {
                "id":                "caFlwOk",
                "elementType":       "checkbox",
                "displayLabelID":    "VERIFIED",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "caRecord",
                "bindValue":         "caFlwOk",
                "ngChangeEventName": "setResetVerified"
            },
            {
                "id":             "caFlwDate",
                "elementType":    "input",
                "displayLabelID": "DATE_VERIFIED",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "caRecord",
                "bindValue":      "caFlwDate"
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
                "drilldownClickEventName": "drilldownCaFlwWho"
            },
            {
                "id":             "caFlwActionDue",
                "elementType":    "date",
                "displayLabelID": "DATE_ACTION_DUE",
                "isVisible":      true,
                "isReadOnly":     false,
                "dataSourceName": "caRecord",
                "bindValue":      "caFlwActionDue"
            },
            {
                "id":                      "whoModified",
                "elementType":             "input",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "caRecord",
                "bindValue":               "whoModified",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownWhoModified"
            },
            {
                "id":             "dateModified",
                "elementType":    "input",
                "displayLabelID": "DATE_REVISED",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "caRecord",
                "bindValue":      "dateModified",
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
                "zoomMemoEventName":       "openZoomMemoForm"
            },
        ];
        this.reinspectionResultView = [
            {
                "id":             "caReinOh",
                "elementType":    "number",
                "displayLabelID": "ON_HAND",
                "isVisible":      true,
                "isReadOnly":     false,
                "dataSourceName": "caRecord",
                "bindValue":      "caReinOh"
            },
            {
                "id":             "caReinAcc",
                "elementType":    "number",
                "displayLabelID": "ACCEPTED",
                "isVisible":      true,
                "isReadOnly":     false,
                "dataSourceName": "caRecord",
                "bindValue":      "caReinAcc"
            },
            {
                "id":             "caReinDiscr",
                "elementType":    "number",
                "displayLabelID": "DISCREPANT",
                "isVisible":      true,
                "isReadOnly":     false,
                "dataSourceName": "caRecord",
                "bindValue":      "caReinDiscr"
            },

        ];
        this.effectivityView = [
            {
                "id":             "caDateEff",
                "elementType":    "date",
                "displayLabelID": "DATE_EFFECTIVE",
                "isVisible":      true,
                "isReadOnly":     false,
                "dataSourceName": "caRecord",
                "bindValue":      "caDateEff"
            },
            {
                "id":             "caEffectQty",
                "elementType":    "number",
                "displayLabelID": "QUANTITY_EFFECTIVE",
                "isVisible":      true,
                "isReadOnly":     false,
                "dataSourceName": "caRecord",
                "bindValue":      "caEffectQty"
            },
            {
                "id":             "caEffectUnit",
                "elementType":    "input",
                "displayLabelID": "UNIT_EFFECTIVE",
                "isVisible":      true,
                "isReadOnly":     false,
                "dataSourceName": "caRecord",
                "bindValue":      "caEffectUnit"
            },

        ];

        this.d6PermanentCorrectiveView = [
            {
                "id":                "pcaEffectivityVerified",
                "elementType":       "checkbox",
                "displayLabelID":    "PCA_EFFECTIVITY_VERI",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "caRecord",
                "bindValue":         "pcaEffectivityVerified",
                "ngChangeEventName": "setResetPca"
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
                "drilldownClickEventName": "drilldownPCAVerifiedBy"
            },
            {
                "id":             "datePcaVerified",
                "elementType":    "input",
                "displayLabelID": "DATE_PCA_VERIFIED",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "caRecord",
                "bindValue":      "datePcaVerified"
            },

        ];

        this.d7EffectivenessView = [
            {
                "id":                "effectVerified",
                "elementType":       "checkbox",
                "displayLabelID":    "CA_EFFECTIVENESS_VERIFIED",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "caRecord",
                "bindValue":         "effectVerified",
                "ngChangeEventName": "setResetEffectiveness"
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
                "drilldownClickEventName": "drilldownEffectVerifiedBy"
            },
            {
                "id":             "dateEffectVerified",
                "elementType":    "input",
                "displayLabelID": "DATE_EFFECTIVITY_VERIFIED",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "caRecord",
                "bindValue":      "dateEffectVerified"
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
                "ngChangeEventName":       "updateEffectivenessText",
                "bindValue":               "effectivenessText",
                "zoomMemoEventName":       "openZoomMemoForm"
            },

        ];
    }

    drilldownCaFlwWho () {
        this.viewInfoDrilldown( this.caRecord.caFlwWho, this.vari[0].VERIFIED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

    drilldownWhoModified () {
        this.viewInfoDrilldown( this.caRecord.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

    drilldownPCAVerifiedBy () {
        this.viewInfoDrilldown( this.caRecord.pcaVerifiedBy, this.vari[0].PCA_REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

    drilldownEffectVerifiedBy () {
        this.viewInfoDrilldown( this.caRecord.effectVerifiedBy, this.vari[0].EFFECTIVENESS_VERIFIED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

    /** bindDataToScreen binds the CA information to the UI: Fields, grids and the CA Objective attachment bar. */
    bindDataToScreen () {
        this.caRecord = this.caDomainData.caResults ? this.caDomainData.caResults : this.caRecord;
        this.loadUILayout();
        if ( this.userData.restrictSupplier ) {
            this.getDefaultContacts();
        }
    }

    /**This function will update the properties in UI layout based on setup*/
    showHideFieldsBasedOnCaType () {
        if ( this.caType ) {
            this.caType.typeStyle === 'T' ? this.lookUpUIElementById.effectivenessText.displayLabelID = "D7_EFFECTIVENESS_COMMENTS" : this.lookUpUIElementById.effectivenessText.displayLabelID = "EFFECTIVENESS_COMMENTS";
        }
    }

    /**Show task plan button if one or more ca line item has task planning enabled*/
    showHideTaskPlanningButton () {
        this.hasTaskPlans = false;
        if ( this.isFromCaUIConfig == false && this.caDomainData.calineCaCo ) {
            for ( var i = 0; i < this.caDomainData.calineCaCo.length && !this.hasTaskPlans; i++ ) {
                this.hasTaskPlans = this.caDomainData.calineCaCo[i].detailTaskPlanReq === 'T' ? true : false;
            }
        }
    }

    updateViews () {
        $log.info( 'updateViews' );
        this.caRecordOrig = jQuery.extend( true, {}, this.caRecord );
        this.followupAttachSettings.attachmentGrp = this.caRecord.attachGrpFlw;
        this.effectivenessAttachSettings.attachmentGrp = this.caRecord.effectAttachmentGrp;
        this.formatDate();
        this.loadMemoText();
        this.resetMemoTextFlags();
        this.assingViewDataSources( this.followUpView, this.reinspectionResultView, this.effectivityView, this.d6PermanentCorrectiveView, this.d7EffectivenessView, this.adminDrawerView );
    }

    saveData ( cleanup ) {
        // if(this.validateRequiredField()){

        let coRecordParams = angular.copy( this.caRecord );
        super.formatDatesDB ( coRecordParams );
        // coRecordParams.dateIdentified = coRecordParams.dateIdentified ? this.dateToFrmtDate( coRecordParams.dateIdentified ) : null;
        // coRecordParams.caFlwActionDue = coRecordParams.caFlwActionDue ? this.dateToFrmtDate( coRecordParams.caFlwActionDue ) : $( '#caFlwActionDue' ).val() ? $( '#caFlwActionDue' ).val() : null;
        // coRecordParams.caDateEff = coRecordParams.caDateEff ? this.dateToFrmtDate( coRecordParams.caDateEff ) : $( '#caDateEff' ).val() ? $( '#caDateEff' ).val() : null;
        // coRecordParams.caDateReq = coRecordParams.caDateReq ? this.dateToFrmtDate( coRecordParams.caDateReq ) : null;
        // coRecordParams.dateResponseReceived = coRecordParams.dateResponseReceived ? this.dateToFrmtDate( coRecordParams.dateResponseReceived ) : null;
        // coRecordParams.caExtension = coRecordParams.caExtension ? this.dateToFrmtDate( coRecordParams.caExtension ) : null;
        coRecordParams.loginId = this.userData.loginId;
        coRecordParams.isCaCreating = false;
        coRecordParams.isCaUpdating = true;

        this.domain.clearMemoText();

        if ( cleanup ) {
            super.saveAndCleanup( coRecordParams, cleanup );
        } else {
            return this.caFollowUpService.saveCaRecord( coRecordParams )
                .then( data => {
                    let message = data.message;
                    if ( message ) {
                        if ( message.indexOf( "exception" ) >= 0 ) {
                            this.warningMessage = message;
                        } else {
                            this.warningMessage = this.vari[0][message];
                        }
                        angular.element( '#warningMess' ).modal( 'show' );
                    } else {
                        this.caRecord = this.caDomainData.caResults = angular.copy( data.caRecord );
                        super.setHeaderInfo( this.caRecord, this.parentScope );
                        this.updateViews();
                        // this.eraseRedBorders();
                        // this.assingViewDataSources(this.followUpView, this.reinspectionResultView, this.effectivityView, this.d6PermanentCorrectiveView, this.d7EffectivenessView, this.adminDrawerView);
                        // this.domain.setCAList(this.caListGridData);
                    }
                } );
        }
        // }else{
        //     this.drawRedBorders();
        // }
    }

    clickCancel () {
        this.caRecord = this.caDomainData.caResults = angular.copy( this.caRecordOrig );
        this.updateViews();
    }

    /**Set scrren in view only mode */
    setScreenViewOnly () {
        this.isCaViewOnly = true;
        this.followupAttachSettings.isViewOnly = true;
        this.effectivenessAttachSettings.isViewOnly = true;
        this.standardTextAttachSettings.isViewOnly = true;
        let combinedArrayOfAllSection = [ this.followUpView, this.reinspectionResultView, this.effectivityView, this.d6PermanentCorrectiveView, this.d7EffectivenessView, this.adminDrawerView ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
    }

    applyMenuItemAccess () {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if ( this.isFromCaUIConfig == false ) {
            // This was pointing to a non existent field, causing an exception.
            // Changed it to userData.restrictSupplier from restrictSupplier.restrictSupplier
            if ( !this.userData.restrictSupplier ) {
                if ( !this.userData.menuAccessMap.CAtsFollowup336 ) {
                    this.warningMessage = this.vari[0].NOT_AUTHORIZED_CA_WFL;
                    this.$state.go( 'error', { "data": this.warningMessage } );
                } else if ( this.userData.menuAccessMap.CAtsFollowup336.accessType == "V" ) {
                    this.setScreenViewOnly();
                }
            } else if ( this.userData.restrictSupplier ) {
                if ( !this.userData.menuAccessMap.PStsFollowup336 ) {
                    this.warningMessage = this.vari[0].NOT_AUTHORIZED_CA_WFL;
                    this.$state.go( 'error', { "data": this.warningMessage } );
                } else if ( this.userData.menuAccessMap.PStsFollowup336.accessType == "V" ) {
                    this.setScreenViewOnly();
                }
            }
        }
    }

    /**Validate required fields */
    validateRequiredField () {
        let isValid = true;
        if ( this.lookUpUIElementById.caSummary.isRequired && !this.caRecord.caSummary ) {
            isValid = isValid ? false : isValid;
        }
        if ( !isValid ) {
            this.warningMessage = this.vari[0].ENTER_REQUIRED_FIELDS;
            angular.element( '#warningMess' ).modal( 'show' );
        }

        return isValid;
    }

    /**Draw red borders around required fields. */
    drawRedBorders () {
    }

    /**Draw red borders around required fields. */
    eraseRedBorders () {

    }

    /**Draw red asterisk after field label */
    drawAsterisks () {
        let caType = this.caDomainData.caTypes;
        if ( caType ) {
            this.lookUpUIElementById.effectivenessText.isRequired = false;
            if ( caType.mustEnterEffectivenessText === 'T' && caType.effectiveness === 'T' ) {
                this.lookUpUIElementById.effectivenessText.isRequired = true;
            }
        }
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate () {
        this.caRecord.caDateEff = this.caRecord.caDateEff ? this.frmtDateToDate( this.caRecord.caDateEff ) : null;
        this.caRecord.caFlwActionDue = this.caRecord.caFlwActionDue ? this.frmtDateToDate( this.caRecord.caFlwActionDue ) : null;
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout () {
        let caType = this.caType ? this.caType.type : null;
        let caTypeRev = this.caType ? this.caType.typeRev : null;
        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     caType,
            "typeRev":      caTypeRev,
            "businessUnit": this.userData.businessUnit
        };
        super.loadUILayout( params ).then( result => {
            if ( result && angular.isString( result.layoutObject ) ) {
                this.defaultUiFields();
                let uiLayoutObj = angular.fromJson( result.layoutObject );
                if ( uiLayoutObj ) {
                    $log.info( "Loading custom layout from server" );
                    let allSavedElements = super.createAndLoadLookUpMap( [ uiLayoutObj.followUpView, uiLayoutObj.reinspectionResultView, uiLayoutObj.effectivityView, uiLayoutObj.d6PermanentCorrectiveView, uiLayoutObj.d7EffectivenessView, uiLayoutObj.adminDrawerView ] );
                    let allDefaultElements = super.createAndLoadLookUpMap( [ this.followUpView, this.reinspectionResultView, this.effectivityView, this.d6PermanentCorrectiveView, this.d7EffectivenessView, this.adminDrawerView ] );
                    if ( uiLayoutObj.followUpView ) {
                        this.followUpView = this.mergeUiLayout( uiLayoutObj.followUpView, this.followUpView, allSavedElements, allDefaultElements );
                    }
                    if ( uiLayoutObj.reinspectionResultView ) {
                        this.reinspectionResultView = this.mergeUiLayout( uiLayoutObj.reinspectionResultView, this.reinspectionResultView, allSavedElements, allDefaultElements );
                    }
                    if ( uiLayoutObj.effectivityView ) {
                        this.effectivityView = this.mergeUiLayout( uiLayoutObj.effectivityView, this.effectivityView, allSavedElements, allDefaultElements );
                    }
                    if ( uiLayoutObj.d6PermanentCorrectiveView ) {
                        this.d6PermanentCorrectiveView = this.mergeUiLayout( uiLayoutObj.d6PermanentCorrectiveView, this.d6PermanentCorrectiveView, allSavedElements, allDefaultElements );
                    }
                    if ( uiLayoutObj.d7EffectivenessView ) {
                        this.d7EffectivenessView = this.mergeUiLayout( uiLayoutObj.d7EffectivenessView, this.d7EffectivenessView, allSavedElements, allDefaultElements );
                    }
                    if ( uiLayoutObj.adminDrawerView ) {
                        this.adminDrawerView = this.mergeUiLayout( uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements );
                    }
                }
            } else {
                this.defaultUiFields();
                $log.info( "using default UI Layout for screen:" + params.screenName + " type:" + caType );
                if ( result && result.message ) {
                    $log.warn( "Error from server on uiLoad: ", result.message );
                }
            }

            this.assingViewDataSources( this.followUpView, this.reinspectionResultView, this.effectivityView, this.d6PermanentCorrectiveView, this.d7EffectivenessView, this.adminDrawerView );
            let combinedArrayOfAllSection = [ this.followUpView, this.reinspectionResultView, this.effectivityView, this.d6PermanentCorrectiveView, this.d7EffectivenessView, this.adminDrawerView ];
            this.lookUpUIElementById = super.createAndLoadLookUpMap( combinedArrayOfAllSection );
            if ( this.domain.getIsStateFromCaUIConfig() == true ) {
                // this.setScreenViewOnly();
                this.isCaViewOnly = true;
                this.isFromCaUIConfig = true;
            } else if ( this.caRecord ) {
                if ( ( ( this.caRecord.caStatus && this.caRecord.caStatus !== 'WFL' ) || !this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, this.caRecord.caWhoResp, this.enums.MODULE_NAME.CA ) ) || this.caDomainData.recordAlreadyLocked ) {
                    this.setScreenViewOnly();
                }
            }
            this.showHideFieldsBasedOnCaType();
            this.drawAsterisks();
            this.showHideTaskPlanningButton();
            this.updateViews();
            this.applyMenuItemAccess();
        } );
    }

    /** Save UI layout configuration into the database */
    saveConfiguration () {
        let caType = this.caType.type;
        let typeRev = this.caType.typeRev;
        let followUpView = this.getViewWithoutDataSources( this.followUpView );
        let reinspectionResultView = this.getViewWithoutDataSources( this.reinspectionResultView );
        let effectivityView = this.getViewWithoutDataSources( this.effectivityView );
        let d6PermanentCorrectiveView = this.getViewWithoutDataSources( this.d6PermanentCorrectiveView );
        let d7EffectivenessView = this.getViewWithoutDataSources( this.d7EffectivenessView );
        let adminDrawerView = this.getViewWithoutDataSources( this.adminDrawerView );

        let uiLayout = { "followUpView": followUpView, "reinspectionResultView": reinspectionResultView, "effectivityView": effectivityView, "d6PermanentCorrectiveView": d6PermanentCorrectiveView, "d7EffectivenessView": d7EffectivenessView, "adminDrawerView": adminDrawerView };
        let uiLayoutString = angular.toJson( uiLayout ); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     caType,
            "typeRev":      typeRev,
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

    processToWCL () {
        let params = {
            "nextState":    'WCL',
            "currentState": this.caRecord.caStatus,
            "casn":         this.caRecord.casn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId
        };
        this.processCa( params ).then( data => {
            let message = data.message;
            if ( message && data.messageType === 'ERROR' ) {
                this.warningMessage = this.getMessageOrException( message );
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                this.caDomainData.caResults = data.caRecord;
                this.caDomainData.caClosure = data.calineCls;
                super.setHeaderInfo( this.caDomainData.caResults, this.parentScope );
                this.$state.go( 'app.correctiveaction.caclosure', {} );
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
    }

    saveEffectivenessAttachments ( attachmentGrp ) {
        this.caRecord.effectAttachmentGrp = attachmentGrp;
        this.caRecord.isEffectAttachmentRevised = 'T';
    }

    setResetVerified () {
        let today = new Date();
        this.caRecord.caFlwOk === 'T' ? this.caRecord.caFlwDate = this.dateToFrmtDate( today ) : this.caRecord.caFlwDate = null;
        this.caRecord.caFlwOk === 'T' ? this.caRecord.caFlwWho = this.userData.loginId : this.caRecord.caFlwWho = null;
    }

    setResetPca () {
        let today = new Date();
        this.caRecord.pcaEffectivityVerified === 'T' ? this.caRecord.datePcaVerified = this.dateToFrmtDate( today ) : this.caRecord.datePcaVerified = null;
        this.caRecord.pcaEffectivityVerified === 'T' ? this.caRecord.pcaVerifiedBy = this.userData.loginId : this.caRecord.pcaVerifiedBy = null;
    }

    setResetEffectiveness () {
        let today = new Date();
        this.caRecord.effectVerified === 'T' ? this.caRecord.dateEffectVerified = this.dateToFrmtDate( today ) : this.caRecord.dateEffectVerified = null;
        this.caRecord.effectVerified === 'T' ? this.caRecord.effectVerifiedBy = this.userData.loginId : this.caRecord.effectVerifiedBy = null;
    }

    updateFollowupText () {
        this.caRecord.isFollowupTextRevised = 'T';
    }

    updateEffectivenessText () {
        this.caRecord.isEffectTextRevised = 'T';
    }

    resetMemoTextFlags () {
        this.caRecord.isFollowupTextRevised = 'F';
        this.caRecord.isEffectTextRevised = 'F';
        this.caRecord.isFollowupAttachmentRevised = 'F';
        this.caRecord.isEffectAttachmentRevised = 'F';
    }

    process () {
        if ( this.validateCaFlw() ) {
            this.saveData().then( () => {
                this.processToWCL();
            } );
        }
    }

    validateCaFlw () {
        this.warningMessage = '';
        if ( this.caRecord.caFlwOk === 'F' ) {
            this.warningMessage = this.vari[0].CHECK_VERIFIED_WARN;
        } else if ( this.caRecord.effectVerified === 'F' && this.caType.effectiveness === 'T' ) {
            this.warningMessage = this.vari[0].CHECK_EFFECTIVNESS_VERIFIED_WARN;
        } else if ( this.caRecord.pcaEffectivityVerified === 'F' && this.caType.effectiveness === 'T' && this.caType.typeStyle === 'T' ) {
            this.warningMessage = this.vari[0].CHECK_PCA_VERIFIED_WARN;
        } else if ( !this.caRecord.effectivenessText && this.caType.mustEnterEffectivenessText === 'T' && this.caType.effectiveness === 'T' ) {
            this.warningMessage = this.vari[0].ENTER_EFFECTIVENESS_TEXT_WARN;
        }
        if ( this.warningMessage ) {
            angular.element( '#warningMess' ).modal( 'show' );
            return false;
        }
        return true;
    }

    openTaskPlanning () {
        let params = {
            "fromState": this.$state.current.name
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

    reassignCaPrompt () {
        if ( !this.isNullOrEmpty( this.caRecord.casn ) && this.caRecord.casn != 0 ) {
            if ( this.userData.restrictSupplier && this.defaultContacts.length == 0 ) {
                this.warningMessage = this.vari[0].NO_CONTACT_FOR_REASSIGN;
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                angular.element( '#reassignModel' ).modal( 'show' );
                openReassignModal( this.caType, this, "CA" );
            }
        } else {
            this.warningMessage = this.vari[0].SAVE_CA_FIRST;
            angular.element( '#warningMess' ).modal( 'show' );
        }
    }

    reassignCa ( newWhoResp ) {
        if ( !this.isNullOrEmpty( this.caRecord.casn ) && this.caRecord.casn != 0 ) {
            let params = {
                "businessUnit":      this.userData.businessUnit,
                "supplierNumber":    this.caRecord.caSupplier,
                "casn":              this.caRecord.casn,
                "reassignComntText": this.reassignComntText ? this.reassignComntText : null,
                "newCaWhoResp":      newWhoResp,
                "isSupplier":        this.userData.restrictSupplier ? true : false
            };
            this.dataService.reassignCa( params ).then( data => {
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( '#warningMess' ).modal( 'show' );
                } else {
                    this.updateCaRecordFieldAfterReassign( data.data.caRecord );
                    this.warningMessage = this.vari[0].CA_REASSIGNED_TO + " " + data.data.caRecord.caWhoResp;
                    angular.element( '#reassignInfo' ).modal( 'show' );
                }
            } );
        } else {
            this.warningMessage = this.vari[0].SAVE_CA_FIRST;
            angular.element( '#warningMess' ).modal( 'show' );
        }
    }

    updateCaRecordFieldAfterReassign ( caRecord ) {
        this.caRecord.whoModified = caRecord.whoModified;
        this.caRecord.dateModified = caRecord.dateModified;
        this.caRecord.revision = caRecord.revision;
        this.caRecord.nextEscDate = caRecord.nextEscDate;
        this.caRecord.lastEscLoginId = caRecord.lastEscLoginId;
        this.caRecord.caWhoResp = caRecord.caWhoResp;
        this.caRecord.correctPk = caRecord.correctPk;
        super.setHeaderInfo( this.caRecord, this.parentScope );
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
                    if ( data.standardTexts ) {
                        this.standardTextGridData = data.standardTexts;
                    } else {
                        this.standardTextGridData = [];
                    }
                }
            } );
        angular.element( '#standardTextSelect' ).modal( 'show' );
    }

    geStandardTextGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.caFollowUpService.getStandardTextGridColumns( this.vari[0] );
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            e.component.selectRowsByIndexes( 0 );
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
            "moduleType":   "CA",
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
        this.standardTextAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
    }

    appendStandardText () {
        this.caRecord.followupText = ( this.caRecord.followupText || '' ) + '\n' + ( this.standardTextModalValue || '' );
        this.updateFollowupText();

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
    }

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
}

export default CaFollowUpController;
