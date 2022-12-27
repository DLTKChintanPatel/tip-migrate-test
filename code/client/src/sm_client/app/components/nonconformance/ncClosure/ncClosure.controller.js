// LINT_TAG FBB77287781AAD3BF1CF5C804D2BA15B7996D2AB763A2645CD56715F49860B7
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import NonconformanceController from '../nonconformance.controller';
import GridController, { updateGridColumns } from '../../grid/grid.controller';
import { getGridInstance } from '../../grid/grid.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import { runClockOff } from '../../common/sfeClock/sfeClock.controller';

class ncClosureController extends NonconformanceController {
    constructor ( ncClosureService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $compile, $location, $timeout, nctypesetupdomain, messageDialogBoxService, notificationService, shopfloorexecutiondomain ) {
        super( 'ncClosure', dataService, nonconformancedomain, ncClosureService, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService, notificationService, shopfloorexecutiondomain );
        this.stateName = $state.current.name;
        // this.siState = this.domain.getSiStateData();
        this.processClick = false;
        this.ncClosureService = ncClosureService;
        this.ncScope = $scope;
        this.$q = $q;
        this.lookUp = {};
        this.siState = this.domain.getSiStateData();
        this.parentScope = $scope.$parent.$parent.vm;
        this.standardDispoGridContainer = 'standardDispoGridContainer';
        this.serialAssignGridContainer = 'serialAssignGridContainer';
        this.traceGridContainer = 'traceGridContainer';
        this.assignGridContainer = 'assignGridContainer';
        this.loginIdContainer = 'loginIdContainer';
        this.currentNumber = $stateParams.currentNumber;
        this.validationMessageFromTaskPlan = $stateParams.validationMessage;
        this.serialAssignGridData = [];
        this.location = $location;
        this.scope = {};
        this.ncLineItem = {};
        this.scope.currentNumber = 0;
        this.isFirstLoad = false;
        this.ncLineItem.isTaskPlanEnable = false;
        this.isFromNcUIConfig = false;
        this.screenPerm = this.userData.menuAccessMap.NCtsClosure349 && this.userData.menuAccessMap.NCtsClosure349.accessType == 'E';
        if ( this.$state.current.name.includes('nctypesetupuiconfig') ) {
            this.isFromNcUIConfig = true;
            this.domain.clear();
            this.nctypesetupdomain = nctypesetupdomain;
            this.domain.setNcType( this.nctypesetupdomain.ncType );
            this.domain.ncTypeObject = this.nctypesetupdomain.ncType;
            this.setLanguageFromUiConfiguration();
        }
        this.domain.defaultContacts = [];
        this.traceGridData = [];
        this.assignGridData = [];
        this.ncLineItemOrig = {};
        this.ncSerialMasterListBasedOnLetterForAssign = [];
        this.ncSerialMasterListBasedOnLetterForTrace = [];
        this.userAcceptedAllWarnings = false;

        this.setIsStatusViewOnly( false );
        this.loadData( this );

        $scope.$on( 'tip:logout', () => {
            $log.info( "ncClosure tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if (doLogout && window.localStorage.getItem('ssoapproverlogin')  ==  "true") {
                this.samlUserLogout();
            } else if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        } );

        let self = this;
        $scope.$on( 'NC_RECORD_CHANGED', function () {
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
            // self.activate();
        } );

        $scope.$on( 'RECORD_CHANGED', function () {
            //Called from UI config tab of NC Type Setup
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
        } );

        $scope.$on( 'CANCEL_DATA', () => {
            $log.info("CANCEL_DATA");
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
        });

        $scope.$on( 'NC_MODIFY_KEY_DATA_UPDATED', () => {
            this.getAllocatedBasedOnLetter();
        } );

        $scope.$on('SAVE_CONFIGURATION', function () {
            self.saveConfiguration();
        });

        $scope.$on( 'NC_RECORD_SAVE', function () {
            self.saveData();
        } );
        //        $scope.$on( 'NC_RECORD_REVERSE', ( event, args ) => {
        //            self.reverseRecord( args.newNcStatus );
        //        } );
        $scope.$on( 'NC_RECORD_PROCESS', function () {
            self.process();
        } );

        this.closureTextElement = {
            "id":         "taclosuretext",
            "isReadOnly": true,
            "dataSource": this,
            "bindValue":  "standardClosureModalValue"
        };

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("NCClosureId", displayAdminPane);

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
            self.serialAssignGridConfig = self.getSerialAssignGridConfig();
        });
        if ( self.vari ) {
            self.serialAssignGridConfig = self.getSerialAssignGridConfig();
        }

        $scope.$on('UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });

        if ($stateParams.reverse) {
            this.handleReverse();
        }
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "nctypesetupdomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }

        updateGridColumns(this.serialAssignGridContainer, this.ncClosureService.getSerialAssignGridColumns(this.vari[0]), this.timeout);
    }

    loadData ( self ) {
        // No need to check where it came from, ncList always loads current record
        self.dataLoading = true;
        this.ncData = this.domain.getNcData();
        this.ncRecord = this.ncData.ncRecord;
        this.ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
        this.ncPwAdmin = this.domain.getPwadmin();
        if ( this.userData.restrictSupplier ) {
            this.getDefaultContacts();
        }
        if ( ( this.ncRecord && this.ncRecord.ncsn ) || this.isFromNcUIConfig ) {
            this.activate();
        }
        setTimeout( function () {
            self.dataLoading = false;
        }, 250 );
    }

    activate () {
        super.activate();
        this.initAttachmentBars();
        this.initUISortingOptions();
        this.loadNCClosureData();
        this.checkIfTaskPlanExist();
        if (this.domain.failedLinkedRecMessage) {
            this.handleValidationErrors(this.domain.failedLinkedRecMessage);
            this.domain.failedLinkedRecMessage = "";
        }

        if (this.validationMessageFromTaskPlan != null) {
            this.warningMessage = this.getVariMessage(this.validationMessageFromTaskPlan);
            angular.element('#warningMessNcClose').modal('show');
        }
    }

    updateNcType(scope) {
        let self = scope;
        self.updateCustomElementValidations(self);
        self.nctypesetupdomain.createNewDisable = true;
        self.nctypesetupdomain.deleteDisable = true;
        self.nctypesetupdomain.saveDataDisable = false;
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions () {
        let self = this;
        this.sortableOptionsNCDrawer = {
            "connectWith": '#NCClosureId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "receive":     () => {
                this.receiving = true;
            },
            "stop": () => {
                self.updateNcType(self);
            },
            "update": () => {
                super.checkValidationType(this.NCDrawerView, this.receiving, this.updateNcType, this);
            }
        };
        this.sortableOptionsGeneralView = {
            "connectWith": '#NCClosureId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        () => {
                self.updateNcType(self);
            },
        };
        this.sortableOptionsStandardView = {
            "connectWith": '#NCClosureId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        () => {
                self.updateNcType(self);
            },
        };
        this.sortableOptionsPopupView = {
            "connectWith": '#NCClosureId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        () => {
                self.updateNcType(self);
            },
        };

        if ( !this.userData.isWebAdmin || !this.isFromNcUIConfig || this.userData.menuAccessMap.NCfrmNcType372.accessType != "E" ) {
            this.sortableOptionsNCDrawer = {
                "disabled": true
            };
            this.sortableOptionsGeneralView = {
                "disabled": true
            };
            this.sortableOptionsStandardView = {
                "disabled": true
            };
            this.sortableOptionsPopupView = {
                "disabled": true
            };
        }
    }

    initAttachmentBars () {
        this.clsAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.standardClosureAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.clsAttachSettings );
        this.setupAttachBars( this.standardClosureAttachSettings );
    }

    checkIfTaskPlanExist () {
        if ( !this.isFromNcUIConfig && this.ncData && ( ( this.ncType.activateDis == 'F' && this.ncData.nclines ) || ( this.ncType.activateDis == 'T' && this.ncData.nclinesD ) ) ) {
            if ( this.ncType.activateDispositionManager == 'T' ) {
                if (this.ncLineItem) {
                    this.ncLineItem.isTaskPlanEnable = false;
                }
            } else {
                if ( this.ncType.activateDis == 'F' ) {
                    for ( let i = 0;i < this.ncData.nclines.length;i++ ) {
                        if ( this.ncData.nclines[i].detailTaskPlanReq == 'T' && this.ncData.nclinesCls[i]) {
                            this.ncData.nclinesCls[i].isTaskPlanEnable = true;
                        }
                    }
                } else {
                    for ( let i = 0;i < this.ncData.nclinesD.length;i++ ) {
                        if ( this.ncData.nclinesD[i].detailTaskPlanReq == 'T' && this.ncData.nclinesCls[i] ) {
                            this.ncData.nclinesCls[i].isTaskPlanEnable = true;
                        }
                    }
                }
            }
        }
    }

    assignViewDataSources ( generalView, standardView, NCDrawerView, popupView ) {
        this.assignUILayoutDataSources( generalView );
        this.assignUILayoutDataSources( standardView );
        this.assignUILayoutDataSources( NCDrawerView );
        this.assignUILayoutDataSources( popupView );
    }

    dataModified () {
        if ( this.ncRecord && this.ncRecord.ncsn && !this.dataLoading ) {
            this.domain.isNcUpdating = true;
            //Lock the record
            if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
                super.lockNc(this.ncRecord.ncsn);
            }
        }
    }

    drilldownRevisedBy() {
        this.domain.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.ncLineItem.loginid, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    defaultUiFields () {
        this.NCDrawerView = [

        ];
        this.popupView = [

        ];
        this.generalView = [
            {
                "id":             "letterAndLine",
                "elementType":    "input",
                "displayLabelID": "LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName": "ncLineItem",
                "bindValue":      "letterAndLine",
                "helpdoc_key":    "LETTER"
            },
            {
                "id":             "letterHighest",
                "elementType":    "input",
                "displayLabelID": "HIGHEST_LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName": "scope",
                "bindValue":      "highestLine",
                "helpdoc_key":    "HIGHEST_LETTER"
            },
            {
                "id":                      "loginId",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName":          "ncLineItem",
                "bindValue":               "loginid",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownRevisedBy",
                "helpdoc_key":             "REVISION_BY"
            },
            {
                "id":             "ndate",
                "elementType":    "input",
                "displayLabelID": "DATE_REVISED",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName": "ncLineItem",
                "bindValue":      "ndate",
                "helpdoc_key":    "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":             "lineQty",
                "elementType":    "number",
                "displayLabelID": "QUANTITY",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName": "ncLineItem",
                "bindValue":      "lineQty",
                "drawRedBorder":  false,
                "helpdoc_key":    "QUANTITY"
            },
            {
                "id":                "physicalQty",
                "elementType":       "number",
                "displayLabelID":    "PHYSICAL_QUANTITY",
                "isVisible":         true,
                "isReadOnly":        false,
                "width":             'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName":    "ncLineItem",
                "bindValue":         "physicalQty",
                "drawRedBorder":     false,
                "ngChangeEventName": "dataModified",
                "ngBlurEventName":   "isPhysicalQtyPositive",
                "helpdoc_key":       "PHYSICAL_QUANTITY"
            }
        ];

        this.standardView = [
            {
                "id":                      "clsCommentsText",
                "elementType":             "attachmentbarWithTextarea",
                "displayLabelID":          "CLS_COMMENTS",
                "isVisible":               true,
                "isReadOnly":              false,
                "isRequired":              false,
                "dataSourceName":          "ncLineItem",
                "bindValue":               "clsCommentsText",
                "attachmentSettingsName":  "clsAttachSettings",
                "attachmentSaveEventName": "saveClsCommentsAttachments",
                "ngChangeEventName":       "updateClsCommentsText",
                "drawRedBorder":           false,
                "zoomMemoEventName":       "openZoomMemoForm",
                "helpdoc_key":             "CLOSURE_COMMENTS"
            },
        ];

        if (this.isFromNcUIConfig && this.nctypesetupdomain) {
            [ ...this.generalView,
                ...this.standardView
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "nctypesetupdomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    loadNCClosureData () {
        this.bindDataToScreen();
    }

    /** bindDataToScreen binds the Nc Dispsotion information to the UI: Fields, grids and the Nc Dispsotion Objective attachment bar. */
    bindDataToScreen () {
        if ( !this.isFromNcUIConfig && this.ncRecord ) {
            this.sortLines();
            if ( this.ncRecord.ncSerials == 'T' || this.ncRecord.ncLotControlled == 'T' ) {
                this.loadSerialAssignGridWithData();
            }
            this.updateWithNcRecord(this.ncRecord);
            if ( this.ncData.nclinesCls && this.ncData.nclinesCls.length > 0 ) {
                let currentNumber = 0;
                if (currentNumber > -1) {
                    this.ncLineItem = this.getNCLine( currentNumber );
                    this.scope.currentNumber = currentNumber;
                } else {
                    if (this.domain.currentSelectedLetter) {
                        currentNumber = this.getCurrentSelectedLetterIndex();
                    }
                    this.ncLineItem = this.getNCLine( currentNumber );
                    this.scope.currentNumber = currentNumber;
                }
                this.scope.highestLine = this.ncData.nclinesCls[this.ncData.nclinesCls.length - 1].letterAndLine;
                this.scope.lineNumber = this.ncData.nclinesCls[this.ncData.nclinesCls.length - 1].lineNumber;
                this.ncLineItemOrig = jQuery.extend( true, {}, this.ncLineItem );
                this.getAllocatedBasedOnLetter(this);
                this.updateViews(this);
            } else {
                this.ncLineItem = {};
                this.scope.highestLine = 'A1';
                this.scope.lineNumber = 0;
            }
        }
        // this.formatDate();
        this.loadUILayout();
    }

    sortLines () {
        if (!this.isNullOrEmpty(this.ncData.nclines)) {
            this.ncData.nclines.splice(0, this.ncData.nclines.length, ...this.sortByLetter(this.ncData.nclines, item => item.ncLetter));
        }
        if (!this.isNullOrEmpty(this.ncData.nclinesD)) {
            this.ncData.nclinesD.splice(0, this.ncData.nclinesD.length, ...this.sortByLetter(this.ncData.nclinesD, item => item.letterAndLine));
        }
        if (!this.isNullOrEmpty(this.ncData.nclinesCls)) {
            this.ncData.nclinesCls.splice(0, this.ncData.nclinesCls.length, ...this.sortByLetter(this.ncData.nclinesCls, item => item.letterAndLine));
        }
    }

    getCurrentSelectedLetterIndex() {
        let index = 0;
        let letterLineList = this.ncData.nclinesCls.map(elem => elem.letterAndLine);
        if (!this.domain.currentSelectedLine) {
            this.domain.currentSelectedLine = 1;
        }
        index = letterLineList.indexOf(this.domain.currentSelectedLetter + this.domain.currentSelectedLine.toString());
        return index;
    }

    enableDisableFields () {
        this.isNcNonTraceable = ( this.ncRecord.ncSerials == 'F' && this.ncRecord.ncLotControlled == 'F' );
        $('#clsCommentsText').attr('contenteditable', !this.getIsStatusViewOnly());
        this.lookUpUIElementById.physicalQty.isReadOnly = ( !this.isNcNonTraceable || this.getIsStatusViewOnly() || this.readOnlyForSupplierRestrictedUser );
        if (this.ncRecord) {
            if ( this.ncPwAdmin.allowProcWcl == 'T' && this.ncRecord.ncStatus == 'WCL' && this.screenPerm && !this.readOnlyForSupplierRestrictedUser ) {
                this.domain.setProcessEnabled( true );
            } else {
                this.domain.setProcessEnabled( false );
            }
        }
    }

    drawAsterisks () {
        this.lookUpUIElementById.clsCommentsText.isRequired = false;
        if ( this.ncType.mustEnterClosureComment == "P" || this.ncType.mustEnterClosureComment == "M" ) {
            this.lookUpUIElementById.clsCommentsText.isRequired = true;
        }
    }

    isNullOrEmpty ( field ) {
        if ( field == '' || field == null || field == 0 ) {
            return true;
        }
        return false;
    }

    process () {
        let self = this;
        this.processClick = true;
        this.saveData().then( function () {
            let promise1 = self.loadCustomElementsDataForValidation(self.ncData.nclinesCls);
            Promise.all( [ promise1 ] ).then( () => {
                self.validateNclinesData();
            }, () => {
                deferred.reject( "nclines not valid" );
            } );
        } );
    }

    validateNclinesData ( continueWithEmptyComments ) {
        let self = this;
        this.origIdx = this.scope.currentNumber;
        for ( let i = 0; i < this.ncData.nclinesCls.length; i++ ) {
            this.scope.currentNumber = i;
            this.ncLineItem = this.getNCLine(i);
            if ( this.ncType.frcCmpltClsPop == 'T' && this.ncLineItem.popupComplete == 'F') {
                this.warningMessage = this.getVariMessage("POPUP_IS_INCOMPLETE");
                angular.element( '#warningMessNcClose' ).modal( 'show' );
                setTimeout(function() {
                    self.ncscope.$apply();
                });
                return false;
            }
            if ( this.lookUpUIElementById.clsCommentsText.isRequired && this.isNullOrEmpty( this.ncData.nclinesCls[i].closeMtsn ) ) {
                if ( this.ncType.mustEnterClosureComment == "P" ) {
                    this.lookUpUIElementById.clsCommentsText.drawRedBorder = true;
                    this.warningMessage = this.vari[0].CLS_COMMENTS_REQ + ": " + this.ncData.nclinesCls[i].letterAndLine;
                    angular.element( '#warningMessNcClose' ).modal( 'show' );
                    setTimeout(function() {
                        self.ncscope.$apply();
                    });
                    return false;
                } else if ( this.ncType.mustEnterClosureComment == "M" && !continueWithEmptyComments ) {
                    this.warningMessage = this.vari[0].CLS_COMMENTS_EMPTY_WARN + ": " + this.ncData.nclinesCls[i].letterAndLine + ". ";
                    angular.element( '#warnOnEmptyComment' ).modal( 'show' );
                    setTimeout(function() {
                        self.ncscope.$apply();
                    });
                    return false;
                }
            }
            this.validData = true;
            this.focusId = "";
            /* Custom Element validation starts */
            //Include all view except adminDrawerView
            this.generalView.forEach(function (element) {
                self.isCustomElementValid(element);
            });
            this.standardView.forEach(function (element) {
                self.isCustomElementValid(element);
            });
            this.popupView.forEach(function (element) {
                self.isCustomElementValid(element);
            });
            if (!this.validData) {
                angular.element('#warningMessNcClose').modal('show');
                this.loadCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber);
                this.updateViews(self);
                setTimeout(function() {
                    self.ncscope.$apply();
                });
                return false;
            }
            /* Custom Element validation ends */
        }
        //Total physical qty must be equal to nonconforming qty
        let physicalQty = 0;
        for ( let i = 0; i < this.ncData.nclinesCls.length; i++ ) {
            physicalQty = physicalQty + this.ncData.nclinesCls[i].physicalQty;
        }
        if (!this.compareDecimalEqual(physicalQty, this.ncRecord.ncQtyNc)) {
            this.warningMessage = this.vari[0].PHYSICAL_QTY_EQUALS_NC_QTY;
            angular.element( '#warningMessNcClose' ).modal( 'show' );
            setTimeout(function() {
                self.ncscope.$apply();
            });
            return false;
        }
        if ( this.scope.currentNumber != this.origIdx ) {
            this.scope.currentNumber = this.origIdx;
            this.ncLineItem = this.getNCLine(this.scope.currentNumber);
        }
        this.processToNextNcStatus();
    }

    saveData ( cleanup ) {
        let deferred = this.$q.defer();
        let promise = (!cleanup) ? this.saveConfigFromNcClosure() : this.$q.resolve([]);
        promise.then(() => {
            let ncLineList = angular.copy( this.ncData.nclinesCls );
            for ( var i = 0; i < ncLineList.length; i++ ) {
                ncLineList[i].ndate = this.dateToFrmtDate( ncLineList[i].ndate );

                if (this.domain.isNcUpdating && this.ncLineItem.ncLetter == ncLineList[i].ncLetter && this.ncLineItem.lineNumber == ncLineList[i].lineNumber) {
                    ncLineList[i].isLetterUpdating = "T";
                }
            }
            let params = {
                "ncLineClsList": ncLineList,
                "ncsn":          this.ncRecord.ncsn,
                "businessUnit":  this.userData.businessUnit,
                "loginId":       this.userData.loginId
            };

            if ( cleanup ) {
                super.saveAndCleanup( params, cleanup );
                deferred.resolve( [] );
            } else {
                let self = this;
                this.updateMemosTextForLetter();
                if (this.isPhysicalQtyGreaterThanNcQty()) {
                    let warningMessage = this.getVariMessage("NC_CLOSURE_QTY_VALIDATION");
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.doFocus("physicalQty");
                    return;
                }
                this.ncClosureService.saveNcClosure( params ).then( data => {
                    let dataaaaa = angular.copy(data);
                    $log.info( 'Received: ', dataaaaa );
                    let message = data.message;
                    if ( message ) {
                        self.warningMessage = self.getVariMessage(message);
                        angular.element( '#warningMessNcClose' ).modal( 'show' );
                        deferred.resolve([]);
                    } else {
                        let docRevision = this.getDocRevision(this.ncLineItem, data.ncLineClsList);

                        self.saveCustomElementsData(self.ncLineItem.ncLetter, self.ncLineItem.lineNumber, null, docRevision).then(() => {
                            self.ncData.nclinesCls = data.ncLineClsList;
                            self.sortLines();
                            super.ncDataWasSaved();
                            self.dataLoading = true;
                            self.domain.lineItemUpdated = true;
                            self.checkIfTaskPlanExist();
                            self.ncLineItem = self.getNCLine(self.scope.currentNumber);
                            self.ncLineItem.lineQty = self.getLineQtyFromNclineD(self.ncLineItem.letterAndLine);
                            self.domain.setNcData(self.ncData);
                            self.updateWithNcRecord(self.ncData.ncRecord);
                            if (!self.processClick) {
                                self.checkFromState();
                                let isAutoDisplayPopup67 = self.ncType ? (self.ncType.frcDsplyClsPop == 'T' && self.ncRecord.ncStatus == 'WCL' && self.ncType.typeClsPopup == 67) : false;
                                if (isAutoDisplayPopup67 && self.ncLineItem.popupComplete == 'F') {
                                    self.openPopup67();
                                }
                            }
                            self.updateViews(self).then(() => {
                                deferred.resolve([]);
                            });
                            setTimeout(function () {
                                self.dataLoading = false;
                            }, 250);
                        });
                    }
                } );
            }
        });
        return deferred.promise;
    }

    isPhysicalQtyGreaterThanNcQty() {
        let physicalQty = 0;
        for ( let i = 0; i < this.ncData.nclinesCls.length; i++ ) {
            physicalQty = physicalQty + this.ncData.nclinesCls[i].physicalQty;
        }

        let epsilon = Number.EPSILON;
        let qtyDifference = Math.abs(physicalQty - this.ncRecord.ncQtyNc);
        let largestQty = Math.max(Math.abs(physicalQty), Math.abs(this.ncRecord.ncQtyNc));

        if (qtyDifference >= 1 && physicalQty > this.ncRecord.ncQtyNc) {
            return true;
        } else {
            return false;
        }
        // physicalQty = Math.round((physicalQty + Number.EPSILON) * 100) / 100;
        // if (physicalQty > this.ncRecord.ncQtyNc) {
        //     return true;
        // } else {
        //     return false;
        // }
    }

    checkFromState () {
        if ( this.siState == "app.sourceinspection.sourcenccriteriaselect" ) {
            this.$state.go( 'app.sourceinspection.sourceresults' );
        }
        // else if (this.siState == "app.shopfloorexecution.sfeipinspect.sfeipinspectresult") {
        //     this.$state.go('app.shopfloorexecution.sfeipinspect.sfeipinspectresult');
        // }
        // else if ( this.siState == "app.shopfloorexecution.sfetestinspect.sfetestinspectnccreate" ) {
        //     this.$state.go( 'app.shopfloorexecution.sfetestinspect.sfetestinspectcreate' );
        // }
    }

    processToNextNcStatus () {
        let self = this;
        this.processToNextStatus();
    }

    loginIdModalClickOk () {
        this.ncRecord.ncWhoResp = this.assignToTemp;
        angular.element( '#loginIdModal' ).modal( 'hide' );
        if (this.doProcessToNextStatus) {
            this.processToNextStatus();
        } else {
            super.setHeaderInfo( this.ncRecord, this.parentScope );
            this.domain.isNcUpdating = true;
            super.saveNcData(this.ncRecord);
        }
    }

    loginIdModalClickCancel () {
        this.assignToTemp = null;
        angular.element( '#loginIdModal' ).modal( 'hide' );
    }

    clickWarningYes () {
        this.userAcceptedAllWarnings = true;
        angular.element( '#warningMessYesNoNcClose' ).modal( 'hide' );
        this.processToNextStatus(true);
    }

    processToNextStatus (warningAccepted) {
        $log.info( 'processToNextStatus' );
        let params = {
            "ncsn":                    this.ncRecord.ncsn,
            "businessUnit":            this.userData.businessUnit,
            "loginId":                 this.userData.loginId,
            "userAcceptedAllWarnings": this.userAcceptedAllWarnings,
            "warningAccepted":         warningAccepted ? true : false,
        };
        this.ncClosureService.processToNextNcStatus( params )
            .then( data => {
                if ( data.message && data.message != "OPERATION_COMPLETED" && data.message != "IP_MOD_LINK_CAN_NOT_BE_COMPLETED" && data.message != "RI_MOD_LINK_CAN_NOT_BE_COMPLETED" && !this.IsJsonString(data.message)) {
                    if (data.message == "DISPOSITION_PREVENT_CLOSURE_ON_WCL") {
                        this.ncScope.$emit("SET_WARNING_MESS", this.vari[0].DISPOSITION_PREVENT_CLOSURE_ON_WCL);
                        this.warningMessage = this.getVariMessage( data.message);
                        angular.element('#warningMessNcClose').modal('show');
                    } else if (data.message.includes(this.vari[0].A_CORRECTIVE_ACTION_DOCUMENT_IS_REQUIRED_BEFORE_PROCESSING_OF_THIS_NONCONFORMANCE_CAN_CONTINUE)) {
                        this.ncScope.$emit("SET_WARNING_MESS", data.message);
                        this.warningMessage = this.getVariMessage( data.message);
                        angular.element('#warningMessNcClose').modal('show');
                    } else {
                        this.userAcceptedAllWarnings = false;
                        this.warningMessage = this.vari[0][data.message];
                        if ( this.isNullOrEmpty( this.warningMessage ) ) {
                            this.warningMessage = this.vari[0].COULD_NOT_MOVE_TO_NEXT_NC_STATUS;
                        }

                        let msgElement = ( data.messageType == 'WARNING' ) ? '#warningMessYesNoNcClose' : '#warningMessNcClose';
                        angular.element( msgElement ).modal( 'show' );
                    }
                } else {
                    if (data.message == "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                        this.ncScope.$emit("SET_WARNING_MESS", this.vari[0].IP_MOD_LINK_CAN_NOT_BE_COMPLETED);
                        this.warningMessage = this.getVariMessage( data.message);
                        angular.element('#warningMessNcClose').modal('show');
                    }
                    if (data.message == "OPERATION_COMPLETED" && this.ncRecord.modLinkFrom == "IP" && this.stateName.includes("app.shopfloorexecution")) {
                        this.getUserPreference().then(() => {
                            if (this.ClockOffCompletingSFEOP) {
                                this.domain.externalDomain.offClockOffWarn = true;
                                runClockOff(this.userData.loginId, this.domain.externalDomain, this).then(result => {
                                    this.domain.externalDomain.offClockOffWarn = false;
                                    if ( result.clockedOff ) {
                                        this.getFinalClockState();
                                    }
                                });
                                const currentDate = new Date();
                                const timestamp = currentDate.getTime();
                                $log.info("This is the current time ", timestamp);
                            }
                        });
                    }

                    this.domain.failedLinkedRecMessage = "";
                    if (this.IsJsonString(data.message)) {
                        // Need to handle IP Messages as well like this. For that need to make server side change whe we have nothing to do
                        this.domain.failedLinkedRecMessage = data.message;
                    }
                    if (data.ncRecord) {
                        let reqParams = {
                            "ncnumber":       data.ncRecord.ncnumber,
                            "loginId":        this.userData.loginId,
                            "businessUnit":   this.userData.businessUnit,
                            "ncsn":           data.ncRecord.ncsn,
                            "siteCode":       data.ncRecord.siteCode,
                            "supplierNumber": data.ncRecord.ncSupplier,
                            "securityGroups": this.userData.securityGroups
                        };
                        this.ncClosureService.getNcRecord( reqParams )
                            .then( ncData => {
                                if ( ncData.message ) {
                                    this.ncScope.$emit("SET_WARNING_MESS", ncData.message);
                                    this.warningMessage = this.getVariMessage( ncData.message);
                                    angular.element('#warningMessNcClose').modal('show');
                                } else {
                                    this.domain.setNcData( ncData );
                                    this.ncRecord = ncData.ncRecord;
                                    this.updateWithNcRecord(this.ncRecord);
                                    if ( this.userData.restrictSupplier ) {
                                        this.getDefaultContacts();
                                    }
                                    // this.eraseRedBorders();
                                    this.changeState();
                                }
                            } );
                    }
                }
            } );
    }

    changeState () {
        if ( this.ncRecord.ncStatus == 'CLS' ) {
            // this.$state.go('app.nonconformance.ncclosure', {}, { reload: true });
            this.clearSelectedLetterAndLine();
            super.navigateToPage( 'ncclosure', {}, true );
            if ( this.siState == "app.sourceinspection.sourcenccriteriaselect" ) {
                this.$state.go( 'app.sourceinspection.sourceresults' );
            } else if ( this.siState == "app.shopfloorexecution.sfetestinspect.sfetestinspectnccreate" ) {
                let params = { "ncsn": this.ncRecord.ncsn,  "ncNumber": this.ncRecord.ncnumber, "ncStatus": this.ncRecord.ncStatus };
                this.$state.go('app.shopfloorexecution.sfetestinspect.sfetestinspectcreate', params);
            } else if (this.domain.isShopFloorNc) {
                this.ncScope.$emit('UPDATE_STEP_NC_STATUS');
            }
        }
    }

    getLineQtyFromNclineD ( letterAndLine ) {
        let lineQty = 0;
        if ( this.ncData.nclinesD ) {
            for ( let i = 0; i < this.ncData.nclinesD.length; i++ ) {
                if ( this.ncData.nclinesD[i].letterAndLine == letterAndLine ) {
                    lineQty = this.ncData.nclinesD[i].lineQty;
                    break;
                }
            }
        } else {
            for ( let i = 0; i < this.ncData.nclines.length; i++ ) {
                if ( ( this.ncData.nclines[i].ncletter + "1" ) == letterAndLine ) {
                    lineQty = this.ncData.nclines[i].lineQty;
                    break;
                }
            }
        }

        return lineQty;
    }

    getCurrentLineIndex ( letterAndLine ) {
        let index = 0;
        for ( let i = 0; i < this.ncData.nclinesCls.length; i++ ) {
            if ( this.ncData.nclinesCls[i].letterAndLine == letterAndLine ) {
                index = i;
            }
        }
        return index;
    }

    setActiveRecord ( index ) {
        $log.info( 'setActiveRecord' );
        if ( !this.isNullOrEmpty( this.ncData.nclinesCls ) && index != this.scope.currentNumber && index >= 0 && index < this.ncData.nclinesCls.length ) {
            let self = this;
            // No need to hit the server if nothing changed
            if (this.domain.isNcUpdating) {
                this.saveData().then( function () {
                    self.ncLineItem = self.getNCLine( index );
                    self.loadCustomElementsData(self.ncLineItem.ncLetter, self.ncLineItem.lineNumber);
                    self.domain.currentSelectedLetter = self.ncLineItem.ncLetter;
                    self.domain.currentSelectedLine = self.ncLineItem.lineNumber;
                    self.getAllocatedBasedOnLetter(self);
                    self.updateViews(self);
                } );
            } else {
                this.ncLineItem = this.getNCLine( index );
                this.loadCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber);
                this.domain.currentSelectedLetter = this.ncLineItem.ncLetter;
                this.domain.currentSelectedLine = this.ncLineItem.lineNumber;
                this.getAllocatedBasedOnLetter(self);
                this.updateViews(self);
            }
        }
    }

    clickPrevious () {
        this.setActiveRecord( this.scope.currentNumber - 1 );
    }

    clickNext () {
        this.setActiveRecord( this.scope.currentNumber + 1 );
    }

    clickFirst () {
        this.setActiveRecord( 0 );
    }

    clickLast () {
        if (this.ncData && this.ncData.nclinesCls) {
            this.setActiveRecord( this.ncData.nclinesCls.length - 1 );
        }
    }

    clickCancel () {
        $log.info( 'clickCancel' );
        // let currentIndex = this.getCurrentLineIndex(this.ncLineItem.letterAndLine);
        this.ncLineItem = this.ncData.nclinesCls[this.scope.currentNumber] = jQuery.extend( true, {}, this.ncLineItemOrig );
        this.loadCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber);
        this.updateViews(this);
    }

    getNCLine ( index ) {
        this.resetMemoTextFlags();
        let result = {};
        this.scope.currentNumber = -1;
        if ( index > -1 ) {
            if ( this.ncData.nclinesCls && this.ncData.nclinesCls.length > index ) {
                this.scope.currentNumber = index;
                result = this.ncData.nclinesCls[index];
            }
        }
        $log.info("getNCLine: ", result);
        return result;
    }

    updateViews (self) {
        $log.info( 'updateViews ncLineItem: ', self.ncLineItem );
        self.ncLineItem.lineQty = self.getLineQtyFromNclineD( self.ncLineItem.letterAndLine );
        let deferred = this.$q.defer();
        self.ncLineItemOrig = jQuery.extend( true, {}, self.ncLineItem );
        // this.formatDate();
        self.clsAttachSettings.attachmentGrp = self.ncLineItem.attachmentGrp;
        self.loadMemoTextForLetter(self).then( () => {
            $log.info("assignViewDataSources ncLineItem: ", self.ncLineItem);
            self.assignViewDataSources( self.generalView, self.standardView, self.NCDrawerView, self.popupView );
            deferred.resolve();
        });
        return deferred.promise;
    }

    updateMemosTextForLetter () {
        if ( this.ncLineItem.isTextRevised == 'T' ) {
            this.domain.setMemoText( this.ncLineItem.closeMtsn, this.ncLineItem.clsCommentsText );
        }
    }

    loadMemoTextForLetter (self) {
        $log.info("loadMemoTextForLetter start ncLineItem: ", self.ncLineItem);
        let descriptionMemoReqDto = {
            "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         self.ncLineItem.closeMtsn,
            "businessUnit": self.ncLineItem.businessUnit
        };

        let deferred = this.$q.defer();
        if ( descriptionMemoReqDto.mtsn != null && descriptionMemoReqDto.mtsn != 0 ) {
            let clMemoText = self.domain.getMemoText( descriptionMemoReqDto.mtsn );

            if ( clMemoText ) {
                self.ncLineItem.clsCommentsText = clMemoText;
                deferred.resolve();
                $log.info("loadMemoTextForLetter end ncLineItem: ", self.ncLineItem);
            } else {
                self.ncClosureService.getMemoText( descriptionMemoReqDto )
                    .then( data => {
                        self.ncLineItem.clsCommentsText = data.text;
                        self.domain.setMemoText( descriptionMemoReqDto.mtsn, data.text );
                        deferred.resolve();
                        $log.info("loadMemoTextForLetter end ncLineItem: ", self.ncLineItem);
                    } );
            }
        } else {
            self.ncLineItem.clsCommentsText = "";
            deferred.resolve();
            $log.info("loadMemoTextForLetter end ncLineItem: ", self.ncLineItem);
        }
        return deferred.promise;
    }

    saveClsCommentsAttachments ( attachmentGrp ) {
        this.ncLineItem.attachmentGrp = attachmentGrp;
        this.ncLineItem.isAttachmentRevised = 'T';
        this.dataModified();
    }

    updateClsCommentsText () {
        console.log( "updateClsCommentsText" );
        this.ncLineItem.isTextRevised = 'T';
        this.dataModified();
    }

    resetMemoTextFlags () {
        if ( this.ncData.nclinesCls ) {
            for ( let i = 0; i < this.ncData.nclinesCls.length; i++ ) {
                this.ncData.nclinesCls[i].isTextRevised = 'F';
                this.ncData.nclinesCls[i].isAttachmentRevised = 'F';
            }
        }
    }

    setScreenViewOnly () {
        this.setIsStatusViewOnly( true );
        this.clsAttachSettings.isViewOnly = true;
        $('#clsCommentsText').attr('contenteditable', false);
        setTimeout(()=>{
            if (this.customDataDivArray) {
                this.customDataDivArray.map(e =>{
                    $("#" + e).attr('contenteditable', false);
                });
            }
        });
        let combinedArrayOfAllSection = [ this.generalView, this.standardView, this.NCDrawerView, this.popupView ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
    }

    setIsStatusViewOnly ( disabled ) {
        this.isStatusViewOnly = disabled;
        this.domain.setProcessEnabled( !disabled );
        if (this.isStatusViewOnly) {
            if (this.ncRecord && this.ncRecord.ncsn > 0) {
                super.unlockNc(this.ncRecord.ncsn);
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
        let supplierRestrictionReadOnlyPromise = this.setReadOnlyFlagForSupplierRestrictedUser();
        Promise.all( [ loadCustomElementPromise, supplierRestrictionReadOnlyPromise ] ).then( () => {
            let ncType = this.ncType.typeCode;
            let typeRev = this.ncType.typeRev;
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     ncType,
                "typeRev":      typeRev,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout( params ).then( result => {
                if ( result && angular.isString( result.layoutObject ) ) {
                    let uiLayoutObj = angular.fromJson( result.layoutObject );
                    if ( uiLayoutObj ) {
                        $log.info( "Loading custom layout from server" );
                        let allSavedElements = super.createAndLoadLookUpMap( [ uiLayoutObj.generalView, uiLayoutObj.standardView, uiLayoutObj.NCDrawerView, uiLayoutObj.popupView ] );
                        let allDefaultElements = super.createAndLoadLookUpMap( [ this.generalView, this.standardView, this.NCDrawerView, this.popupView ] );
                        if ( uiLayoutObj.generalView ) {
                            this.generalView = this.mergeUiLayout( uiLayoutObj.generalView, this.generalView, allSavedElements, allDefaultElements );
                        }
                        if ( uiLayoutObj.standardView ) {
                            this.standardView = this.mergeUiLayout( uiLayoutObj.standardView, this.standardView, allSavedElements, allDefaultElements );
                        }
                        if ( uiLayoutObj.NCDrawerView ) {
                            this.NCDrawerView = this.mergeUiLayout( uiLayoutObj.NCDrawerView, this.NCDrawerView, allSavedElements, allDefaultElements );
                            this.originalNCDrawerView = [];
                            this.NCDrawerView.forEach(drawerRecord => {
                                this.originalNCDrawerView.push(drawerRecord);
                            });
                        }
                        if ( uiLayoutObj.popupView ) {
                            this.popupView = this.mergeUiLayout( uiLayoutObj.popupView, this.popupView, allSavedElements, allDefaultElements );
                        }
                    }
                } else {
                    $log.info( "using default UI Layout for screen:" + params.screenName + " type:" + ncType );
                    if ( result && result.message ) {
                        $log.warn( "Error from server on uiLoad: ", result.message );
                    }
                }
                this.assignViewDataSources( this.generalView, this.standardView, this.NCDrawerView, this.popupView );
                let combinedArrayOfAllSection = [ this.generalView, this.standardView, this.NCDrawerView, this.popupView ];
                this.disableIconsForViewOnlyUsers(combinedArrayOfAllSection);
                this.lookUpUIElementById = super.createAndLoadLookUpMap( combinedArrayOfAllSection );
                if ( this.isNullOrEmpty( this.ncData.nclinesD ) && !this.isFromNcUIConfig ) {
                    this.setScreenViewOnly();
                    this.isFirstLoad = true;
                }
                super.setHeaderInfo( this.ncRecord, this.parentScope );
                if ( this.isFromNcUIConfig ) {
                    this.setScreenViewOnly( true );
                } else if ( !this.userData.restrictSupplier ) {
                    if ( this.ncRecord && this.ncRecord.ncStatus ) {
                        if ( !this.domain.userHasEditAccess || !this.screenPerm || this.ncRecord.ncStatus != 'WCL' ||
                                this.ncData.recordAlreadyLocked == true || !this.domain.relatedNcTypeAllowsEdit) {
                            this.setScreenViewOnly();
                        }
                    } else {
                        this.setScreenViewOnly();
                    }
                } else if ( this.userData.restrictSupplier ) {
                    if ( this.ncRecord && this.ncRecord.ncStatus ) {
                        if ( !this.domain.userHasEditAccess || !this.screenPerm || this.ncRecord.ncStatus != 'WCL' || this.ncData.recordAlreadyLocked == true
                             || this.readOnlyForSupplierRestrictedUser ) {
                            this.setScreenViewOnly();
                        }
                    } else {
                        this.setScreenViewOnly();
                    }
                } else {
                    this.setScreenViewOnly();
                }

                if (!this.canEditThisRecord(this.ncRecord) || this.isShopFloorNcViewOnly()) {
                    this.setScreenViewOnly();
                }

                if (this.ncRecord && this.ncRecord.ncsn > 0) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(this.ncRecord.ncsn).then( data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else if ( data.isLocked && this.domain.lockedByOther) {
                                this.setScreenViewOnly();
                                if (data.lockedBy != this.userData.loginId) {
                                    let warningMessage = this.generateRecordLockInfoMessage(data);
                                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                }
                            } else {
                                if (this.notificationService) {
                                    this.notificationService.subscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                                }
                            }
                        }
                    });
                }
                if ( this.isFromNcUIConfig != true ) {
                    this.enableDisableFields();
                    this.loadCustomElementsData(this.ncLineItem.ncLetter, this.ncLineItem.lineNumber);
                }
                if (this.getIsStatusViewOnly() && (this.domain.isNCOnHold())) {
                    this.setScreenViewOnly();
                }
                // this.updateViews();
                this.drawAsterisks();
                this.domain.allAttachmentBarSettings = this.getAllAttachmentBarSettings();
            } );
        });
    }

    getAllAttachmentBarSettings () {
        let attachmentSettingsArray = [];
        this.generalView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.standardView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        this.popupView.forEach(element => attachmentSettingsArray.push(element.attachmentSettings));
        return attachmentSettingsArray.filter(settings => settings);
    }

    openTaskPlanning () {
        $log.info( 'openTaskPlanning' );
        this.saveData().then( () => {
            let params = {
                "currentLetter":    this.ncLineItem.ncLetter,
                "fromState":        this.$state.current.name,
                "recordIsViewOnly": this.getIsStatusViewOnly(),
                "lineNumber":       this.ncLineItem.lineNumber,
                "currentNumber":    this.scope.currentNumber
            };
            if (this.domain.isShopFloorNc) {
                this.$state.go('app.shopfloorexecution.sfenonconformance.sfenctaskplan', params);
            } else {
                this.$state.go('app.nonconformance.nctaskplan', params);
            }
        });
    }

    getDefaultContacts () {
        if ( this.ncRecord && this.ncRecord.ncSupplier ) {
            let params = {
                "supplier":     this.ncRecord.ncSupplier,
                "siteCode":     this.isNullOrEmpty( this.ncRecord.siteCode ) ? this.userData.businessUnitObj.defaultSiteCode : this.ncRecord.siteCode,
                "businessUnit": this.ncRecord.businessUnit
            };
            this.dataService.getSupplierDefaultContacts( params ).then( data =>{
                if ( data.data.message ) {
                    this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP;
                    angular.element( '#warningMessNcClose' ).modal( 'show' );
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

    /** Save UI layout configuration into the database */
    saveConfiguration () {
        // this.saveNcType().then( success => {
        //     if (success) {
        this.domain.setNcType(this.nctypesetupdomain.ncType);
        this.domain.ncTypeObject = this.nctypesetupdomain.ncType;
        this.ncType = this.domain.ncData.ncTypeObject ? this.domain.ncData.ncTypeObject : this.domain.getNcType();
        this.updateRecordsToElementsRelation();
        let ncType = this.ncType.typeCode;
        let typeRev = this.ncType.typeRev;
        let generalView = this.getViewWithoutDataSources( this.generalView );
        let standardView = this.getViewWithoutDataSources( this.standardView );
        let NCDrawerView = this.getViewWithoutDataSources( this.NCDrawerView );
        let popupView = this.getViewWithoutDataSources( this.popupView );

        let uiLayout = { "generalView": generalView, "standardView": standardView, "NCDrawerView": NCDrawerView, "popupView": popupView };
        let uiLayoutString = angular.toJson( uiLayout ); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     ncType,
            "typeRev":      typeRev,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info( "UI Layout save obj:", params );
        super.saveUILayout( params ).then( result => {
            if ( result.message ) {
                this.warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                angular.element( '#warningMessNcClose' ).modal( 'show' );
            }
        } );
        //     }
        // });
    }

    allocatedDeallocate () {
        angular.element( "#allocateDeallocate" ).modal( 'show' );
        this.traceGridConfig = this.getTraceGridConfig();
        this.assignGridConfig = this.getAssignGridConfig();
    }

    closeAllocateDeallocate () {
        this.saveData();
    }

    getSerialAssignGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncClosureService.getSerialAssignGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            e.component.selectRowsByIndexes( 0 );
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
            //     this.getStandardTextMemo(e.selectedRowsData[0]);
            // }
        };
        gridConfig.export = {
            "enabled": false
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
        gridConfig.columns = this.ncClosureService.getTraceGridColumns( this.vari[0] );
        gridConfig.height = 400;
        gridConfig.scrolling = {
            "mode": 'infinte'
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
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.columnChooser = {
            "visible": false,
            "enabled": false
        };
        return gridConfig;
    }

    /* Assign grid */
    getAssignGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncClosureService.getAssignGridColumns( this.vari[0] );
        gridConfig.height = 400;
        gridConfig.scrolling = {
            "mode": 'infinte'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClickForAssign', e );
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
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.columnChooser = {
            "visible": false,
            "enabled": false
        };
        return gridConfig;
    }

    setDataToGlobalVar ( e ) {
        this.moveData = e.component.getSelectedRowsData();
        this.eventObjFor = e;
    }

    moveTraceToAssign () {
        this.insertNcSerialCls( this.moveData );
    }

    moveAssignToTrace () {
        this.deleteNcSerialCls( this.moveData );
    }

    loadAllocateDeallocateTrace ( ncSerialMasterListBasedOnLetterForTrace ) {
        this.traceGridData = [];
        if ( ncSerialMasterListBasedOnLetterForTrace ) {
            for ( var i = 0; i < ncSerialMasterListBasedOnLetterForTrace.length; i++ ) {
                let element = {
                    "ncsn":         ncSerialMasterListBasedOnLetterForTrace[i].ncsn,
                    "ncLetter":     this.ncLineItem.ncLetter,
                    "serialNumber": ncSerialMasterListBasedOnLetterForTrace[i].sn,
                    "lotCode":      ncSerialMasterListBasedOnLetterForTrace[i].lotCode,
                    "dateCode":     ncSerialMasterListBasedOnLetterForTrace[i].dateCode,
                    "heatCode":     ncSerialMasterListBasedOnLetterForTrace[i].heatCode,
                    "businessUnit": ncSerialMasterListBasedOnLetterForTrace[i].businessUnit,
                    "quantity":     ncSerialMasterListBasedOnLetterForTrace[i].quantity,
                    "ncTransactSn": ncSerialMasterListBasedOnLetterForTrace[i].ncTransactSn
                };
                this.traceGridData.push( element );
            }
        }
    }

    loadAllocateDeallocateAssign ( ncSerialMasterListBasedOnLetterForAssign ) {
        this.assignGridData = [];
        if ( ncSerialMasterListBasedOnLetterForAssign ) {
            for ( var i = 0; i < ncSerialMasterListBasedOnLetterForAssign.length; i++ ) {
                let element = {
                    "ncsn":         ncSerialMasterListBasedOnLetterForAssign[i].ncsn,
                    "ncLetter":     this.ncLineItem.ncLetter,
                    "serialNumber": ncSerialMasterListBasedOnLetterForAssign[i].sn,
                    "lotCode":      ncSerialMasterListBasedOnLetterForAssign[i].lotCode,
                    "dateCode":     ncSerialMasterListBasedOnLetterForAssign[i].dateCode,
                    "heatCode":     ncSerialMasterListBasedOnLetterForAssign[i].heatCode,
                    "businessUnit": ncSerialMasterListBasedOnLetterForAssign[i].businessUnit,
                    "quantity":     ncSerialMasterListBasedOnLetterForAssign[i].quantity,
                    "ncTransactSn": ncSerialMasterListBasedOnLetterForAssign[i].ncTransactSn
                };
                this.assignGridData.push( element );
            }
        }
        this.serialAssignGridData = this.assignGridData;
    }

    getAllocatedBasedOnLetter (self, notUpdateViews) {
        if ( self.ncRecord.ncSerials == 'T' || self.ncRecord.ncLotControlled == 'T' ) {
            let params = {
                "ncsn":         self.ncRecord.ncsn,
                "businessUnit": self.userData.businessUnit,
                "ncLetter":     self.ncLineItem.ncLetter,
                "lineNumber":   self.ncLineItem.lineNumber
            };
            self.ncClosureService.getAllocatedBasedOnLetterForCls( params )
                .then( data => {
                    if ( data.message ) {
                        this.ncScope.$emit("SET_WARNING_MESS", data.message);
                        this.warningMessage = this.getVariMessage( data.message);
                        angular.element('#warningMessNcClose').modal('show');
                    } else {
                        if ( data.ncSerialMasterList || data.ncSerialMasterForUnassigned ) {
                            self.ncSerialMasterListBasedOnLetterForAssign = data.ncSerialMasterList;
                            self.ncSerialMasterListBasedOnLetterForTrace = data.ncSerialMasterForUnassigned;
                            self.loadAllocateDeallocateAssign( self.ncSerialMasterListBasedOnLetterForAssign );
                            self.loadAllocateDeallocateTrace( self.ncSerialMasterListBasedOnLetterForTrace );
                        }
                    }
                    self.updateQuantityBasedOnGrid();
                    if ( notUpdateViews ) {
                        //comment empyty block
                    } else {
                        self.updateViews(self);
                    }
                } );
        }
        self.updateViews(self);
    }

    insertNcSerialCls ( moveData ) {
        let ncSerailClsList = [];
        for ( var i = 0; i < moveData.length; i++ ) {
            let element = {
                "ncsn":         moveData[i].ncsn,
                "ncLetter":     moveData[i].ncLetter,
                "businessUnit": moveData[i].businessUnit,
                "ncTransactSn": moveData[i].ncTransactSn,
                "quantity":     moveData[i].quantity,
                "lineNumber":   this.ncLineItem.lineNumber
            };
            ncSerailClsList.push( element );
        }
        let params = {
            "ncSerialClsList": ncSerailClsList
        };
        let self = this;
        this.ncClosureService.saveNcSerialClsPerLetterPerTracebility( params )
            .then( data => {
                if ( data.message ) {
                    this.ncScope.$emit("SET_WARNING_MESS", data.message);
                    this.warningMessage = this.getVariMessage( data.message);
                    angular.element('#warningMessNcClose').modal('show');
                } else {
                    self.getAllocatedBasedOnLetter(self, true);
                    self.moveData = [];
                }
            } );
    }

    deleteNcSerialCls ( moveData ) {
        let ncSerailClsList = [];
        for ( var i = 0; i < moveData.length; i++ ) {
            let element = {
                "ncsn":         moveData[i].ncsn,
                "ncLetter":     moveData[i].ncLetter,
                "businessUnit": moveData[i].businessUnit,
                "ncTransactSn": moveData[i].ncTransactSn,
                "quantity":     moveData[i].quantity,
            };
            ncSerailClsList.push( element );
        }
        let params = {
            "ncSerialClsList": ncSerailClsList
        };
        let self = this;
        this.ncClosureService.deleteNcSerialCls( params )
            .then( data => {
                if ( data.message ) {
                    this.ncScope.$emit("SET_WARNING_MESS", data.message);
                    this.warningMessage = this.getVariMessage( data.message);
                    angular.element('#warningMessNcClose').modal('show');
                } else {
                    self.getAllocatedBasedOnLetter(self, true);
                    self.moveData = [];
                }
            } );
    }

    updateQuantityBasedOnGrid () {
        if ( this.serialAssignGridData && this.serialAssignGridData.length > 0 ) {
            let quantity = 0;
            for ( let i = 0; i < this.serialAssignGridData.length; i++ ) {
                quantity = quantity + this.serialAssignGridData[i].quantity;
            }
            this.ncLineItem.physicalQty = quantity;
            this.updateViews(this);
        } else if (this.serialAssignGridData && this.serialAssignGridData.length == 0 && !this.isNcNonTraceable) {
            //Set qty to 0 if user remove all assigned serial numbers
            this.ncLineItem.physicalQty = 0;
            this.updateViews(this);
        }
    }

    showStandardClosure () {
        this.standardClosureGridConfig = this.getStandardClosureGridConfig();
        this.standardClosureModalValue = '';
        this.ncClosureService.getStandardClosureData()
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.standardClosureGridData = data.standardClosure;

                    // this.domain.setCAList(this.caListGridData);
                }
            } );
        angular.element( '#standardClosureSelect' ).modal( 'show' );
    }

    getStandardClosureGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncClosureService.getStandardClosureGridColumns( this.vari[0] );
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            e.component.selectRowsByIndexes( 0 );
            let keys = e.component.getSelectedRowKeys();
            if (keys && keys.length > 0) {
                this.getStandardClosureMemoText( keys[0] );
            }
        };
        gridConfig.paging = {
            "pageSize": 3
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if ( angular.isObject( e ) && angular.isObject( e.selectedRowsData[0] ) ) {
                this.getStandardClosureMemoText( e.selectedRowsData[0] );
            }
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    getStandardClosureMemoText ( selectedRowData ) {
        $log.info( 'getStandardClosureMemo()', angular.toJson( selectedRowData ) );
        let standardClosureMemoReqDto = {
            "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         selectedRowData.standCloseMtsn,
            "businessUnit": selectedRowData.businessUnit
        };
        if ( standardClosureMemoReqDto.mtsn != null && standardClosureMemoReqDto.mtsn != 0 ) {
            this.ncClosureService.getMemoText( standardClosureMemoReqDto )
                .then( data => {
                    this.standardClosureModalValue = data.text;
                } );
        } else {
            this.standardClosureModalValue = '';
        }
        this.standardClosureAttachSettings.businessUnit = selectedRowData.businessUnit;
        this.standardClosureAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
    }

    appendStandardClosure() {
        let currentText = angular.copy(this.ncLineItem.clsCommentsText || "");
        currentText = currentText.replace(/<[^>]*>/g, '');
        if (currentText && this.standardClosureModalValue) {
            angular.element("#appendReplaceModal").modal("show");
        } else if (!this.standardClosureModalValue) {
            this.actuallyAppendStandardClosure('C');
        } else {
            this.actuallyAppendStandardClosure('R');
        }
    }

    actuallyAppendStandardClosure (appendOrReplace) {
        if ( this.standardClosureAttachSettings.attachmentGrp != 0 ) {
            var copyAttachmentsDTO = {
                "copyFromAttachmentDTO": {},
                "copyToAttachmentDTO":   {}
            };

            copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = this.standardClosureAttachSettings.moduleType;
            copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = this.standardClosureAttachSettings.businessUnit;
            copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = this.standardClosureAttachSettings.attachmentGrp;

            copyAttachmentsDTO.copyToAttachmentDTO.moduleType = this.clsAttachSettings.moduleType;
            copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
            copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.clsAttachSettings.businessUnit;
            copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = this.clsAttachSettings.attachmentGrp;

            this.dataService.copyAttachments( copyAttachmentsDTO )
                .then( result => {
                    this.ncLineItem.attachmentGrp = this.clsAttachSettings.attachmentGrp = result.data;
                    this.ncLineItem.isAttachmentRevised = 'T';
                } );
        }
        switch (appendOrReplace) {
            case "A":
                this.ncLineItem.clsCommentsText = ( this.ncLineItem.clsCommentsText  || '' ) + '\n' + ( this.standardClosureModalValue || '' );
                break;
            case "R":
                this.ncLineItem.clsCommentsText =  ( this.standardClosureModalValue || '' );
                break;
            default:
                break;
        }
        this.updateClsCommentsText();
    }

    handleReverse () {
        let self = this;
        let nextStatusAssignee = self.ncRecord.ncWhoResp;
        if (nextStatusAssignee === nextStatusAssignee.toLowerCase()) {
            self.ncRecord.ncWhoResp = nextStatusAssignee;
        } else {
            let params = {
                "businessUnit":  self.userData.businessUnit,
                "approvalGroup": nextStatusAssignee
            };
            self.ncClosureService.getApprovalData(params)
                .then(appData => {
                    if (appData.message) {
                        if (self.vari[0][appData.message]) {
                            self.warningMessage = self.vari[0][appData.message];
                        } else {
                            self.warningMessage = appData.message;
                        }
                        //angular.element( '#warningMessNcDisp' ).modal( 'show' );
                        self.displayErrorMessage(self.warningMessage);
                    } else {
                        self.loginIdGridData = appData.loginIdList;
                        if (self.loginIdGridData && self.loginIdGridData.length > 0) {
                            self.loginIdGridConfig = self.getLoginIdGridConfig();
                            self.doProcessToNextStatus = false;
                            angular.element('#loginIdModal').modal('show');
                        } else {
                            self.ncRecord.ncWhoResp = appData.approvalGroup;
                            super.setHeaderInfo( this.ncRecord, this.parentScope );
                            this.domain.isNcUpdating = true;
                            super.saveNcData(this.ncRecord);
                        }
                    }
                });
        }
    }

    getLoginIdGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncClosureService.getLoginIdGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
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

    contWithoutSave() {
        this.continueWithoutSaving = true;
        angular.element('#warnOnUnSavedData').modal('hide');
        if (this.goingToStateWithoutSaving) {
            cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                this.domain.isNcUpdating = false;
                this.domain.isNcCreating = false;
                this.domain.isNcCreateInit = false;
                this.ncLineItem = this.ncData.nclinesCls[this.scope.currentNumber] = jQuery.extend( true, {}, this.ncLineItemOrig );
                if (this.ncRecord.ncsn) {
                    super.unlockNc(this.ncRecord.ncsn, true);
                    if (this.ncRecord) {
                        this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                    }
                }
                this.timeout(() => {
                    this.$state.go(this.goingToStateWithoutSaving, {});
                }, 100);
            });
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        if ( this.ncRecord ) {
            switch ( eventType ) {
                case "stateChange": {
                    if (event) {
                        // Done button is enabled and User is not allowed to change state without clicking the Done button.
                        if (this.canClickDone() && !this.domain.isDoneButtonClicked && this.ncRecord && this.ncRecord.ncsn
                            && (this.invalidGoingToStateForSFETestInspection() || this.invalidGoingToStateForSNTestInspection())) {
                            event.preventDefault();
                            let message = this.getVariMessage("PLEASE_COMPLETE_THE_NONCONFORMANCE_PROCESS_BY_HITTING_DONE_BUTTON");
                            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            break;
                        }
                        //warn user if data is not saved
                        if (!this.isFromNcUIConfig && this.ncRecord && this.ncRecord.ncsn && !this.continueWithoutSaving && this.domain.isNcUpdating) {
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
                    let isFromSfeIp = this.domain.previousState && this.domain.previousState.url == "/sfeipinspectresult";
                    if (((!super.getGoingToState().includes("app.nonconformance") && !super.getGoingToState().includes("app.shopfloorexecution.sfenonconformance"))
                            || super.getGoingToState().includes("app.nonconformance.nclist") || super.getGoingToState().includes("app.shopfloorexecution.sfenonconformance.sfenclist"))
                        && this.ncRecord && this.ncRecord.ncsn && !isFromSfeIp) {
                        super.unlockNc(this.ncRecord.ncsn, true);
                        this.domain.stateToReturn = null;
                        this.domain.previousState = null;
                    } else {
                        // this.updateMemosTextForLetter();
                    }
                    this.domain.lockedByOther = false;
                    if (this.ncRecord) {
                        this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                    }
                    doLogout = false;
                    break;
                }
                case "tip:download":
                    if ( this.clsAttachSettings.viewingDoc || this.standardClosureAttachSettings.viewingDoc ) {
                        this.clsAttachSettings.viewingDoc = false;
                        this.standardClosureAttachSettings.viewingDoc = false;
                        doLogout = true;
                    }
                    break;
                case "unloadHandler":
                    super.cleanup("unloadHandler");
                    break;
                case "tip:logout":
                    super.cleanup();
                    if ( this.ncRecord && this.ncRecord.ncsn > 0 ) {
                        this.saveData( true );
                        super.unlockNc(this.ncRecord.ncsn, true);
                        if (this.ncRecord) {
                            this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                        }
                    }
                    doLogout = false;
                    break;
            }
        }
        return doLogout;
    }

    openZoomMemoForm ( element ) {
        this.zoomElement = element;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    displayErrorMessage ( message ) {
        this.warningMessage = message;
        angular.element( '#warningMessNcClose' ).modal( 'show' );
    }

    getEditorConfigForStandardCls() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.standardClosureModalValue',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    clickWarningYesDynamic() {
        var self = this;
        let index = this.savedDataWarningMsgs.findIndex(function (element) {
            return element[0] == self.focusId;
        });

        if (index > -1) {
            this.savedDataWarningMsgs.splice(index, 1);
        }
        angular.element('#warningMessYesNoNcCloseDynamic').modal('hide');
        this.showNextWarningMessage();
    }

    clickWarningNoDynamic() {
        angular.element('#warningMessYesNoNcCloseDynamic').modal('hide');
        this.focusId = "";
    }

    showNextWarningMessage() {
        if (this.savedDataWarningMsgs.length) {
            let key = this.savedDataWarningMsgs[0][0];
            let ekey = this.savedDataWarningMsgs[0][1];
            let dkey = this.domain.displayLabelID[key];

            this.focusId = key;
            let createWarningMessage = this.vari[0][ekey];
            this.warningMessageDynamic = createWarningMessage.replace("%1%", this.vari[0][dkey]);
            angular.element('#warningMessYesNoNcCloseDynamic').modal('show');
        } else {
            this.userAcceptedAllWarnings = true;
            this.processToNextStatus();
        }
    }

    IsJsonString(str) {
        try {
            JSON.parse(str);
        } catch (e) {
            return false;
        }
        return true;
    }

    handleValidationErrors(message) {
        let errors;
        let isJson = true;
        let self = this;
        try {
            errors = JSON.parse(message);
        } catch (e) {
            isJson = false;
        }
        if (message.indexOf("exception") >= 0 || !isJson) {
            if (this.vari[0][message]) {
                this.warningMessage = this.vari[0][message];
            } else {
                this.warningMessage = message;
            }
            angular.element('#warningMessNcClose').modal('show');
        } else {
            this.focusId = "";
            let validData = true;
            this.savedDataWarningMsgs = [];

            let str = "";
            let errorMsg = "";
            let ekey = "";
            let dkey = "";

            this.headerMessage = this.ncRecord.modLinkFrom == "RI" ? this.vari[0].RECEIVER_INSPECTION_CAN_NOT_BE_CLOSED_DUE_TO_FOLLOWING_REASONS : (this.ncRecord.modLinkFrom == "IP" ? this.vari[0].INPROCESS_INSPECTION_CAN_NOT_BE_CLOSED_DUE_TO_FOLLOWING_REASONS : "");

            Object.keys(errors).forEach(key => {
                let valType = errors[key][0];
                if (valType == 'V' || valType == 'N') {
                    validData = false;
                    ekey = errors[key][1];
                    str = self.vari[0][ekey];
                    dkey = self.domain.displayLabelID[key];
                    if (ekey == "CANNOT_COMPLETE_INSP_WITH_NO_CRIT_STATUS" || ekey == "CANNOT_COMPLETE_INSP_WITH_FAILED_CRIT") {
                        errorMsg += (str.replace("%1%", key) + '\n');
                    } else {
                        errorMsg += (str.replace("%1%", self.vari[0][dkey]) + '\n');
                    }
                    if (self.focusId == "") {
                        self.focusId = key;
                    }
                } else {
                    ekey = errors[key][1];
                    let pair = [ key, ekey ];
                    self.savedDataWarningMsgs.push(pair);
                }
            });

            if (!validData) {
                // If there are Errors, user cannot continue.
                this.savedDataWarningMsgs = [];
                this.warningMessageDynamic = errorMsg;
                angular.element('#warningMessNcCloseDynamic').modal('show');
            } else {
                // If there are Warnings, user must accept them to continue
                if (this.savedDataWarningMsgs != []) {
                    this.showNextWarningMessage();
                }
            }
        }
    }

    isPhysicalQtyPositive() {
        if (this.isFromNcUIConfig) {
            return;
        }
        if (this.ncData.nclinesCls[this.scope.currentNumber].physicalQty < 0) {
            let warningMessage = this.getVariMessage("ONLY_POSITIVE_VALUES_ARE_ALLOWED");
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            this.doFocus("physicalQty");
        }
    }

    getNcLineDofCurrentCls() {
        let ncLineDList = lodash.get(this, 'domain.ncData.nclinesD', []);
        let currentClsNcLineD = ncLineDList.find(item => item.ncLetter == this.ncLineItem.ncLetter && item.lineNumber == this.ncLineItem.lineNumber);
        return !this.isNullOrUndefined(currentClsNcLineD) ? currentClsNcLineD : {};
    }

    isEligibleToInitUpdateConfigFromClosure(ncType, ncLineItem) {
        let dispCodeList = lodash.get(this, 'domain.ncData.ncPreDispCodes', []);
        return this.isEligibleToInitUpdateTC(ncLineItem, dispCodeList) && lodash.get(ncType, 'allowConfigUpdateWcl', null) == 'T';
    }

    saveConfigFromNcClosure() {
        this.domain.updateConfigFromModalPromise = this.$q.defer();
        let ncType = this.ncType;
        let ncLineItem = this.getNcLineDofCurrentCls();
        if (this.isEligibleToInitUpdateConfigFromClosure(ncType, ncLineItem)) {
            let serialList = this.ncSerialMasterListBasedOnLetterForAssign.map(item => item.sn);
            let ncPartNumber = lodash.get(this, 'domain.ncData.ncPn');
            let subAssyPartNum = lodash.get(ncLineItem, 'dispPn');
            let subAssySerialNum = lodash.get(ncLineItem, 'dispPnSn');
            this.initiateUpdateConfiguration(serialList, ncPartNumber, subAssyPartNum, subAssySerialNum);
        } else {
            this.domain.updateConfigFromModalPromise.resolve([]);
        }
        return this.domain.updateConfigFromModalPromise.promise;
    }

    allowNavNextLine() {
        if ( !this.isNullOrEmpty( this.ncData.nclinesCls )
        && (this.scope.currentNumber != null || this.scope.currentNumber != undefined)
        && this.ncData.nclinesCls.length - 1 > this.scope.currentNumber
        && !this.isFromNcUIConfig ) {
            return false;
        }
        return true;
    }

    allowNavPreviousLine() {
        if ( !this.isNullOrEmpty( this.ncData.nclinesCls )
        && (this.scope.currentNumber != null || this.scope.currentNumber != undefined)
        && this.scope.currentNumber > 0
        && !this.isFromNcUIConfig ) {
            return false;
        }
        return true;
    }

    getUserPreference () {
        let params = {
            "loginId": this.userData.loginId,
        };
        return this.dataService.getUserPref( params ).then( result =>{
            if ( result.data.ldata ) {
                let userPrefdata = JSON.parse( result.data.ldata );
                this.enableDefaultOperationCodeForNewTC = userPrefdata.enableDefaultOperationCodeForNewTC;
                this.defaultOperationCode = userPrefdata.defaultOperationCode;
                this.promptWhenSNAssignTCCreateIsInited = userPrefdata.promptWhenSNAssignTCCreateIsInited;
                this.ClockOffCompletingSFEOP = userPrefdata.ClockOffCompletingSFEOP;
            } else {
                this.enableDefaultOperationCodeForNewTC = false;
                this.defaultOperationCode = '';
                this.promptWhenSNAssignTCCreateIsInited = false;
                this.ClockOffCompletingSFEOP = false;
            }
        } );
    }

    getFinalClockState() {
        let self = this;
        this.clockStatePromise = this.dataService.getSfeClockState().then(data => {
            $log.info('getClockState: ', data);
            if (data.data.message) {
                self.warningMessageDynamic = self.getVariMessage(data.data.message);
                angular.element('#warningMessNcCloseDynamic').modal('show');
            } else {
                self.domain.externalDomain.sfeClockState = data.data.clock;
            }
        });
    }
}

export default ncClosureController;
