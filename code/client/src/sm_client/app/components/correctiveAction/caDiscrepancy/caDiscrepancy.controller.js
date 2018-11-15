// LINT_TAG B77E291E3290C725E130E959B9D5884C8429DA3317F3CE2330BB39F974C1A19B
'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
// import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';

class caDiscrepancyController extends CorrectiveActionController {
    constructor ( caDiscrepancyService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $location, $timeout, caTypeDomain ) {
        super( 'caDiscrepancy', dataService, correctiveactiondomain, caDiscrepancyService, $state, $stateParams, $q, $scope, $timeout, $location );
        this.stateName = $state.current.name;
        this.caDiscrepancyService = caDiscrepancyService;
        this.lookUp = {};
        this.caData = this.domain.getCaData();
        this.caPwadmin = this.domain.getCaPwadmin();
        this.caRecord = this.caData.caResults;
        this.userData = this.dataService.getUser().getUserData();
        this.standardTextGridContainer = 'standardTextGridContainer';
        this.parentScope = $scope.$parent.$parent.vm;
        this.scope = {};
        this.location = $location;
        this.scope = {};
        this.caLineItem = {};
        this.scope.currentNumber = 0;
        this.scope.letterHighest = 'A';

        this.isFromCaUIConfig = false;
        this.setIsStatusViewOnly( false );
        this.canEditThisStatus = false;
        this.defaultContacts = [];
        if ( this.userData.restrictSupplier ) {
            this.getDefaultContacts();
        }

        this.caType = this.caData.caTypes ? this.caData.caTypes : this.domain.getCaType();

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
            $log.info( "caDiscrepancy tip:logout" );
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

        this.disStdTextElement = {
            "id":         "tadisstdtext",
            "isReadOnly": true,
            "dataSource": this,
            "bindValue":  "standardTextModalValue"
        };

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("CADiscrepancyParentId",displayAdminPane);
    }

    activate () {
        super.activate();
        this.initAttachmentBars();
        this.initUISortingOptions();
        this.loadCADiscrepancyData();
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions () {
        this.sortableOptionsAdminDrawer = {
            "connectWith": '#CADiscrepancyParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.adminDrawerView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };
        this.sortableOptionsGeneralView = {
            "connectWith": '#CADiscrepancyParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.generalView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };
        this.sortableOptionsResponseActionView = {
            "connectWith": '#CADiscrepancyParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.responseActionView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };
        this.sortableOptionsContainmentActionView = {
            "connectWith": '#CADiscrepancyParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.containmentActionView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };
        this.sortableOptionsRiskAssessmentView = {
            "connectWith": '#CADiscrepancyParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.riskAssessmentView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
            }
        };

        this.sortableOptionsResponseActionView = {
            "disabled": true
        };
        this.sortableOptionsContainmentActionView = {
            "disabled": true
        };
        this.sortableOptionsRiskAssessmentView = {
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

    initAttachmentBars () {
        this.discrepancyAttachSettings = {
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
        this.eraAttachSettings = {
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
        this.containmentAttachSettings = {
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
        this.riskAssessmentAttachSettings = {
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

        this.setupAttachBars( this.discrepancyAttachSettings );
        this.setupAttachBars( this.eraAttachSettings );
        this.setupAttachBars( this.containmentAttachSettings );
        this.setupAttachBars( this.riskAssessmentAttachSettings );
        this.setupAttachBars( this.standardTextAttachSettings );
    }

    assingViewDataSources ( generalView, responseActionView, containmentActionView, riskAssessmentView, adminDrawerView ) {
        this.assignUILayoutDataSources( generalView );
        this.assignUILayoutDataSources( responseActionView );
        this.assignUILayoutDataSources( containmentActionView );
        this.assignUILayoutDataSources( riskAssessmentView );
        this.assignUILayoutDataSources( adminDrawerView );
    }

    dataModified () {
        this.domain.setIsCaUpdating( true );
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
                "id":                "caCategory",
                "elementType":       "dropdownInputCombo",
                "displayLabelID":    "CATEGORY_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "caLineItem",
                "dropdownselection": "caCategoryCode",
                "bindValue":         "caCategory",
                "inputBindValue":    "caCategoryDescription",
                "ngChangeEventName": "updateCategoryCodeDescription",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false, // true,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true
            },
            {
                "id":                "processCode",
                "elementType":       "dropdownInputCombo",
                "displayLabelID":    "PROCESS_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "caLineItem",
                "dropdownselection": "caProcessCode",
                "bindValue":         "processCode",
                "inputBindValue":    "processCodeDescription",
                "ngChangeEventName": "updateProcessCodeDescription",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false, // true,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true
            },
            {
                "id":                "defectLocation",
                "elementType":       "dropdown",
                "displayLabelID":    "DEFECT_LOCATION",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "caLineItem",
                "bindValue":         "defectLocation",
                "dropdownselection": "caLocationCode",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true
            },
            {
                "id":             "d2ProblemDefined",
                "elementType":    "checkbox",
                "displayLabelID": "DISCREPANCY_DEFINED",
                "isVisible":      true,
                "isReadOnly":     false,
                "dataSourceName": "caLineItem",
                "bindValue":      "d2ProblemDefined",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "descriptionText",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "DISCREPANCY_DESCRIPTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caLineItem",
                "bindValue":               "descriptionText",
                "width":                   "col-xs-12 col-sm-12 col-md-12",
                "attachmentSettingsName":  "discrepancyAttachSettings",
                "attachmentSaveEventName": "saveDiscrepancyAttachments",
                "ngChangeEventName":       "updateDiscrepancyText",
                "zoomMemoEventName":       "openZoomMemoForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            }
        ];

        this.responseActionView = [
            {
                "id":                      "eraText",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "ERA_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caLineItem",
                "bindValue":               "eraText",
                "attachmentSettingsName":  "eraAttachSettings",
                "attachmentSaveEventName": "saveEraAttachments",
                "ngChangeEventName":       "updateEraText",
                "zoomMemoEventName":       "openZoomMemoForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":             "dateEraComplete",
                "elementType":    "input",
                "displayLabelID": "DATA_ERA_COMPLETE",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "caLineItem",
                "bindValue":      "dateEraComplete",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                "eraImplemented",
                "elementType":       "checkbox",
                "displayLabelID":    "ERA_IMPLEMENTED",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "caLineItem",
                "bindValue":         "eraImplemented",
                "ngChangeEventName": "setResetEra",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "eraPerformedBy",
                "elementType":             "input",
                "displayLabelID":          "ERA_PERFORMED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "caLineItem",
                "bindValue":               "eraPerformedBy",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownERAPerformedBy",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
        ];
        this.containmentActionView = [
            {
                "id":                      "containmentText",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CONTAINMENT_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caLineItem",
                "bindValue":               "containmentText",
                "attachmentSettingsName":  "containmentAttachSettings",
                "attachmentSaveEventName": "saveContainmentAttachments",
                "ngChangeEventName":       "updateContainmentText",
                "zoomMemoEventName":       "openZoomMemoForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":             "dateContainmentDue",
                "elementType":    "date",
                "displayLabelID": "DATA_CONTAINMENT_DUE",
                "isVisible":      true,
                "isReadOnly":     false,
                "dataSourceName": "caLineItem",
                "bindValue":      "dateContainmentDue",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "containPerformedBy",
                "elementType":             "input",
                "displayLabelID":          "CONTAINMENT_PERFORMED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "caLineItem",
                "bindValue":               "containPerformedBy",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownContainPerformedBy",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":             "dateContainComplete",
                "elementType":    "input",
                "displayLabelID": "DATA_CONTAINMENT_COMPLETE",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "caLineItem",
                "bindValue":      "dateContainComplete",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                "containImplemented",
                "elementType":       "checkbox",
                "displayLabelID":    "CONTAINMENT_IMPLEMENTED",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "caLineItem",
                "bindValue":         "containImplemented",
                "ngChangeEventName": "setResetContainment",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
        ];

        this.riskAssessmentView = [
            {
                "id":                      "riskAssessmentText",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "RISK_ASSESSMENT_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caLineItem",
                "bindValue":               "riskAssessmentText",
                "attachmentSettingsName":  "riskAssessmentAttachSettings",
                "attachmentSaveEventName": "saveRiskAssessmentAttachments",
                "ngChangeEventName":       "updateRiskAssessmentText",
                "zoomMemoEventName":       "openZoomMemoForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                      "riskCompletedBy",
                "elementType":             "input",
                "displayLabelID":          "RISK_ASSESSMENT_COMPLETED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "caLineItem",
                "bindValue":               "riskCompletedBy",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownRiskCompletedBy",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                "riskAssessmentLevel",
                "elementType":       "dropdown",
                "displayLabelID":    "RISK_ASSESSMENT_LEVEL",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "caLineItem",
                "dropdownselection": "riskAssessmentList",
                "bindValue":         "riskAssessmentLevel",
                "inputBindValue":    "",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":             "dateRiskCompleted",
                "elementType":    "input",
                "displayLabelID": "DATA_RISK_ASSESSMENT_COMPLETED",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "caLineItem",
                "bindValue":      "dateRiskCompleted",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false
            },
            {
                "id":                "riskCompleted",
                "elementType":       "checkbox",
                "displayLabelID":    "RISK_ASSESSMENT_COMPLETED",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "caLineItem",
                "bindValue":         "riskCompleted",
                "ngChangeEventName": "setResetRiskAssessment",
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

    drilldownERAPerformedBy () {
        this.viewInfoDrilldown( this.caLineItem.eraPerformedBy, this.vari[0].ERA_PERFORMED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

    drilldownContainPerformedBy () {
        this.viewInfoDrilldown( this.caLineItem.containPerformedBy, this.vari[0].CONTAINMENT_PERFORMED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

    drilldownRiskCompletedBy () {
        this.viewInfoDrilldown( this.caLineItem.riskCompletedBy, this.vari[0].RISK_ASSESSMENT_COMPLETED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

    loadCADiscrepancyData () {
        this.bindDataToScreen();
        if ( this.caRecord && this.caRecord.casn > 0 ) {
            super.lockCa( this.caRecord.casn );
        }
    }

    /** bindDataToScreen binds the CADiscrepancy information to the UI: Fields, grids and the CADiscrepancy Objective attachment bar. */
    bindDataToScreen () {
        this.caDiscrepancyData = this.domain.getCaData();
        // this.caLineItem = this.caDiscrepancyData.calineD[0];
        this.caLineItem = this.getCALine( 'A' );
        // this.formatDate();
        if ( !this.objectIsEmpty( this.caLineItem ) ) {
            this.scope.currentNumber = 0;
            this.scope.letterHighest = this.getHighestCALine().caLetter;
            this.caLineItemOrig = jQuery.extend( true, {}, this.caLineItem );
        } else {
            //Create one if no letter exist
            this.scope.currentNumber = -1;
            this.caDiscrepancyData.calineD = [];
            if ( this.caRecord ) {
                this.clickAdd();
            }
        }
        // this.formatDate();
        this.loadUILayout();
    }

    forcedProcessCode () {
        if ( this.caData.caTypes.forceProcessDis && this.lookUpUIElementById ) {
            this.lookUpUIElementById.processCode.isReadOnly = true;
            this.caLineItem.processCode = this.caData.caTypes.forceProcessDis;
        }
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
        let caType = this.caData.caTypes ? this.caData.caTypes : this.domain.getCaType();

        caType.typeStyle === 'T' ? this.lookUpUIElementById.descriptionText.displayLabelID = "D2_DISCREPANCY_DESCRIPTION" : this.lookUpUIElementById.descriptionText.displayLabelID = "DISCREPANCY_DESCRIPTION";

        this.setElementState( "descriptionText", "F", "O", caType.mustEnterDiscrepancyDesc == "P" ? "T" : "F" );
        this.setElementState( "d2ProblemDefined", "F", this.caType.typeStyle == "T" ? "O" : "D", "F" );
        this.setElementState( "dateContainmentDue", "T", "O", "F" );
        this.setElementState( "caCategory", "F", caType.categoryValidate, caType.fillCatNew );
        this.setElementState( "processCode", "F", caType.processValidate, caType.fillPcNew );
        this.setElementState( "defectLocation", caType.lockDefLocFld, caType.defLocValidate, "F" );
        if ( caType.containment === 'T' ) {
            this.setElementState( "containmentText", "F", "O", caType.mustEnterContainmentText );
        }
        if ( caType.useRiskAssessment === 'T' ) {
            this.setElementState( "riskAssessmentLevel", "F", "O", "T" );
        }
    }

    populateCodes () {
        this.caLineItem.caCategoryCode = [];
        var i = 0;
        if ( this.caDiscrepancyData.caCategories ) {
            for ( i = 0; i < this.caDiscrepancyData.caCategories.length; i++ ) {
                this.caLineItem.caCategoryCode.push( this.caDiscrepancyData.caCategories[i].caCategory );
            }
        }
        this.caLineItem.caProcessCode = [];
        if ( this.caDiscrepancyData.caProcessCodes ) {
            for ( i = 0; i < this.caDiscrepancyData.caProcessCodes.length; i++ ) {
                this.caLineItem.caProcessCode.push( this.caDiscrepancyData.caProcessCodes[i].processCode );
            }
        }
        this.caLineItem.caLocationCode = [];
        if ( this.caDiscrepancyData.caDefectLocation ) {
            for ( i = 0; i < this.caDiscrepancyData.caDefectLocation.length; i++ ) {
                this.caLineItem.caLocationCode.push( this.caDiscrepancyData.caDefectLocation[i].defectLocation );
            }
        }
        this.caLineItem.riskAssessmentList = [];
        if ( this.caDiscrepancyData.riskAssessmentLevels ) {
            for ( i = 0; i < this.caDiscrepancyData.riskAssessmentLevels.length; i++ ) {
                this.caLineItem.riskAssessmentList.push( this.caDiscrepancyData.riskAssessmentLevels[i].riskAssessmentLevel );
            }
        }
    }

    saveData ( cleanup ) {
        let calineDList = angular.copy( this.caDiscrepancyData.calineD );
        for ( var i = 0; i < calineDList.length; i++ ) {
            calineDList[i].dateContainmentDue = this.dateToFrmtDate( calineDList[i].dateContainmentDue );
        }

        this.domain.clearMemoText();

        let params = {
            "caLineDList":  calineDList,
            "casn":         this.caRecord.casn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId
        };
        if ( cleanup ) {
            super.saveAndCleanup( params, cleanup );
        } else {
            return this.caDiscrepancyService.saveCaDiscrepancy( params )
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
                        this.caDiscrepancyData.calineD = data.caLineDList;
                        this.caLineItem = this.getCALine( this.getLetterFromNumber( this.scope.currentNumber ) );
                        this.updateViewsSave();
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
            self.caLineItem = self.getCALine( self.getLetterFromNumber( self.scope.currentNumber ) );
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
            self.caLineItem = self.getCALine( self.getLetterFromNumber( self.scope.currentNumber ) );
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
            self.caLineItem = self.getCALine( self.getLetterFromNumber( self.scope.currentNumber ) );
            self.updateViews();
        } );
    }

    clickLast () {
        $log.info( 'clickLast' );
        if ( this.scope.currentNumber < 0 || this.scope.currentNumber == 701 || this.scope.currentNumber == this.getNumberFromLetter( this.scope.letterHighest ) ) {
            return;
        }
        this.scope.currentNumber = this.getNumberFromLetter( this.scope.letterHighest );
        this.caLineItem = this.getCALine( this.scope.letterHighest );
        this.updateViews();
    }

    clickAdd () {
        $log.info( 'clickAdd' );
        if ( this.scope.letterHighest === 'ZZ' ) {
            this.warningMessage = 'You have already created the maximum number of CA Lines. Please delete one and try again.';
            angular.element( '#warningMess' ).modal( 'show' );
            return;
        }
        this.saveData().then( () => {
            this.scope.currentNumber = this.scope.currentNumber != -1 ? this.getNumberFromLetter( this.scope.letterHighest ) + 1 : 0;
            this.caLineItem =
                {
                    "casn":                       this.caRecord.casn,
                    "caLetter":                   this.getLetterFromNumber( this.scope.currentNumber ),
                    "discrepMtsn":                0,
                    "revisedBy":                  null,
                    "revisedDate":                null,
                    "popupComplete":              'F',
                    "attachmentGrp":              0,
                    "caCategory":                 '',
                    "businessUnit":               this.userData.businessUnit,
                    "revision":                   1,
                    "isTextRevised":              'F',
                    "processCode":                '',
                    "caLetterOrd":                0,
                    "isPopupRevised":             'F',
                    "isAttachmentRevised":        'F',
                    "eraImplemented":             'F',
                    "eraPerformedBy":             '',
                    "dateEraComplete":            null,
                    "eraMtsn":                    0,
                    "eraAttachmentGrp":           0,
                    "isEraTextRevised":           'F',
                    "isEraAttachmentRevised":     'F',
                    "containImplemented":         'F',
                    "containPerformedBy":         '',
                    "dateContainComplete":        null,
                    "containMtsn":                0,
                    "containAttachmentGrp":       0,
                    "isContainTextRevised":       'F',
                    "isContainAttachmentRevised": 'F',
                    "d2ProblemDefined":           'F',
                    "dateContainmentDue":         this.caData.caTypes.containment == 'T' ? this.getNextDateInRange() : null,
                    "isLetterDeleted":            'F',
                    "defectLocation":             '',
                    "riskCompleted":              'F',
                    "riskCompletedBy":            '',
                    "dateRiskCompleted":          null,
                    "riskMtsn":                   0,
                    "riskAttachmentGrp":          0,
                    "isRiskTextRevised":          'F',
                    "isRiskAttachmentRevised":    'F',
                    "riskAssessmentLevel":        ''
                };
            this.caDiscrepancyData.calineD.push( this.caLineItem );
            this.scope.letterHighest = this.caLineItem.caLetter;
            this.updateViews();
        } );
    }

    clickDelete () {
        $log.info( 'clickDelete' );
        if ( this.scope.currentNumber !== this.getNumberFromLetter( this.scope.letterHighest ) ) {
            return;
        }
        const index = this.getCALineIndex( this.getHighestCALine().caLetter );
        this.caDiscrepancyData.calineD.splice( index, 1 );
        this.scope.currentNumber--;
        this.caLineItem = this.getCALine( this.getLetterFromNumber( this.scope.currentNumber ) );
        this.scope.letterHighest = this.getHighestCALine().caLetter ? this.getHighestCALine().caLetter : '';
        this.updateViews();
        this.saveData();
    }

    clickCancel () {
        $log.info( 'clickCancel' );
        this.caLineItem = this.caDiscrepancyData.calineD[this.scope.currentNumber] = jQuery.extend( true, {}, this.caLineItemOrig );
        this.updateViews();
    }

    getCALine ( currentLetter ) {
        this.resetMemoTextFlags();
        if ( currentLetter != '' ) {
            if ( this.caDiscrepancyData.calineD && this.caDiscrepancyData.calineD.length > 0 ) {
                for ( let i = 0; i < this.caDiscrepancyData.calineD.length; i++ ) {
                    if ( this.caDiscrepancyData.calineD[i].caLetter === currentLetter ) {
                        return this.caDiscrepancyData.calineD[i];
                    }
                }
            }
        }
        return {};
    }

    getCALineIndex ( currentLetter ) {
        if ( this.caDiscrepancyData.calineD && this.caDiscrepancyData.calineD.length > 0 ) {
            for ( let i = 0; i < this.caDiscrepancyData.calineD.length; i++ ) {
                if ( this.caDiscrepancyData.calineD[i].caLetter === currentLetter ) {
                    return i;
                }
            }
        }
        return -1; //Line doesn't exist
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

    getNumberFromLetter ( letter ) {
        if ( letter.length > 1 ) {
            return ( letter.charCodeAt( 0 ) - 64 ) * 26 + letter.charCodeAt( 1 ) - 65;
        } else {
            return letter.charCodeAt( 0 ) - 65;
        }
    }

    getHighestCALine () {
        if ( this.caDiscrepancyData.calineD && this.caDiscrepancyData.calineD.length > 0 ) {
            let largestCALineIndex = 0;
            for ( let i = 0; i < this.caDiscrepancyData.calineD.length; i++ ) {
                if ( this.getNumberFromLetter( this.caDiscrepancyData.calineD[i].caLetter ) > this.getNumberFromLetter( this.caDiscrepancyData.calineD[largestCALineIndex].caLetter ) ) {
                    largestCALineIndex = i;
                }
            }
            return this.caDiscrepancyData.calineD[largestCALineIndex];
        }
        return {};
    }

    objectIsEmpty ( obj ) {
        return Object.keys( obj ).length <= 0;
    }

    updateViews () {
        $log.info( 'updateViews' );
        this.caLineItemOrig = jQuery.extend( true, {}, this.caLineItem );
        this.forcedProcessCode();
        this.formatDate();
        this.populateCodes();
        this.updateCategoryCodeDescription( true );
        this.updateProcessCodeDescription( true );
        this.discrepancyAttachSettings.attachmentGrp = this.caLineItem.attachmentGrp;
        this.eraAttachSettings.attachmentGrp = this.caLineItem.eraAttachmentGrp;
        this.containmentAttachSettings.attachmentGrp = this.caLineItem.containAttachmentGrp;
        this.riskAssessmentAttachSettings.attachmentGrp = this.caLineItem.riskAttachmentGrp;
        this.loadMemoTextForLetter( this.caLineItem );
        this.assingViewDataSources( this.generalView, this.responseActionView, this.containmentActionView, this.riskAssessmentView, this.adminDrawerView );
    }

    updateViewsSave () {
        $log.info( 'updateViews' );
        this.domain.setIsCaCreating( false );
        this.domain.setIsCaUpdating( false );
        this.caLineItemOrig = jQuery.extend( true, {}, this.caLineItem );
        this.forcedProcessCode();
        this.formatDate();
        this.populateCodes();
        this.updateCategoryCodeDescription( true );
        this.updateProcessCodeDescription( true );
        this.discrepancyAttachSettings.attachmentGrp = this.caLineItem.attachmentGrp;
        this.eraAttachSettings.attachmentGrp = this.caLineItem.eraAttachmentGrp;
        this.containmentAttachSettings.attachmentGrp = this.caLineItem.containAttachmentGrp;
        this.riskAssessmentAttachSettings.attachmentGrp = this.caLineItem.riskAttachmentGrp;
        this.assingViewDataSources( this.generalView, this.responseActionView, this.containmentActionView, this.riskAssessmentView, this.adminDrawerView );
    }

    updateMemosTextForLetter () {
        if ( this.caLineItem.isTextRevised == 'T' ) {
            this.domain.setMemoText( this.caLineItem.discrepMtsn, this.caLineItem.descriptionText );
        }

        if ( this.caLineItem.isEraTextRevised == 'T' ) {
            this.domain.setMemoText( this.caLineItem.eraMtsn, this.caLineItem.eraText );
        }

        if ( this.caLineItem.isContainTextRevised == 'T' ) {
            this.domain.setMemoText( this.caLineItem.containMtsn, this.caLineItem.containmentText );
        }

        if ( this.caLineItem.isRiskTextRevised == 'T' ) {
            this.domain.setMemoText( this.caLineItem.riskMtsn, this.caLineItem.riskAssessmentText );
        }
    }

    loadMemoTextForLetter ( caLineItem ) {
        let descriptionMemoReqDto = {
            "moduleType":   "CA",
            "rStatus":      "A",
            "mtsn":         caLineItem.discrepMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( descriptionMemoReqDto.mtsn != null && descriptionMemoReqDto.mtsn != 0 ) {
            let deMemoText = this.domain.getMemoText( descriptionMemoReqDto.mtsn );

            if ( deMemoText != null ) {
                this.caLineItem.descriptionText = deMemoText;
            } else {
                this.caDiscrepancyService.getMemoText( descriptionMemoReqDto )
                    .then( data => {
                        this.caLineItem.descriptionText = data.text;
                        this.domain.setMemoText( descriptionMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.caLineItem.descriptionText = "";
            this.domain.setMemoText( 0, "" );
        }

        let eraMemoReqDto = {
            "moduleType":   "CA",
            "rStatus":      "A",
            "mtsn":         this.caLineItem.eraMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( eraMemoReqDto.mtsn != null && eraMemoReqDto.mtsn != 0 ) {
            let erMemoText = this.domain.getMemoText( eraMemoReqDto.mtsn );

            if ( erMemoText != null ) {
                this.caLineItem.eraText = erMemoText;
            } else {
                this.caDiscrepancyService.getMemoText( eraMemoReqDto )
                    .then( data => {
                        this.caLineItem.eraText = data.text;
                        this.domain.setMemoText( eraMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.caLineItem.eraText = '';
        }

        let containmentMemoReqDto = {
            "moduleType":   "CA",
            "rStatus":      "A",
            "mtsn":         this.caLineItem.containMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( containmentMemoReqDto.mtsn != null && containmentMemoReqDto.mtsn != 0 ) {
            let coMemoText = this.domain.getMemoText( containmentMemoReqDto.mtsn );

            if ( coMemoText != null ) {
                this.caLineItem.containmentText = coMemoText;
            } else {
                this.caDiscrepancyService.getMemoText( containmentMemoReqDto )
                    .then( data => {
                        this.caLineItem.containmentText = data.text;
                        this.domain.setMemoText( containmentMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.caLineItem.containmentText = '';
        }

        let riskAssessmentMemoReqDto = {
            "moduleType":   "CA",
            "rStatus":      "A",
            "mtsn":         this.caLineItem.riskMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if ( riskAssessmentMemoReqDto.mtsn != null && riskAssessmentMemoReqDto.mtsn != 0 ) {
            let riMemoText = this.domain.getMemoText( riskAssessmentMemoReqDto.mtsn );

            if ( riMemoText != null ) {
                this.caLineItem.riskAssessmentText = riMemoText;
            } else {
                this.caDiscrepancyService.getMemoText( riskAssessmentMemoReqDto )
                    .then( data => {
                        this.caLineItem.riskAssessmentText = data.text;
                        this.domain.setMemoText( riskAssessmentMemoReqDto.mtsn, data.text );
                    } );
            }
        } else {
            this.caLineItem.riskAssessmentText = '';
        }
    }

    saveDiscrepancyAttachments ( attachmentGrp ) {
        this.caLineItem.attachmentGrp = attachmentGrp;
        this.caLineItem.isAttachmentRevised = 'T';
    }

    saveEraAttachments ( attachmentGrp ) {
        this.caLineItem.eraAttachmentGrp = attachmentGrp;
        this.caLineItem.isEraAttachmentRevised = 'T';
    }

    saveContainmentAttachments ( attachmentGrp ) {
        this.caLineItem.containAttachmentGrp = attachmentGrp;
        this.caLineItem.isContainAttachmentRevised = 'T';
    }

    saveRiskAssessmentAttachments ( attachmentGrp ) {
        this.caLineItem.riskAttachmentGrp = attachmentGrp;
        this.caLineItem.isRiskAttachmentRevised = 'T';
    }

    setResetEra () {
        let today = new Date();
        this.caLineItem.eraImplemented === 'T' ? this.caLineItem.dateEraComplete = this.dateToFrmtDate( today ) : this.caLineItem.dateEraComplete = null;
        this.caLineItem.eraImplemented === 'T' ? this.caLineItem.eraPerformedBy = this.userData.loginId : this.caLineItem.eraPerformedBy = null;
    }

    setResetContainment () {
        console.log( "setResetContainment" );
        let today = new Date();
        this.caLineItem.containImplemented === 'T' ? this.caLineItem.dateContainComplete = this.dateToFrmtDate( today ) : this.caLineItem.dateContainComplete = null;
        this.caLineItem.containImplemented === 'T' ? this.caLineItem.containPerformedBy = this.userData.loginId : this.caLineItem.containPerformedBy = null;
    }

    setResetRiskAssessment () {
        console.log( "setResetRiskAssessment" );
        let today = new Date();
        this.caLineItem.riskCompleted === 'T' ? this.caLineItem.dateRiskCompleted = this.dateToFrmtDate( today ) : this.caLineItem.dateRiskCompleted = null;
        this.caLineItem.riskCompleted === 'T' ? this.caLineItem.riskCompletedBy = this.userData.loginId : this.caLineItem.riskCompletedBy = null;
    }

    updateDiscrepancyText () {
        console.log( "updateDiscrepancyText" );
        this.caLineItem.isTextRevised = 'T';
        this.dataModified();
    }

    updateEraText () {
        this.caLineItem.isEraTextRevised = 'T';
        this.dataModified();
    }

    updateContainmentText () {
        this.caLineItem.isContainTextRevised = 'T';
        this.dataModified();
    }

    updateRiskAssessmentText () {
        this.caLineItem.isRiskTextRevised = 'T';
        this.dataModified();
    }

    updateCategoryCodeDescription ( ignoreUpdate ) {
        if ( this.caDiscrepancyData.caCategories ) {
            for ( var i = 0; i < this.caDiscrepancyData.caCategories.length; i++ ) {
                if ( this.caLineItem.caCategory == this.caDiscrepancyData.caCategories[i].caCategory ) {
                    this.caLineItem.caCategoryDescription = this.caDiscrepancyData.caCategories[i].caCategoryDesc;
                    if ( !ignoreUpdate ) {
                        this.dataModified();
                    }
                }
            }
        }
    }

    updateProcessCodeDescription ( ignoreUpdate ) {
        if ( this.caDiscrepancyData.caProcessCodes ) {
            for ( var i = 0; i < this.caDiscrepancyData.caProcessCodes.length; i++ ) {
                if ( this.caLineItem.processCode == this.caDiscrepancyData.caProcessCodes[i].processCode ) {
                    this.caLineItem.processCodeDescription = this.caDiscrepancyData.caProcessCodes[i].processDesc;
                    if ( !ignoreUpdate ) {
                        this.dataModified();
                    }
                }
            }
        }
    }

    resetMemoTextFlags () {
        if ( this.caDiscrepancyData.calineD ) {
            for ( let i = 0; i < this.caDiscrepancyData.calineD.length; i++ ) {
                this.caDiscrepancyData.calineD[i].isTextRevised = 'F';
                this.caDiscrepancyData.calineD[i].isEraTextRevised = 'F';
                this.caDiscrepancyData.calineD[i].isContainTextRevised = 'F';
                this.caDiscrepancyData.calineD[i].isRiskTextRevised = 'F';
                this.caDiscrepancyData.calineD[i].isAttachmentRevised = 'F';
                this.caDiscrepancyData.calineD[i].isEraAttachmentRevised = 'F';
                this.caDiscrepancyData.calineD[i].isContainAttachmentRevised = 'F';
                this.caDiscrepancyData.calineD[i].isRiskAttachmentRevised = 'F';
            }
        }
    }

    setScreenViewOnly () {
        this.setIsStatusViewOnly( true );
        this.discrepancyAttachSettings.isViewOnly = true;
        this.eraAttachSettings.isViewOnly = true;
        this.containmentAttachSettings.isViewOnly = true;
        this.riskAssessmentAttachSettings.isViewOnly = true;
        this.standardTextAttachSettings.isViewOnly = true;
        let combinedArrayOfAllSection = [ this.generalView, this.responseActionView, this.containmentActionView, this.riskAssessmentView, this.adminDrawerView ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
    }

    setIsStatusViewOnly ( disabled ) {
        this.isStatusViewOnly = disabled;
        this.domain.setProcessEnabled( !disabled );
    }

    getIsStatusViewOnly () {
        return this.isStatusViewOnly || super.objectIsEmpty( this.caRecord );
    }

    applyMenuItemAccess () {
        this.domain.userHasEditAccess = false;
        if ( this.isFromCaUIConfig == false ) {
            if ( super.getUserCanViewPage( this, this.userData.menuAccessMap.PStsDiscrepancy336, this.userData.menuAccessMap.CAtsDiscrepancy336 ) ) {
                if ( super.getUserHasEditAccess( this, this.userData.menuAccessMap.PStsDiscrepancy336, this.userData.menuAccessMap.CAtsDiscrepancy336 ) ) {
                    this.setIsStatusViewOnly( false );
                    this.domain.userHasEditAccess = true;
                } else {
                    this.setScreenViewOnly();
                }
            } else {
                this.setScreenViewOnly();
                this.warningMessage = this.vari[0].NOT_AUTHORIZED_CA_NEW;
                this.$state.go( 'error', { "data": this.warningMessage } );
            }
        }
    }

    process () {
        this.saveData().then( () => {
            let self = this;
            if ( self.validateCaLines() ) {
                self.processToWCA();
            }
        } );
    }

    validateCaLines () {
        this.warningMessage = '';
        let caType = this.caData.caTypes;
        for ( let i = 0; i < this.caDiscrepancyData.calineD.length; i++ ) {
            if ( this.lookUpUIElementById.containmentText.isRequired && this.isZeroNullOrEmpty( this.caDiscrepancyData.calineD[i].containMtsn ) ) {
            // if(this.lookUpUIElementById["containmentText"].isRequired && this.isZeroNullOrEmpty(this.caLineItem.containmentText)){
                this.warningMessage = this.vari[0].WARN_CONTAINMENT_REQUIRED + ": " + this.caDiscrepancyData.calineD[i].caLetter;
            } else if ( this.lookUpUIElementById.riskAssessmentLevel.isRequired && this.isZeroNullOrEmpty( this.caDiscrepancyData.calineD[i].riskAssessmentLevel ) ) {
                this.warningMessage = this.vari[0].WARN_RISK_ASSESSMENT_LEVEL_REQUIRED + ": " + this.caDiscrepancyData.calineD[i].caLetter ;
            } else if ( this.caDiscrepancyData.calineD[i].riskCompleted === 'F' && caType.useRiskAssessment === 'T' ) {
                this.warningMessage = this.vari[0].WARN_RISK_ASSESSMENT_COMPLETE;
            } else if ( this.caDiscrepancyData.calineD[i].containImplemented === 'F' && caType.containment === 'T' ) {
                this.warningMessage = this.vari[0].WARN_CONTAINMENT_IMPLEMENTED;
            } else if ( this.caDiscrepancyData.calineD[i].eraImplemented === 'F' && caType.emergencyResponse === 'T' ) {
                this.warningMessage = this.vari[0].WARN_ERA_IMPLEMENTED;
            } else if ( this.caDiscrepancyData.calineD[i].d2ProblemDefined === 'F' && caType.typeStyle === 'T' ) {
                this.warningMessage = this.vari[0].WARN_D2_PROBLEM_DEFINED;
            } else if ( !this.caDiscrepancyData.calineD[i].caCategory && this.lookUpUIElementById.caCategory.isRequired ) {
                this.warningMessage = this.vari[0].CATEGORY_CODE_REQUIRED + ": " + this.caDiscrepancyData.calineD[i].caLetter;
            } else if ( !this.caDiscrepancyData.calineD[i].processCode && this.lookUpUIElementById.processCode.isRequired ) {
                this.warningMessage = this.vari[0].PROCESS_CODE_REQUIRED + ": " + this.caDiscrepancyData.calineD[i].caLetter;
            } else if ( !this.caDiscrepancyData.calineD[i].defectLocation && this.lookUpUIElementById.defectLocation.isRequired ) {
                this.warningMessage = this.vari[0].DEFECT_LOC_REQUIRED + ": " + this.caDiscrepancyData.calineD[i].caLetter;
            }
            if ( this.warningMessage ) {
                break;
            }
        }
        if ( this.warningMessage ) {
            angular.element( '#warningMess' ).modal( 'show' );
            return false;
        }
        return true;
    }

    processToWCA () {
        let params = {
            "nextState":    'WCA',
            "currentState": this.caRecord.caStatus,
            "casn":         this.caRecord.casn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId
        };
        $log.info( "processToWCA:params", params );
        this.processCa( params ).then( data => {
            let message = data.message;
            if ( message ) {
                if ( message.indexOf( "exception" ) >= 0 ) {
                    this.warningMessage = message;
                } else {
                    //this.warningMessage = this.vari[0][message];
                    this.warningMessage = ( ( this.vari[0][message] ) ? this.vari[0][message] : message );
                }
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                this.caData.caResults = data.caRecord;
                this.caData.calineCaCo = data.calineCaCo;
                super.setHeaderInfo( data.caRecord, this.parentScope );
                this.$state.go( 'app.correctiveaction.cacausecorrectiveaction', params );
            }
        } );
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
                    let allSavedElements = super.createAndLoadLookUpMap( [ uiLayoutObj.generalView, uiLayoutObj.responseActionView, uiLayoutObj.containmentActionView, uiLayoutObj.riskAssessmentView, uiLayoutObj.adminDrawerView ] );
                    let allDefaultElements = super.createAndLoadLookUpMap( [ this.generalView, this.responseActionView, this.containmentActionView, this.riskAssessmentView, this.adminDrawerView ] );
                    if ( uiLayoutObj.generalView ) {
                        this.generalView = this.mergeUiLayout( uiLayoutObj.generalView, this.generalView, allSavedElements, allDefaultElements );
                    }
                    if ( uiLayoutObj.responseActionView ) {
                        this.responseActionView = this.mergeUiLayout( uiLayoutObj.responseActionView, this.responseActionView, allSavedElements, allDefaultElements );
                    }
                    if ( uiLayoutObj.containmentActionView ) {
                        this.containmentActionView = this.mergeUiLayout( uiLayoutObj.containmentActionView, this.containmentActionView, allSavedElements, allDefaultElements );
                    }
                    if ( uiLayoutObj.riskAssessmentView ) {
                        this.riskAssessmentView = this.mergeUiLayout( uiLayoutObj.riskAssessmentView, this.riskAssessmentView, allSavedElements, allDefaultElements );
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

            this.applyMenuItemAccess();
            this.assingViewDataSources( this.generalView, this.responseActionView, this.containmentActionView, this.riskAssessmentView, this.adminDrawerView );
            let combinedArrayOfAllSection = [ this.generalView, this.responseActionView, this.containmentActionView, this.riskAssessmentView, this.adminDrawerView ];
            this.lookUpUIElementById = super.createAndLoadLookUpMap( combinedArrayOfAllSection );
            if ( this.isFromCaUIConfig ) {
                // this.setScreenViewOnly();
                this.setIsStatusViewOnly( true );
                this.uiConfigSetup(); //Only for CaType maintenance
            } else if ( this.caRecord ) {
                // rjw: following NC pattern as we will be layering in other things like edit without reversing soon
                let userCanEdit = ( this.domain.userHasEditAccess && this.caRecord && this.caRecord.caStatus && ( this.domain.getIsCaCreating() || !this.caData.recordAlreadyLocked ) );
                this.canEditThisStatus = ( userCanEdit && ( this.caRecord.caStatus == "NEW" || this.caRecord.caStatus == "NA" ) );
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
            self.caType.categoryValidate = self.lookUpUIElementById.caCategory.validationType;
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
            self.caType.defLocValidate = self.lookUpUIElementById.defectLocation.validationType;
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
            self.caType.lockCategoryFld = self.lookUpUIElementById.caCategory.isLocked ? "T" : "F";
            //    lockDateCreated: "T",
            self.caType.lockDefLocFld = self.lookUpUIElementById.defectLocation.isLocked ? "T" : "F";
            //    lockHumanFactorCategory: "F",
            //    lockPriorityFld: "F",
            self.caTyhpe.lockProcessFld = self.lookUpUIElementById.processCode.isLocked ? "T" : "F";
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
            self.caTyhpe.processValidate = self.lookUpUIElementById.processCode.validationType;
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
        //    validateHumanFactorCategory: "O",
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
        let combinedArrayOfAllSection = [this.generalView, this.responseActionView, this.containmentActionView, this.riskAssessmentView, this.adminDrawerView];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the caType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [this.generalView, this.responseActionView, this.containmentActionView, this.riskAssessmentView, this.adminDrawerView];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateCaType);
    }

    /** Save UI layout configuration into the database */
    saveConfiguration () {
        this.saveCaType().then(success => {
            if (success) {
                // this.updateRecordsToElementsRelation();
                let caType = this.caData.caTypes.type;
                let typeRev = this.caData.caTypes.typeRev;
                let generalView = this.getViewWithoutDataSources(this.generalView);
                let responseActionView = this.getViewWithoutDataSources(this.responseActionView);
                let containmentActionView = this.getViewWithoutDataSources(this.containmentActionView);
                let riskAssessmentView = this.getViewWithoutDataSources(this.riskAssessmentView);
                let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);

                let uiLayout = { "generalView": generalView, "responseActionView": responseActionView, "containmentActionView": containmentActionView, "riskAssessmentView": riskAssessmentView, "adminDrawerView": adminDrawerView };
                let uiLayoutString = angular.toJson(uiLayout); //Angular toJson strips out any $$ properties.

                let params = {
                    "loginId": this.userData.loginId,
                    "screenName": this.name,
                    "typeCode": caType,
                    "typeRev": typeRev,
                    "businessUnit": this.userData.businessUnit,
                    "layoutObject": uiLayoutString
                };
                $log.info("UI Layout save obj:", params);
                super.saveUILayout(params).then(result => {
                    if (result.message) {
                        this.warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                        angular.element('#warningMess').modal('show');
                    }
                });
            }
        });
    }

    showStandardText () {
        this.standardTextGridConfig = this.geStandardTextGridConfig();
        let params = {
            "businessUnit":   this.userData.businessUnit,
            "caType":         this.caData.caTypes.type,
            "useCaToStdText": this.caData.caTypes.useCaToStdText
        };
        this.caDiscrepancyService.getStandardText( params )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.standardTextGridData = data.standardTexts;
                    // this.domain.setCAList(this.caListGridData);
                }
            } );
        angular.element( '#standardTextSelect' ).modal( 'show' );
    }

    geStandardTextGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.caDiscrepancyService.getStandardTextGridColumns( this.vari[0] );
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
            this.caDiscrepancyService.getMemoText( standardTextMemoReqDto )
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
        this.caLineItem.descriptionText = ( this.caLineItem.descriptionText || '' ) + '\n' + ( this.standardTextModalValue || '' );
        this.updateDiscrepancyText();

        if ( this.standardTextAttachSettings.attachmentGrp != 0 ) {
            var copyAttachmentsDTO = {
                "copyFromAttachmentDTO": {},
                "copyToAttachmentDTO":   {}
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.standardTextAttachSettings.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.standardTextAttachSettings.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.standardTextAttachSettings.attachmentGrp;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.discrepancyAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.discrepancyAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.discrepancyAttachSettings.attachmentGrp;

            this.dataService.copyAttachments( copyAttachmentsDTO )
                .then( result => {
                    this.caLineItem.attachmentGrp = this.discrepancyAttachSettings.attachmentGrp = result.data;
                    this.caLineItem.isAttachmentRevised = 'T';
                } );
        }
    }

    getNextDateInRange () {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "indexDate":    this.caRecord.caExtension ? this.caRecord.caExtension : this.caRecord.caDateCreat,
            "offset":       this.caData.caTypes.defaultContainDays
        };
        if ( this.caData.caTypes.defaultContainDays ) {
            this.caDiscrepancyService.getNextDateInRange( params )
                .then( data => {
                    this.caLineItem.dateContainmentDue = data.nextDateInRange;
                    this.formatDate();
                } );
        } else {
            this.caLineItem.dateContainmentDue = new Date();
        }
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate () {
        this.caLineItem.dateContainmentDue = this.caLineItem.dateContainmentDue ? this.frmtDateToDate( this.caLineItem.dateContainmentDue ) : null;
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

    isZeroNullOrEmpty ( field ) {
        if ( !field || field == '' || field == null || field == 0 ) {
            return true;
        }
        return false;
    }

    cleanup ( eventType ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                // this.saveData();
                if ( ( !super.getGoingToState().includes( "app.correctiveaction" ) || super.getGoingToState().includes( "app.correctiveaction.calist" ) ) && this.caRecord && this.caRecord.casn ) {
                    super.unlockCa( this.caRecord.casn );
                } else {
                    this.updateMemosTextForLetter();
                }
                doLogout = false;
                break;
            case "tip:download":
                if ( this.discrepancyAttachSettings.viewingDoc || this.eraAttachSettings.viewingDoc || this.containmentAttachSettings.viewingDoc || this.riskAssessmentAttachSettings.viewingDoc || this.standardTextAttachSettings.viewingDoc ) {
                    this.discrepancyAttachSettings.viewingDoc = false;
                    this.eraAttachSettings.viewingDoc = false;
                    this.containmentAttachSettings.viewingDoc = false;
                    this.riskAssessmentAttachSettings.viewingDoc = false;
                    this.standardTextAttachSettings.viewingDoc = false;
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

export default caDiscrepancyController;
