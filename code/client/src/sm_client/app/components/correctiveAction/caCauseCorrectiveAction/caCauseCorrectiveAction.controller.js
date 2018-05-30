'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';

class caCauseCorrectiveActionController extends CorrectiveActionController {
    constructor ( caCauseCorrectiveActionService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'caCauseCorrectiveAction', dataService, correctiveactiondomain, caCauseCorrectiveActionService, $state, $stateParams, $q, $scope, $timeout, $location );
        this.stateName = $state.current.name;
        this.caCauseCorrectiveActionService = caCauseCorrectiveActionService;
        this.lookUp = {};
        this.caIdentificationData = this.domain.getDomainData();
        this.caPwadmin = this.domain.getCaPwadmin();
        this.caRecord = this.caIdentificationData.caResults;
        this.userData = this.dataService.getUser().getUserData();
        this.caType = this.caIdentificationData.caTypes ? this.caIdentificationData.caTypes : this.domain.getCaType();
        this.parentScope = $scope.$parent.$parent.vm;
        this.internalUser = ( this.userData.restrictSupplier == null ? true : false );
        this.scope = {};
        this.location = $location;
        this.scope = {};
        this.caLineItem = {};
        this.scope.currentNumber = 0;
        this.scope.letterHighest = 'A';
        this.isCaViewOnly = false;
        this.isFromCaUIConfig = false;
        this.standardTextGridContainer = "standardTextGridContainer";
        this.standardTextGridData = [];
        this.defaultContacts = [];
        if ( this.userData.restrictSupplier ) {
            this.getDefaultContacts();
        }
        this.isCreateApprovalGroup = false;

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

        this.activate();

        this.stdTextElement = {
            "id":         "tastdtext",
            "isReadOnly": true,
            "dataSource": this,
            "bindValue":  "standardTextModalValue"
        };
    }

    activate () {
        super.activate();
        this.initAttachmentBars();
        this.initUISortingOptions();
        this.loadCaDomainData();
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

    assingViewDataSources ( generalView, subTierSupplierView, causeDescriptionView, correctiveActionDescView, preventiveActionDescView, rootCauseView, permanentView, adminDrawerView ) {
        this.assignUILayoutDataSources( generalView );
        this.assignUILayoutDataSources( subTierSupplierView );
        this.assignUILayoutDataSources( causeDescriptionView );
        this.assignUILayoutDataSources( correctiveActionDescView );
        this.assignUILayoutDataSources( preventiveActionDescView );
        this.assignUILayoutDataSources( rootCauseView );
        this.assignUILayoutDataSources( permanentView );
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
                "id":             "actionDueDate",
                "elementType":    "date",
                "displayLabelID": "ACTION_DUE_DATE",
                "isVisible":      true,
                "isReadOnly":     false,
                "dataSourceName": "caLineItem",
                "bindValue":      "actionDueDate",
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
            },
            {
                "id":             "costOfQuality",
                "elementType":    "input",
                "displayLabelID": "COST_OF_QUALITY",
                "isVisible":      true,
                "isReadOnly":     false,
                "dataSourceName": "caLineItem",
                "bindValue":      "costOfQuality",
            },
            {
                "id":             "preventiveAction",
                "elementType":    "checkbox",
                "displayLabelID": "PREVENTIVE_ACTION",
                "isVisible":      true,
                "isReadOnly":     false,
                "dataSourceName": "caLineItem",
                "bindValue":      "preventiveAction",
            },
            {
                "id":             "correctiveAction",
                "elementType":    "checkbox",
                "displayLabelID": "CORRECTIVE_ACTION",
                "isVisible":      true,
                "isReadOnly":     false,
                "dataSourceName": "caLineItem",
                "bindValue":      "correctiveAction",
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
                "zoomMemoEventName":       "openZoomMemoForm"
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
                "zoomMemoEventName":       "openZoomMemoForm"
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
                "zoomMemoEventName":       "openZoomMemoForm"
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
                "drilldownClickEventName": "drilldownRCAPerformedBy"
            },
            {
                "id":             "dateRcaDefined",
                "elementType":    "input",
                "displayLabelID": "DATE_RCA_DEFINED",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "caLineItem",
                "bindValue":      "dateRcaDefined",
            }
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
                "drilldownClickEventName": "drilldownPcaPerformedBy"
            },
            {
                "id":             "datePcaDefined",
                "elementType":    "input",
                "displayLabelID": "DATE_PCA_COMPLETE",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "caLineItem",
                "bindValue":      "datePcaDefined",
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

    loadCaDomainData () {
        this.bindDataToScreen();
        if ( this.caRecord && this.caRecord.casn > 0 ) {
            super.lockCa( this.caRecord.casn );
        }
    }

    /** bindDataToScreen binds the CACause information to the UI: Fields, grids and the CACause Objective attachment bar. */
    bindDataToScreen () {
        this.caDomainData = this.domain.getDomainData();
        // this.caLineItem = this.caDomainData.calineCaCo[0];
        this.caLineItem = this.getCALine( this.caDomainData.calineCaCo, 'A' );
        if ( !this.objectIsEmpty( this.caLineItem ) ) {
            this.scope.currentNumber = 0;
            this.scope.letterHighest = this.getHighestCALine( this.caDomainData.calineCaCo ).caLetter;
            this.caLineItemOrig = jQuery.extend( true, {}, this.caLineItem );
        }
        this.loadUILayout();
    }

    /**This function will update the properties in UI layout based on setup*/
    showHideFieldsBasedOnCaType () {
        if ( this.caType ) {
            if ( this.caType.disableTaskPlan === 'T' ) {
                this.lookUpUIElementById.detailTaskPlanReq.isVisible = false;
            } else {
                this.lookUpUIElementById.detailTaskPlanReq.isVisible = true;
            }
            this.lookUpUIElementById.detailTaskPlanReq.isReadOnly = false;
            if ( this.caType.allowTypeEditTaskPlanReq == "F" || this.isCaViewOnly == true ) {
                this.lookUpUIElementById.detailTaskPlanReq.isReadOnly = true;
            }
            this.caType.typeStyle === 'T' ? this.lookUpUIElementById.causeDescription.displayLabelID = "D4_ROOT_CAUSE_ANALYSIS" : this.lookUpUIElementById.causeDescription.displayLabelID = "ROOT_CAUSE_ANALYSIS";
            this.caType.typeStyle === 'T' ? this.lookUpUIElementById.correctiveActionDescription.displayLabelID = "D5_CORRECTIVE_ACTION_DESCRIPTION" : this.lookUpUIElementById.correctiveActionDescription.displayLabelID = "CORRECTIVE_ACTION_DESCRIPTION";
            this.caType.typeStyle === 'T' ? this.lookUpUIElementById.preventiveActionDescription.displayLabelID = "D7_PREVENTIVE_ACTION_DESCRIPTION" : this.lookUpUIElementById.preventiveActionDescription.displayLabelID = "PREVENTIVE_ACTION_DESCRIPTION";
        }
    }

    populateCodes () {
        this.caLineItem.causeCodeList = [];
        var i = 0;

        if ( this.caDomainData.caCauseCodes ) {
            for ( i = 0; i < this.caDomainData.caCauseCodes.length; i++ ) {
                this.caLineItem.causeCodeList.push( this.caDomainData.caCauseCodes[i].causeCode );
            }
        }
        this.caLineItem.correctCodeList = [];
        if ( this.caDomainData.caCode ) {
            for ( i = 0; i < this.caDomainData.caCode.length; i++ ) {
                this.caLineItem.correctCodeList.push( this.caDomainData.caCode[i].correctCode );
            }
        }
        this.caLineItem.subtierSupplierList = [];
        if ( this.caDomainData.subtierSuppliers ) {
            this.caLineItem.subtierSupplierList.push( "" );
            for ( i = 0; i < this.caDomainData.subtierSuppliers.length; i++ ) {
                this.caLineItem.subtierSupplierList.push( this.caDomainData.subtierSuppliers[i] );
            }
        }
    }

    saveData ( cleanup ) {
        let caLineList = angular.copy( this.caDomainData.calineCaCo );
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
                        angular.element( '#warningMess' ).modal( 'show' );
                    } else {
                        this.caDomainData.calineCaCo = data.calineCaCoList;
                        this.caLineItem = this.getCALine( this.caDomainData.calineCaCo, this.getLetterFromNumber( this.scope.currentNumber ) );
                        this.updateViews();
                        // this.formatDate();
                        // this.domain.setCAList(this.caListGridData);
                    }
                } );
        }
    }

    clickPrevious () {
        $log.info( 'clickPrevious' );
        if ( this.scope.currentNumber <= 0 ) {
            return;
        }
        this.saveData().then( () => {
            this.scope.currentNumber--;
            this.caLineItem = this.getCALine( this.caDomainData.calineCaCo, this.getLetterFromNumber( this.scope.currentNumber ) );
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
            this.caLineItem = this.getCALine( this.caDomainData.calineCaCo, this.getLetterFromNumber( this.scope.currentNumber ) );
            this.updateViews();
        } );
    }

    clickFirst () {
        $log.info( 'clickFirst' );
        if ( this.scope.currentNumber <= 0 ) {
            return;
        }
        this.scope.currentNumber = 0;
        this.caLineItem = this.getCALine( this.caDomainData.calineCaCo, this.getLetterFromNumber( this.scope.currentNumber ) );
        this.updateViews();
    }

    clickLast () {
        $log.info( 'clickLast' );
        if ( this.scope.currentNumber < 0 || this.scope.currentNumber == 701 || this.scope.currentNumber == this.getNumberFromLetter( this.scope.letterHighest ) ) {
            return;
        }
        this.scope.currentNumber = this.getNumberFromLetter( this.scope.letterHighest );
        this.caLineItem = this.getCALine( this.caDomainData.calineCaCo, this.scope.letterHighest );
        this.updateViews();
    }

    clickCancel () {
        $log.info( 'clickCancel' );
        this.caLineItem = this.caDomainData.calineCaCo[this.scope.currentNumber] = jQuery.extend( true, {}, this.caLineItemOrig );
        this.updateViews();
    }

    objectIsEmpty ( obj ) {
        return Object.keys( obj ).length <= 0;
    }

    updateViews () {
        $log.info( 'updateViews' );
        this.caLineItemOrig = jQuery.extend( true, {}, this.caLineItem );
        this.activateTaskPlanning();
        this.formatDate();
        this.populateCodes();
        this.updateCauseCodeDescription();
        this.updateCorrectCodeDescription();
        this.causeAttachSettings.attachmentGrp = this.caLineItem.attachGrpCause;
        this.correctiveActionAttachSettings.attachmentGrp = this.caLineItem.attachGrpCa;
        this.preventiveActionAttachSettings.attachmentGrp = this.caLineItem.attachGrpPa;
        this.resetMemoTextFlags();
        this.loadMemoTextForLetter();
        this.assingViewDataSources( this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.preventiveActionDescView, this.rootCauseView, this.permanentView, this.adminDrawerView );
    }

    drawAsterisks () {
        this.lookUpUIElementById.causeCode.isRequired = true;
        this.lookUpUIElementById.correctCode.isRequired = this.caLineItem.detailTaskPlanReq === 'T' ? false : true;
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
    }

    updateCorrectiveActionDescription () {
        console.log( "updateCorrectiveActionDescription" );
        this.caLineItem.isCaTextRevised = 'T';
    }

    updatePreventiveActionDescription () {
        console.log( "updatePreventiveActionDescription" );
        this.caLineItem.isPreventTextRevised = 'T';
    }

    activateTaskPlanning () {
        //Code to enable/disable corrective/preventive action description based on task planning will go here when we have requirements
        if ( this.caLineItem.detailTaskPlanReq === 'T' ) {
            this.caLineItem.correctCode = "";
            this.caLineItem.correctCodeDescription = "";
            this.lookUpUIElementById.correctCode.isReadOnly = true;
        } else {
            this.lookUpUIElementById.correctCode.isReadOnly = this.isCaViewOnly;
        }
        this.drawAsterisks();
    }

    updateCauseCodeDescription () {
        if ( this.caDomainData.caCauseCodes ) {
            for ( var i = 0; i < this.caDomainData.caCauseCodes.length; i++ ) {
                if ( this.caLineItem.causeCode == this.caDomainData.caCauseCodes[i].causeCode ) {
                    this.caLineItem.causeCodeDescription = this.caDomainData.caCauseCodes[i].causeLongDesc;
                }
            }
        }
    }

    updateCorrectCodeDescription () {
        if ( this.caDomainData.caCode ) {
            for ( var i = 0; i < this.caDomainData.caCode.length; i++ ) {
                if ( this.caLineItem.correctCode == this.caDomainData.caCode[i].correctCode ) {
                    this.caLineItem.correctCodeDescription = this.caDomainData.caCode[i].correctLongDesc;
                }
            }
        }
    }

    resetMemoTextFlags () {
        console.log( "resetMemoTextFlags" );
        if ( this.caDomainData.calineCaCo ) {
            for ( let i = 0; i < this.caDomainData.calineCaCo.length; i++ ) {
                this.caDomainData.calineCaCo[i].isCauseTextRevised = 'F';
                this.caDomainData.calineCaCo[i].isCaTextRevised = 'F';
                this.caDomainData.calineCaCo[i].isPreventTextRevised = 'F';
                this.caDomainData.calineCaCo[i].isCauseAttachmentRevised = 'F';
                this.caDomainData.calineCaCo[i].isCaAttachmentRevised = 'F';
                this.caDomainData.calineCaCo[i].isPaAttachmentRevised = 'F';
            }
        }
    }

    setScreenViewOnly () {
        this.isCaViewOnly = true;
        this.causeAttachSettings.isViewOnly = true;
        this.correctiveActionAttachSettings.isViewOnly = true;
        this.preventiveActionAttachSettings.isViewOnly = true;
        // this.standardTextAttachSettings.isViewOnly = true;
        let combinedArrayOfAllSection = [ this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.preventiveActionDescView, this.rootCauseView, this.permanentView, this.adminDrawerView ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
    }

    applyMenuItemAccess () {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if ( this.isFromCaUIConfig == false ) {
            if ( !this.userData.restrictSupplier ) {
                if ( !this.userData.menuAccessMap.CAtsCauseCorrect336 ) {
                    this.warningMessage = this.vari[0].NOT_AUTHORIZED_CA_WCA;
                    this.$state.go( 'error', { "data": this.warningMessage } );
                } else if ( this.userData.menuAccessMap.CAtsCauseCorrect336.accessType == "V" ) {
                    this.setScreenViewOnly();
                }
            } else if ( this.userData.restrictSupplier ) {
                if ( !this.userData.menuAccessMap.PStsCauseCorrect336 ) {
                    this.warningMessage = this.vari[0].NOT_AUTHORIZED_CA_WCA;
                    this.$state.go( 'error', { "data": this.warningMessage } );
                } else if ( this.userData.menuAccessMap.PStsCauseCorrect336.accessType == "V" ) {
                    this.setScreenViewOnly();
                }
            }
        }
    }

    process () {
        this.saveData().then( () => {
            if ( this.validateCaLines() ) {
                this.processToWA();
            }
        } );
    }

    validateCaLines () {
        this.warningMessage = '';
        for ( let i = 0; i < this.caDomainData.calineCaCo.length; i++ ) {
            if ( !this.caDomainData.calineCaCo[i].causeCode ) {
                this.warningMessage = this.vari[0].ENTER_CAUSE_CODE_WARN + ' ' + this.caDomainData.calineCaCo[i].caLetter;
            }
            if ( this.caDomainData.calineCaCo[i].detailTaskPlanReq === "F" && !this.caDomainData.calineCaCo[i].correctCode ) {
                this.warningMessage = this.vari[0].ENTER_CA_CODE_WARN + ' ' + this.caDomainData.calineCaCo[i].caLetter;
            }
            if ( this.caDomainData.calineCaCo[i].rcaDefined === 'F' && this.caType.typeStyle === 'T' ) {
                this.warningMessage = this.vari[0].CHECK_RCA_VERIFIED_WARN + ' ' + this.caDomainData.calineCaCo[i].caLetter;
            }
            if ( this.caDomainData.calineCaCo[i].pcaDefined === 'F' && this.caType.typeStyle === 'T' ) {
                this.warningMessage = this.vari[0].CHECK_CA_VERIFIED_WARN + ' ' + this.caDomainData.calineCaCo[i].caLetter;
            }
        }

        if ( this.warningMessage ) {
            angular.element( '#warningMess' ).modal( 'show' );
            return false;
        }
        return true;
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
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                if ( data.isCreateApprovalGroup ) {
                    this.isCreateApprovalGroup = data.isCreateApprovalGroup;
                    openPersonApprovalGroupModal( this, "CA_APPROVALS" );
                } else {
                    this.caIdentificationData.caResults = data.caRecord;
                    this.$state.go( 'app.correctiveaction.caapprovals', params );
                    //this.$state.go('app.correctiveaction.cacausecorrectiveaction', {}, {reload: 'app.correctiveaction.cacausecorrectiveaction'});
                    super.setHeaderInfo( this.caIdentificationData.caResults, this.parentScope );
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
                    angular.element( '#warningMess' ).modal( 'show' );
                } else {
                    angular.element( '#findAssigneeModel' ).modal( 'hide' );
                    this.caIdentificationData.caResults = data.caRecord;
                    super.setHeaderInfo( this.caIdentificationData.caResults, this.parentScope );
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
                    let allSavedElements = super.createAndLoadLookUpMap( [ uiLayoutObj.generalView, uiLayoutObj.subTierSupplierView, uiLayoutObj.causeDescriptionView, uiLayoutObj.correctiveActionDescView, uiLayoutObj.preventiveActionDescView, uiLayoutObj.rootCauseView, uiLayoutObj.permanentView, uiLayoutObj.adminDrawerView ] );
                    let allDefaultElements = super.createAndLoadLookUpMap( [ this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.preventiveActionDescView, this.rootCauseView, this.permanentView, this.adminDrawerView ] );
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
            this.assingViewDataSources( this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.preventiveActionDescView, this.rootCauseView, this.permanentView, this.adminDrawerView );
            let combinedArrayOfAllSection = [ this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.preventiveActionDescView, this.rootCauseView, this.permanentView, this.adminDrawerView ];
            this.lookUpUIElementById = super.createAndLoadLookUpMap( combinedArrayOfAllSection );
            if ( this.domain.getIsStateFromCaUIConfig() == true ) {
                // this.setScreenViewOnly();
                this.isCaViewOnly = true;
                this.isFromCaUIConfig = true;
            } else if ( this.caRecord ) {
                if ( ( ( this.caRecord.caStatus && this.caRecord.caStatus !== 'WCA' ) || !this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, this.caRecord.caWhoResp, this.enums.MODULE_NAME.CA ) ) || this.caDomainData.recordAlreadyLocked ) {
                    this.setScreenViewOnly();
                }
            }
            this.showHideFieldsBasedOnCaType();
            this.drawAsterisks();
            this.updateViews();
            this.applyMenuItemAccess();
        } );
    }

    /** Save UI layout configuration into the database */
    saveConfiguration () {
        let adminDrawerView = this.getViewWithoutDataSources( this.adminDrawerView );
        let generalView = this.getViewWithoutDataSources( this.generalView );
        let subTierSupplierView = this.getViewWithoutDataSources( this.subTierSupplierView );
        let causeDescriptionView = this.getViewWithoutDataSources( this.causeDescriptionView );
        let correctiveActionDescView = this.getViewWithoutDataSources( this.correctiveActionDescView );
        let preventiveActionDescView = this.getViewWithoutDataSources( this.preventiveActionDescView );
        let rootCauseView = this.getViewWithoutDataSources( this.rootCauseView );
        let permanentView = this.getViewWithoutDataSources( this.permanentView );

        let uiLayout = { "adminDrawerView": adminDrawerView, "generalView": generalView, "subTierSupplierView": subTierSupplierView, "causeDescriptionView": causeDescriptionView, "correctiveActionDescView": correctiveActionDescView, "preventiveActionDescView": preventiveActionDescView, "rootCauseView": rootCauseView, "permanentView": permanentView };
        let uiLayoutString = angular.toJson( uiLayout ); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     this.caType.type,
            "typeRev":      this.caType.typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info( "UI Layout save obj:", params );
        super.saveUILayout( params ).then( result =>{
            if ( result.message ) {
                this.warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
                angular.element( '#warningMess' ).modal( 'show' );
            }
        } );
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
        this.caRecord.dateModified = caRecord.dataModified;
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
            "caType":         this.caIdentificationData.caTypes.type,
            "useCaToStdText": this.caIdentificationData.caTypes.useCaToStdText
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
