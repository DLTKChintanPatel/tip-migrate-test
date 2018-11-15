// LINT_TAG B5FB641C2E9939522C08FFB46B858DC731F5CC68B9DB30BB0F056462BCC09973
'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
// import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';

class caCauseCorrectiveActionController extends CorrectiveActionController {
    constructor ( caCauseCorrectiveActionService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $location, $timeout, caTypeDomain ) {
        super( 'caCauseCorrectiveAction', dataService, correctiveactiondomain, caCauseCorrectiveActionService, $state, $stateParams, $q, $scope, $timeout, $location );
        this.stateName = $state.current.name;
        this.caCauseCorrectiveActionService = caCauseCorrectiveActionService;
        this.lookUp = {};
        this.caData = this.domain.getCaData();
        this.caPwadmin = this.domain.getCaPwadmin();
        this.caRecord = this.caData.caResults;
        this.userData = this.dataService.getUser().getUserData();
        this.caType = this.caData.caTypes ? this.caData.caTypes : this.domain.getCaType();
        this.parentScope = $scope.$parent.$parent.vm;
        this.internalUser = ( this.userData.restrictSupplier == null ? true : false );
        this.scope = {};
        this.location = $location;
        this.scope = {};
        this.caLineItem = {};
        this.scope.currentNumber = 0;
        this.scope.letterHighest = 'A';
        this.setIsStatusViewOnly( false );
        this.canEditThisStatus = false;
        this.isFromCaUIConfig = false;
        this.standardTextGridContainer = "standardTextGridContainer";
        this.standardTextGridData = [];
        this.defaultContacts = [];
        this.savedDataWarningMsgs = [];
        this.userAcceptedAllWarnings = false;

        if ( this.userData.restrictSupplier ) {
            this.getDefaultContacts();
        }
        this.isCreateApprovalGroup = false;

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
        
        let self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info( "caCause tip:logout" );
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

        this.activate();

        this.stdTextElement = {
            "id":         "tastdtext",
            "isReadOnly": true,
            "dataSource": this,
            "bindValue":  "standardTextModalValue"
        };

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("CACauseParentId",displayAdminPane);
    }

    activate () {
        super.activate();
        this.initAttachmentBars();
        this.initUISortingOptions();
        this.loadCaData();
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions () {
        this.sortableOptionsAdminDrawerView = {
            "connectWith": '#CACauseParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.adminDrawerView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };
        this.sortableOptionsGeneralView = {
            "connectWith": '#CACauseParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.generalView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };
        this.sortableOptionsSubTierSupplierView = {
            "connectWith": '#CACauseParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.subTierSupplierView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };
        this.sortableOptionsCauseDescriptionView = {
            "connectWith": '#CACauseParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.causeDescriptionView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };
        this.sortableOptionsCorrectiveActionDescView = {
            "connectWith": '#CACauseParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.correctiveActionDescView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };
        this.sortableOptionsPreventiveActionDescView = {
            "connectWith": '#CACauseParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.preventiveActionDescView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };
        this.sortableOptionsRootCauseView = {
            "connectWith": '#CACauseParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.rootCauseView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };
        this.sortableOptionsHumanFactorView = {
            "connectWith": '#CACauseParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.humanFactorView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };
        this.sortableOptionsPermanentView = {
            "connectWith": '#CACauseParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.permanentView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };

        this.sortableOptionsSubTierSupplierView = {
            "disabled": true
        };
        this.sortableOptionsCauseDescriptionView = {
            "disabled": true
        };
        this.sortableOptionsCorrectiveActionDescView = {
            "disabled": true
        };
        this.sortableOptionsPreventiveActionDescView = {
            "disabled": true
        };
        this.sortableOptionsRootCauseView = {
            "disabled": true
        };
        this.sortableOptionsHumanFactorView = {
            "disabled": true
        };
        this.sortableOptionsPermanentView = {
            "disabled": true
        };

        //Disable drag and drop when accessType is 'N' or 'V'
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
            "moduleType":          "CA",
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
            "moduleType":          "CA",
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

        this.setupAttachBars( this.causeAttachSettings );
        this.setupAttachBars( this.correctiveActionAttachSettings );
        this.setupAttachBars( this.preventiveActionAttachSettings );
        this.setupAttachBars( this.standardTextAttachSettings );
    }

    assingViewDataSources ( generalView, subTierSupplierView, causeDescriptionView, correctiveActionDescView, preventiveActionDescView, rootCauseView, humanFactorView, permanentView, adminDrawerView ) {
        this.assignUILayoutDataSources( generalView );
        this.assignUILayoutDataSources( subTierSupplierView );
        this.assignUILayoutDataSources( causeDescriptionView );
        this.assignUILayoutDataSources( correctiveActionDescView );
        this.assignUILayoutDataSources( preventiveActionDescView );
        this.assignUILayoutDataSources( rootCauseView );
        this.assignUILayoutDataSources ( humanFactorView );
        this.assignUILayoutDataSources( permanentView );
        this.assignUILayoutDataSources( adminDrawerView );
    }

    dataModified () {
        this.userAcceptedAllWarnings = false;
        this.domain.setIsCaUpdating( true );
    }

    humanFactorChanged () {
        if ( this.caLineItem.humanFactorContribution == "F" ) {
            this.caLineItem.humanFactorCategory = "";
        }
        this.enableDisableFields ();
        this.dataModified();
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
                "width":          'col-xs-6 col-sm-3 col-md-2',
                "dataSourceName": "caLineItem",
                "bindValue":      "caLetter",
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
                "width":          'col-xs-6 col-sm-3 col-md-2',
                "dataSourceName": "scope",
                "bindValue":      "letterHighest",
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
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                "actionDueDate",
                "elementType":       "date",
                "displayLabelID":    "ACTION_DUE_DATE",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "caLineItem",
                "bindValue":         "actionDueDate",
                "ngChangeEventName": "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                "causeCode",
                "elementType":       "dropdownInputCombo",
                "displayLabelID":    "CAUSE_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "dataSourceName":    "caLineItem",
                "dropdownselection": "causeCodeList",
                "bindValue":         "causeCode",
                "inputBindValue":    "causeCodeDescription",
                "ngChangeEventName": "updateCauseCodeDescription",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                "correctCode",
                "elementType":       "dropdownInputCombo",
                "displayLabelID":    "CA_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "dataSourceName":    "caLineItem",
                "dropdownselection": "correctCodeList",
                "bindValue":         "correctCode",
                "inputBindValue":    "correctCodeDescription",
                "ngChangeEventName": "updateCorrectCodeDescription",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                "costOfQuality",
                "elementType":       "input",
                "displayLabelID":    "COST_OF_QUALITY",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "caLineItem",
                "bindValue":         "costOfQuality",
                "ngChangeEventName": "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                "preventiveAction",
                "elementType":       "checkbox",
                "displayLabelID":    "PREVENTIVE_ACTION",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "caLineItem",
                "bindValue":         "preventiveAction",
                "ngChangeEventName": "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                "correctiveAction",
                "elementType":       "checkbox",
                "displayLabelID":    "CORRECTIVE_ACTION",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "caLineItem",
                "bindValue":         "correctiveAction",
                "ngChangeEventName": "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                "detailTaskPlanReq",
                "elementType":       "checkbox",
                "displayLabelID":    "DETAIL_TASK_PLAN",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "caLineItem",
                "bindValue":         "detailTaskPlanReq",
                "ngChangeEventName": "activateTaskPlanning",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },

        ];
        this.subTierSupplierView = [
            {
                "id":                "subtierSupplier",
                "elementType":       "dropdown",
                "displayLabelID":    "SUBTIER_SUPPLIER",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "caLineItem",
                "dropdownselection": "subtierSupplierList",
                "bindValue":         "subtierSupplier",
                "ngChangeEventName": "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            }

        ];
        this.causeDescriptionView = [
            {
                "id":                      "causeDescription",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "ROOT_CAUSE_ANALYSIS",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-12 col-md-12',
                "dataSourceName":          "caLineItem",
                "bindValue":               "causeDescription",
                "attachmentSettingsName":  "causeAttachSettings",
                "attachmentSaveEventName": "saveCauseAttachments",
                "ngChangeEventName":       "updateCauseDescription",
                "zoomMemoEventName":       "openZoomMemoForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },

        ];

        this.correctiveActionDescView = [
            {
                "id":                      "correctiveActionDescription",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CORRECTIVE_ACTION_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-12 col-md-12',
                "dataSourceName":          "caLineItem",
                "bindValue":               "correctiveActionDescription",
                "attachmentSettingsName":  "correctiveActionAttachSettings",
                "attachmentSaveEventName": "saveCorrectiveActionAttachments",
                "ngChangeEventName":       "updateCorrectiveActionDescription",
                "zoomMemoEventName":       "openZoomMemoForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },

        ];

        this.preventiveActionDescView = [
            {
                "id":                      "preventiveActionDescription",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "PREVENTIVE_ACTION_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "width":                   'col-xs-12 col-sm-12 col-md-12',
                "dataSourceName":          "caLineItem",
                "bindValue":               "preventiveActionDescription",
                "attachmentSettingsName":  "preventiveActionAttachSettings",
                "attachmentSaveEventName": "savePreventiveActionAttachments",
                "ngChangeEventName":       "updatePreventiveActionDescription",
                "zoomMemoEventName":       "openZoomMemoForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },

        ];

        this.rootCauseView = [
            {
                "id":                "rcaDefined",
                "elementType":       "checkbox",
                "displayLabelID":    "RCA_DEFINED",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "caLineItem",
                "bindValue":         "rcaDefined",
                "ngChangeEventName": "setResetRcaDefined",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "rcaPerformedBy",
                "elementType":             "input",
                "displayLabelID":          "RCA_PERFORMED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "caLineItem",
                "bindValue":               "rcaPerformedBy",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownRCAPerformedBy",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":             "dateRcaDefined",
                "elementType":    "input",
                "displayLabelID": "DATE_RCA_DEFINED",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "caLineItem",
                "bindValue":      "dateRcaDefined",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            }
        ];

        this.humanFactorView = [
            {
                "id":                "humanFactorContribution",
                "elementType":       "checkbox",
                "displayLabelID":    "HUMAN_FACTOR_CONTRIBUTION",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "caLineItem",
                "bindValue":         "humanFactorContribution",
                "ngChangeEventName": "humanFactorChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                "humanFactorCategory",
                "elementType":       "dropdown",
                "displayLabelID":    "HUMAN_FACTOR_CATEGORY",
                "isVisible":         true,
                "isReadOnly":        true,
                "dataSourceName":    "caLineItem",
                "dropdownselection": "humanFactorCategoryList",
                "bindValue":         "humanFactorCategory",
                "ngChangeEventName": "dataModified",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":  false, // true,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true
            },
        ];

        this.permanentView = [
            {
                "id":                "pcaDefined",
                "elementType":       "checkbox",
                "displayLabelID":    "PCA_DEFINED",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "caLineItem",
                "bindValue":         "pcaDefined",
                "ngChangeEventName": "setResetPcaDefined",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "pcaPerformedBy",
                "elementType":             "input",
                "displayLabelID":          "PCA_PERFORMED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "caLineItem",
                "bindValue":               "pcaPerformedBy",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownPcaPerformedBy",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":             "datePcaDefined",
                "elementType":    "input",
                "displayLabelID": "DATE_PCA_COMPLETE",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "caLineItem",
                "bindValue":      "datePcaDefined",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },

        ];
    }

    drilldownRevisedBy () {
        this.viewInfoDrilldown( this.caLineItem.revisedBy, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

    drilldownRcaPerformedBy () {
        this.viewInfoDrilldown( this.caLineItem.rcaPerformedBy, this.vari[0].RCA_PERFORMED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

    drilldownPcaPerformedBy () {
        this.viewInfoDrilldown( this.caLineItem.rcaPerformedBy, this.vari[0].PCA_PERFORMED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

    loadCaData () {
        this.bindDataToScreen();
        if ( this.caRecord && this.caRecord.casn > 0 ) {
            super.lockCa( this.caRecord.casn );
        }
    }

    /** bindDataToScreen binds the CACause information to the UI: Fields, grids and the CACause Objective attachment bar. */
    bindDataToScreen () {
        this.caData = this.domain.getCaData();
        this.caLineItem = this.getCALine( this.caData.calineCaCo, 'A' );
        if ( !this.objectIsEmpty( this.caLineItem ) ) {
            this.scope.currentNumber = 0;
            this.scope.letterHighest = this.getHighestCALine( this.caData.calineCaCo ).caLetter;
            this.caLineItemOrig = jQuery.extend( true, {}, this.caLineItem );
        }
        this.loadUILayout();
    }

    /** Disable and enable field based on CA type */
    setElementState ( element, readOnlyValue, validateValue, forceRequired, editWoRevValue ) {
        if ( readOnlyValue == 'T' || this.getIsStatusViewOnly() ) {
            this.lookUpUIElementById[element].isReadOnly = true;
        } else {
            this.lookUpUIElementById[element].isReadOnly = !( this.canEditThisStatus || ( editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse ) );
        }
        this.lookUpUIElementById[element].validationType = validateValue;
        this.lookUpUIElementById[element].isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById[element].forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById[element].isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById[element].isVisible = validateValue == 'D' ? false : true;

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
                this.criticalView = this.criticalView.filter(function (el) { return el.id != element; });
                this.quantityView = this.quantityView.filter(function (el) { return el.id != element; });
                this.standardView = this.standardView.filter(function (el) { return el.id != element; });
                this.partView = this.partView.filter(function (el) { return el.id != element; });
                this.adminDrawerView.push(elmentToMove);
                this.lookUpUIElementById[elmentToMove.id] = elmentToMove;
            }
        }
    }

    enableDisableFields () {
        this.caType.typeStyle === 'T' ? this.lookUpUIElementById.causeDescription.displayLabelID = "D4_ROOT_CAUSE_ANALYSIS" : this.lookUpUIElementById.causeDescription.displayLabelID = "ROOT_CAUSE_ANALYSIS";
        this.caType.typeStyle === 'T' ? this.lookUpUIElementById.correctiveActionDescription.displayLabelID = "D5_CORRECTIVE_ACTION_DESCRIPTION" : this.lookUpUIElementById.correctiveActionDescription.displayLabelID = "CORRECTIVE_ACTION_DESCRIPTION";
        this.caType.typeStyle === 'T' ? this.lookUpUIElementById.preventiveActionDescription.displayLabelID = "D7_PREVENTIVE_ACTION_DESCRIPTION" : this.lookUpUIElementById.preventiveActionDescription.displayLabelID = "PREVENTIVE_ACTION_DESCRIPTION";

        this.setElementState( "detailTaskPlanReq", this.caType.allowTypeEditTaskPlanReq, this.caType.disableTaskPlan == "T" ? "D" : "O", "F" );
        this.setElementState( "causeCode", "F", "O", "T" );
        this.setElementState( "correctCode", this.caLineItem.detailTaskPlanReq, "O", "F" );
        this.setElementState( "subtierSupplier", "F", this.caType.subtierSupplierValidate, "F" );
        this.setElementState( "costOfQuality", "F", "O", this.caType.forceCostOfQuality );
        let lockThis = ( this.lockHumanFactorCategory == "T" || this.caLineItem.humanFactorContribution == "F" ) ? "T" : "F";
        this.setElementState( "humanFactorCategory", lockThis, this.caType.validateHumanFactorCategory, "F" );
        this.setElementState( "causeDescription", "F", "O", this.caType.mustEnterCauseDesc == "P" ? "T" : "F" );
        this.setElementState( "correctiveActionDescription", "F", "O", this.caType.mustEnterCaDesc == "P" ? "T" : "F" );
        this.setElementState( "preventiveActionDescription", "F", "O", this.caType.mustEnterPaDesc == "P" ? "T" : "F" );
    }

    populateCodes () {
        this.caLineItem.causeCodeList = [];
        var i = 0;

        if ( this.caData.caCauseCodes ) {
            for ( i = 0; i < this.caData.caCauseCodes.length; i++ ) {
                this.caLineItem.causeCodeList.push( this.caData.caCauseCodes[i].causeCode );
            }
        }
        this.caLineItem.correctCodeList = [];
        if ( this.caData.caCode ) {
            for ( i = 0; i < this.caData.caCode.length; i++ ) {
                this.caLineItem.correctCodeList.push( this.caData.caCode[i].correctCode );
            }
        }
        this.caLineItem.subtierSupplierList = [];
        if ( this.caData.subtierSuppliers ) {
            this.caLineItem.subtierSupplierList.push( "" );
            for ( i = 0; i < this.caData.subtierSuppliers.length; i++ ) {
                this.caLineItem.subtierSupplierList.push( this.caData.subtierSuppliers[i] );
            }
        }

        this.caLineItem.humanFactorCategoryList = [];
        if ( this.caLineItem.humanFactorContribution ) {
            this.caLineItem.humanFactorCategoryList.push( "" );
            for ( i = 0; i < this.caData.caHumanFactorCategoryList.length; i++ ) {
                this.caLineItem.humanFactorCategoryList.push( this.caData.caHumanFactorCategoryList[i].humanFactorCategory );
            }
        }
    }

    saveData ( cleanup ) {
        if ( this.validateRequiredFields() ) {
            let caLineList = angular.copy( this.caData.calineCaCo );
            for ( var i = 0; i < caLineList.length; i++ ) {
                caLineList[i].actionDueDate = this.dateToFrmtDate( caLineList[i].actionDueDate );
            }
            let params = {
                "calineCaCoList": caLineList,
                "casn":           this.caRecord.casn,
                "businessUnit":   this.userData.businessUnit,
                "loginId":        this.userData.loginId
            };

            this.domain.clearMemoText();

            if ( cleanup ) {
                super.saveAndCleanup( params, cleanup );
            } else {
                return this.caCauseCorrectiveActionService.saveCaDiscrepancy( params )
                    .then( data => {
                        $log.info( 'Received: ', data );
                        let message = data.message;
                        if ( message ) {
                            if ( message.indexOf( "exception" ) >= 0 ) {
                                this.warningMessage = message;
                            } else {
                                this.warningMessage = this.vari[0][message];
                            }
                            angular.element( '#warningMessCaCause' ).modal( 'show' );
                        } else {
                            this.domain.setIsCaCreating( false );
                            this.domain.setIsCaUpdating( false );
                            this.caData.calineCaCo = data.calineCaCoList;
                            this.caLineItem = this.getCALine( this.caData.calineCaCo, this.getLetterFromNumber( this.scope.currentNumber ) );
                            this.updateViews();
                            // this.formatDate();
                            // this.domain.setCAList(this.caListGridData);
                        }
                    } );
            }
        }
    }

    clickPrevious () {
        $log.info( 'clickPrevious' );
        if ( this.scope.currentNumber <= 0 ) {
            return;
        }
        this.saveData().then( () => {
            this.scope.currentNumber--;
            this.caLineItem = this.getCALine( this.caData.calineCaCo, this.getLetterFromNumber( this.scope.currentNumber ) );
            this.updateViews();
        } );
    }

    clickNext () {
        $log.info( 'clickNext' );
        if ( this.scope.currentNumber < 0 || this.scope.currentNumber >= 701 || this.scope.currentNumber >= this.getNumberFromLetter( this.scope.letterHighest ) ) {
            return;
        }
        this.saveData().then( () => {
            this.scope.currentNumber++;
            this.caLineItem = this.getCALine( this.caData.calineCaCo, this.getLetterFromNumber( this.scope.currentNumber ) );
            this.updateViews();
        } );
    }

    clickFirst () {
        $log.info( 'clickFirst' );
        if ( this.scope.currentNumber <= 0 ) {
            return;
        }
        this.scope.currentNumber = 0;
        this.caLineItem = this.getCALine( this.caData.calineCaCo, this.getLetterFromNumber( this.scope.currentNumber ) );
        this.updateViews();
    }

    clickLast () {
        $log.info( 'clickLast' );
        if ( this.scope.currentNumber < 0 || this.scope.currentNumber == 701 || this.scope.currentNumber == this.getNumberFromLetter( this.scope.letterHighest ) ) {
            return;
        }
        this.scope.currentNumber = this.getNumberFromLetter( this.scope.letterHighest );
        this.caLineItem = this.getCALine( this.caData.calineCaCo, this.scope.letterHighest );
        this.updateViews();
    }

    clickCancel () {
        $log.info( 'clickCancel' );
        this.caLineItem = this.caData.calineCaCo[this.scope.currentNumber] = jQuery.extend( true, {}, this.caLineItemOrig );
        this.updateViews();
    }

    updateViews () {
        $log.info( 'updateViews' );
        this.caLineItemOrig = jQuery.extend( true, {}, this.caLineItem );
        this.activateTaskPlanning();
        this.formatDate();
        this.populateCodes();
        this.updateCauseCodeDescription( true );
        this.updateCorrectCodeDescription( true );
        this.causeAttachSettings.attachmentGrp = this.caLineItem.attachGrpCause;
        this.correctiveActionAttachSettings.attachmentGrp = this.caLineItem.attachGrpCa;
        this.preventiveActionAttachSettings.attachmentGrp = this.caLineItem.attachGrpPa;
        this.resetMemoTextFlags();
        this.loadMemoTextForLetter();
        this.assingViewDataSources( this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.preventiveActionDescView, this.rootCauseView, this.humanFactorView, this.permanentView, this.adminDrawerView );
    }

    updateMemosTextForLetter () {
        if ( this.caLineItem.isCauseTextRevised == 'T' ) {
            this.domain.setMemoText( this.caLineItem.causeMtsn, this.caLineItem.causeDescription );
        }

        if ( this.caLineItem.isCaTextRevised == 'T' ) {
            this.domain.setMemoText( this.caLineItem.correctMtsn, this.caLineItem.correctiveActionDescription );
        }

        if ( this.caLineItem.isPreventTextRevised == 'T' ) {
            this.domain.setMemoText( this.caLineItem.preventMtsn, this.caLineItem.preventiveActionDescription );
        }
    }

    loadMemoTextForLetter () {
        let causeMemoReqDto = {
            "moduleType":   "CA",
            "rStatus":      "A",
            "mtsn":         this.caLineItem.causeMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( causeMemoReqDto.mtsn != null && causeMemoReqDto.mtsn != 0 ) {
            let causeMemoText = this.domain.getMemoText( causeMemoReqDto.mtsn );

            if ( causeMemoText != null ) {
                this.caLineItem.descriptionText = causeMemoText;
            } else {
                this.caCauseCorrectiveActionService.getMemoText( causeMemoReqDto )
                    .then( data => {
                        this.caLineItem.causeDescription = data.text;
                        this.domain.setMemoText( causeMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.caLineItem.causeDescription = '';
        }

        let correctMemoReqDto = {
            "moduleType":   "CA",
            "rStatus":      "A",
            "mtsn":         this.caLineItem.correctMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( correctMemoReqDto.mtsn != null && correctMemoReqDto.mtsn != 0 ) {
            let correctMemoText = this.domain.getMemoText( correctMemoReqDto.mtsn );

            if ( correctMemoText != null ) {
                this.caLineItem.correctiveActionDescription = correctMemoText;
            } else {
                this.caCauseCorrectiveActionService.getMemoText( correctMemoReqDto )
                    .then( data => {
                        this.caLineItem.correctiveActionDescription = data.text;
                        this.domain.setMemoText( correctMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.caLineItem.correctiveActionDescription = '';
        }

        let preventMemoReqDto = {
            "moduleType":   "CA",
            "rStatus":      "A",
            "mtsn":         this.caLineItem.preventMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( preventMemoReqDto.mtsn != null && preventMemoReqDto.mtsn != 0 ) {
            let preventMemoText = this.domain.getMemoText( preventMemoReqDto.mtsn );

            if ( preventMemoText != null ) {
                this.caLineItem.preventiveActionDescription = preventMemoText;
            } else {
                this.caCauseCorrectiveActionService.getMemoText( preventMemoReqDto )
                    .then( data => {
                        this.caLineItem.preventiveActionDescription = data.text;
                        this.domain.setMemoText( preventMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.caLineItem.preventiveActionDescription = '';
        }
    }

    saveCauseAttachments ( attachmentGrp ) {
        console.log( "saveCauseAttachments" );
        this.caLineItem.attachGrpCause = attachmentGrp;
        this.caLineItem.isCauseAttachmentRevised = 'T';
    }

    saveCorrectiveActionAttachments ( attachmentGrp ) {
        console.log( "saveCorrectiveActionAttachments" );
        this.caLineItem.attachGrpCa = attachmentGrp;
        this.caLineItem.isCaAttachmentRevised = 'T';
    }

    savePreventiveActionAttachments ( attachmentGrp ) {
        console.log( "savePreventiveActionAttachments" );
        this.caLineItem.attachGrpPa = attachmentGrp;
        this.caLineItem.isPaAttachmentRevised = 'T';
    }

    setResetRcaDefined () {
        let today = new Date();
        this.caLineItem.rcaDefined === 'T' ? this.caLineItem.dateRcaDefined = this.dateToFrmtDate( today ) : this.caLineItem.dateRcaDefined = null;
        this.caLineItem.rcaDefined === 'T' ? this.caLineItem.rcaPerformedBy = this.userData.loginId : this.caLineItem.rcaPerformedBy = null;
    }

    setResetPcaDefined () {
        let today = new Date();
        this.caLineItem.pcaDefined === 'T' ? this.caLineItem.datePcaDefined = this.dateToFrmtDate( today ) : this.caLineItem.datePcaDefined = null;
        this.caLineItem.pcaDefined === 'T' ? this.caLineItem.pcaPerformedBy = this.userData.loginId : this.caLineItem.pcaPerformedBy = null;
    }

    updateCauseDescription () {
        console.log( "updateCauseDescription" );
        this.caLineItem.isCauseTextRevised = 'T';
        this.dataModified();
    }

    updateCorrectiveActionDescription () {
        console.log( "updateCorrectiveActionDescription" );
        this.caLineItem.isCaTextRevised = 'T';
        this.dataModified();
    }

    updatePreventiveActionDescription () {
        console.log( "updatePreventiveActionDescription" );
        this.caLineItem.isPreventTextRevised = 'T';
        this.dataModified();
    }

    activateTaskPlanning () {
        //Code to enable/disable corrective/preventive action description based on task planning will go here when we have requirements
        if ( this.caLineItem.detailTaskPlanReq === 'T' ) {
            this.caLineItem.correctCode = "";
            this.caLineItem.correctCodeDescription = "";
        //     this.lookUpUIElementById.correctCode.isReadOnly = true;
        // } else {
        //     this.lookUpUIElementById.correctCode.isReadOnly = this.isStatusViewOnly;
        }
        this.enableDisableFields();
    }

    updateCauseCodeDescription ( ignoreUpdate ) {
        if ( this.caData.caCauseCodes ) {
            for ( var i = 0; i < this.caData.caCauseCodes.length; i++ ) {
                if ( this.caLineItem.causeCode == this.caData.caCauseCodes[i].causeCode ) {
                    this.caLineItem.causeCodeDescription = this.caData.caCauseCodes[i].causeLongDesc;
                    if ( !ignoreUpdate ) {
                        this.dataModified();
                    }
                }
            }
        }
    }

    updateCorrectCodeDescription ( ignoreUpdate ) {
        if ( this.caData.caCode ) {
            for ( var i = 0; i < this.caData.caCode.length; i++ ) {
                if ( this.caLineItem.correctCode == this.caData.caCode[i].correctCode ) {
                    this.caLineItem.correctCodeDescription = this.caData.caCode[i].correctLongDesc;
                    if ( !ignoreUpdate ) {
                        this.dataModified();
                    }
                }
            }
        }
    }

    resetMemoTextFlags () {
        console.log( "resetMemoTextFlags" );
        if ( this.caData.calineCaCo ) {
            for ( let i = 0; i < this.caData.calineCaCo.length; i++ ) {
                this.caData.calineCaCo[i].isCauseTextRevised = 'F';
                this.caData.calineCaCo[i].isCaTextRevised = 'F';
                this.caData.calineCaCo[i].isPreventTextRevised = 'F';
                this.caData.calineCaCo[i].isCauseAttachmentRevised = 'F';
                this.caData.calineCaCo[i].isCaAttachmentRevised = 'F';
                this.caData.calineCaCo[i].isPaAttachmentRevised = 'F';
            }
        }
    }

    setScreenViewOnly () {
        this.setIsStatusViewOnly( true );
        this.causeAttachSettings.isViewOnly = true;
        this.correctiveActionAttachSettings.isViewOnly = true;
        this.preventiveActionAttachSettings.isViewOnly = true;
        let combinedArrayOfAllSection = [ this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.preventiveActionDescView, this.rootCauseView, this.humanFactorView, this.permanentView, this.adminDrawerView ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
    }

    setIsStatusViewOnly ( disabled ) {
        this.isStatusViewOnly = disabled;
        this.domain.setProcessEnabled( !disabled );
    }

    getIsStatusViewOnly () {
        return this.isStatusViewOnly || this.objectIsEmpty( this.caRecord );
    }

    applyMenuItemAccess () {
        this.domain.userHasEditAccess = false;
        if ( this.isFromCaUIConfig == false ) {
            if ( super.getUserCanViewPage( this, this.userData.menuAccessMap.PStsFollowup336, this.userData.menuAccessMap.CAtsFollowup336 ) ) {
                if ( super.getUserHasEditAccess( this, this.userData.menuAccessMap.PStsFollowup336, this.userData.menuAccessMap.CAtsFollowup336 ) ) {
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

    process () {
        this.saveData().then( () => {
            this.processToWA();
        } );
    }

    validateRequiredFields () {
        this.warningMessage = '';
        this.savedDataWarningMsgs = [];

        for ( let i = 0; i < this.caData.calineCaCo.length; i++ ) {
            if ( !this.caData.calineCaCo[i].causeCode ) {
                this.warningMessage = this.vari[0].ENTER_CAUSE_CODE_WARN + ' ' + this.caData.calineCaCo[i].caLetter;
            }
            if ( this.caData.calineCaCo[i].detailTaskPlanReq === "F" && !this.caData.calineCaCo[i].correctCode ) {
                this.warningMessage = this.vari[0].ENTER_CA_CODE_WARN + ' ' + this.caData.calineCaCo[i].caLetter;
            }
            if ( this.caData.calineCaCo[i].rcaDefined === 'F' && this.caType.typeStyle === 'T' ) {
                this.warningMessage = this.vari[0].CHECK_RCA_VERIFIED_WARN + ' ' + this.caData.calineCaCo[i].caLetter;
            }
            if ( this.caData.calineCaCo[i].pcaDefined === 'F' && this.caType.typeStyle === 'T' ) {
                this.warningMessage = this.vari[0].CHECK_CA_VERIFIED_WARN + ' ' + this.caData.calineCaCo[i].caLetter;
            }
            if ( this.caType.fillCcWca == "T" && this.isNullOrEmpty( this.caData.calineCaCo[i].causeCode ) ) {
                this.warningMessage = this.vari[0].CAUSE_CODE_REQUIRED + ' ' + this.caData.calineCaCo[i].caLetter;
            }
            if ( this.caData.calineCaCo[i].detailTaskPlanReq === "F" && this.caType.fillCaWca == "T" && this.isNullOrEmpty( this.caData.calineCaCo[i].correctCode ) ) {
                this.warningMessage = this.vari[0].CORRECTIVE_ACTION_REQUIRED + ' ' + this.caData.calineCaCo[i].caLetter;
            }
            if ( this.lookUpUIElementById.costOfQuality.isRequired && this.isNullOrEmpty( this.caData.calineCaCo[i].costOfQuality ) ) {
                this.warningMessage = this.vari[0].COST_OF_QUALITY_REQUIRED + ' ' + this.caData.calineCaCo[i].caLetter;
            }
            if ( this.lookUpUIElementById.subtierSupplier.isRequired && this.isNullOrEmpty( this.caData.calineCaCo[i].subtierSupplier ) ) {
                this.warningMessage = this.vari[0].SUBTIER_SUPPLIER_REQUIRED + ' ' + this.caData.calineCaCo[i].caLetter;
            }

            if ( this.lookUpUIElementById.causeDescription.isRequired && this.isNullOrEmpty( this.caData.calineCaCo[i].causeDescription ) ) {
                this.warningMessage = this.vari[0].ENTER_VALID_VARIABLE;
                this.warningMessage = this.warningMessage.replace( "%1%", this.vari[0][this.lookUpUIElementById.causeDescription.displayLabelID] );
            }
            if ( this.lookUpUIElementById.correctiveActionDescription.isRequired && this.isNullOrEmpty( this.caData.calineCaCo[i].correctiveActionDescription ) ) {
                this.warningMessage = this.vari[0].ENTER_VALID_VARIABLE;
                this.warningMessage = this.warningMessage.replace( "%1%", this.vari[0][this.lookUpUIElementById.correctiveActionDescription.displayLabelID] );
            }
            if ( this.lookUpUIElementById.preventiveActionDescription.isRequired && this.isNullOrEmpty( this.caData.calineCaCo[i].preventiveActionDescription ) ) {
                this.warningMessage = this.vari[0].ENTER_VALID_VARIABLE;
                this.warningMessage = this.warningMessage.replace( "%1%", this.vari[0][this.lookUpUIElementById.preventiveActionDescription.displayLabelID] );
            }
        }

        if ( this.warningMessage ) {
            angular.element( '#warningMessCaCause' ).modal( 'show' );
            return false;
        }

        // now create warning message list for "M" (warning message) types that can be skipped by user
        if ( !this.userAcceptedAllWarnings ) {
            for ( let i = 0; i < this.caData.calineCaCo.length; i++ ) {
                if ( this.caType.mustEnterCauseDesc == "M" && this.isNullOrEmpty( this.caData.calineCaCo[i].causeDescription ) ) {
                    this.savedDataWarningMsgs.push( "causeDescription" );
                }
                if ( this.caType.mustEnterCaDesc == "M" && this.isNullOrEmpty( this.caData.calineCaCo[i].correctiveActionDescription ) ) {
                    this.savedDataWarningMsgs.push( "correctiveActionDescription" );
                }
                if ( this.caType.mustEnterCaDesc == "M" && this.isNullOrEmpty( this.caData.calineCaCo[i].preventiveActionDescription ) ) {
                    this.savedDataWarningMsgs.push( "preventiveActionDescription" );
                }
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

        angular.element( '#warningMessYesNoCaCause' ).modal( 'hide' );
        this.showNextWarningMessage();
    }

    clickWarningNo () {
        angular.element( '#warningMessYesNoCaCause' ).modal( 'hide' );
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
            this.warningMessage = this.vari[0].YES_NO_VARIABLE;
            this.warningMessage = this.warningMessage.replace( "%1%", this.vari[0][this.lookUpUIElementById[key].displayLabelID] );
            angular.element( '#warningMessYesNoCaCause' ).modal( 'show' );
            return false;
        } else {
            this.userAcceptedAllWarnings = true;
            this.saveData();
            return true;
        }
    }

    processToWA () {
        let params = {
            "nextState":                  'WA',
            "currentState":               this.caRecord.caStatus,
            "casn":                       this.caRecord.casn,
            "caType":                     this.caType.type,
            "enableApprovalByLocateCode": this.caType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.caRecord.caLocation,
            "businessUnit":               this.userData.businessUnit,
            "loginId":                    this.userData.loginId,
            "isCreateApprovalGroup":      false,
            "isInternalUser":             this.internalUser
        };
        this.processCa( params ).then( data => {
            let message = data.message;
            if ( message ) {
                if ( message.indexOf( "exception" ) >= 0 ) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message];
                }
                angular.element( '#warningMessCaCause' ).modal( 'show' );
            } else {
                if ( data.isCreateApprovalGroup ) {
                    this.isCreateApprovalGroup = data.isCreateApprovalGroup;
                    openPersonApprovalGroupModal( this, "CA_APPROVALS" );
                } else {
                    this.caData.caResults = data.caRecord;
                    this.$state.go( 'app.correctiveaction.caapprovals', params );
                    //this.$state.go('app.correctiveaction.cacausecorrectiveaction', {}, {reload: 'app.correctiveaction.cacausecorrectiveaction'});
                    super.setHeaderInfo( this.caData.caResults, this.parentScope );
                }
            }
        } );
    }

    createCAApprovalGroup ( newWhoResp ) {
        if ( newWhoResp ) {
            let params = {
                "nextState":                  'WA',
                "currentState":               this.caRecord.caStatus,
                "casn":                       this.caRecord.casn,
                "caType":                     this.caType.type,
                "enableApprovalByLocateCode": this.caType.enableApprovalRelation == 'T' ? true : false,
                "locateCode":                 this.caRecord.caLocation,
                "businessUnit":               this.userData.businessUnit,
                "loginId":                    this.userData.loginId,
                "isCreateApprovalGroup":      true,
                "groupId":                    newWhoResp,
                "isInternalUser":             true

            };
            this.processCa( params ).then( data => {
                let message = data.message;
                if ( message ) {
                    if ( message.indexOf( "exception" ) >= 0 ) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.vari[0][message];
                    }
                    angular.element( '#warningMessCaCause' ).modal( 'show' );
                } else {
                    angular.element( '#findAssigneeModel' ).modal( 'hide' );
                    this.caData.caResults = data.caRecord;
                    super.setHeaderInfo( this.caData.caResults, this.parentScope );
                    this.$state.go( 'app.correctiveaction.caapprovals', params );
                }
            } );
        }
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout () {
        let caType = this.caRecord ? this.caRecord.caType : ( this.domain.getCaType() ? this.domain.getCaType().type : null );
        let caTypeRev = this.caRecord ? this.caRecord.typeRev : ( this.domain.getCaType() ? this.domain.getCaType().typeRev : null );
        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     caType,
            "typeRev":      caTypeRev,
            "businessUnit": this.userData.businessUnit
        };
        super.loadUILayout( params ).then( result =>{
            if ( result && angular.isString( result.layoutObject ) ) {
                this.defaultUiFields();
                let uiLayoutObj = angular.fromJson( result.layoutObject );
                if ( uiLayoutObj ) {
                    $log.info( "Loading custom layout from server" );
                    let allSavedElements = super.createAndLoadLookUpMap( [ uiLayoutObj.generalView, uiLayoutObj.subTierSupplierView, uiLayoutObj.causeDescriptionView, uiLayoutObj.correctiveActionDescView, uiLayoutObj.preventiveActionDescView, uiLayoutObj.rootCauseView, uiLayoutObj.humanFactorView, uiLayoutObj.permanentView, uiLayoutObj.adminDrawerView ] );
                    let allDefaultElements = super.createAndLoadLookUpMap( [ this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.preventiveActionDescView, this.rootCauseView, this.humanFactorView, this.permanentView, this.adminDrawerView ] );
                    if ( uiLayoutObj.adminDrawerView ) {
                        this.adminDrawerView = this.mergeUiLayout( uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements );
                    }
                    if ( uiLayoutObj.generalView ) {
                        this.generalView = this.mergeUiLayout( uiLayoutObj.generalView, this.generalView, allSavedElements, allDefaultElements );
                    }
                    if ( uiLayoutObj.subTierSupplierView ) {
                        this.subTierSupplierView = this.mergeUiLayout( uiLayoutObj.subTierSupplierView, this.subTierSupplierView, allSavedElements, allDefaultElements );
                    }
                    if ( uiLayoutObj.causeDescriptionView ) {
                        this.causeDescriptionView = this.mergeUiLayout( uiLayoutObj.causeDescriptionView, this.causeDescriptionView, allSavedElements, allDefaultElements );
                    }
                    if ( uiLayoutObj.correctiveActionDescView ) {
                        this.correctiveActionDescView = this.mergeUiLayout( uiLayoutObj.correctiveActionDescView, this.correctiveActionDescView, allSavedElements, allDefaultElements );
                    }
                    if ( uiLayoutObj.preventiveActionDescView ) {
                        this.preventiveActionDescView = this.mergeUiLayout( uiLayoutObj.preventiveActionDescView, this.preventiveActionDescView, allSavedElements, allDefaultElements );
                    }
                    if ( uiLayoutObj.rootCauseView ) {
                        this.rootCauseView = this.mergeUiLayout( uiLayoutObj.rootCauseView, this.rootCauseView, allSavedElements, allDefaultElements );
                    }
                    if ( uiLayoutObj.humanFactorView ) {
                        this.humanFactorView = this.mergeUiLayout( uiLayoutObj.humanFactorView, this.humanFactorView, allSavedElements, allDefaultElements );
                    }
                    if ( uiLayoutObj.permanentView ) {
                        this.permanentView = this.mergeUiLayout( uiLayoutObj.permanentView, this.permanentView, allSavedElements, allDefaultElements );
                    }
                }
            } else {
                this.defaultUiFields();
                $log.info( "using default UI Layout for screen:" + params.screenName + " type:" + caType );
                if ( result && result.message ) {
                    $log.warn( "Error from server on uiLoad: ", result.message );
                }
            }

            this.applyMenuItemAccess();
            this.assingViewDataSources( this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.preventiveActionDescView, this.rootCauseView, this.humanFactorView, this.permanentView, this.adminDrawerView );
            let combinedArrayOfAllSection = [ this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.preventiveActionDescView, this.rootCauseView, this.humanFactorView, this.permanentView, this.adminDrawerView ];
            this.lookUpUIElementById = super.createAndLoadLookUpMap( combinedArrayOfAllSection );
            if ( this.isFromCaUIConfig ) {
                // this.setScreenViewOnly();
                this.setIsStatusViewOnly( true );
                this.uiConfigSetup(); //Only for CaType maintenance
            } else if ( this.caRecord ) {
                // rjw: following NC pattern as we will be layering in other things like edit without reversing soon
                let userCanEdit = ( this.domain.userHasEditAccess && this.caRecord && this.caRecord.caStatus && !this.caData.recordAlreadyLocked );
                this.canEditThisStatus = ( userCanEdit && this.caRecord.caStatus == "WCA" );
                if ( !userCanEdit || ( this.userData.restrictSupplier && !this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, this.caRecord.caWhoResp, this.enums.MODULE_NAME.CA ) ) ) {
                    this.setScreenViewOnly();
                }
            }
            this.enableDisableFields();
            this.updateViews();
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
        if (this.userData.isWebAdmin) {
            //    activateFirstPass: "F",
            //    activateFirstPassValue: false,
            //    activateHumanFactor: "F",
            //    activateHumanFactorValue: false,
            //    activateParallelEmails: "F",
            //    activateParallelEmailsValue: false,
            //    activateTaskPlanningDis: "F",
            //    activateTaskPlanningDisValue: false,
            //    allowCaInSrRptValue: false,
            //    allowPopupPrinting: "T",
            //    allowPortalViewWoCauseValue: false,
            //    allowTypeEditTaskPlanReq: "F",
            //    allowTypeEditTaskPlanReqValue: false,
            //    alwIdentEdit: "F",
            //    alwRvrsFromClsValue: false,
            //    alwVdFromClsValue: true,
            //    alwVdFromNewValue: true,
            //    alwVdFromWaValue: true,
            //    alwVdFromWcaValue: true,
            //    alwVdFromWclValue: true,
            //    alwVdFromWflValue: true,
            //    appliesToPsValue: false,
            //    appliesToSrValue: false,
            //    approveAssignmnt: null,
            //    attachmentGrp: 0,
            //    autoAssignAuthorWa: "F",
            //    autoAssignAuthorWaValue: false,
            //    autoAssignAuthorWcl: "F",
            //    autoAssignAuthorWclValue: false,
            //    autoAssignAuthorWfl: "F",
            //    autoAssignAuthorWflValue: false,
            //    buyerValidate: "O",
            //    caShowCaDescValue: false,
            //    caShowCcDescValue: false,
            //    caTypeClass: "CP",
            //    calcRespWWrkday: "F",
            //    calcRespWWrkdayValue: false,
            //    calcWflDueWithDefFlwDays: "F",
            //    calcWflDueWithDefFlwDaysValue: false,
            //    categoryValidate: "O",
            //    commentsMtsn: 0,
            //    consolidateTaskPlan: "F",
            //    consolidateTaskPlanValue: false,
            //    containment: "F",
            //    containmentValue: false,
            //    costValidate: "O",
            //    custCaNumberValidate: "O",
            //    custDueDateValidate: "O",
            //    dateSubmitToCustValidate: "O",
            //    defaultContainDays: null,
            //    dfltFollowupDays: null,
            //    dfltRespDays: null,
            //    disableTaskPlan: "T",
            //    enableTaskPlanValue: false,
            //    drawingNumValidate: "O",
            //    drawingRevValidate: "O",
            //    editAssocDocsWoReverseValue: false,
            //    editAssocPartsWoReverseValue: false,
            //    editCaDescOnCauseTabValue: false,
            //    editCaOnCauseTabValue: false,
            //    editCaPriorityWoReverseValue: false,
            //    editCatOnDiscrepTabValue: false,
            //    editCauseDescOnCauseTabValue: false,
            //    editCauseOnCauseTabValue: false,
            //    editCustDueDateWoReverseValue: false,
            //    editDateActDueOnFlwTabValue: false,
            //    editDateEffOnFlwTabValue: false,
            //    editDateExtendedWoReverseValue: false,
            //    editDateRespDueWoReverseValue: false,
            //    editDateRespRecWoReverseValue: false,
            //    editDateSubCustWoReverseValue: false,
            //    editDefLocOnDiscrepTabValue: false,
            //    editDiscDescOnDiscrepTabValue: false,
            //    editFactoryWoReverseValue: false,
            //    editFlwCommOnFlwTabValue: false,
            //    editFracasWoReverseValue: false,
            //    editLocationCodeWoReverseValue: true,
            //    editPartWoReverseValue: false,
            //    editPopupWoReverseDiscValue: false,
            //    editPopupWoReverseFlwValue: false,
            //    editPopupWoReverseId: "F",
            //    editPopupWoReverseWcaValue: false,
            //    editPrevDescOnCauseTabValue: false,
            //    editProcessOnDiscrepTabValue: false,
            //    editProjContWoReverseValue: false,
            //    editQtyEffOnFlwTabValue: false,
            //    editSummaryWoReverseValue: false,
            //    editSupplierWoReverseValue: false,
            //    editTaskPlanDateComplete: "F",
            //    editTaskPlanDateCompleteValue: false,
            //    editUnitEffOnFlwTabValue: false,
            //    editWorkCenterWoReverseValue: false,
            //    editWorkOrderWoReverseValue: false,
            //    effectiveness: "F",
            //    effectivenessValue: false,
            //    emergencyResponse: "F",
            //    emergencyResponseValue: false,
            //    enableApprovalRelationValue: false,
            //    enditemSnValidate: "O",
            //    escNotifyNew: null,
            //    escNotifyWa: null,
            //    escNotifyWca: null,
            //    escNotifyWcl: null,
            //    escNotifyWfl: null,
            //    escOverdueNew: null,
            //    escOverdueWa: null,
            //    escOverdueWca: null,
            //    escOverdueWcl: null,
            //    escOverdueWfl: null,
            //    fillCaWcaValue: false,
            //    fillCatNewValue: false,
            //    fillCcWcaValue: false,
            //    fillPcNewValue: false,
            //    flwAssignmnt: null,
            //    flwAssignmntCc: null,
            //    forceCaDateIdentified: "F",
            //    forceCaSummary: "F",
            //    forceCostOfQuality: "F",
            //    forceDateActionDue: "F",
            //    forceInspectQty: "F",
            //    forceLotQty: "F",
            //    forceNcQty: "F",
            //    forceProcessDis: null,
            //    forceReassignCommentValue: false,
            //    forceReverseCommentValue: false,
            //    frcCmpltCaPop: "F",
            //    frcCmpltDisPop: "F",
            //    frcCmpltFlwPop: "F",
            //    frcCmpltIdnPop: "F",
            //    frcDsplyCaPop: "F",
            //    frcDsplyDisPop: "F",
            //    frcDsplyFlwPop: "F",
            //    frcDsplyIdnPop: "F",
            //    ignorePredecessor: "F",
            //    limitReassignToAuthorValue: false,
            //    lockCaLotQty: "T",
            //    lockCaQtyInsp: "T",
            //    lockCaQtyNc: "T",
            //    lockDateCreated: "T",
            self.caType.lockHumanFactorCategory = self.lookUpUIElementById.humanFactorCategory.isLocked ? "T" : "F";
            //    lockPriorityFld: "F",
            //    lotNumValidate: "O",
            //    manPartNumValidate: "O",
            //    mslLevelValidate: "O",
            //    mustCompleteAssignTo: "F",
            //    mustCompleteAssignToValue: false,
            //    mustEnterCaDesc: "N",
            //    mustEnterCauseDesc: "N",
            //    mustEnterContainmentText: "F",
            //    mustEnterContainmentTextValue: false,
            //    mustEnterDiscrepancyDesc: "N",
            //    mustEnterEffectivenessText: "F",
            //    mustEnterEffectivenessTextValue: false,
            //    mustEnterPaDesc: "N",
            //    partCriticalityValidate: "O",
            //    plannerValidate: "O",
            //    poNumberValidate: "O",
            //    printCaPopup: "F",
            //    printDisPopup: "F",
            //    printFlwPopup: "F",
            //    printIdnPopup: "F",
            //    priorityRatingValidate: "N",
            //    priorityValidate: "O",
            //    processValidate: "O",
            //    productGroupValidate: "O",
            //    productSubGroupValidate: "O",
            //    promptDateExtendedComment: "F",
            //    quantityValidate: "O",
            //    reasCmntPrmptValue: false,
            //    reqFollowupComment: "N",
            //    reqFollowupCommentTask: "N",
            //    requireCanumber: "N",
            //    requireDateExtendedComment: "F",
            //    resetEscIfReassignValue: true,
            //    restrictClsValue: false,
            //    restrictTaskCompletion: "F",
            //    restrictTaskCompletionValue: false,
            //    rvrsCmntPrmptValue: false,
            //    salesOrdLineNumValidate: "O",
            //    salesOrdNumValidate: "O",
            //    siteCodeValidate: "O",
            //    subtierSupplierValidate: "N",
            //    supplierPartValidate: "O",
            //    type: "",
            //    typeCaPopup: 0,
            //    typeDesc: null,
            //    typeDisPopup: 0,
            //    typeFlwPopup: 0,
            //    typeIdnPopup: 0,
            //    typeOrder: null,
            //    typeStyle: "S",
            //    useCaToCaValue: false,
            //    useCaToCategoryValue: false,
            //    useCaToCcValue: false,
            //    useCaToDefectLocationValue: false,
            //    useCaToProcessValue: false,
            //    useCaToStdTextValue: false,
            //    useCaTypeToFactoryValue: false,
            //    useDateResponseReceivedValue: false,
            //    useProjectToProgramValue: false,
            //    useRiskAssessment: "F",
            //    useRiskAssessmentValue: false,
            self.caType.validateHumanFactorCategory = self.lookUpUIElementById.humanFactorCategory.validationType;
        //    waitClsAssignmnt: null,
        //    waitClsAssignmntCc: null,
        //    wcaAssignmnt: null,
        //    wcaAssignmntCc: null,
        //    woValidate: "O",

        // self.caType.binLocationValidate = self.lookUpUIElementById.binLocationCode.validationType;
        // self.caType.custNcNumberValidate = self.lookUpUIElementById.customerNcnumber.validationType;
        // self.caType.lockDueDate = self.lookUpUIElementById.dueDate.isLocked ? "T" : "F";
        // self.caType.mfgValidate = self.lookUpUIElementById.manufacturer.validationType;
        // self.caType.lockMfgFld = self.lookUpUIElementById.manufacturer.isLocked ? "T" : "F";
        // self.caType.manPartNumValidate = self.lookUpUIElementById.mfgPartNumber.validationType;
        // self.caType.mslLevelValidate = self.lookUpUIElementById.mslLevel.validationType;
        // self.caType.buyerValidate = self.lookUpUIElementById.ncBuyer.validationType;
        // self.caType.lockDateCreFld = self.lookUpUIElementById.ncDateCreat.isLocked ? "T" : "F";
        // self.caType.drawingNumValidate = self.lookUpUIElementById.ncDrawNum.validationType;
        // self.caType.forceDrawingNum = self.lookUpUIElementById.ncDrawNum.forceRequired ? "T" : "F";
        // self.caType.drawingRevValidate = self.lookUpUIElementById.ncDrawRev.validationType;
        // self.caType.forceDrawingRev = self.lookUpUIElementById.ncDrawRev.forceRequired ? "T" : "F";
        // self.caType.enditemSnValidate = self.lookUpUIElementById.ncEndItemSn.validationType;
        // self.caType.locationValidate = self.lookUpUIElementById.ncLocation.validationType;
        // self.caType.lockLocationFld = self.lookUpUIElementById.ncLocation.isLocked ? "T" : "F";
        // self.caType.lockNcLotQty = self.lookUpUIElementById.ncLotQty.isLocked ? "T" : "F";
        // self.caType.partCriticalityValidate = self.lookUpUIElementById.ncPartCriticality.validationType;
        // self.caType.lockPartCriticality = self.lookUpUIElementById.ncPartCriticality.isLocked ? "T" : "F";
        // self.caType.priorityValidate = self.lookUpUIElementById.ncPriority.validationType;
        // self.caType.lockPriorityFld = self.lookUpUIElementById.ncPriority.isLocked ? "T" : "F";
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
        // self.caType.workSupervisorValidate = self.lookUpUIElementById.workSupervisor.validationType;
        // self.caType.lockWorkSupervisorFld = self.lookUpUIElementById.workSupervisor.isLocked ? "T" : "F";
        // self.caType.woValidate = self.lookUpUIElementById.workOrder.validationType
        // self.caType.failureChainValidate = self.lookUpUIElementById.ncFailChain.validationType;
        // self.caType.poNumberValidate = self.lookUpUIElementById.ncPo.validationType;
        // self.caType.lockPoFld = self.lookUpUIElementById.ncPo.isLocked ? "T" : "F";
        // self.caType.lockPoLineFld = self.lookUpUIElementById.ncLn.isLocked ? "T" : "F";
        // self.caType.forcePartRevision = self.lookUpUIElementById.ncPnRev.forceRequired ? "T" : "F";
        // self.caType.gageValidate = self.lookUpUIElementById.ncToolNum.validationType;
        // self.caType.lockGageCode = self.lookUpUIElementById.ncToolNum.isLocked ? "T" : "F";
        }
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.preventiveActionDescView, this.rootCauseView, this.humanFactorView, this.permanentView, this.adminDrawerView];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the caType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.preventiveActionDescView, this.rootCauseView, this.humanFactorView, this.permanentView, this.adminDrawerView];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateCaType);
    }

    /** Save UI layout configuration into the database */
    saveConfiguration () {
        this.saveCaType().then(success => {
            if (success) {
                // this.updateRecordsToElementsRelation();
                let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);
                let generalView = this.getViewWithoutDataSources(this.generalView);
                let subTierSupplierView = this.getViewWithoutDataSources(this.subTierSupplierView);
                let causeDescriptionView = this.getViewWithoutDataSources(this.causeDescriptionView);
                let correctiveActionDescView = this.getViewWithoutDataSources(this.correctiveActionDescView);
                let preventiveActionDescView = this.getViewWithoutDataSources(this.preventiveActionDescView);
                let rootCauseView = this.getViewWithoutDataSources(this.rootCauseView);
                let humanFactorView = this.getViewWithouDataSources(this.humanFactorView);
                let permanentView = this.getViewWithoutDataSources(this.permanentView);

                let uiLayout = { "adminDrawerView": adminDrawerView, "generalView": generalView, "subTierSupplierView": subTierSupplierView, "causeDescriptionView": causeDescriptionView, "correctiveActionDescView": correctiveActionDescView, "preventiveActionDescView": preventiveActionDescView, "rootCauseView": rootCauseView, "humanFactorView": humanFactorView, "permanentView": permanentView };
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
                        angular.element('#warningMessCaCause').modal('show');
                    }
                });
            }
        });
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate () {
        this.caLineItem.actionDueDate = this.caLineItem.actionDueDate ? this.frmtDateToDate( this.caLineItem.actionDueDate ) : null;
    }

    openTaskPlanning () {
        this.saveData().then( () => {
            let params = {
                "currentLetter": this.caLineItem.caLetter,
                "fromState":     this.$state.current.name
            };
            this.$state.go( 'app.correctiveaction.cataskplan', params );
        } );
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
                    angular.element( '#warningMessCaCause' ).modal( 'show' );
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

    showStandardText () {
        this.standardTextGridConfig = this.geStandardTextGridConfig();
        let params = {
            "businessUnit":   this.userData.businessUnit,
            "caType":         this.caData.caTypes.type,
            "useCaToStdText": this.caData.caTypes.useCaToStdText
        };
        this.caCauseCorrectiveActionService.getStandardText( params )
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
                    // this.domain.setCAList(this.caListGridData);
                }
            } );
        angular.element( '#standardTextSelect' ).modal( 'show' );
    }

    geStandardTextGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.caCauseCorrectiveActionService.getStandardTextGridColumns( this.vari[0] );
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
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
            this.caCauseCorrectiveActionService.getMemoText( standardTextMemoReqDto )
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
        this.caLineItem.causeDescription = ( this.caLineItem.causeDescription || '' ) + '\n' + ( this.standardTextModalValue || '' );
        this.updateCauseDescription();

        if ( this.standardTextAttachSettings.attachmentGrp != 0 ) {
            var copyAttachmentsDTO = {
                "copyFromAttachmentDTO": {},
                "copyToAttachmentDTO":   {}
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.standardTextAttachSettings.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.standardTextAttachSettings.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.standardTextAttachSettings.attachmentGrp;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.causeAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.causeAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.causeAttachSettings.attachmentGrp;

            this.dataService.copyAttachments( copyAttachmentsDTO )
                .then( result => {
                    this.caLineItem.attachGrpCause = this.causeAttachSettings.attachmentGrp = result.data;
                    this.caLineItem.isCauseAttachmentRevised = 'T';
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
                if ( this.causeAttachSettings.viewingDoc || this.correctiveActionAttachSettings.viewingDoc || this.preventiveActionAttachSettings.viewingDoc ) {
                    this.causeAttachSettings.viewingDoc = false;
                    this.correctiveActionAttachSettings.viewingDoc = false;
                    this.preventiveActionAttachSettings.viewingDoc = false;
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
        $log.info( 'this.openZoomMemoForm' );
        this.zoomElement = element;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }
}

export default caCauseCorrectiveActionController;
