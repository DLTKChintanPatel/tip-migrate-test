// LINT_TAG 7C612F4E2251E7659BD684A65D192CFBCD4A62340992834E461CC4FD2156F3B8
'use strict';
import $log from 'hlog';
import ComplaintHandlingController from '../complaintHandling.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, updateGridColumns } from '../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { openStandardTextFindForm } from '../../common/standardTextFindForm/standardTextFindForm.controller';
import { openDefectCodeFindForm } from '../../common/defectCodeFindForm/defectCodeFindForm.controller';
import { openCorrectiveActionFindForm } from "../../common/correctiveActionFindForm/correctiveActionFindForm.controller";
import lodash from 'lodash';

class ChEvaluationController extends ComplaintHandlingController {
    constructor ( chEvaluationService, dataService, $state, complainthandlingdomain, $stateParams, $q, $scope, $compile, $location, $timeout, chTypeDomain, messageDialogBoxService, notificationService ) {
        super( 'chEvaluation', dataService, complainthandlingdomain, chEvaluationService, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService, notificationService );
        this.stateName = $state.current.name;
        this.$stateParams = $stateParams;
        this.domain = complainthandlingdomain;
        this.chScope = $scope;
        this.$compile = $compile;
        this.chEvaluationService = chEvaluationService;
        if ( this.domain.getSiStateData() ) {
            this.siState = this.domain.getSiStateData();
        } else {
            this.siState = this.$state.previousState.name;
        }

        this.lookUp = {};
        this.standardDispoGridContainer = 'standardDispoGridContainer';
        this.serialAssignGridContainer = 'serialAssignGridContainer';
        this.traceGridContainer = 'traceGridContainer';
        this.letterListGridContainer = 'letterListGridContainer';
        this.assignGridContainer = 'assignGridContainer';
        this.loginIdContainer = 'loginIdContainer';
        this.parentScope = $scope.$parent.$parent.vm;
        this.serialAssignGridData = [];
        this.location = $location;
        this.scope = {};
        this.chEvaluation = {};
        this.scope.currentNumber = -1;
        this.scope.letterHighest = '';
        this.taskPlanEnable = true;
        this.taskPlanHide = false;
        this.processClick = false;
        this.domain.sName = this.lastDotName(this.$state.current.name);
        // this.isProcessVisible = true;
        this.isFromChUIConfig = false;
        if ( this.$state.current.name.includes('chtypeuiconfig') ) {
            this.isFromChUIConfig = true;
            this.domain.clear();
            this.domain.setIsStateFromChUIConfig(true);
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
        }
        this.creatingCH = false;
        this.caChanged = new Set();
        this.oldCaValues = new Map();
        this.userClickedOkayForChDescWarning = [];
        this.userClickedOkayForEventProblemWarning = [];
        this.domain.defaultContacts = [];
        this.assignGridData = [];
        this.internalUser = this.userData.restrictSupplier ? false : true;
        this.textLoadedSet = new Set();
        this.investTextLoadedSet = new Set();
        this.hasDependency = true;
        this.initAttachmentBars();
        if ( this.siState == "app.sourceinspection.sourcenccriteriaselect" || this.siState == "app.shopfloorexecution.sfetestinspect.sfetestinspectchcreate" ) {
            this.domain.setChData( this.dataService.getChData() );
            this.domain.setSiStateData( this.siState );
            this.domain.setSelectedListRow( this.dataService.getChData().chRecord );
            this.domain.selectedListRow.isChViewOnly = false;
        } else if ( this.$state.previousState.name == "app.shopfloorexecution.sfeipinspect.sfeipinspectresult" ) {
            this.domain.setChData( this.$stateParams.chData );
            this.domain.setSelectedListRow( this.domain.getChData().chRecord );
            this.domain.selectedListRow.isChViewOnly = false;
        }

        this.setIsStatusViewOnly( false );
        this.loadData( this );
        this.canEditWithoutReverse = false;
        this.canEditThisStatus = false;
        this.domain.isChUpdating = false;
        $scope.$on( 'tip:logout', () => {
            $log.info( "chEvaluation tip:logout" );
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
        $scope.$on( 'CH_RECORD_CHANGED', () => {
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
            // Activate not needed, state.go reloads the page & data already
            // this.activate();
        } );

        $scope.$on( 'RECORD_CHANGED', function () {
            //Called from UI config tab of CH Type Setup
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
        } );

        $scope.$on( 'CH_MODIFY_KEY_DATA_UPDATED', () => {
            this.getAllocatedBasedOnLetterForEvaluation();
        } );

        $scope.$on('SAVE_CONFIGURATION', function () {
            self.saveConfiguration();
        });

        $scope.$on( 'CH_RECORD_SAVE', () => {
            this.saveCustomElementsData(this.chEvaluation.chLetter);
            // this.validateChEvaluationData().then( () => {   //Uncommented in current commit
            this.saveData();
            // }, () => {
            // } );
        } );

        $scope.$on( 'CH_RECORD_PROCESS', () => {
            this.process();
        } );

        this.chStdDisElement = {
            "id":         "tancstddis",
            "isReadOnly": true,
            "dataSource": this,
            "bindValue":  "standardDispoModalValue"
        };

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("CHEvaluationParentId", displayAdminPane);

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
            self.serialAssignGridConfig = self.getSerialAssignGridConfig();
        });
        if ( self.vari ) {
            self.serialAssignGridConfig = self.getSerialAssignGridConfig();
        }

        $scope.$on( 'CREATE_LINKED_CA', function () {
            //Called from UI config tab of CH Type Setup
            self.createCa(self.scope.currentNumber);
        } );

        $scope.$on( 'CREATE_LINKED_NC', function () {
            //Called from UI config tab of CH Type Setup
            self.createNc(self.scope.currentNumber);
        } );

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.domain.isChUpdating) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element( '#warningMessChDiscrep' ).modal( 'show' );
            }
        });

        $scope.$on('UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "chTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }

        updateGridColumns(this.serialAssignGridContainer, this.chEvaluationService.getSerialAssignGridColumns(this.vari[0]), this.timeout);
    }

    loadData ( self ) {
        // No need to check where it came from, chList always loads current record
        self.dataLoading = true;
        this.chData = this.domain.getChData();
        this.chRecord = this.chData.chRecord;
        this.chType = this.chData.chTypeObject ? this.chData.chTypeObject : this.domain.getChType();
        this.chPwAdmin = this.domain.getPwadmin();
        this.oldCaValues.clear();
        if (this.chData && this.chData.chEvaluation) {
            for ( let i = 0; i < this.chData.chEvaluation.length; i++ ) {
                // this.oldCaValues.set( i, this.chData.chEvaluation[i].canumber );
                this.chData.chEvaluation[i].isTextRevised = 'F';
                this.chData.chEvaluation[i].isAttachmentRevised = 'F';
            }
        }

        if ( this.userData.restrictSupplier ) {
            this.getDefaultContacts();
        }
        if ( ( self.chRecord && self.chRecord.chsn ) || self.domain.getIsStateFromChUIConfig() == true ) {
            self.activate();
        }
        // else {
        //     if (this.domain.isChUpdating || this.domain.isChCreating) {
        //         self.warningMessage = self.vari[0].SAVE_IDENTIFICATION_FIRST;
        //         angular.element( '#warningMessChDiscrep' ).modal( 'show' );
        //     }
        // }
        setTimeout( function () {
            self.dataLoading = false;
        }, 250 );
    }

    activate () {
        super.activate();
        this.initUISortingOptions();
        this.loadCHEvaluationData();
    }

    clickOkWarnModal () {
        angular.element( '#warningMessChDiscrep' ).modal( 'hide' );
        if ( this.warningMessage == this.vari[0].SAVE_IDENTIFICATION_FIRST ) {
            // this.$state.go('app.complainthandling.chidentification');
            // super.navigateToPage( 'chidentification' );
        } else {
            this.doFocus();
        }
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions () {
        let self = this;
        this.sortableOptionsCHDrawer = {
            "connectWith": '#CHEvaluationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        () => {
                self.chTypeDomain.recordEdited = true;
            },
        };
        this.sortableOptionsGeneralView = {
            "connectWith": '#CHEvaluationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.chTypeDomain.recordEdited = true;
            },
            "update": () => {
                if ( this.receiving ) {
                    this.generalView.map( function ( i ) {
                        if ( i.validationType == 'D' ) {
                            i.validationType = 'O';
                            self.updateChType( self );
                        }
                        return i.id;
                    } );
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsStandardView = {
            "connectWith": '#CHEvaluationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.chTypeDomain.recordEdited = true;
            },
            "update": () => {
                if ( this.receiving ) {
                    this.standardView.map( function ( i ) {
                        if ( i.validationType == 'D' ) {
                            i.validationType = 'O';
                            self.updateChType( self );
                        }
                        return i.id;
                    } );
                    this.receiving = false;
                }
            }
        };
        this.sortableOptionsCommentView = {
            "connectWith": '#CHEvaluationParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.chTypeDomain.recordEdited = true;
            },
            "update": () => {
                if ( this.receiving ) {
                    this.commentView.map( function ( i ) {
                        if ( i.validationType == 'D' ) {
                            i.validationType = 'O';
                            self.updateChType( self );
                        }
                        return i.id;
                    } );
                    this.receiving = false;
                }
            }
        };
        if ( !this.userData.isWebAdmin || !this.isFromChUIConfig || this.userData.menuAccessMap.CHfrmChType506.accessType != 'E' || (this.chTypeDomain && this.chTypeDomain.isScreenReadOnly)) {
            this.sortableOptionsCHDrawer = {
                "disabled": true
            };
            this.sortableOptionsGeneralView = {
                "disabled": true
            };
            this.sortableOptionsStandardView = {
                "disabled": true
            };
            this.sortableOptionsCommentView = {
                "disabled": true
            };
        }
    }

    limitByCHQty() {
        if (this.isFromChUIConfig) {
            return;
        }
        let limit = this.chRecord.chQtyCh;
        if ( this.chEvaluation.lineQty > limit) {
            this.chEvaluation.lineQty = limit;
        }
        if ( isNaN(this.chEvaluation.lineQty) || this.chEvaluation.lineQty < 0 ) {
            this.chEvaluation.lineQty = null;
        }
    }

    initAttachmentBars () {
        this.commentAttachSettings = {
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

        this.setupAttachBars( this.commentAttachSettings );
    }

    assignViewDataSources ( generalView, standardView, commentView, CHDrawerView ) {
        this.assignUILayoutDataSources( generalView );
        this.assignUILayoutDataSources( standardView );
        this.assignUILayoutDataSources( commentView );
        this.assignUILayoutDataSources( CHDrawerView );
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

    drilldownRevisedBy () {
        if (this.isFromChUIConfig) {
            return;
        }
        this.domain.findFormLoaded.tipinfodrilldownform = true;
        this.timeout(() => {
            this.viewInfoDrilldown( this.chEvaluation.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
        }, 0);
    }

    openCaNumberFindForm() {
        openCorrectiveActionFindForm(this, 'CA', null);
    }

    correctiveActionFindFormGridClickOK ( row ) {
        if ( row && row.casn && this.chEvaluation.casn != row.casn) {
            this.chEvaluation.casn = row.casn;
            this.dataModified();
        }
    }

    defaultUiFields () {
        this.CHDrawerView = [

        ];
        this.generalView = [
            {
                "id":             "chLetter",
                "elementType":    "input",
                "displayLabelID": "LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "chEvaluation",
                "bindValue":      "chLetter",
                "helpdoc_key":    "LETTER"
            },
            {
                "id":             "letterHighest",
                "elementType":    "input",
                "displayLabelID": "HIGHEST_LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "scope",
                "bindValue":      "letterHighest",
                "helpdoc_key":    "HIGHEST_LETTER"
            },
            {
                "id":                      "lineQty",
                "elementType":             "number",
                "displayLabelID":          "QUANTITY",
                "isVisible":               true,
                "isReadOnly":              true,
                "dataSourceName":          "chEvaluation",
                "bindValue":               "lineQty",
                "drawRedBorder":           false,
                "numMinValue":             0,
                "ngBlurEventName":         "limitByCHQty",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "QUANTITY"
            }
        ];

        this.standardView = [
            {
                "id":                      "complaintValid",
                "elementType":             "checkbox",
                "displayLabelID":          "COMPLAINT_VERIFIED",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chEvaluation",
                "bindValue":               "complaintValid",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COMPLAINT_VERIFIED"
            },
            {
                "id":                      "dateActualReturn",
                "elementType":             "date",
                "displayLabelID":          "DATE_OF_ACTUAL_RETURN",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chEvaluation",
                "bindValue":               "dateActualReturn",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DATE_ACTUAL_RETURN"
            },
            {
                "id":                      "complaintCode",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "COMPLAINT_CODE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "chEvaluation",
                "dropdownselection":       "complaintCodeList",
                "bindValue":               "complaintCode",
                "codePropertyName":        "complaintCode",
                "descriptionPropertyName": "complaintDesc",
                "ngChangeEventName":       "dataModified",
                "drawRedBorder":           false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     true,
                "isNullIconVisible":       true,
                "isValidationIconVisible": true,
                "helpdoc_key":             "COMPLAINT_CODE"
            },
            {
                "id":                      "costWorkType",
                "elementType":             "codeWithDescription",
                "displayLabelID":          "COST_WORK_TYPE",
                "isVisible":               true,
                "isReadOnly":              false,
                "dataSourceName":          "chEvaluation",
                "dropdownselection":       "costWorkTypeList",
                "bindValue":               "costWorkType",
                "codePropertyName":        "costWorkType",
                "descriptionPropertyName": "costWorkTypeDesc",
                "ngChangeEventName":       "dataModified",
                "drawRedBorder":           false,
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "COST_WORK_TYPE"
            },
            {
                "id":                      "returnAuthNumber",
                "elementType":             "input",
                "displayLabelID":          "RMA_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chEvaluation",
                "bindValue":               "returnAuthNumber",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "RMA_NUMBER"
            },
            {
                "id":                      "rplSalesOrderNumber",
                "elementType":             "input",
                "displayLabelID":          "REPLACEMENT_SALES_ORDER_NUMBER",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chEvaluation",
                "bindValue":               "rplSalesOrderNumber",
                "ngChangeEventName":       "dataModified",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "REPLACEMENT_SALES_ORDER_NUMBER"
            },
            {
                "id":                      "defectCode",
                "elementType":             "searchableinput",
                "displayLabelID":          "DEFECT_CODE",
                "isVisible":               true,
                "drawRedBorder":           false,
                "isReadOnly":              false,
                "dataSourceName":          "chEvaluation",
                "bindValue":               "defectCode",
                "ngChangeEventName":       "dataModified",
                "ngClickEventName":        "openDefectFindFindForm",
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   true,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "helpdoc_key":             "DEFECT_CODE"
            },
            {
                "id":                    "casn",
                "elementType":           "searchableinput",
                "displayLabelID":        "CANUMBER",
                "isVisible":             true,
                "isReadOnly":            true,
                "dataSourceName":        "chEvaluation",
                "bindValue":             "casn",
                "ngChangeEventName":     "dataModified",
                "externalLinkEventName": "navigateToCorrectiveAction",
                "ngClickEventName":      "openCaNumberFindForm",
                "helpdoc_key":           "CA_NUMBER"
            },
            {
                "id":             "caStatus",
                "elementType":    "input",
                "displayLabelID": "CA_STATUS",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "chEvaluation",
                "bindValue":      "caStatus",
                "helpdoc_key":    "CA_STATUS"
            },
            {
                "id":                    "ncsn",
                "elementType":           "input",
                "displayLabelID":        "NCNUMBER",
                "isVisible":             true,
                "isReadOnly":            true,
                "dataSourceName":        "chEvaluation",
                "bindValue":             "ncsn",
                "externalLinkEventName": "navigateToNonconformance",
                "helpdoc_key":           "NC_NUMBER"
            },
            {
                "id":             "ncStatus",
                "elementType":    "input",
                "displayLabelID": "NC_STATUS",
                "isVisible":      true,
                "isReadOnly":     true,
                "dataSourceName": "chEvaluation",
                "bindValue":      "ncStatus",
                "helpdoc_key":    "NC_STATUS"
            }
        ];

        this.commentView = [
            {
                "id":                      "commentsText",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "width":                   'col-xs-12 col-sm-12 col-md-12 col-md-12',
                "dataSourceName":          "chEvaluation",
                "bindValue":               "commentsText",
                "attachmentSettingsName":  "commentAttachSettings",
                "attachmentSaveEventName": "saveCommentAttachments",
                "ngChangeEventName":       "updateCommentsText",
                "zoomMemoEventName":       "openZoomMemoForm",
                "drawRedBorder":           false,
                "helpdoc_key":             "CLOSURE_COMMENTS"
            },
        ];

        if ( !this.userData.isWebAdmin || !this.isFromChUIConfig || this.userData.menuAccessMap.CHfrmChType506.accessType != 'E' || (this.chTypeDomain && this.chTypeDomain.isScreenReadOnly)) {
            this.disableValidationIcons(this.generalView);
            this.disableValidationIcons(this.standardView);
            this.disableValidationIcons(this.commentView);
        }

        if (this.isFromChUIConfig && this.chTypeDomain) {
            [ ...this.generalView,
                ...this.standardView,
                ...this.commentView
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "chTypeDomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    loadCHEvaluationData () {
        this.bindDataToScreen();
    }

    /** bindDataToScreen binds the CADiscrepancy information to the UI: Fields, grids and the CADiscrepancy Objective attachment bar. */
    bindDataToScreen () {
        if ( this.isFromChUIConfig == false ) {
            // this.chEvaluationData = this.domain.getChData();
            if ( this.chRecord.chSerials == 'T' || this.chRecord.chLotControlled == 'T' ) {
                this.loadSerialAssignGridWithData();
            }
            this.chEvaluation = this.getChEvaluation( 0 );
            // this.checkModifyChEvaluation();    //TODO - Rework
            // this.formatDate();
            if ( !this.objectIsEmpty( this.chEvaluation ) ) {
                this.scope.currentNumber = 0;
                this.scope.letterHighest = this.getHighestChEvaluation().chLetter;
                this.chEvaluationOrig = jQuery.extend( true, {}, this.chEvaluation );
                this.getAllocatedBasedOnLetterForEvaluation();
            } else {
                //Create one if no letter exist
                this.scope.currentNumber = -1;
                this.creatingCH = true;
            }
        }
        this.formatDate();
        this.loadUILayout();
    }

    populateCodes () {
        if ( !super.objectIsEmpty( this.chEvaluation ) ) {
            this.chEvaluation.complaintCodeList = this.chData.complaintCodes;
            this.chEvaluation.costWorkTypeList = this.chData.chCostWorkType;
            if (this.chEvaluation.complaintCodeList) {
                this.chEvaluation.complaintCodeList.sort((a, b) => (a.complaintCode > b.complaintCode) ? 1 : -1);
            }
            if (this.chEvaluation.costWorkTypeList) {
                this.chEvaluation.costWorkTypeList.sort((a, b) => (a.costWorkType > b.costWorkType) ? 1 : -1);
            }
            let emptyWorkType = {
                "costWorkType":     "",
                "costWorkTypeDesc": " "
            };
            this.chEvaluation.costWorkTypeList.splice(0, 0, emptyWorkType);
        }
    }

    setElementState(element, readOnlyValue, validateValue, forceRequired, editWoRevValue) {
        // this.lookUpUIElementById[element].isReadOnly = (readOnlyValue == 'T' || this.getIsStatusViewOnly())? true : false;
        if (readOnlyValue == 'T' || this.getIsStatusViewOnly()) {
            this.lookUpUIElementById[element].isReadOnly = true;
        } else {
            this.lookUpUIElementById[element].isReadOnly = !(this.canEditThisStatus || (editWoRevValue && editWoRevValue == 'T' && this.canEditWithoutReverse));
        }
        this.lookUpUIElementById[element].isVisible = validateValue == 'D' ? false : true;
        this.lookUpUIElementById[element].isLocked = readOnlyValue == 'T' ? true : false;
        this.lookUpUIElementById[element].forceRequired = forceRequired == 'T' ? true : false;
        this.lookUpUIElementById[element].isRequired = (readOnlyValue != 'T') && (validateValue == 'V' || (validateValue != 'D' && forceRequired == 'T')) ? true : false;
        this.lookUpUIElementById[element].validationType = validateValue;
        this.lookUpUIElementById[element].isViewOnlyUser = this.domain.userHasViewAccessForChType;
        //If field is disabled then move that field to side drawer instead of hiding it completely
        if ( validateValue == 'D' ) {
            let alreadyHidden = false;
            for (let i = 0; i < this.CHDrawerView.length; i++) {
                let hiddenElement = this.CHDrawerView[i];
                if (hiddenElement.id === element) {
                    //Field is already in side drawer, then don't do anything
                    alreadyHidden = true;
                    this.lookUpUIElementById[element].isVisible = true;
                }
            }
            if ( !alreadyHidden ) {
                //Field is on screen, then move field to side drawer
                let elmentToMove = angular.copy(this.lookUpUIElementById[element]);
                delete this.lookUpUIElementById[element];
                elmentToMove.isVisible = true;
                this.generalView = this.generalView.filter(function(el) {
                    return el.id != element;
                });
                this.standardView = this.standardView.filter(function(el) {
                    return el.id != element;
                });
                this.commentView = this.commentView.filter(function(el) {
                    return el.id != element;
                });
                this.CHDrawerView.push(elmentToMove);
                this.lookUpUIElementById[elmentToMove.id] = elmentToMove;
            }
        }
    }

    enableDisableFields() {
        if (this.lookUpUIElementById) {
            this.setElementState("complaintCode", "F", this.chType.complaintValidate, "F");
            this.setElementState("costWorkType", "F", "O", this.chType.forceCostWorkType);
            this.setElementState("defectCode", "F", "O", this.chType.reqDefectCode);
            this.setElementState("returnAuthNumber", "F", "O", this.chType.reqRmaNumber);
            this.setElementState("casn", this.chType.chTypeExt.allowAssociationExistingCa == "T" ? "F" : "T", "O", "F");
            if ( this.chRecord ) {
                this.isChNonTraceable = this.chRecord.chSerials == 'F';
                let ncFieldsVisible = this.isChNonTraceable ? "O" : "D";
                this.setElementState("ncsn", "T", ncFieldsVisible, "F");
                this.setElementState("ncStatus", "T", ncFieldsVisible, "F");
            }
        } else {
            setTimeout(() => this.enableDisableFields());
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
        if (self.chTypeDomain && !self.chTypeDomain.isScreenReadOnly) {
            self.chType.complaintValidate = self.lookUpUIElementById.complaintCode.validationType;
            self.chType.forceCostWorkType = self.lookUpUIElementById.costWorkType.forceRequired ? "T" : "F";
            self.chType.reqDefectCode = self.lookUpUIElementById.defectCode.forceRequired ? "T" : "F";
            self.chType.reqRmaNumber = self.lookUpUIElementById.returnAuthNumber.forceRequired ? "T" : "F";
            self.chTypeDomain.recordEdited = true;
        }
    }

    /**Set typeCodeSetup to true for each element so that user can value validationType icons such as lock, validate, lookup... */
    activateTypeCodeSetup() {
        let combinedArrayOfAllSection = [ this.generalView, this.standardView, this.commentView, this.CHDrawerView ];
        super.activateTypeCodeSetup( combinedArrayOfAllSection );
    }

    /**Assign typeCodeChange event so the when user click on validation icons, we can update the chType in domain. Somehow two way binding doesn't work*/
    assignTypeCodeChangeEvent() {
        let combinedArrayOfAllSection = [ this.generalView, this.standardView, this.commentView, this.CHDrawerView ];
        super.assignTypeCodeChangeEvent( combinedArrayOfAllSection, this.updateChType );
    }

    isNullOrEmpty ( field ) {
        if ( field == '' || field == null || field == 0 ) {
            return true;
        }
        return false;
    }

    getDefaultContacts () {
        if ( this.chRecord && this.chRecord.chSupplier) {
            let params = {
                "supplier":     this.chRecord.chSupplier,
                "siteCode":     this.isNullOrEmpty( this.chRecord.siteCode ) ? this.userData.businessUnitObj.defaultSiteCode : this.chRecord.siteCode,
                "businessUnit": this.chRecord.businessUnit
            };
            this.dataService.getSupplierDefaultContacts( params ).then( data =>{
                if ( data.data.message ) {
                    this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP;
                    angular.element( '#warningMessChDiscrep' ).modal( 'show' );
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

    process () {
        this.processClick = true;
        this.saveCustomElementsData(this.chEvaluation.chLetter);
        this.validateChEvaluationData().then( () => {
            this.saveData().then( () => {
                this.validateQty().then( () => {
                    this.processToNextChStatus();
                }, () => {
                } );
            } );
        }, () => {
        } );
    }

    clickWarningYes () {
        if ( this.focusId == "commentsText" ) {
            this.userClickedOkayForChDescWarning.push( this.currentLineIndex );
            this.lookUpUIElementById.commentsText.drawRedBorder = false;
        }

        angular.element( '#warningMessYesNoChDiscrep' ).modal( 'hide' );
        this.focusId = '';
        this.validateChEvaluationDataWithoutMemos().then( () => {
            this.saveData().then( () => {
            } );
        }, () => {
        } );
    }

    clickWarningNo () {
        if ( this.focusId == "commentsText" ) {
            let index = this.userClickedOkayForChDescWarning.indexOf( this.currentLineIndex );
            if ( index > -1 ) {
                this.userClickedOkayForChDescWarning.splice( index, 1 );
            }
        }

        angular.element( '#warningMessYesNoChDiscrep' ).modal( 'hide' );
        this.doFocus();
    }

    clickWarningYesValidation() {
        // if (this.addingAssociatedWO) {
        //     this.deleteAssocWOClickYes();
        // } else {
        let index = this.savedDataWarningMsgs.indexOf(this.invalidField);
        if (index > -1) {
            this.savedDataWarningMsgs.splice(index, 1);
        }

        angular.element('#warningMessYesNoValidation').modal('hide');
        this.showNextWarningMessage();
        // }
    }

    clickWarningNoValidation() {
        angular.element('#warningMessYesNoValidation').modal('hide');
        this.doFocus();
    }

    doFocus () {
        if ( this.focusId ) { //set focus for validation.
            setTimeout( () => {
                $( '#' + this.focusId ).focus();
                this.focusId = "";
            }, 1 );
        }
    }

    isRequired ( element, value, message ) {
        $log.info( "isValidField" );
        if ( this.lookUpUIElementById[element].isRequired && this.isNullOrEmpty( value ) ) {
            this.lookUpUIElementById[element].drawRedBorder = true;
            this.warningMessage = message + ": " + this.chEvaluation.chLetter;
            this.focusId = element;
            angular.element( '#warningMessChDiscrep' ).modal( 'show' );
            this.checkViewUpdate();
            return true;
        } else {
            this.lookUpUIElementById[element].drawRedBorder = false;
            return false;
        }
    }

    isRequiredQty ( element, value, message ) {
        $log.info( "isRequiredQty" );
        if ( this.lookUpUIElementById[element].isRequired && ( this.isNullOrEmpty( value ) || value <= 0 ) ) {
            this.lookUpUIElementById[element].drawRedBorder = true;
            this.warningMessage = message + ": " + this.chEvaluation.chLetter;
            this.focusId = element;
            angular.element( '#warningMessChDiscrep' ).modal( 'show' );
            this.checkViewUpdate();
            return true;
        } else {
            this.lookUpUIElementById[element].drawRedBorder = false;
            return false;
        }
    }

    checkViewUpdate () {
        //if ( this.scope.currentNumber != this.origIdx ) {
        this.updateViews();
        //}
    }

    // Need memos loaded so we can do validation correctly
    preloadAllMemos () {
        var deferred = this.$q.defer();
        var promiseList = [];
        for ( let i = 0; i < this.chData.chEvaluation.length;i++ ) {
            let promise = this.loadMemosForLine( i );
            promiseList.push( promise );
        }

        Promise.all( promiseList ).then( function () {
            deferred.resolve( [] );
        } );
        return deferred.promise;
    }

    validateChEvaluationData () {
        // $log.info("validateChEvaluationData");
        let deferred = this.$q.defer();
        this.origIdx = this.scope.currentNumber;
        let promise1 = this.preloadAllMemos();
        promise1.then( () => {
            this.validateChEvaluationRequired( 0, deferred );
        }, () => {
            deferred.reject( "chEvaluation not valid" );
        } );

        return deferred.promise;
    }

    validateChEvaluationDataWithoutMemos () {
        let deferred = this.$q.defer();
        this.origIdx = this.scope.currentNumber;
        setTimeout( () => {
            this.validateChEvaluationRequired( 0, deferred );
        }, () => {
            deferred.reject( "chEvaluation not valid" );
        }, 1 );

        return deferred.promise;
    }

    validateChEvaluationRequired ( index, deferred ) {
        if ( index < this.chData.chEvaluation.length ) {
            this.scope.currentNumber = index;
            this.chEvaluation = this.getChEvaluation( index );
            if ( this.isRequired( "costWorkType", this.chEvaluation.costWorkType, this.vari[0].ENTER_VALID_COST_WORK_TYPE ) ) {
                // this.checkModifyChEvaluation();
                deferred.reject( "chEvaluation validation failed" );
                return;
            }
            if ( this.isRequired( "returnAuthNumber", this.chEvaluation.returnAuthNumber, this.vari[0].ENTER_VALID_RMA_NUMBER ) ) {
                // this.checkModifyChEvaluation();
                deferred.reject( "chEvaluation validation failed" );
                return;
            }
            if ( this.isRequired( "defectCode", this.chEvaluation.defectCode, this.vari[0].ENTER_VALID_DEFECT_CODE ) ) {
                // this.checkModifyChProductComplaint();
                deferred.reject( "chEvaluation validation failed" );
                return;
            }
            if ( this.chEvaluation.complaintValid == "F" && this.isNullOrEmpty(this.chEvaluation.commentsText) ) {
                // this.checkModifyChEvaluation();
                this.warningMessage = this.vari[0].ENTER_COMMENT_TO_PROCEED_WITHOUT_VERIFY + ": " + this.chEvaluation.chLetter;
                this.focusId = "commentsText";
                angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                this.checkViewUpdate();
                deferred.reject( "chEvaluation validation failed" );
                return;
            }

            if ( this.isRequired( "commentsText", this.chEvaluation.commentsText, this.vari[0].CH_DESC_REQUIRED ) ) {
                deferred.reject( "chEvaluation validation failed" );
                return;
            } else if ( this.chType.mustEnterNonconformDesc == "M" && this.isNullOrEmpty( this.chEvaluation.commentsText ) ) {
                if ( !this.userClickedOkayForChDescWarning.includes( index ) ) {
                    this.lookUpUIElementById.commentsText.drawRedBorder = true;
                    this.warningMessage = this.vari[0].CH_DESC_NOT_ENTERED + ": " + this.chEvaluation.chLetter;
                    this.currentLineIndex = index;
                    this.focusId = "commentsText";
                    angular.element( '#warningMessYesNoChDiscrep' ).modal( 'show' );
                    // this.checkModifyChEvaluation();    //TODO
                    this.checkViewUpdate();
                    deferred.reject( "chEvaluation validation failed" );
                    return;
                }
            }

            this.validateChEvaluationRequired( index + 1, deferred );
        } else {
            // let previousLetter = angular.copy(this.chEvaluation.chLetter);
            this.scope.currentNumber = this.origIdx;
            this.chEvaluation = this.getChEvaluation( this.scope.currentNumber );
            // if( previousLetter != this.chEvaluation.chLetter ) {
            this.loadCustomElementsData(this.chEvaluation.chLetter);
            // }
            // this.checkModifyChEvaluation();   ////TODO
            this.updateViews();
            deferred.resolve( [] );
        }
    }

    validateQty () {
        let deferred = this.$q.defer();
        let chlinesQtyTotal = 0;
        if ( this.chRecord.chSerials != 'T' ) {
            //Do this for lot controlled and non serialized
            for ( let i = 0; i < this.chData.chEvaluation.length;i++ ) {
                chlinesQtyTotal = chlinesQtyTotal + this.chData.chEvaluation[i].lineQty;
            }
            if ( chlinesQtyTotal < this.chRecord.chQtyCh ) {
                this.warningMessage = this.vari[0].QTY_DO_NOT_MATCH;
                angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                deferred.reject( "qty not valid" );
            } else {
                deferred.resolve( [] );
            }
        } else if ( this.chRecord.chSerials == 'T' ) {
            //Do this for serialized
            let params = {
                "chsn":         this.chRecord.chsn,
                "businessUnit": this.userData.businessUnit
            };
            this.chEvaluationService.validateSerialAllotment( params )
                .then( data =>{
                    if ( data.message ) {
                        this.warningMessage = data.avaliableSerialNums + " " + this.vari[0].UNASSIGNED_SERIAL_NUMS + " " + data.unassignedSerialNums + " " + this.vari[0].NOT_ALLOCATED;
                        angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                        deferred.reject( "serial allotment not valid" );
                    } else {
                        deferred.resolve( [] );
                    }
                } );
        } else {
            deferred.resolve( [] );
        }
        return deferred.promise;
    }

    saveData ( cleanup ) {
        var deferred = this.$q.defer();
        let self = this;

        if ( this.chRecord.chsn && this.chData.chEvaluation.length > 0 ) {
            let chEvaluationList = angular.copy( this.chData.chEvaluation );
            for ( let i = 0; i < chEvaluationList.length; i++ ) {
                chEvaluationList[i].dateActualReturn = this.dateToFrmtDate( chEvaluationList[i].dateActualReturn );
                chEvaluationList[i].canRemoveCa = true;
                chEvaluationList[i].costWorkType = chEvaluationList[i].costWorkType ? chEvaluationList[i].costWorkType : null;
            }

            let params = {
                "chEvaluation": chEvaluationList,
                "chsn":         this.chRecord.chsn,
                "businessUnit": this.userData.businessUnit,
                "loginId":      this.userData.loginId
            };
            if ( cleanup ) {
                super.saveAndCleanup( params, cleanup );
                deferred.resolve( [] );
            } else {
                this.updateMemosTextForLetter();
                return this.chEvaluationService.saveChEvaluation( params )
                    .then( data => {
                        $log.info( 'Received: ', data );
                        let message = data.message;
                        if ( message ) {
                            this.warningMessage = this.getVariMessage(message);
                            angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                        } else {
                            let casn = this.chEvaluation.casn;
                            let chProductComplaint = this.getChProductComplaint(this.scope.currentNumber);
                            chProductComplaint.product.casn = casn;
                            self.chData.chEvaluation = data.chEvaluation;
                            self.chEvaluation = self.getChEvaluation( self.scope.currentNumber );
                            self.chEvaluation.casn = casn;
                            self.resetMemoTextFlags();
                            // this.checkModifyChEvaluation();   //TODO - Need to implement
                            self.dataLoading = true;
                            this.updateCaDocument();
                            this.chDataWasSaved();
                            this.textLoadedSet.clear();
                            this.investTextLoadedSet.clear();
                            self.updateViews();
                            setTimeout( function () {
                                self.dataLoading = false;
                            }, 250 );
                            if ( !self.processClick ) {
                                self.checkFromState();
                            }
                            if (this.chEvaluation.complaintValid == "T" && this.isNullOrEmpty(this.chEvaluation.ncsn) && this.chType.reqNcIfValid == "T" && this.chType.usingNcTrace == "T") {
                                self.createNc(self.scope.currentNumber);
                            }
                        }
                        deferred.resolve( [] );
                    } );
            }
        } else {
            deferred.resolve( [] );
        }
        return deferred.promise;
    }

    checkFromState () {
        if ( this.siState == "app.sourceinspection.sourcenccriteriaselect" ) {
            this.$state.go( 'app.sourceinspection.sourceresults' );
        } else if ( this.siState == "app.shopfloorexecution.sfetestinspect.sfetestinspectnccreate" ) {
            this.$state.go( 'app.shopfloorexecution.sfetestinspect.sfetestinspectcreate' );
        } else if ( this.siState == "app.shopfloorexecution.sfeipinspect.sfeipinspectresult" ) {
            this.$state.go( 'app.shopfloorexecution.sfeipinspect.sfeipinspectresult' );
        }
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
        this.chEvaluationService.getNextStatusAssignTo( params ).then( data => {
            if ( data.message ) {
                self.warningMessage = self.getVariMessage(data.message);
                angular.element( '#warningMessChDiscrep' ).modal( 'show' );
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
                        self.chEvaluationService.getApprovalData( params )
                            .then( result => {
                                if ( result.message ) {
                                    if (self.vari[0][result.message]) {
                                        self.warningMessage = self.vari[0][result.message];
                                    } else {
                                        self.warningMessage = result.message;
                                    }
                                    angular.element( '#warningMessChDiscrep' ).modal( 'show' );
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
            "chWhoResp":                  this.chRecord.chWhoResp,
            "userAcceptedAllWarnings":    this.userAcceptedAllWarnings
        };
        this.chEvaluationService.processToNextChStatus( params )
            .then( data =>{
                if (data.message && data.message != "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                    this.handleValidationErrors(data.message);
                } else {
                    if (data.message == "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                        this.chScope.$emit("SET_WARNING_MESS", this.vari[0].IP_MOD_LINK_CAN_NOT_BE_COMPLETED);
                        angular.element('#warningMess').modal('show');
                    }
                    if ( data.isCreateApprovalGroup ) {
                        this.domain.findFormLoaded.tipreassigneefindform = true;
                        this.timeout(() => {
                            self.isCreateApprovalGroup = data.isCreateApprovalGroup;
                            openPersonApprovalGroupModal( self, "CH_APPROVALS" );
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
                        self.chEvaluationService.getChRecord( reqParams )
                            .then( chData => {
                                if ( chData.message ) {
                                    self.warningMessage = chData.message;
                                    angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                                } else {
                                    self.domain.setChData( chData );
                                    self.chRecord = chData.chRecord;
                                    this.updateWithChRecord(this.chRecord);
                                    // this.eraseRedBorders();
                                    this.userAcceptedAllWarnings = false;
                                    self.domain.setHighestLetter( self.scope.letterHighest );
                                    if ( self.chRecord.chStatus == 'SPR' || self.chRecord.chStatus == 'WPD' ) {
                                        // this.$state.go('app.complainthandling.chevaluation', {}, {reload: true});
                                        super.navigateToPage( 'chevaluation', {}, true );
                                    } else {
                                        self.changeState();
                                    }
                                    if ( self.userData.restrictSupplier ) {
                                        self.getDefaultContacts();
                                    }
                                }
                            } );
                    }
                }
            } );
    }

    handleValidationErrors(message) {
        if (message.indexOf("exception") >= 0 || !this.IsJsonString(message)) {
            this.warningMessage = message;
            angular.element('#warningMessChDiscrep').modal('show');
        } else {
            this.warningMessage = '';
            this.focusId = "";
            this.validData = true;
            this.savedDataWarningMsgs = [];
            this.userAcceptedAllWarnings = false;

            let errors = JSON.parse(message);
            let str = "";
            let errorMsg = "";
            let letterHavingError = null;
            for (let i = 0; i < errors.length; i++) {
                if (errors[i].validationType == 'V' || errors[i].validationType == 'N') {
                    this.validData = false;

                    this.lookUpUIElementById[errors[i].fieldName].drawRedBorder = true;
                    str = this.vari[0].ENTER_VALID_VARIABLE;
                    errorMsg += str.replace("%1%", this.vari[0][this.lookUpUIElementById[errors[i].fieldName].displayLabelID]) + '\n';
                    if (this.focusId == "") {
                        this.focusId = errors[i].fieldName;
                        letterHavingError = errors[i].letter;
                    }
                } else {
                    this.savedDataWarningMsgs.push({ "fieldName": errors[i].fieldName, "letter": errors[i].letter });
                }
            }

            if (!this.validData) {
                // If there are Errors, user cannot continue.
                this.savedDataWarningMsgs = [];
                this.warningMessage = errorMsg;
                angular.element('#warningMessChDiscrep').modal('show');
                //Show the letter where validation failed
                this.currentLineIndex = this.getNumberFromLetter(letterHavingError);
                this.scope.currentNumber = angular.copy(this.currentLineIndex);
                this.chEvaluation = this.getChEvaluation( this.scope.currentNumber );
                this.checkViewUpdate();
            } else {
                // If there are Warnings, user must accept them to continue
                if (this.savedDataWarningMsgs != []) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    showNextWarningMessage() {
        if (this.savedDataWarningMsgs.length) {
            this.invalidField = this.savedDataWarningMsgs[0];
            //Show the letter where validation failed
            this.currentLineIndex = this.getNumberFromLetter(this.invalidField.letter);
            this.scope.currentNumber = angular.copy(this.currentLineIndex);
            this.chEvaluation = this.getChEvaluation( this.scope.currentNumber );
            this.checkViewUpdate();
            this.focusId = this.invalidField.fieldName;
            this.warningMessage = this.vari[0].YES_NO_VARIABLE;
            this.warningMessage = this.warningMessage.replace("%1%", this.vari[0][this.lookUpUIElementById[this.invalidField.fieldName].displayLabelID]);
            angular.element('#warningMessYesNoValidation').modal('show');
            return false;
        } else {
            this.userAcceptedAllWarnings = true;
            this.process();
            return true;
        }
    }

    changeState () {
        $log.info ( 'changeState from ' + this.chRecord.chStatus );
        if ( this.chRecord.chStatus == 'WE' ) {
            // this.$state.go('app.complainthandling.chcausecorrectiveaction');
            super.navigateToPage( 'chevaluation' );
        } else if ( this.chRecord.chStatus == 'WCA' ) {
            // this.$state.go('app.complainthandling.chcausecorrectiveaction');
            super.navigateToPage( 'chcausecorrectiveaction' );
        } else if ( this.chRecord.chStatus == 'WA' ) {
            // this.$state.go('app.complainthandling.chevaluation', {}, {reload: true});
            super.navigateToPage( 'chapprovals', {}, true );
        }  else if ( this.chRecord.chStatus == 'WCL' || this.chRecord.chStatus == 'CLS' ) {
            // this.$state.go('app.complainthandling.chclosure');
            super.navigateToPage( 'chclosure' );
        }
    }

    setActiveRecord ( index ) {
        this.scope.currentNumber = index;
        this.userClickedOkayForChDescWarning = [];
        this.userClickedOkayForEventProblemWarning = [];

        // No need to hit the server if we can't edit the data
        if ( this.isStatusViewOnly ) {
            this.chEvaluation = this.getChEvaluation( index );
            this.loadCustomElementsData(this.chEvaluation.chLetter);
            // this.checkModifyChEvaluation();    ////TODO - Need to implement
            this.getAllocatedBasedOnLetterForEvaluation();
        } else {
            // this.saveDataWhenNavigateLatters().then(data => {
            //this.validateChEvaluationData( () => {
            this.saveData().then( () => {
                this.chEvaluation = this.getChEvaluation( index );
                this.loadCustomElementsData(this.chEvaluation.chLetter);
                // this.checkModifyChEvaluation();    //TODO - Need to implement
                this.getAllocatedBasedOnLetterForEvaluation();
            } );
            // }, () => {
            // } );
        }
    }

    clickPrevious () {
        // $log.info('clickPrevious');
        if ( this.scope.currentNumber <= 0 ) {
            return;
        }

        let index = this.scope.currentNumber - 1;
        this.setActiveRecord( index );
    }

    clickNext () {
        // $log.info('clickNext');
        if ( this.scope.currentNumber < 0 || this.scope.currentNumber >= 701 || this.scope.currentNumber >= this.getNumberFromLetter( this.scope.letterHighest ) ) {
            return;
        }
        let index = this.scope.currentNumber + 1;
        this.setActiveRecord( index );
    }

    clickFirst () {
        // $log.info('clickFirst');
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
        return this.scope && this.chData && this.chData.chEvaluation && this.scope.currentNumber  <  this.chData.chEvaluation.length - 1;
    }

    clickCancel () {
        $log.info( 'clickCancel' );
        this.chEvaluation = this.chData.chEvaluation[this.scope.currentNumber] = jQuery.extend( true, {}, this.chEvaluationOrig );
        this.loadCustomElementsData(this.chEvaluation.chLetter);
        // this.checkModifyChEvaluation();    //TODO - Need to implement
        this.updateViews();
    }

    checkModifyChEvaluation() {
        if (this.chEvaluation) {
            this.hasDependency = true;
            this.enableDisableFields();
            let params = {
                "chsn":         this.chRecord.chsn,
                "businessUnit": this.chRecord.businessUnit,
                "chLetter":     this.chEvaluation.chLetter
            };
            this.chEvaluationService.checkModifyChEvaluation(params).then(data => {
                this.hasDependency = !data.modifiable;
                this.enableDisableFields();
            });
        } else {
            setTimeout(() => checkModifyChEvaluation(), 0);
        }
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

    getHighestChEvaluation () {
        if ( this.chData.chEvaluation && this.chData.chEvaluation.length > 0 ) {
            let largestChEvaluationIndex = 0;
            for ( let i = 0; i < this.chData.chEvaluation.length; i++ ) {
                if ( this.getNumberFromLetter( this.chData.chEvaluation[i].chLetter ) > this.getNumberFromLetter( this.chData.chEvaluation[largestChEvaluationIndex].chLetter ) ) {
                    largestChEvaluationIndex = i;
                }
            }
            return this.chData.chEvaluation[largestChEvaluationIndex];
        }
        return {};
    }

    objectIsEmpty ( obj ) {
        return ( !obj || Object.keys( obj ).length <= 0 );
    }

    updateViews () {
        $log.info( 'updateViews' );
        this.chEvaluationOrig = jQuery.extend( true, {}, this.chEvaluation );
        this.formatDate();
        this.populateCodes();
        this.commentAttachSettings.attachmentGrp = this.chEvaluation.attachmentGrp;
        if (!this.isNullOrEmpty(this.chEvaluation)) {
            this.getCaDetails();
        }
        let promise1 = this.loadMemosForLine( this.scope.currentNumber );
        promise1.then( () => {
            this.assignViewDataSources( this.generalView, this.standardView, this.commentView, this.CHDrawerView );
        } );
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate() {
        if (this.chEvaluation && this.chEvaluation) {
            this.chEvaluation.dateActualReturn = this.chEvaluation.dateActualReturn ? this.frmtDateToDate(this.chEvaluation.dateActualReturn) : null;
        }
    }

    updateMemosTextForLetter () {
        for ( let i = 0; i < this.chData.chEvaluation.length; i++ ) {
            if ( this.chData.chEvaluation[i].isTextRevised == 'T' ) {
                this.domain.setMemoText( this.chData.chEvaluation[i].evaluationMtsn, this.chData.chEvaluation[i].commentsText );
            }
        }
    }

    loadMemosForLine ( lineIndex ) {
        var deferred = this.$q.defer();
        if ( lineIndex > -1 && this.chData.chEvaluation.length > lineIndex ) {
            let promise1 = this.loadCommentMemoTextForLetter( lineIndex );
            Promise.all( [ promise1 ] ).then( function () {
                deferred.resolve( [] );
            } );
        } else {
            deferred.resolve( [] );
        }
        return deferred.promise;
    }

    loadCommentMemoTextForLetter ( lineIndex ) {
        var deferred = this.$q.defer();
        if ( !this.textLoadedSet.has( lineIndex ) ) {
            this.textLoadedSet.add( lineIndex );
            // ComplaintHandling Description
            let memoTextReqDto = {
                "moduleType":   "CH",
                "rStatus":      "A",
                "mtsn":         this.chData.chEvaluation[lineIndex].evaluationMtsn ? this.chData.chEvaluation[lineIndex].evaluationMtsn : 0,
                "businessUnit": this.userData.businessUnit
            };
            if (this.chData.chEvaluation[lineIndex].isTextRevised !== 'T') {
                let memoText = this.domain.getMemoText( memoTextReqDto.mtsn );

                if ( this.chData.chEvaluation[lineIndex].evaluationMtsn !== 0 && memoText != null ) {
                    this.chData.chEvaluation[lineIndex].commentsText = memoText;
                    deferred.resolve( [] );
                } else {
                    return this.chEvaluationService.getMemoText( memoTextReqDto )
                        .then( data => {
                            if ( data && data.text !== null && data.text !== "" ) {
                                this.chData.chEvaluation[lineIndex].commentsText = data.text;
                                this.domain.setMemoText( memoTextReqDto.mtsn, data.text );
                            }
                            deferred.resolve( [] );
                        } );
                }
            } else {
                if ( !this.creatingCH ) {
                    if ( this.chType.autofillChdescWithSummary == 'T' && this.chEvaluation.chLetter == 'A' && !this.chData.chEvaluation[lineIndex].commentsText) {
                        this.chData.chEvaluation[lineIndex].commentsText = this.chRecord.chSummary;
                        this.chData.chEvaluation[lineIndex].isTextRevised = 'T';
                    }
                } else {
                    this.chData.chEvaluation[lineIndex].commentsText = '';
                }
                deferred.resolve( [] );
            }
        } else {
            if ( this.chData.chEvaluation[lineIndex].evaluationMtsn == 0 ) {
                this.chData.chEvaluation[lineIndex].commentsText = '';
            }
            deferred.resolve( [] );
        }

        return deferred.promise;
    }

    saveCommentAttachments ( attachmentGrp ) {
        this.chEvaluation.attachmentGrp = attachmentGrp;
        this.chEvaluation.isAttachmentRevised = 'T';
        this.dataModified();
    }

    updateCommentsText () {
        this.chEvaluation.isTextRevised = 'T';
        this.dataModified();
    }

    resetMemoTextFlags () {
        if ( this.chData.chEvaluation ) {
            for ( let i = 0; i < this.chData.chEvaluation.length; i++ ) {
                this.chData.chEvaluation[i].isTextRevised = 'F';
                this.chData.chEvaluation[i].isAttachmentRevised = 'F';
            }
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly () {
        this.setIsStatusViewOnly( true );
        this.commentAttachSettings.isViewOnly = true;
        $('#commentsText').attr('contenteditable', false);
        let combinedArrayOfAllSection = [ this.generalView, this.standardView, this.commentView, this.CHDrawerView ];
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

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout () {
        this.defaultUiFields();
        let loadCustomElementPromise = this.loadCustomElements();
        Promise.all( [ loadCustomElementPromise ] ).then( () => {
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     this.chType.chType,
                "typeRev":      this.chType.typeRev,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout( params ).then( result =>{
                if ( result && angular.isString( result.layoutObject ) ) {
                    let uiLayoutObj = angular.fromJson( result.layoutObject );
                    if ( uiLayoutObj ) {
                        $log.info( "Loading custom layout from server" );
                        let allSavedElements = super.createAndLoadLookUpMap( [ uiLayoutObj.generalView, uiLayoutObj.standardView, uiLayoutObj.commentView, uiLayoutObj.adminDrawerView ] );
                        let allDefaultElements = super.createAndLoadLookUpMap( [ this.generalView, this.standardView, this.commentView, this.CHDrawerView ] );
                        if ( uiLayoutObj.generalView ) {
                            this.generalView = this.mergeUiLayout( uiLayoutObj.generalView, this.generalView, allSavedElements, allDefaultElements );
                        }
                        if ( uiLayoutObj.standardView ) {
                            this.standardView = this.mergeUiLayout( uiLayoutObj.standardView, this.standardView, allSavedElements, allDefaultElements );
                        }
                        if ( uiLayoutObj.commentView ) {
                            this.commentView = this.mergeUiLayout( uiLayoutObj.commentView, this.commentView, allSavedElements, allDefaultElements );
                        }
                        if ( uiLayoutObj.adminDrawerView ) {
                            this.CHDrawerView = this.mergeUiLayout( uiLayoutObj.adminDrawerView, this.CHDrawerView, allSavedElements, allDefaultElements );
                        }
                    }
                } else {
                    $log.info( "using default UI Layout for screen:" + params.screenName + " type:" + this.chType.typeCode );
                    if ( result && result.message ) {
                        $log.warn( "Error from server on uiLoad: ", result.message );
                    }
                }
                this.assignViewDataSources( this.generalView, this.standardView, this.commentView, this.CHDrawerView );
                let combinedArrayOfAllSection = [ this.generalView, this.standardView, this.commentView, this.CHDrawerView ];
                this.lookUpUIElementById = super.createAndLoadLookUpMap( combinedArrayOfAllSection );
                this.resetMemoTextFlags();
                super.setHeaderInfo( this.chRecord, this.parentScope );
                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
                if ( this.isFromChUIConfig ) {
                    this.setIsStatusViewOnly( true );
                    this.scope.letterHighest = '';
                } else {
                    let userCanEdit = ( this.domain.userHasEditAccess && this.userCanEditEvaluation()
                                            && this.chRecord && this.chRecord.chStatus
                                            && !this.chData.recordAlreadyLocked && this.domain.relatedChTypeAllowsEdit );
                    this.canEditWithoutReverse = false;
                    this.canEditThisStatus = false;
                    if ( userCanEdit ) {
                        this.canEditThisStatus = ( this.chRecord.chStatus == "WE");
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
                this.enableDisableFields();
                $('#commentsText').attr('contenteditable', !this.lookUpUIElementById["commentsText"].isReadOnly);

                if (!this.canEditThisRecord(this.chRecord)) {
                    this.setScreenViewOnly();
                }

                if (this.chRecord && this.chRecord.chsn > 0) {
                    this.checkRecordLockStatus(this.chRecord.chsn).then( data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.warningMessage = this.getVariMessage(data.message);
                                angular.element('#warningMessChDiscrep').modal('show');
                            } else if ( data.isLocked && this.domain.lockedByOther) {
                                this.setScreenViewOnly();
                                if (data.lockedBy != this.userData.loginId) {
                                    this.warningMessage = this.generateRecordLockInfoMessage(data);
                                    angular.element('#warningMessChDiscrep').modal('show');
                                }
                            } else {
                                this.subscribeRecordLockUpdate(this.chRecord);
                            }
                        }
                    });
                }
                if ( this.isFromChUIConfig ) {
                    this.uiConfigSetup(); //Only for ChType maintenance
                } else {
                    this.loadCustomElementsData(this.chEvaluation.chLetter);
                }
            } );
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.generalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.standardView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.commentView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    /** Save UI layout configuration into the database */
    saveConfiguration () {
        // this.saveChType().then( success => {
        //     if (success) {
        this.domain.setChType( this.chTypeDomain.currentSelectedRecord );
        this.chType = this.domain.getChType();
        this.updateRecordsToElementsRelation();
        let chType = this.chType.chType;
        let typeRev = this.chType.typeRev;
        let generalView = this.getViewWithoutDataSources( this.generalView );
        let standardView = this.getViewWithoutDataSources( this.standardView );
        let commentView = this.getViewWithoutDataSources( this.commentView );
        let CHDrawerView = this.getViewWithoutDataSources( this.CHDrawerView );

        let uiLayout = { "generalView": generalView, "standardView": standardView, "commentView": commentView, "adminDrawerView": CHDrawerView };
        let uiLayoutString = angular.toJson( uiLayout ); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     chType,
            "typeRev":      typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info( "UI Layout save obj:", params );
        super.saveUILayout( params ).then( result =>{
            if ( result.message ) {
                this.warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                angular.element( '#warningMessChDiscrep' ).modal( 'show' );
            }
        } );
        //     }
        // });
    }

    getSerialAssignGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.chEvaluationService.getSerialAssignGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.allowGrouping = false;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            e.component.selectRowsByIndexes( 0 );
        };
        // gridConfig['paging'] = {
        //     pageSize: 5
        // }
        gridConfig.height = 300;
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
            //     this.getStandardTextMemo(e.selectedRowsData[0]);
            // }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, index) => {
            superCustomizeColumns(columns, index);
            $.each(columns, (index_, col) => {
                if (col.dataField == 'ncsn') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.ncsn) {
                            container.append(`${options.data.ncsn} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.ncsn) {
                            container.append(this.$compile(`<i class="fa fa-external-link pull-right cell-external-link" ng-click="vm.navigateToGridNonconformance(${options.rowIndex})"></i>`)(this.chScope));
                        }
                    };
                }
            });
        };
        return gridConfig;
    }

    loadSerialAssignGridWithData () {
        this.serialAssignGridConfig = this.getSerialAssignGridConfig();
        this.serialAssignGridData = [];
    }

    /* Trace grid */
    getTraceGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.chEvaluationService.getTraceGridColumns( this.vari[0] );
        gridConfig.height = 200;
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClickForTrace', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setDataToGlobalVar( e );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            this.setDataToGlobalVar( e );
            // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
            //     this.getStandardTextMemo(e.selectedRowsData[0]);
            // }
        };

        gridConfig.showBorders = true;

        return gridConfig;
    }

    getAllocatedBasedOnLetterForEvaluation ( notUpdateViews ) {
        if ( this.chRecord.chSerials == 'T' ) {
            let self = this;
            let params = {
                "chsn":         this.chRecord.chsn,
                "businessUnit": this.userData.businessUnit,
                "chLetter":     this.chEvaluation.chLetter
            };
            this.chEvaluationService.getAllocatedBasedOnLetterForEvaluation( params )
                .then( data => {
                    if ( data.message ) {
                        if (self.vari[0][data.message]) {
                            self.warningMessage = self.vari[0][data.message];
                        } else {
                            self.warningMessage = data.message;
                        }
                        angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                    } else {
                        if ( data.chSerialEvaluationList ) {
                            self.serialAssignGridData = data.chSerialEvaluationList;
                        }
                    }
                    self.dataLoading = true;
                    self.updateQuantityBasedOnGrid();
                    if ( !notUpdateViews ) {
                        self.updateViews();
                    }
                    setTimeout( function () {
                        self.dataLoading = false;
                    }, 250 );
                } );
        } else {
            this.updateViews();
        }
    }

    updateQuantityBasedOnGrid () {
        if ( this.serialAssignGridData && (this.chRecord.chSerials === 'T' || this.chRecord.chLotControlled === 'T') ) {
            let quantity = 0;
            for ( let i = 0; i < this.serialAssignGridData.length ; i++ ) {
                quantity = quantity + this.serialAssignGridData[i].quantity;
            }
            if (this.serialAssignGridData.length > 0) {
                this.chEvaluation.lineQty = this.serialAssignGridData.length;
            } else {
                this.chEvaluation.lineQty = 0;
            }
            // this.updateViews();
        }
    }

    getLoginIdGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.chEvaluationService.getLoginIdGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            let dataGrid = getGridInstance( this.loginIdContainer );
            let keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.setData( e.component.getSelectedRowsData( 0 )[0] );
            } else {
                this.setData( e.component.getSelectedRowsData( 0 ) );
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
                    if ( this.commentAttachSettings.viewingDoc ) {
                        this.commentAttachSettings.viewingDoc = false;
                        doLogout = true;
                    }
                    break;
                case "unloadHandler":
                    super.cleanup("unloadHandler");
                    break;
                case "tip:logout":
                    //this.validateChEvaluationData( () => {
                    super.cleanup();
                    if ( this.chRecord && this.chRecord.chsn > 0 ) {
                        this.saveData( true );
                        super.unlockCh( this.chRecord.chsn );
                        this.domain.lockedByOther = false;
                        this.notificationService.unsubscribe("CH" + this.chRecord.chsn + this.userData.businessUnit, this);
                    }
                    doLogout = false;
                    //}, () => {
                    //} );
                    break;
            }
        }
        // if (eventType === "stateChange" && this.chRecord) {
        //     super.cleanup();
        //     $log.info("goingtostate=", super.getGoingToState());
        //     // this.saveData();
        //     if ((!super.getGoingToState().includes("app.complainthandling") || super.getGoingToState().includes("app.complainthandling.chlist")) && this.chRecord.chsn) {
        //         super.unlockCh(this.chRecord.chsn);
        //     }
        //     doLogout = false;
        // }

        return doLogout;
    }

    /**Used when WD status is disabled and while processing from WPD to WA */
    createCHApprovalGroup ( newWhoResp, approvalGroup ) {
        if ( newWhoResp ) {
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
            this.createApproval( params ).then( data => {
                let message = data.message;
                if ( message ) {
                    this.warningMessage = this.getVariMessage(message);
                    angular.element( '#warningMessChDiscrep' ).modal( 'show' );
                } else {
                    angular.element( '#findAssigneeModel' ).modal( 'hide' );
                    this.chData.chRecord = data.chRecord;
                    this.chRecord = data.chRecord;
                    super.setHeaderInfo( this.chRecord, this.parentScope );
                    this.$state.go( 'app.complainthandling.chapprovals', {}, { "reload": 'app.complainthandling.chapprovals' } );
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
        angular.element( '#warningMessChDiscrep' ).modal( 'show' );
    }

    viewLetterList() {
        this.letterListGridConfig = this.getLetterListGridConfig();
        this.letterListGridData = [];
        angular.element('#letterList').modal('show');
        this.loadLetterList();
    }

    /* Letter List */
    getLetterListGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.chEvaluationService.getLetterListGridColumns( this.vari[0] );
        gridConfig.height = 200;
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.showBorders = true;
        return gridConfig;
    }

    loadLetterList() {
        let params = {
            "chsn":         this.chRecord.chsn,
            "businessUnit": this.userData.businessUnit,
            "status":       'WE'
        };
        this.chEvaluationService.getChLetterList(params).then(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.data.message] : data.data.message;
                angular.element('#warningMessChDiscrep').modal('show');
            } else {
                this.letterListGridData = data.chLetterList;
            }
        });
    }

    openStandardTextFind() {
        let copyToAttachmentDTO = {
            "moduleType":    this.commentAttachSettings.moduleType,
            "rStatus":       "A",
            "businessUnit":  this.commentAttachSettings.businessUnit,
            "attachmentGrp": this.commentAttachSettings.attachmentGrp
        };
        this.domain.findFormLoaded.tipstandardtextfindform = true;
        this.timeout(() => {
            angular.element( '#standardTextQuery' ).modal( 'show' );
            openStandardTextFindForm( this, this.userData.businessUnit, "appliesToChEvaluation", copyToAttachmentDTO );
        }, 0);
    }

    standardTextFindFormGridClickOK ( memo, attachmentGrp, attachmentGrpUpdated ) {
        angular.element( '#standardTextQuery' ).modal( 'hide' );
        if ( this.chEvaluation.commentsText ) {
            this.chEvaluation.commentsText = this.chEvaluation.commentsText + "\n" + memo;
        } else {
            this.chEvaluation.commentsText = memo;
        }
        if (attachmentGrpUpdated) {
            this.commentAttachSettings.attachmentGrp = attachmentGrp;
            this.saveCommentAttachments(attachmentGrp);
        }
        this.updateCommentsText();
    }

    openDefectFindFindForm() {
        this.domain.findFormLoaded.tipdefectcodefindform = true;
        this.timeout(() => {
            angular.element('#defectCodeFindForm').modal('show');
            let findFormParams = {};
            findFormParams.moduleType = "CH";
            openDefectCodeFindForm(this, findFormParams);
        }, 0);
    }

    defectCodeFindFormGridClickOK ( selectedRow ) {
        angular.element( '#defectCodeFindForm' ).modal( 'hide' );
        this.chEvaluation.defectCode = selectedRow[0].defectCode;
    }

    getCaDetails() {
        let chProductComplaint = this.getChProductComplaint(this.scope.currentNumber);
        this.chEvaluation.casn = chProductComplaint.product.casn;
        this.originalCasn = chProductComplaint.product.casn;
        if (this.chEvaluation.casn) {
            let params = {
                "casn":         this.chEvaluation.casn,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getCorrectRecord(params, true).then(data =>{
                if (data.data.casn) {
                    this.chEvaluation.caStatus = data.data.caStatus;
                }
            });
        }
    }

    getEditorConfigForStandardDisp() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.standardDispoModalValue',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    navigateToNonconformance () {
        if (this.chEvaluation.ncsn) {
            this.$state.go('app.nonconformance.ncidentification', { "ncsn": this.chEvaluation.ncsn, "stateToReturn": this.$state.current.name });
        }
    }

    navigateToCorrectiveAction () {
        if (this.chEvaluation.casn) {
            this.$state.go('app.correctiveaction.caidentification', { "casn": this.chEvaluation.casn, "caReturnState": this.$state.current.name });
        }
    }

    navigateToGridNonconformance (rowIndex) {
        let dataGrid = getGridInstance(this.serialAssignGridContainer);
        let row = dataGrid.getKeyByRowIndex(rowIndex);
        if (row && row.ncsn) {
            this.$state.go('app.nonconformance.ncidentification', { "ncsn": row.ncsn, "stateToReturn": this.$state.current.name });
        }
    }

    updateCaDocument() {
        if (this.originalCasn !== this.chEvaluation.casn) {
            if (this.originalCasn) {
                this.deleteCaDocument(this.originalCasn);
            }
            if (this.chEvaluation.casn) {
                this.insertCaDocument(this.chEvaluation.casn);
            }
        }
    }

    getCaLinkageDocumentParams(casn) {
        let params = {
            'linkedDocument': {
                'casn':         casn,
                'modLinkFrom':  'CH',
                'modLinkSn':    this.chRecord.chsn,
                'modLinkNum':   this.chRecord.chnumber,
                'ismaster':     'F',
                'businessUnit': this.userData.businessUnit
            },
            'businessUnit': this.userData.businessUnit
        };
        return params;
    }

    insertCaDocument(casn) {
        let params = this.getCaLinkageDocumentParams(casn);
        this.dataService.updateSaveCaLinkedDocument(params)
            .then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMessChDiscrep').modal('show');
                }
            });
    }

    deleteCaDocument(casn) {
        let params = this.getCaLinkageDocumentParams(casn);
        this.dataService.deleteCaLinkedDocument(params.linkedDocument)
            .then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMessChDiscrep').modal('show');
                }
            });
    }

    userCanEditEvaluation() {
        return this.userData.menuAccessMap.CHtsEvaluation503 && this.userData.menuAccessMap.CHtsEvaluation503.accessType == 'E';
    }
}

export default ChEvaluationController;
