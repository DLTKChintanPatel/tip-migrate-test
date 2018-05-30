'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';

class caDiscrepancyController extends CorrectiveActionController {
    constructor ( caDiscrepancyService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'caDiscrepancy', dataService, correctiveactiondomain, caDiscrepancyService, $state, $stateParams, $q, $scope, $timeout, $location );
        this.stateName = $state.current.name;
        this.caDiscrepancyService = caDiscrepancyService;
        this.lookUp = {};
        this.caIdentificationData = this.domain.getDomainData();
        this.caPwadmin = this.domain.getCaPwadmin();
        this.caRecord = this.caIdentificationData.caResults;
        this.userData = this.dataService.getUser().getUserData();
        this.standardTextGridContainer = 'standardTextGridContainer';
        this.parentScope = $scope.$parent.$parent.vm;
        this.scope = {};
        this.location = $location;
        this.scope = {};
        this.caLineItem = {};
        this.scope.currentNumber = 0;
        this.scope.letterHighest = 'A';
        this.isCaViewOnly = false;
        this.isFromCaUIConfig = false;
        this.defaultContacts = [];
        if ( this.userData.restrictSupplier ) {
            this.getDefaultContacts();
        }
        this.caType = this.caIdentificationData.caTypes ? this.caIdentificationData.caTypes : this.domain.getCaType();
        $scope.$on( 'tip:logout', () => {
            $log.info( "caDiscrepancy tip:logout" );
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
        $scope.$on( 'CA_RECORD_CHANGED', function () {
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
            self.activate();
        } );

        $scope.$on( 'CA_RECORD_SAVE', function () {
            self.saveData();
        } );

        this.activate();

        this.disStdTextElement = {
            "id":         "tadisstdtext",
            "isReadOnly": true,
            "dataSource": this,
            "bindValue":  "standardTextModalValue"
        };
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
            },
            {
                "id":                      "revisedBy",
                "elementType":             "input",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "caLineItem",
                "bindValue":               "revisedBy",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownRevisedBy"
            },
            {
                "id":             "revisedDate",
                "elementType":    "input",
                "displayLabelID": "DATE_REVISED",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "caLineItem",
                "bindValue":      "revisedDate",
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
            },
            {
                "id":                "defectLocation",
                "elementType":       "dropdown",
                "displayLabelID":    "DEFECT_LOCATION",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "caLineItem",
                "bindValue":         "defectLocation",
                "dropdownselection": "caLocationCode"
            },
            {
                "id":             "d2ProblemDefined",
                "elementType":    "checkbox",
                "displayLabelID": "DISCREPANCY_DEFINED",
                "isVisible":      true,
                "isReadOnly":     false,
                "dataSourceName": "caLineItem",
                "bindValue":      "d2ProblemDefined",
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
                "zoomMemoEventName":       "openZoomMemoForm"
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
                "zoomMemoEventName":       "openZoomMemoForm"
            },
            {
                "id":             "dateEraComplete",
                "elementType":    "input",
                "displayLabelID": "DATA_ERA_COMPLETE",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "caLineItem",
                "bindValue":      "dateEraComplete",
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
                "drilldownClickEventName": "drilldownERAPerformedBy"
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
                "zoomMemoEventName":       "openZoomMemoForm"
            },
            {
                "id":             "dateContainmentDue",
                "elementType":    "date",
                "displayLabelID": "DATA_CONTAINMENT_DUE",
                "isVisible":      true,
                "isReadOnly":     false,
                "dataSourceName": "caLineItem",
                "bindValue":      "dateContainmentDue",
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
                "drilldownClickEventName": "drilldownContainPerformedBy"
            },
            {
                "id":             "dateContainComplete",
                "elementType":    "input",
                "displayLabelID": "DATA_CONTAINMENT_COMPLETE",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "caLineItem",
                "bindValue":      "dateContainComplete",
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
                "zoomMemoEventName":       "openZoomMemoForm"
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
                "drilldownClickEventName": "drilldownRiskCompletedBy"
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
            },
            {
                "id":             "dateRiskCompleted",
                "elementType":    "input",
                "displayLabelID": "DATA_RISK_ASSESSMENT_COMPLETED",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "caLineItem",
                "bindValue":      "dateRiskCompleted",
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
        this.caDiscrepancyData = this.domain.getDomainData();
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
        if ( this.caIdentificationData.caTypes.forceProcessDis && this.lookUpUIElementById ) {
            this.lookUpUIElementById.processCode.isReadOnly = true;
            this.caLineItem.processCode = this.caIdentificationData.caTypes.forceProcessDis;
        }
    }

    /**This function will update the properties in UI layout based on setup*/
    showHideFieldsBasedOnCaType () {
        let caType = this.caIdentificationData.caTypes ? this.caIdentificationData.caTypes : this.domain.getCaType();
        if ( caType ) {
            if ( caType.typeStyle === 'T' ) {
                this.lookUpUIElementById.d2ProblemDefined.isVisible = true;
            } else {
                this.lookUpUIElementById.d2ProblemDefined.isVisible = false;
            }
            this.lookUpUIElementById.dateContainmentDue.isReadOnly = true;
            caType.typeStyle === 'T' ? this.lookUpUIElementById.descriptionText.displayLabelID = "D2_DISCREPANCY_DESCRIPTION" : this.lookUpUIElementById.descriptionText.displayLabelID = "DISCREPANCY_DESCRIPTION";
        }
    }

    drawAsktrisk () {
        let caType = this.caIdentificationData.caTypes ? this.caIdentificationData.caTypes : this.domain.getCaType();
        if ( caType ) {
            this.lookUpUIElementById.caCategory.isRequired = false;
            if ( caType.categoryValidate === 'V' || caType.fillCatNew == "T" ) {
                this.lookUpUIElementById.caCategory.isRequired = true;
            }

            this.lookUpUIElementById.processCode.isRequired = false;
            if ( caType.processValidate === 'V' || caType.fillPcNew == "T" ) {
                this.lookUpUIElementById.processCode.isRequired = true;
            }

            this.lookUpUIElementById.defectLocation.isRequired = false;
            if ( caType.defLocValidate === 'V' ) {
                this.lookUpUIElementById.defectLocation.isRequired = true;
            }

            this.lookUpUIElementById.containmentText.isRequired = false;
            if ( caType.mustEnterContainmentText === 'T' && caType.containment === 'T' ) {
                this.lookUpUIElementById.containmentText.isRequired = true;
            }

            this.lookUpUIElementById.riskAssessmentLevel.isRequired = false;
            if ( caType.useRiskAssessment == 'T' ) {
                this.lookUpUIElementById.riskAssessmentLevel.isRequired = true;
            }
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
                    "dateContainmentDue":         this.caIdentificationData.caTypes.containment == 'T' ? this.getNextDateInRange() : null,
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
        this.updateCategoryCodeDescription();
        this.updateProcessCodeDescription();
        this.discrepancyAttachSettings.attachmentGrp = this.caLineItem.attachmentGrp;
        this.eraAttachSettings.attachmentGrp = this.caLineItem.eraAttachmentGrp;
        this.containmentAttachSettings.attachmentGrp = this.caLineItem.containAttachmentGrp;
        this.riskAssessmentAttachSettings.attachmentGrp = this.caLineItem.riskAttachmentGrp;
        this.loadMemoTextForLetter( this.caLineItem );
        this.assingViewDataSources( this.generalView, this.responseActionView, this.containmentActionView, this.riskAssessmentView, this.adminDrawerView );
    }

    updateViewsSave () {
        $log.info( 'updateViews' );
        this.caLineItemOrig = jQuery.extend( true, {}, this.caLineItem );
        this.forcedProcessCode();
        this.formatDate();
        this.populateCodes();
        this.updateCategoryCodeDescription();
        this.updateProcessCodeDescription();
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
    }

    updateEraText () {
        this.caLineItem.isEraTextRevised = 'T';
    }

    updateContainmentText () {
        this.caLineItem.isContainTextRevised = 'T';
    }

    updateRiskAssessmentText () {
        this.caLineItem.isRiskTextRevised = 'T';
    }

    updateCategoryCodeDescription () {
        if ( this.caDiscrepancyData.caCategories ) {
            for ( var i = 0; i < this.caDiscrepancyData.caCategories.length; i++ ) {
                if ( this.caLineItem.caCategory == this.caDiscrepancyData.caCategories[i].caCategory ) {
                    this.caLineItem.caCategoryDescription = this.caDiscrepancyData.caCategories[i].caCategoryDesc;
                }
            }
        }
    }

    updateProcessCodeDescription () {
        if ( this.caDiscrepancyData.caProcessCodes ) {
            for ( var i = 0; i < this.caDiscrepancyData.caProcessCodes.length; i++ ) {
                if ( this.caLineItem.processCode == this.caDiscrepancyData.caProcessCodes[i].processCode ) {
                    this.caLineItem.processCodeDescription = this.caDiscrepancyData.caProcessCodes[i].processDesc;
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
        this.isCaViewOnly = true;
        this.discrepancyAttachSettings.isViewOnly = true;
        this.eraAttachSettings.isViewOnly = true;
        this.containmentAttachSettings.isViewOnly = true;
        this.riskAssessmentAttachSettings.isViewOnly = true;
        this.standardTextAttachSettings.isViewOnly = true;
        let combinedArrayOfAllSection = [ this.generalView, this.responseActionView, this.containmentActionView, this.riskAssessmentView, this.adminDrawerView ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
    }

    applyMenuItemAccess () {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if ( this.isFromCaUIConfig == false ) {
            if ( this.userData.restrictSupplier ) {
                if ( !this.userData.menuAccessMap.PStsDiscrepancy336 ) {
                    this.warningMessage = this.vari[0].NOT_AUTHORIZED_CA_NEW;
                    this.$state.go( 'error', { "data": this.warningMessage } );
                } else if ( this.userData.menuAccessMap.PStsDiscrepancy336.accessType == "V" ) {
                    this.setScreenViewOnly();
                }
            } else if ( !this.userData.restrictSupplier ) {
                if ( !this.userData.menuAccessMap.CAtsDiscrepancy336 ) {
                    this.warningMessage = this.vari[0].NOT_AUTHORIZED_CA_NEW;
                    this.$state.go( 'error', { "data": this.warningMessage } );
                } else if ( this.userData.menuAccessMap.CAtsDiscrepancy336.accessType == "V" ) {
                    this.setScreenViewOnly();
                }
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
        let caType = this.caIdentificationData.caTypes;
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
                this.caIdentificationData.caResults = data.caRecord;
                this.caIdentificationData.calineCaCo = data.calineCaCo;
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
            this.assingViewDataSources( this.generalView, this.responseActionView, this.containmentActionView, this.riskAssessmentView, this.adminDrawerView );
            let combinedArrayOfAllSection = [ this.generalView, this.responseActionView, this.containmentActionView, this.riskAssessmentView, this.adminDrawerView ];
            this.lookUpUIElementById = super.createAndLoadLookUpMap( combinedArrayOfAllSection );
            if ( this.domain.getIsStateFromCaUIConfig() == true ) {
                // this.setScreenViewOnly();
                this.isCaViewOnly = true;
                this.isFromCaUIConfig = true;
            } else if ( this.caRecord ) {
                if ( ( ( this.caRecord.caStatus && this.caRecord.caStatus !== 'NEW' ) || !this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, this.caRecord.caWhoResp, this.enums.MODULE_NAME.CA ) ) || this.caIdentificationData.recordAlreadyLocked ) {
                    this.setScreenViewOnly();
                }
            }
            this.showHideFieldsBasedOnCaType();
            this.drawAsktrisk();
            this.updateViews();
            this.applyMenuItemAccess();
        } );
    }

    /** Save UI layout configuration into the database */
    saveConfiguration () {
        let caType = this.caIdentificationData.caTypes.type;
        let typeRev = this.caIdentificationData.caTypes.typeRev;
        let generalView = this.getViewWithoutDataSources( this.generalView );
        let responseActionView = this.getViewWithoutDataSources( this.responseActionView );
        let containmentActionView = this.getViewWithoutDataSources( this.containmentActionView );
        let riskAssessmentView = this.getViewWithoutDataSources( this.riskAssessmentView );
        let adminDrawerView = this.getViewWithoutDataSources( this.adminDrawerView );

        let uiLayout = { "generalView": generalView, "responseActionView": responseActionView, "containmentActionView": containmentActionView, "riskAssessmentView": riskAssessmentView, "adminDrawerView": adminDrawerView };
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
        super.saveUILayout( params ).then( result =>{
            if ( result.message ) {
                this.warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                angular.element( '#warningMess' ).modal( 'show' );
            }
        } );
    }

    showStandardText () {
        this.standardTextGridConfig = this.geStandardTextGridConfig();
        let params = {
            "businessUnit":   this.userData.businessUnit,
            "caType":         this.caIdentificationData.caTypes.type,
            "useCaToStdText": this.caIdentificationData.caTypes.useCaToStdText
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
            "offset":       this.caIdentificationData.caTypes.defaultContainDays
        };
        if ( this.caIdentificationData.caTypes.defaultContainDays ) {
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

    reassignCaPrompt () {
        if ( !this.isNullOrEmpty( this.caRecord.casn ) ) {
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
            this.dataService.reassignCa( params ).then( data =>{
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( '#warningMess' ).modal( 'show' );
                } else {
                    this.updateCaRecordFieldAfterReassign( data.data.caRecord );
                    this.warningMessage = this.vari[0].CA_REASSIGNED_TO + " " + data.data.caRecord.caWhoResp;
                    angular.element( '#warningMess' ).modal( 'show' );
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
