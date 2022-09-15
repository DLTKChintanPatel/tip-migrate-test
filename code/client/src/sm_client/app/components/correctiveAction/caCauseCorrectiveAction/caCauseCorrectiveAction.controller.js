// LINT_TAG F43E09AA1E56C286FF35E61C8583E3F75ACC497965AD04EA5D7C7C281987944A
'use strict';
import $log from 'hlog';
// import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import GridController from '../../grid/grid.controller';
import CorrectiveActionController from '../correctiveAction.controller';
import { openCa6mPopUp } from '../ca6mPopUp/ca6mPopUp.controller';
import { openCaSupplierRecoveryPopUp } from '../caSupplierRecoveryPopUp/caSupplierRecoveryPopUp.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import lodash from 'lodash';

class caCauseCorrectiveActionController extends CorrectiveActionController {
    constructor ( caCauseCorrectiveActionService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $location, $timeout, caTypeDomain, messageDialogBoxService, $compile, notificationService ) {
        super( 'caCauseCorrectiveAction', dataService, correctiveactiondomain, caCauseCorrectiveActionService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService, $compile, notificationService );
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
        this.domain.defaultContacts = [];
        this.savedDataWarningMsgs = [];
        this.userAcceptedAllWarnings = false;
        this.warningMessage = '';
        this.deleteTaskplanData = false;
        if ( this.userData.restrictSupplier ) {
            this.getDefaultContacts();
        }
        this.isCreateApprovalGroup = false;

        this.domain.sName = $state.current.name;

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
            self.activate();
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
        } );
        $scope.$on( 'CA_RECORD_SAVE', function () {
            self.saveData();
        } );

        $scope.$on('SAVE_CONFIGURATION', function () {
            self.saveConfiguration();
        });

        $scope.$on( 'CA_RECORD_PROCESS', function (event, opt) {
            if (opt && opt.assignTo) {
                console.log("child", opt.assignTo);
                self.saveData(null, true).then( () => {
                    setTimeout(() => {
                        self.process(opt.assignTo);
                    }, 500);
                });
            } else {
                self.saveData(null, true).then( () => {
                    setTimeout(() => {
                        self.process();
                    }, 500);
                });
            }
        } );

        $scope.$on('UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });

        this.activate();

        this.stdTextElement = {
            "id":         "tastdtext",
            "isReadOnly": true,
            "dataSource": this,
            "bindValue":  "standardTextModalValue"
        };

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("CACauseParentId", displayAdminPane);

        if ($stateParams.caTaskPlanSaved) {
            this.saveData();
        }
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
        this.loadCaData();
        this.loadMemoTextForLetter();
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions () {
        let self = this;
        this.sortableOptionsAdminDrawerView = {
            "connectWith": '#CACauseParentId .tipitem',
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
            "update": (e, ui) => {
                this.checkUiSortable(ui);
                super.checkValidationType(this.adminDrawerView, this.receiving, this.updateCaType, this);
            }
        };
        this.sortableOptionsGeneralView = {
            "connectWith": '#CACauseParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.generalView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
                self.updateCaType(self);
            },
            "update": (e, ui) => {
                this.checkUiSortable(ui);
            }
        };
        this.sortableOptionsSubTierSupplierView = {
            "connectWith": '#CACauseParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.subTierSupplierView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
                self.updateCaType(self);
            },
            "update": (e, ui) => {
                this.checkUiSortable(ui);
            }
        };
        this.sortableOptionsCauseDescriptionView = {
            "connectWith": '#CACauseParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.causeDescriptionView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
                self.updateCaType(self);
            },
            "update": (e, ui) => {
                this.checkUiSortable(ui);
            }
        };
        this.sortableOptionsCorrectiveActionDescView = {
            "connectWith": '#CACauseParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.correctiveActionDescView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
                self.updateCaType(self);
            },
            "update": (e, ui) => {
                this.checkUiSortable(ui);
            }
        };
        this.sortableOptionsPreventiveActionDescView = {
            "connectWith": '#CACauseParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.preventiveActionDescView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
                self.updateCaType(self);
            },
            "update": (e, ui) => {
                this.checkUiSortable(ui);
            }
        };
        this.sortableOptionsRootCauseView = {
            "connectWith": '#CACauseParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.rootCauseView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
                self.updateCaType(self);
            },
            "update": (e, ui) => {
                this.checkUiSortable(ui);
            }
        };
        this.sortableOptionsHumanFactorView = {
            "connectWith": '#CACauseParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.humanFactorView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
                self.updateCaType(self);
            },
            "update": (e, ui) => {
                this.checkUiSortable(ui);
            }
        };
        this.sortableOptionsFirstPassYieldView = {
            "connectWith": '#CACauseParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.firstPassYieldView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
                self.updateCaType(self);
            },
            "update": (e, ui) => {
                this.checkUiSortable(ui);
            }
        };
        this.sortableOptionsPermanentView = {
            "connectWith": '#CACauseParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.permanentView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
                self.updateCaType(self);
            },
            "update": (e, ui) => {
                this.checkUiSortable(ui);
            }
        };
        this.sortableOptionsPopupView = {
            "connectWith": '#CACauseParentId .tipitem',
            'ui-floating': true,
            "stop":        () => {
                this.popupView.map( function ( i ) {
                    return i.id;
                } ).join( ', ' );
                self.updateCaType(self);
            },
            "update": (e, ui) => {
                this.checkUiSortable(ui);
            }
        };
        /*this.sortableOptionsSubTierSupplierView = {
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
        };*/

        //Disable drag and drop when accessType is 'N' or 'V'
        if ( !this.userData.isWebAdmin  || !this.isFromCaUIConfig || this.isViewOnlyUIConfig()) {
            this.sortableOptionsAdminDrawerView = {
                "disabled": true
            };
            this.sortableOptionsGeneralView = {
                "disabled": true
            };
            this.sortableOptionsFirstPassYieldView = {
                "disabled": true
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
            this.sortableOptionsFirstPassYieldView = {
                "disabled": true
            };
            this.sortableOptionsHumanFactorView = {
                "disabled": true
            };
            this.sortableOptionsPermanentView = {
                "disabled": true
            };
            this.sortableOptionsPopupView = {
                "disabled": true
            };
        }
    }

    checkUiSortable (ui) {
        if (!ui.item.sortable.received &&
            ui.item.sortable.source[0] !== ui.item.sortable.droptarget[0] &&
            ui.item.sortable.model.immovable) {
            ui.item.sortable.cancel();
        }
    }

    initAttachmentBars () {
        let isViewOnly = this.isFromCaUIConfig || this.isViewOnlyUIConfig();
        this.causeAttachSettings = {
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
        this.correctiveActionAttachSettings = {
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
        this.preventiveActionAttachSettings = {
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
            "moduleType":          "G",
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

    assingViewDataSources ( generalView, subTierSupplierView, causeDescriptionView, correctiveActionDescView, preventiveActionDescView, rootCauseView, humanFactorView, firstPassYieldView, permanentView, adminDrawerView, popupView ) {
        this.assignUILayoutDataSources( generalView );
        this.assignUILayoutDataSources( subTierSupplierView );
        this.assignUILayoutDataSources( causeDescriptionView );
        this.assignUILayoutDataSources( correctiveActionDescView );
        this.assignUILayoutDataSources( preventiveActionDescView );
        this.assignUILayoutDataSources( rootCauseView );
        this.assignUILayoutDataSources ( humanFactorView );
        this.assignUILayoutDataSources ( firstPassYieldView );
        this.assignUILayoutDataSources( permanentView );
        this.assignUILayoutDataSources( adminDrawerView );
        this.assignUILayoutDataSources( popupView );
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.generalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.subTierSupplierView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.causeDescriptionView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.correctiveActionDescView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.preventiveActionDescView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.rootCauseView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.humanFactorView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.firstPassYieldView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.permanentView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.popupView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    dataModified () {
        this.userAcceptedAllWarnings = false;
        this.domain.setIsCaUpdating( true );
        //Lock the record
        if (this.domain.lockedSn != this.caRecord.casn) {
            super.lockCa(this.caRecord.casn);
        }
    }

    causeCodeModified() {
        this.dataModified();
        if ( this.caType.caShowCcDesc == 'T' && this.caLineItem.causeCode != '' ) {
            this.apeendToCauseCodeDesc();
        }
    }

    correctCodeModified() {
        this.dataModified();
        if ( this.caType.caShowCaDesc == 'T' && this.caLineItem.caShowCaDesc != '' ) {
            this.apeendToCorrectiveActionDesc();
        }
    }

    apeendToCauseCodeDesc() {
        for (var i = 0; i < this.caLineItem.causeCodeList.length; i++) {
            if (this.caLineItem.causeCodeList[i].causeCode == this.caLineItem.causeCode) {
                this.caLineItem.causeDescription = ( this.caLineItem.causeDescription || '' ) + '\n' + ( this.caLineItem.causeCodeList[i].causeLongDesc || '' );
            }
        }
        this.caLineItem.isCauseTextRevised = 'T';
    }

    apeendToCorrectiveActionDesc() {
        for (var i = 0; i < this.caLineItem.correctCodeList.length; i++) {
            if (this.caLineItem.correctCodeList[i].correctCode == this.caLineItem.correctCode) {
                this.caLineItem.correctiveActionDescription = ( this.caLineItem.correctiveActionDescription || '' ) + '\n' + ( this.caLineItem.correctCodeList[i].correctLongDesc || '' );
            }
        }
        this.caLineItem.isCaTextRevised = 'T';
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
        this.popupView = [];
        this.generalView = [
            {
                "id":                      "caLetter",
                "elementType":             "input",
                "displayLabelID":          "LETTER",
                "isVisible":               true,
                "isReadOnly":              true,
                "width":                   'col-xs-6 col-sm-3 col-md-2',
                "dataSourceName":          "caLineItem",
                "bindValue":               "caLetter",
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
                "width":                   'col-xs-6 col-sm-3 col-md-2',
                "dataSourceName":          "scope",
                "bindValue":               "letterHighest",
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
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":                      "actionDueDate",
                "elementType":             "date",
                "displayLabelID":          "ACTION_DUE_DATE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caLineItem",
                "bindValue":               "actionDueDate",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ACTION_DUE"
            },
            {
                "id":                      "causeCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "CAUSE_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "dataSourceName":          "caLineItem",
                "dropdownselection":       "causeCodeList",
                "bindValue":               "causeCode",
                //"inputBindValue":    "causeCodeDescription",
                "codePropertyName":        "causeCode",
                "descriptionPropertyName": "causeLongDesc",

                "ngChangeEventName":       "causeCodeModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "drawRedBorder":           false,
                "helpdoc_key":             "CAUSE_CODE"
            },
            {
                "id":                      "correctCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "CA_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "dataSourceName":          "caLineItem",
                "dropdownselection":       "correctCodeList",
                "bindValue":               "correctCode",
                //"inputBindValue":    "correctCodeDescription",
                "codePropertyName":        "correctCode",
                "descriptionPropertyName": "correctLongDesc",

                "ngChangeEventName":       "correctCodeModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "drawRedBorder":           false,
                "helpdoc_key":             "CORRECTIVE_ACTION_CODE"
            },
            {
                "id":                      "costOfQuality",
                "elementType":             "number",
                "displayLabelID":          "COST_OF_QUALITY",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caLineItem",
                "bindValue":               "costOfQuality",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COST_OF_QUALITY"
            },
            {
                "id":                      "preventiveAction",
                "elementType":             "checkbox",
                "displayLabelID":          "PREVENTIVE_ACTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caLineItem",
                "bindValue":               "preventiveAction",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PREVENTATIVE_ACTION"
            },
            {
                "id":                      "correctiveAction",
                "elementType":             "checkbox",
                "displayLabelID":          "CORRECTIVE_ACTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caLineItem",
                "bindValue":               "correctiveAction",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CORRECTIVE_ACTION"
            },
            {
                "id":                      "detailTaskPlanReq",
                "elementType":             "checkbox",
                "displayLabelID":          "DETAIL_TASK_PLAN",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caLineItem",
                "bindValue":               "detailTaskPlanReq",
                "ngChangeEventName":       "activateTaskPlanningWarning",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DETAIL_TASK_PLANNING_REQUIRED_FOR_THIS_LINE_ITEM"
            },

        ];
        this.subTierSupplierView = [
            {
                "id":                      "subtierSupplier",
                "elementType":             "dropdown",
                "displayLabelID":          "SUBTIER_SUPPLIER",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caLineItem",
                "dropdownselection":       "subtierSupplierList",
                "bindValue":               "subtierSupplier",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "SUB_TIER_SUPPLIER"
            }

        ];

        this.firstPassYieldView = [
            {
                "id":                      "firstPassYield",
                "elementType":             "radiogroup",
                "displayLabelID":          "FIRST_PASS_YIELD",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caLineItem",
                "radioGroupOptions":       this.firstPassYieldOptions,
                "bindValue":               "firstPassYield",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "immovable":               true
            },
            {
                "id":                      "firstPassApprovalDate",
                "elementType":             "date",
                "displayLabelID":          "FIRST_PASS_YIELD_APPROVAL_DATE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caLineItem",
                "bindValue":               "firstPassApprovalDate",
                "ngChangeEventName":       "dataModified",
                "max":                     this.dateToFrmtDateYyyyMmDd(new Date()),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "immovable":               true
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
                "disableResize":           this.isFromCaUIConfig || this.isViewOnlyUIConfig(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "ROOT_CAUSE_TEXT_BUTTON"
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
                "disableResize":           this.isFromCaUIConfig || this.isViewOnlyUIConfig(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "CORRECTIVE_ACTION_DESCRIPTION"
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
                "disableResize":           this.isFromCaUIConfig || this.isViewOnlyUIConfig(),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "PREVENTATIVE_ACTION_DESCRIPTION"
            },

        ];

        this.rootCauseView = [
            {
                "id":                      "rcaDefined",
                "elementType":             "checkbox",
                "displayLabelID":          "RCA_DEFINED",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caLineItem",
                "bindValue":               "rcaDefined",
                "ngChangeEventName":       "setResetRcaDefined",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "immovable":               true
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
                "drilldownClickEventName": "drilldownRcaPerformedBy",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "immovable":               true
            },
            {
                "id":                      "dateRcaDefined",
                "elementType":             "input",
                "displayLabelID":          "DATE_RCA_DEFINED",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "caLineItem",
                "bindValue":               "dateRcaDefined",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "immovable":               true
            }
        ];

        this.humanFactorView = [
            {
                "id":                      "humanFactorContribution",
                "elementType":             "checkbox",
                "displayLabelID":          "HUMAN_FACTOR_CONTRIBUTION",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caLineItem",
                "bindValue":               "humanFactorContribution",
                "ngChangeEventName":       "humanFactorChanged",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "immovable":               true
            },
            {
                "id":                      "humanFactorCategory",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "HUMAN_FACTOR_CATEGORY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "caLineItem",
                "dropdownselection":       "humanFactorCategoryList",
                "bindValue":               "humanFactorCategory",
                "codePropertyName":        "humanFactorCategory",
                "descriptionPropertyName": "humanFactorCategoryDesc",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       true,
                "isRequiredIconVisible":   false, // true,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "immovable":               true
            }
        ];

        this.permanentView = [
            {
                "id":                      "pcaDefined",
                "elementType":             "checkbox",
                "displayLabelID":          "PCA_DEFINED",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "caLineItem",
                "bindValue":               "pcaDefined",
                "ngChangeEventName":       "setResetPcaDefined",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "immovable":               true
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
                "isValidationIconVisible": false,
                "immovable":               true
            },
            {
                "id":                      "datePcaDefined",
                "elementType":             "input",
                "displayLabelID":          "DATE_PCA_COMPLETE",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "caLineItem",
                "bindValue":               "datePcaDefined",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "immovable":               true
            },

        ];

        if (this.isFromCaUIConfig && this.caTypeDomain) {
            [ ...this.generalView,
                ...this.subTierSupplierView,
                ...this.firstPassYieldView,
                ...this.causeDescriptionView,
                ...this.correctiveActionDescView,
                ...this.preventiveActionDescView,
                ...this.rootCauseView,
                ...this.humanFactorView,
                ...this.permanentView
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
            setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                this.viewInfoDrilldown( this.caLineItem.revisedBy, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
            }, 0);
        }
    }

    drilldownRcaPerformedBy () {
        if (this.caRecord && this.caLineItem) {
            this.findFormLoaded.infoDrillDown = true;
            setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                this.viewInfoDrilldown( this.caLineItem.rcaPerformedBy, this.vari[0].RCA_PERFORMED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
            }, 0);
        }
    }

    drilldownPcaPerformedBy () {
        if (this.caRecord && this.caLineItem) {
            this.findFormLoaded.infoDrillDown = true;
            setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                this.viewInfoDrilldown( this.caLineItem.rcaPerformedBy, this.vari[0].PCA_PERFORMED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
            }, 0);
        }
    }

    loadCaData () {
        this.bindDataToScreen();
        if ( this.caRecord && this.caRecord.casn > 0 ) {
            // super.lockCa( this.caRecord.casn );
            super.setHeaderInfo(this.caRecord, this.parentScope);
        }
    }

    /** bindDataToScreen binds the CACause information to the UI: Fields, grids and the CACause Objective attachment bar. */
    bindDataToScreen () {
        this.caData = this.domain.getCaData();
        this.caLineItem = this.getCALine( this.caData.calineCaCo, 'A' );
        this.firstPassYieldOptions = [ {
            "displayKey":   'U',
            "displayValue": this.vari[0].UNDEFINED
        },
        {
            "displayKey":   'A',
            "displayValue": this.vari[0].ACCEPTED
        },
        {
            "displayKey":   'R',
            "displayValue": this.vari[0].REJECTED
        } ];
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
            this.lookUpUIElementById[element].isReadOnly = !( (this.canEditThisStatus && this.caRecord.caStatus.match(/^(WCA)$/) ) || ( editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse ) );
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
                this.generalView = this.generalView.filter(function (el) {
                    return el.id != element;
                });
                this.subTierSupplierView = this.subTierSupplierView.filter(function (el) {
                    return el.id != element;
                });
                this.causeDescriptionView = this.causeDescriptionView.filter(function (el) {
                    return el.id != element;
                });
                this.correctiveActionDescView = this.correctiveActionDescView.filter(function (el) {
                    return el.id != element;
                });
                this.preventiveActionDescView = this.preventiveActionDescView.filter(function (el) {
                    return el.id != element;
                });
                this.rootCauseView = this.rootCauseView.filter(function (el) {
                    return el.id != element;
                });
                this.humanFactorView = this.humanFactorView.filter(function (el) {
                    return el.id != element;
                });
                this.firstPassYieldView = this.firstPassYieldView.filter(function (el) {
                    return el.id != element;
                });
                this.permanentView = this.permanentView.filter(function (el) {
                    return el.id != element;
                });
                this.popupView = this.popupView.filter(function (el) {
                    return el.id != element;
                });
                this.adminDrawerView.push(elmentToMove);
                this.lookUpUIElementById[elmentToMove.id] = elmentToMove;
            }
        }
    }

    enableDisableFields () {
        if (this.caType) {
            this.caType.typeStyle === 'T' ? this.lookUpUIElementById.causeDescription.displayLabelID = "D4_ROOT_CAUSE_ANALYSIS" : this.lookUpUIElementById.causeDescription.displayLabelID = "ROOT_CAUSE_ANALYSIS";
            this.caType.typeStyle === 'T' ? this.lookUpUIElementById.correctiveActionDescription.displayLabelID = "D5_CORRECTIVE_ACTION_DESCRIPTION" : this.lookUpUIElementById.correctiveActionDescription.displayLabelID = "CORRECTIVE_ACTION_DESCRIPTION";
            this.caType.typeStyle === 'T' ? this.lookUpUIElementById.preventiveActionDescription.displayLabelID = "D7_PREVENTIVE_ACTION_DESCRIPTION" : this.lookUpUIElementById.preventiveActionDescription.displayLabelID = "PREVENTIVE_ACTION_DESCRIPTION";

            this.setElementState( "detailTaskPlanReq", (this.caPwadmin.allowEditTaskPlanReq == 'T' && this.caType.allowTypeEditTaskPlanReq == 'T') ? 'F' : 'T', this.caType.disableTaskPlan == "T" ? "D" : "O", "F" );
            this.setElementState( "causeCode", "F", "O", this.caType.fillCcWca == "T" ? "T" : "F", this.caType.editCauseOnCauseTab );
            this.setElementState( "correctCode", this.caLineItem.detailTaskPlanReq, "O", this.caType.fillCaWca == "T" ? "T" : "F", this.caType.editCaOnCauseTab );
            this.setElementState( "subtierSupplier", "F", this.caType.subtierSupplierValidate, "F" );
            this.setElementState( "costOfQuality", "F", "O", this.caType.forceCostOfQuality );
            let lockThis = ( this.lockHumanFactorCategory == "T" || this.caLineItem.humanFactorContribution == "F" ) ? "T" : "F";
            this.setElementState( "humanFactorCategory", lockThis, this.caType.validateHumanFactorCategory, "F" );
            this.setElementState( "causeDescription", "F", "O", this.caType.mustEnterCauseDesc == "P" ? "T" : "F", this.caType.editCauseDescOnCauseTab );
            this.setElementState( "correctiveActionDescription", "F", "O", this.caType.mustEnterCaDesc == "P" ? "T" : "F", this.caType.editCaDescOnCauseTab );
            this.setElementState( "preventiveActionDescription", "F", "O", this.caType.mustEnterPaDesc == "P" ? "T" : "F", this.caType.editPrevDescOnCauseTab);
            this.setElementState( "firstPassYield",  this.caPwadmin.allowFirstPassYield == "F" ? "T" : "F", this.caType.activateFirstPass == "F" ? "D" : "O",  "F");
            this.setElementState( "firstPassApprovalDate", this.caPwadmin.allowFirstPassYield == "F" ? "T" : "F", this.caType.activateFirstPass == "F" ? "D" : "O", "F");
            this.setElementState( "actionDueDate", this.domain.getCaPwadmin().allowDateActionEdit == 'T' ? 'F' : 'T', "O", this.caType.caTypeExt.forceActionDueDate );
        }
        if (this.isFromCaUIConfig) {
            this.lookUpUIElementById["rcaDefined"].isReadOnly = true;
            this.lookUpUIElementById["humanFactorContribution"].isReadOnly = true;
            this.lookUpUIElementById["pcaDefined"].isReadOnly = true;
            this.lookUpUIElementById["correctiveAction"].isReadOnly = true;
            this.lookUpUIElementById["preventiveAction"].isReadOnly = true;
        }
        setTimeout(() =>{
            $('#causeDescription').attr('contenteditable', !this.lookUpUIElementById["causeDescription"].isReadOnly);
            $('#correctiveActionDescription').attr('contenteditable', !this.lookUpUIElementById["correctiveActionDescription"].isReadOnly);
            $('#preventiveActionDescription').attr('contenteditable', !this.lookUpUIElementById["preventiveActionDescription"].isReadOnly);
        });
    }

    populateCodes () {
        this.caLineItem.causeCodeList = [];
        if ( this.caData.caCauseCodes ) {
            this.caLineItem.causeCodeList = this.caData.caCauseCodes ;
            this.caLineItem.causeCodeList.sort((a, b) => (a.causeCode > b.causeCode) ? 1 : -1);
        }

        this.caLineItem.correctCodeList = [];
        if ( this.caData.caCode ) {
            this.caLineItem.correctCodeList = this.caData.caCode;
            this.caLineItem.correctCodeList.sort((a, b) => (a.correctCode > b.correctCode) ? 1 : -1);
        }
        var i = 0;
        this.caLineItem.subtierSupplierList = [];
        if ( this.caData.subtierSuppliers ) {
            this.caLineItem.subtierSupplierList.push( "" );
            for ( i = 0; i < this.caData.subtierSuppliers.length; i++ ) {
                this.caLineItem.subtierSupplierList.push( this.caData.subtierSuppliers[i] );
            }
            this.caLineItem.subtierSupplierList.sort();
        }

        this.caLineItem.humanFactorCategoryList = [];
        if ( this.caData.caHumanFactorCategoryList ) {
            this.caLineItem.humanFactorCategoryList = this.caData.caHumanFactorCategoryList;
            this.caLineItem.humanFactorCategoryList.sort((a, b) => (a.humanFactorCategory > b.humanFactorCategory) ? 1 : -1);
        }
    }

    saveData ( cleanup, stopViewUpdate ) {
        return new Promise((resolve, reject) => {
            // if (this.validateRequiredFields()) {
            let dataSegmentSaved = this.saveCustomElementsData(this.caLineItem.caLetter);
            dataSegmentSaved.then(() => {
                let caLineList = angular.copy(this.caData.calineCaCo);
                for (var i = 0; i < caLineList.length; i++) {
                    caLineList[i].actionDueDate = this.dateToFrmtDate(caLineList[i].actionDueDate);
                    caLineList[i].firstPassApprovalDate = this.dateToFrmtDate(caLineList[i].firstPassApprovalDate);
                }
                let params = {
                    "calineCaCoList": caLineList,
                    "casn":           this.caRecord.casn,
                    "businessUnit":   this.userData.businessUnit,
                    "loginId":        this.userData.loginId
                };

                this.domain.clearMemoText();

                if (cleanup) {
                    super.saveAndCleanup(params, cleanup);
                } else {
                    return this.caCauseCorrectiveActionService.saveCaDiscrepancy(params)
                        .then(data => {
                            $log.info('Received: ', data);
                            let message = data.message;
                            if (message) {
                                if (message.indexOf("exception") >= 0) {
                                    this.warningMessage = message;
                                } else {
                                    this.warningMessage = this.vari[0][message];
                                }
                                angular.element('#warningMessCaCause').modal('show');
                                reject('unable to save CA discrepancy');
                            } else {
                                this.domain.setIsCaCreating(false);
                                this.domain.setIsCaUpdating(false);
                                this.caData.calineCaCo = data.calineCaCoList;
                                this.caLineItem = this.getCALine(this.caData.calineCaCo, this.getLetterFromNumber(this.scope.currentNumber));
                                if (!stopViewUpdate) {
                                    this.updateViews();
                                }
                                if (this.domain.getCaRecord() && this.domain.getCaRecord().casn && !this.domain.lockedByOther) {
                                    this.unlockCa(this.domain.getCaRecord().casn);
                                }
                                if (this.deleteTaskplanData) {
                                    this.deleteAllTaskPlanData();
                                    this.deleteTaskplanData = false;
                                }
                                // this.formatDate();
                                // this.domain.setCAList(this.caListGridData);
                                resolve([]);
                            }
                        });
                }
                // } else {
                //     reject('validation failed');
                // }
            });
        });
    }

    clickPrevious () {
        $log.info( 'clickPrevious' );
        if ( this.scope.currentNumber <= 0 ) {
            return;
        }
        this.saveData(null, true).then( () => {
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
        this.saveData(null, true).then( () => {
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
        this.saveData(null, true).then( () => {
            this.scope.currentNumber = 0;
            this.caLineItem = this.getCALine( this.caData.calineCaCo, this.getLetterFromNumber( this.scope.currentNumber ) );
            this.updateViews();
        } );
    }

    clickLast () {
        $log.info( 'clickLast' );
        if ( this.scope.currentNumber < 0 || this.scope.currentNumber == 701 || this.scope.currentNumber == this.getNumberFromLetter( this.scope.letterHighest ) ) {
            return;
        }
        this.saveData(null, true).then( () => {
            this.scope.currentNumber = this.getNumberFromLetter( this.scope.letterHighest );
            this.caLineItem = this.getCALine( this.caData.calineCaCo, this.scope.letterHighest );
            this.updateViews();
        } );
    }

    clickCancel () {
        $log.info( 'clickCancel' );
        this.caLineItem = this.caData.calineCaCo[this.scope.currentNumber] = jQuery.extend( true, {}, this.caLineItemOrig );
        this.deleteTaskplanData = false;
        this.updateViews();
    }

    updateViews () {
        $log.info( 'updateViews' );
        this.caLineItemOrig = jQuery.extend( true, {}, this.caLineItem );
        this.loadCustomElementsData(this.caLineItem.caLetter);
        this.formatDate();
        this.populateCodes();
        this.causeAttachSettings.attachmentGrp = this.caLineItem.attachGrpCause;
        this.correctiveActionAttachSettings.attachmentGrp = this.caLineItem.attachGrpCa;
        this.preventiveActionAttachSettings.attachmentGrp = this.caLineItem.attachGrpPa;
        this.resetMemoTextFlags();
        this.loadMemoTextForLetter();
        if (this.caLineItem.detailTaskPlanReq == 'T') {
            this.activateTaskPlanning();
        }
        this.assingViewDataSources( this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.preventiveActionDescView, this.rootCauseView, this.humanFactorView, this.firstPassYieldView, this.permanentView, this.adminDrawerView, this.popupView );
        this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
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
                this.caLineItem.causeDescription = causeMemoText;
            } else {
                this.caCauseCorrectiveActionService.getMemoText( causeMemoReqDto )
                    .then( data => {
                        if (causeMemoReqDto.mtsn == this.caLineItem.causeMtsn) { //Update only if that was last requested
                            this.caLineItem.causeDescription = data.text;
                            this.domain.setMemoText( causeMemoReqDto.mtsn, data.text );
                        }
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
                        if (correctMemoReqDto.mtsn == this.caLineItem.correctMtsn) { //Update only if that was last requested
                            this.caLineItem.correctiveActionDescription = data.text;
                            this.domain.setMemoText( correctMemoReqDto.mtsn, data.text );
                        }
                    } );
            }
        } else {
            if (this.caLineItem.detailTaskPlanReq === 'T' ) {
                this.caLineItem.correctiveActionDescription = this.vari[0].CA_DESCRIPTION_TASK_PLAN_WARN;
                this.caLineItem.isCaTextRevised = 'T';
            } else {
                this.caLineItem.correctiveActionDescription = '';
            }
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
                        if (preventMemoReqDto.mtsn == this.caLineItem.preventMtsn) { //Update only if that was last requested
                            this.caLineItem.preventiveActionDescription = data.text;
                            this.domain.setMemoText( preventMemoReqDto.mtsn, data.text );
                        }
                    } );
            }
        } else {
            if (this.caLineItem.detailTaskPlanReq === 'T' ) {
                this.caLineItem.preventiveActionDescription = this.vari[0].CA_DESCRIPTION_TASK_PLAN_WARN;
                this.caLineItem.isPreventTextRevised = 'T';
            } else {
                this.caLineItem.preventiveActionDescription = '';
            }
        }
    }

    saveCauseAttachments ( attachmentGrp ) {
        console.log( "saveCauseAttachments" );
        this.caLineItem.attachGrpCause = attachmentGrp;
        this.caLineItem.isCauseAttachmentRevised = 'T';
        this.dataModified();
    }

    saveCorrectiveActionAttachments ( attachmentGrp ) {
        console.log( "saveCorrectiveActionAttachments" );
        this.caLineItem.attachGrpCa = attachmentGrp;
        this.caLineItem.isCaAttachmentRevised = 'T';
        this.dataModified();
    }

    savePreventiveActionAttachments ( attachmentGrp ) {
        console.log( "savePreventiveActionAttachments" );
        this.caLineItem.attachGrpPa = attachmentGrp;
        this.caLineItem.isPaAttachmentRevised = 'T';
        this.dataModified();
    }

    setResetRcaDefined () {
        let today = new Date();
        this.caLineItem.rcaDefined === 'T' ? this.caLineItem.dateRcaDefined = this.dateToFrmtDate( today ) : this.caLineItem.dateRcaDefined = null;
        this.caLineItem.rcaDefined === 'T' ? this.caLineItem.rcaPerformedBy = this.userData.loginId : this.caLineItem.rcaPerformedBy = null;
        this.dataModified();
    }

    setResetPcaDefined () {
        let today = new Date();
        this.caLineItem.pcaDefined === 'T' ? this.caLineItem.datePcaDefined = this.dateToFrmtDate( today ) : this.caLineItem.datePcaDefined = null;
        this.caLineItem.pcaDefined === 'T' ? this.caLineItem.pcaPerformedBy = this.userData.loginId : this.caLineItem.pcaPerformedBy = null;
        this.dataModified();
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

    activateTaskPlanningWarning (confirm) {
        if ( this.caLineItem.detailTaskPlanReq === 'T') {
            if (confirm) {
                this.dataModified();
                this.activateTaskPlanning(true);
            } else {
                let warningMessage = this.vari[0].CA_TASK_PLAN_WARNING;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                    .then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.activateTaskPlanningWarning(true);
                        } else {
                            this.caLineItem.detailTaskPlanReq = 'F';
                        }
                    });
            }
        } else {
            if (this.caLineItem.detailTaskPlanReq == 'F') {
                let warningMessage = this.vari[0].CA_DETAIL_TASK_PLAN_REQUIRED_WARNING;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                    .then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.dataModified();
                            this.enableDisableFields();
                            this.caLineItem.correctiveActionDescription = '';
                            this.caLineItem.preventiveActionDescription = '';
                            this.caLineItem.isCaTextRevised = 'T';
                            this.caLineItem.isPreventTextRevised = 'T';
                            this.correctiveActionAttachSettings.isViewOnly = false;
                            this.preventiveActionAttachSettings.isViewOnly = false;
                            this.deleteTaskplanData = true;
                        } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                            this.caLineItem.detailTaskPlanReq = "T";
                        }
                    });
            }
        }
    }

    activateTaskPlanning (detailTaskPlanReqChanged) {
        //Code to enable/disable corrective/preventive action description based on task planning will go here when we have requirements
        if ( this.caLineItem.detailTaskPlanReq === 'T' ) {
            this.caLineItem.correctCode = "";
            this.caLineItem.correctCodeDescription = "";
            if (detailTaskPlanReqChanged) {
                this.caLineItem.correctiveActionDescription = this.vari[0].CA_DESCRIPTION_TASK_PLAN_WARN;
                this.caLineItem.isCaTextRevised = 'T';
            }
            if (detailTaskPlanReqChanged) {
                this.caLineItem.preventiveActionDescription = this.vari[0].CA_DESCRIPTION_TASK_PLAN_WARN;
                this.caLineItem.isPreventTextRevised = 'T';
            }
            this.correctiveActionAttachSettings.attachmentGrp = null;
            this.preventiveActionAttachSettings.attachmentGrp = null;
            this.caLineItem.attachGrpCa = null;
            this.caLineItem.attachGrpPa = null;
            this.correctiveActionAttachSettings.isViewOnly = true;
            this.preventiveActionAttachSettings.isViewOnly = true;
            this.lookUpUIElementById["correctiveActionDescription"].isReadOnly = true;
            this.lookUpUIElementById["preventiveActionDescription"].isReadOnly = true;
        //     this.lookUpUIElementById.correctCode.isReadOnly = true;
        // } else {
        //     this.lookUpUIElementById.correctCode.isReadOnly = this.isStatusViewOnly;
        }
        this.enableDisableFields();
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
        setTimeout(() =>{
            $('#causeDescription').attr('contenteditable', false);
            $('#correctiveActionDescription').attr('contenteditable', false);
            $('#preventiveActionDescription').attr('contenteditable', false);
            if (this.customDataDivArray) {
                this.customDataDivArray.map(e =>{
                    $("#" + e).attr('contenteditable', false);
                });
            }
        });
        let combinedArrayOfAllSection = [ this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.preventiveActionDescView, this.rootCauseView, this.humanFactorView, this.firstPassYieldView, this.permanentView, this.adminDrawerView, this.popupView ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
    }

    setIsStatusViewOnly ( disabled ) {
        disabled = disabled || !this.domain.relatedCaTypeAllowsEdit;
        this.isStatusViewOnly = disabled;
        if (this.caRecord && this.caRecord.caStatus != "WCA" || this.domain.getCaPwadmin().allowProcWca !== "T") {
            disabled = true;
        }
        this.domain.setProcessEnabled( !disabled );
    }

    getIsStatusViewOnly () {
        return this.isStatusViewOnly || this.objectIsEmpty( this.caRecord );
    }

    applyMenuItemAccess () {
        this.domain.userHasEditAccess = false;
        if ( this.isFromCaUIConfig == false ) {
            if ( super.getUserCanViewPage( this, this.userData.menuAccessMap.CAtsCauseCorrect336 ) ) {
                if ( super.getUserHasEditAccess( this, this.userData.menuAccessMap.CAtsCauseCorrect336 ) ) {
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

    process (reassignTo) {
        this.saveData().then( () => {
            let promise1 = this.loadCustomElementsDataForValidation(this.caData.calineCaCo);
            Promise.all( [ promise1 ] ).then( () => {
                if (this.validateRequiredFields()) {
                    this.processToWA(reassignTo);
                }
            });
        } );
    }

    addWarningMessageToList(message) {
        if (message) {
            if (this.warningMessage) {
                this.warningMessage = this.warningMessage + '\n';
            } else {
                this.warningMessage = message;
            }
        }
    }

    validateRequiredFields () {
        this.warningMessage = '';
        this.savedDataWarningMsgs = [];
        let self = this;
        for ( let i = 0; i < this.caData.calineCaCo.length; i++ ) {
            // if ( !this.caData.calineCaCo[i].causeCode ) {
            //     let message = this.vari[0].ENTER_CAUSE_CODE_WARN + ' ' + this.caData.calineCaCo[i].caLetter;
            //     this.addWarningMessageToList(message);
            // }
            // if ( this.caData.calineCaCo[i].detailTaskPlanReq === "F" && !this.caData.calineCaCo[i].correctCode ) {
            //     this.warningMessage = this.vari[0].ENTER_CA_CODE_WARN + ' ' + this.caData.calineCaCo[i].caLetter;
            // }
            if ( this.caData.calineCaCo[i].rcaDefined === 'F' && this.caType.typeStyle === 'T' ) {
                let message = this.vari[0].CHECK_RCA_VERIFIED_WARN + ' ' + this.caData.calineCaCo[i].caLetter;
                this.addWarningMessageToList(message);
            }
            if ( this.caData.calineCaCo[i].pcaDefined === 'F' && this.caType.typeStyle === 'T' ) {
                let message = this.vari[0].CHECK_CA_VERIFIED_WARN + ' ' + this.caData.calineCaCo[i].caLetter;
                this.addWarningMessageToList(message);
            }
            if ( this.caType.fillCcWca == "T" && this.isNullOrEmpty( this.caData.calineCaCo[i].causeCode ) ) {
                let message = this.vari[0].CAUSE_CODE_REQUIRED + ' ' + this.caData.calineCaCo[i].caLetter;
                this.addWarningMessageToList(message);
            }
            if ( this.caData.calineCaCo[i].detailTaskPlanReq === "F" && this.caType.fillCaWca == "T" && this.isNullOrEmpty( this.caData.calineCaCo[i].correctCode ) ) {
                let message = this.vari[0].CORRECTIVE_ACTION_REQUIRED + ' ' + this.caData.calineCaCo[i].caLetter;
                this.addWarningMessageToList(message);
            }
            if ( this.lookUpUIElementById.costOfQuality.isRequired && this.isNullOrEmpty( this.caData.calineCaCo[i].costOfQuality ) ) {
                let message = this.vari[0].COST_OF_QUALITY_REQUIRED + ' ' + this.caData.calineCaCo[i].caLetter;
                this.addWarningMessageToList(message);
            }
            if ( this.lookUpUIElementById.actionDueDate.isRequired && this.isNullOrEmpty( this.caData.calineCaCo[i].actionDueDate ) ) {
                let message = this.vari[0].ACTION_DUE_DATE_REQUIRED + ' ' + this.caData.calineCaCo[i].caLetter;
                this.addWarningMessageToList(message);
            }
            if ( this.lookUpUIElementById.subtierSupplier.isRequired && this.isNullOrEmpty( this.caData.calineCaCo[i].subtierSupplier ) ) {
                let message = this.vari[0].SUBTIER_SUPPLIER_REQUIRED + ' ' + this.caData.calineCaCo[i].caLetter;
                this.addWarningMessageToList(message);
            }

            if ( this.lookUpUIElementById.causeDescription.isRequired && this.isZeroNullOrEmpty( this.caData.calineCaCo[i].causeMtsn ) ) {
                let message = this.vari[0].ENTER_VALID_VARIABLE;
                message = message.replace( "%1%", this.vari[0][this.lookUpUIElementById.causeDescription.displayLabelID] );
                this.addWarningMessageToList(message);
            }
            if ( this.lookUpUIElementById.correctiveActionDescription.isRequired && this.isZeroNullOrEmpty( this.caData.calineCaCo[i].correctMtsn ) ) {
                let message = this.vari[0].ENTER_VALID_VARIABLE;
                message = message.replace( "%1%", this.vari[0][this.lookUpUIElementById.correctiveActionDescription.displayLabelID] );
                this.addWarningMessageToList(message);
            }
            if ( this.lookUpUIElementById.preventiveActionDescription.isRequired && this.isZeroNullOrEmpty( this.caData.calineCaCo[i].preventMtsn ) ) {
                let message = this.vari[0].ENTER_VALID_VARIABLE;
                message = message.replace( "%1%", this.vari[0][this.lookUpUIElementById.preventiveActionDescription.displayLabelID] );
                this.addWarningMessageToList(message);
            }
            this.validData = true;
            /* Custom Element validation starts */
            //Include all view except adminDrawerView
            this.generalView.forEach(function (element) {
                self.isCustomElementValid(element, self.caData.calineCaCo[i].caLetter);
            });
            this.subTierSupplierView.forEach(function (element) {
                self.isCustomElementValid(element, self.caData.calineCaCo[i].caLetter);
            });
            this.causeDescriptionView.forEach(function (element) {
                self.isCustomElementValid(element, self.caData.calineCaCo[i].caLetter);
            });
            this.correctiveActionDescView.forEach(function (element) {
                self.isCustomElementValid(element, self.caData.calineCaCo[i].caLetter);
            });
            this.preventiveActionDescView.forEach(function (element) {
                self.isCustomElementValid(element, self.caData.calineCaCo[i].caLetter);
            });
            this.rootCauseView.forEach(function (element) {
                self.isCustomElementValid(element, self.caData.calineCaCo[i].caLetter);
            });
            this.humanFactorView.forEach(function (element) {
                self.isCustomElementValid(element, self.caData.calineCaCo[i].caLetter);
            });
            this.firstPassYieldView.forEach(function (element) {
                self.isCustomElementValid(element, self.caData.calineCaCo[i].caLetter);
            });
            this.permanentView.forEach(function (element) {
                self.isCustomElementValid(element, self.caData.calineCaCo[i].caLetter);
            });
            this.popupView.forEach(function (element) {
                self.isCustomElementValid(element, self.caData.calineCaCo[i].caLetter);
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
            this.displayErrorMessage(this.warningMessage);
            self.cascope.$apply(function () {
                self.warningMessage = self.warningMessage + "";
            });
            return false;
        }

        // now create warning message list for "M" (warning message) types that can be skipped by user
        if ( !this.userAcceptedAllWarnings ) {
            for ( let i = 0; i < this.caData.calineCaCo.length; i++ ) {
                if ( this.caType.mustEnterCauseDesc == "M" && this.isZeroNullOrEmpty( this.caData.calineCaCo[i].causeMtsn ) ) {
                    this.savedDataWarningMsgs.push( "causeDescription" );
                }
                if ( this.caType.mustEnterCaDesc == "M" && this.isZeroNullOrEmpty( this.caData.calineCaCo[i].correctMtsn ) ) {
                    this.savedDataWarningMsgs.push( "correctiveActionDescription" );
                }
                if ( this.caType.mustEnterPaDesc == "M" && this.isZeroNullOrEmpty( this.caData.calineCaCo[i].preventMtsn ) ) {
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
            this.timeout(() => {
                this.warningMessage = this.vari[0].YES_NO_VARIABLE;
                this.warningMessage = this.warningMessage.replace( "%1%", this.vari[0][this.lookUpUIElementById[key].displayLabelID] );
                angular.element( '#warningMessYesNoCaCause' ).modal( 'show' );
            }, 0);
            return false;
        } else {
            this.userAcceptedAllWarnings = true;
            this.saveData();
            return true;
        }
    }

    processToWA (reassignTo) {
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
            "isInternalUser":             this.internalUser,
            "reassignTo":                 reassignTo,
        };
        this.processCa( params ).then( data => {
            let message = data.message;
            if ( message ) {
                if (message === "ASSIGN_LOGIN") {
                    this.parentScope.forceLoginIdOpen(data.loginIdList);
                } else if ( message.indexOf( "exception" ) >= 0 ) {
                    this.warningMessage = message;
                    angular.element( '#warningMessCaCause' ).modal( 'show' );
                } else {
                    this.warningMessage = this.vari[0][message];
                    angular.element( '#warningMessCaCause' ).modal( 'show' );
                }
            } else {
                if ( data.isCreateApprovalGroup ) {
                    this.findFormLoaded.reassign = true;
                    setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                        this.isCreateApprovalGroup = data.isCreateApprovalGroup;
                        let supplierRestObj = this.getRestrictSupplierParamInfoObj(this, this.caRecord.caSupplier, this.caRecord.siteCode, this.domain.supplierRestrictionObj.supplierRestricted, true, true);
                        openPersonApprovalGroupModal( this, "CA_APPROVALS", false, false, supplierRestObj);
                    }, 0);
                } else {
                    this.caData.caResults = data.caRecord;
                    this.domain.currentGridResults[this.domain.currentCaRecordIndex] = this.caData.caResults;
                    this.domain.setSelectedListRow(this.caData.caResults);
                    if (this.objectIsEmpty(this.userData.menuAccessMap.CAtsApprovals336) || this.userData.menuAccessMap.CAtsApprovals336 == 'N') {
                        this.$state.go( this.$state.current.name, {}, { "reload": this.$state.current.name } );
                    } else {
                        this.$state.go( 'app.correctiveaction.caapprovals', params );
                    }
                    //this.$state.go('app.correctiveaction.cacausecorrectiveaction', {}, {reload: 'app.correctiveaction.cacausecorrectiveaction'});
                    super.setHeaderInfo( this.caData.caResults, this.parentScope );
                }
            }
        } );
    }

    createCAApprovalGroup ( newWhoResp, approvalGroup ) {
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
                "caWhoResp":                  newWhoResp,
                "isInternalUser":             true,
                "groupId":                    approvalGroup ? approvalGroup : newWhoResp,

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
    loadUILayout() {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all([ loadCustomElementPromise ]).then(() => {
            let caType = this.caRecord ? this.caRecord.caType : (this.domain.getCaType() ? this.domain.getCaType().type : null);
            let caTypeRev = this.caRecord ? this.caRecord.typeRev : (this.domain.getCaType() ? this.domain.getCaType().typeRev : null);
            let caTypeBusinessUnit = this.domain.getCaType() ? this.domain.getCaType().businessUnit : null;
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     caType,
                "typeRev":      caTypeRev,
                "businessUnit": caTypeBusinessUnit
            };
            super.loadUILayout(params).then(result => {
                if (result && angular.isString(result.layoutObject)) {
                    let uiLayoutObj = angular.fromJson(result.layoutObject);
                    if (uiLayoutObj) {
                        $log.info("Loading custom layout from server");
                        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.generalView, uiLayoutObj.subTierSupplierView, uiLayoutObj.causeDescriptionView, uiLayoutObj.correctiveActionDescView, uiLayoutObj.preventiveActionDescView, uiLayoutObj.rootCauseView, uiLayoutObj.humanFactorView, uiLayoutObj.firstPassYieldView, uiLayoutObj.permanentView, uiLayoutObj.adminDrawerView, uiLayoutObj.popupView ]);
                        let allDefaultElements = super.createAndLoadLookUpMap([ this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.preventiveActionDescView, this.rootCauseView, this.humanFactorView, this.firstPassYieldView, this.permanentView, this.adminDrawerView, this.popupView ]);
                        if (uiLayoutObj.adminDrawerView) {
                            this.adminDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.generalView) {
                            this.generalView = this.mergeUiLayout(uiLayoutObj.generalView, this.generalView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.subTierSupplierView) {
                            this.subTierSupplierView = this.mergeUiLayout(uiLayoutObj.subTierSupplierView, this.subTierSupplierView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.causeDescriptionView) {
                            this.causeDescriptionView = this.mergeUiLayout(uiLayoutObj.causeDescriptionView, this.causeDescriptionView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.correctiveActionDescView) {
                            this.correctiveActionDescView = this.mergeUiLayout(uiLayoutObj.correctiveActionDescView, this.correctiveActionDescView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.preventiveActionDescView) {
                            this.preventiveActionDescView = this.mergeUiLayout(uiLayoutObj.preventiveActionDescView, this.preventiveActionDescView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.rootCauseView) {
                            this.rootCauseView = this.mergeUiLayout(uiLayoutObj.rootCauseView, this.rootCauseView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.humanFactorView) {
                            this.humanFactorView = this.mergeUiLayout(uiLayoutObj.humanFactorView, this.humanFactorView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.firstPassYieldView) {
                            this.firstPassYieldView = this.mergeUiLayout(uiLayoutObj.firstPassYieldView, this.firstPassYieldView, allSavedElements, allDefaultElements);
                        }
                        if (uiLayoutObj.permanentView) {
                            this.permanentView = this.mergeUiLayout(uiLayoutObj.permanentView, this.permanentView, allSavedElements, allDefaultElements);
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
                this.assingViewDataSources(this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.preventiveActionDescView, this.rootCauseView, this.humanFactorView, this.firstPassYieldView, this.permanentView, this.adminDrawerView, this.popupView);
                let combinedArrayOfAllSection = [ this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.preventiveActionDescView, this.rootCauseView, this.humanFactorView, this.firstPassYieldView, this.permanentView, this.adminDrawerView, this.popupView ];
                this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
                if (this.isFromCaUIConfig) {
                    // this.setScreenViewOnly();
                    this.setIsStatusViewOnly(true);
                    this.uiConfigSetup(); //Only for CaType maintenance
                } else if (this.caRecord) {
                    if (!this.caRecord.caStatus.match(/^(WCA)$/)) {
                        this.setScreenViewOnly();
                    }
                    // rjw: following NC pattern as we will be layering in other things like edit without reversing soon
                    let userCanEdit = (this.domain.userHasEditAccess && this.caRecord && this.caRecord.caStatus && !this.caData.recordAlreadyLocked && this.domain.relatedCaTypeAllowsEdit);
                    let canEditWithoutReverse = this.caRecord.caStatus != 'VD' && ((this.caRecord.caStatus != 'CLS' && this.domain.getCaPwadmin().alwEditWoRev  == 'T') ||
                                                (this.caRecord.caStatus == 'CLS' && this.domain.getCaPwadmin().alwEditWoRevCls  == 'T'));
                    this.canEditThisStatus = userCanEdit && (this.caRecord.caStatus == "WCA" || canEditWithoutReverse);
                    this.canEditWithoutReverse = canEditWithoutReverse;
                    this.setIsStatusViewOnly(!this.canEditThisStatus);
                    if (!userCanEdit || !this.canEditThisStatus) {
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
                this.enableDisableFields();
                if (this.isViewOnlyUIConfig()) {
                    this.disableValidationIcons(this.adminDrawerView);
                    this.disableValidationIcons(this.generalView);
                    this.disableValidationIcons(this.subTierSupplierView);
                    this.disableValidationIcons(this.firstPassYieldView);
                    this.disableValidationIcons(this.causeDescriptionView);
                    this.disableValidationIcons(this.correctiveActionDescView);
                    this.disableValidationIcons(this.preventiveActionDescView);
                    this.disableValidationIcons(this.rootCauseView);
                    this.disableValidationIcons(this.humanFactorView);
                    this.disableValidationIcons(this.permanentView);
                    this.disableValidationIcons(this.popupView);
                }
                if (this.caRecord && this.caRecord.casn > 0) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(this.caRecord.casn).then( data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.warningMessage = this.getVariMessage(data.message);
                                angular.element('#warningMessCaCause').modal('show');
                            } else if ( data.isLocked && this.domain.lockedByOther) {
                                this.setScreenViewOnly(true);
                                if (data.lockedBy != this.userData.loginId) {
                                    this.warningMessage = this.generateRecordLockInfoMessage(data);
                                    angular.element('#warningMessCaCause').modal('show');
                                }
                            } else {
                                if (this.notificationService) {
                                    this.notificationService.subscribe("CA" + this.caRecord.casn + this.userData.businessUnit, this);
                                }
                            }
                        }
                    });
                }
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
        if (self.userData.isWebAdmin && self.caTypeDomain && !self.caTypeDomain.isScreenReadOnly) {
            self.updateCustomElementsValidations(self);
            self.caType.lockHumanFactorCategory = self.lookUpUIElementById.humanFactorCategory.isLocked ? "T" : "F";
            self.caType.validateHumanFactorCategory = self.lookUpUIElementById.humanFactorCategory.validationType;
            self.caType.forceCostOfQuality = self.lookUpUIElementById.costOfQuality.forceRequired ? "T" : "F";
            self.caType.caTypeExt.forceActionDueDate = self.lookUpUIElementById.actionDueDate.forceRequired ? "T" : "F";
            self.caTypeDomain.recordEdited = true;
            self.caTypeDomain.saveDataDisable = false;
        }
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.preventiveActionDescView, this.rootCauseView, this.humanFactorView, this.firstPassYieldView, this.permanentView, this.adminDrawerView, this.popupView ];
        super.activateTypeCodeSetup(combinedArrayOfAllSection);
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the caType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.preventiveActionDescView, this.rootCauseView, this.humanFactorView, this.firstPassYieldView, this.permanentView, this.adminDrawerView, this.popupView ];
        super.assignTypeCodeChangeEvent(combinedArrayOfAllSection, this.updateCaType);
    }

    /** Save UI layout configuration into the database */
    saveConfiguration () {
        // this.saveCaType().then(success => {
        //     if (success) {
        this.domain.setCaType(this.caTypeDomain.currentSelectedRecord);
        this.caType = this.domain.getCaType();
        this.updateRecordsToElementsRelation();
        let adminDrawerView = this.getViewWithoutDataSources(this.adminDrawerView);
        let generalView = this.getViewWithoutDataSources(this.generalView);
        let subTierSupplierView = this.getViewWithoutDataSources(this.subTierSupplierView);
        let causeDescriptionView = this.getViewWithoutDataSources(this.causeDescriptionView);
        let correctiveActionDescView = this.getViewWithoutDataSources(this.correctiveActionDescView);
        let preventiveActionDescView = this.getViewWithoutDataSources(this.preventiveActionDescView);
        let rootCauseView = this.getViewWithoutDataSources(this.rootCauseView);
        let humanFactorView = this.getViewWithoutDataSources(this.humanFactorView);
        let firstPassYieldView = this.getViewWithoutDataSources(this.firstPassYieldView);
        let permanentView = this.getViewWithoutDataSources(this.permanentView);
        let popupView = this.getViewWithoutDataSources(this.popupView);

        let uiLayout = { "adminDrawerView": adminDrawerView, "generalView": generalView, "subTierSupplierView": subTierSupplierView, "causeDescriptionView": causeDescriptionView, "correctiveActionDescView": correctiveActionDescView, "preventiveActionDescView": preventiveActionDescView, "rootCauseView": rootCauseView, "humanFactorView": humanFactorView, "firstPassYieldView": firstPassYieldView, "permanentView": permanentView, "popupView": popupView };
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
                angular.element('#warningMessCaCause').modal('show');
            }
        });
        //     }
        // });
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate () {
        this.caLineItem.actionDueDate = this.caLineItem.actionDueDate ? this.frmtDateToDate( this.caLineItem.actionDueDate ) : null;
        this.caLineItem.firstPassApprovalDate = this.caLineItem.firstPassApprovalDate ? this.frmtDateToDate( this.caLineItem.firstPassApprovalDate ) : null;
    }

    openTaskPlanning () {
        let params = {
            "currentLetter":  this.caLineItem.caLetter,
            "fromState":      this.$state.current.name,
            "screenReadOnly": !this.domain.userHasEditAccess || !this.domain.relatedCaTypeAllowsEdit || this.domain.lockedByOther
        };

        if (this.isEditingRecord()) {
            this.saveData().then(() => {
                this.$state.go('app.correctiveaction.cataskplan', params);
            });
        } else {
            this.$state.go('app.correctiveaction.cataskplan', params);
        }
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
                    angular.element( '#warningMessCaCause' ).modal( 'show' );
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

    showStandardText () {
        this.standardTextGridConfig = this.geStandardTextGridConfig();

        this.standardTextGridData = [];
        let params1 = {
            "standardText": {
                "appliesToCaCause": 'T',
                "businessUnit":     this.userData.businessUnit,
                "RStatus":          'A'
            },
            "businessUnit": this.userData.businessUnit,
            "rStatus":      'A'
        };
        if (this.domain.caData && this.domain.caData.caTypes && this.domain.caData.caTypes.useCaToStdText === 'T') {
            params1.module = 'CA';
            params1.type = this.domain.caData.caTypes.type;
        }
        this.caCauseCorrectiveActionService.getStandardTextList(params1).then(data1 => {
            if ( data1.message ) {
                this.$state.go( 'error', { "data": data1.message } );
            } else {
                for (let standardText of data1.standardTextList) {
                    if (standardText.appliesToCaCause == 'T') {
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
            this.caCauseCorrectiveActionService.getMemoText( standardTextMemoReqDto )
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
        let currentText = angular.copy(this.caLineItem.causeDescription || "");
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

        switch (appendOrReplace) {
            case "A":
                this.caLineItem.causeDescription = ( this.caLineItem.causeDescription  || '' ) + '\n' + ( this.standardTextModalValue || '' );
                break;
            case "R":
                this.caLineItem.causeDescription =  ( this.standardTextModalValue || '' );
                break;
            default:
                break;
        }
        this.updateCauseDescription();
    }

    contWithoutSave() {
        this.continueWithoutSaving = true;
        angular.element('#warnOnUnSavedData').modal('hide');
        if (this.goingToStateWithoutSaving) {
            cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                this.$state.go(this.goingToStateWithoutSaving, {});
                this.domain.setIsCaCreating( false );
                this.domain.setIsCaUpdating( false );
                if (this.caRecord) {
                    this.caLineItem = this.caData.calineCaCo[this.scope.currentNumber] = jQuery.extend( true, {}, this.caLineItemOrig );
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
                if ( this.causeAttachSettings.viewingDoc || this.correctiveActionAttachSettings.viewingDoc || this.preventiveActionAttachSettings.viewingDoc ) {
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

    openZoomMemoForm ( element ) {
        if (this.caRecord) {
            $log.info( 'this.openZoomMemoForm' );
            this.zoomElement = element;
            angular.element( "#zoomMemo" ).modal( "show" );
            openZoomMemoForm( this );
        }
    }

    displayErrorMessage ( message ) {
        this.warningMessage = message;
        angular.element( '#warningMessCaCause' ).modal( 'show' );
    }

    showCAPopUp() {
        if (this.caData.caTypes.typeCaPopup != null && this.caData.caTypes.typeCaPopup > 0) {
            if (this.caData.caTypes.typeCaPopup == 81) {
                this.ca6mPopUpLoaded = true;
                setTimeout(() => {
                    angular.element('#ca6mPopUpForm').modal('show');
                    openCa6mPopUp(this, false);
                }, 0);
            }
            if (this.caData.caTypes.typeCaPopup == 78) {
                let params = {
                    "casn":         this.caLineItem.casn,
                    "caLetter":     this.caLineItem.caLetter,
                    "businessUnit": this.caLineItem.businessUnit
                };
                this.dataService.getCaSupplierRecoveryDocumentTypes(params).then(data => {
                    if (data.data.message) {
                        this.showWarningMessage(data.data.message);
                    } else {
                        this.caSupplierRecoveryPopupCodes = data.data.documentTypeList;
                        this.caSupplierRecoveryPopUpLoaded = true;
                        setTimeout(() => {
                            angular.element('#caSupplierRecoveryPopUpForm').modal('show');
                            openCaSupplierRecoveryPopUp(this, false);
                        }, 0);
                    }
                });
            }
        }
    }

    shouldDisableRootCauseTextButton() {
        //root cause text button should not be editable when caStatus is passed WCA state
        return !this.caRecord || !(this.caRecord.caStatus == 'NEW' || this.caRecord.caStatus == 'WCA');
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

    deleteAllTaskPlanData() {
        let request = {
            "businessUnit": this.userData.businessUnit,
            "casn":         this.caRecord.casn,
            "loginId":      this.userData.loginId,
            "escNotifyWfl": this.caData.caTypes.escNotifyWfl,
            "caTaskPlans":  [],
            "letters":      this.caData.caTypes.consolidateTaskPlan === 'T' ? null : ( this.caLineItem.caLetter ? [ this.caLineItem.caLetter ] : null )
        };

        return this.caCauseCorrectiveActionService.saveTaskPlans(request)
            .then(data => {
                $log.info('Received: ', data);
                let message = data.message;
                if (message) {
                    this.warningMessage = message;
                    angular.element('#warningMessCaCause').modal('show');
                }
            });
    }
}

export default caCauseCorrectiveActionController;
