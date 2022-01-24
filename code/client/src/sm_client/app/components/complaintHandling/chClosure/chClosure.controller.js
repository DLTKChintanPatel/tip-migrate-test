// LINT_TAG 4932F761526B4D344032AC364A0AB9B0072C1C36C62D7A5434263E3E3786BE47
'use strict';
import $log from 'hlog';
import ComplaintHandlingController from '../complainthandling.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance } from '../../grid/grid.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { openStandardTextFindForm } from '../../common/standardTextFindForm/standardTextFindForm.controller';
import lodash from 'lodash';

class chClosureController extends ComplaintHandlingController {
    constructor ( chClosureService, dataService, $state, complainthandlingdomain, $stateParams, $q, $scope, $compile, $location, $timeout, chTypeDomain, messageDialogBoxService, notificationService ) {
        super( 'chClosure', dataService, complainthandlingdomain, chClosureService, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService, notificationService );
        this.stateName = $state.current.name;
        // this.siState = this.domain.getSiStateData();
        this.processClick = false;
        this.chClosureService = chClosureService;
        this.chScope = $scope;
        this.$q = $q;
        this.lookUp = {};
        this.siState = this.domain.getSiStateData();
        this.parentScope = $scope.$parent.$parent.vm;
        this.standardDispoGridContainer = 'standardDispoGridContainer';
        this.loginIdContainer = 'loginIdContainer';
        this.location = $location;
        this.scope = {};
        this.chLineItem = {};
        this.scope.currentNumber = 0;
        this.isFirstLoad = false;
        this.isTaskPlanEnable = false;
        this.isFromChUIConfig = false;
        this.domain.sName = this.lastDotName(this.$state.current.name);
        if ( this.$state.current.name.includes('chtypeuiconfig') ) {
            this.isFromChUIConfig = true;
            this.domain.clear();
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
        } else {
            if (this.domain.isAuthorizedAccess) {
                this.validateUnAuthorizedAccess("CHtsClosure503");
            }
        }

        this.hasClosureTabEditAccess = this.setClosureEditAccess();
        this.defaultContacts = [];
        this.chLineItemOrig = {};
        this.userAcceptedAllWarnings = false;

        this.setIsStatusViewOnly( false );
        this.loadData( this );

        $scope.$on( 'tip:logout', () => {
            $log.info( "chClosure tip:logout" );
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
        $scope.$on( 'CH_RECORD_CHANGED', function () {
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
            // self.activate();
        } );

        $scope.$on( 'RECORD_CHANGED', function () {
            //Called from UI config tab of CH Type Setup
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
        } );

        $scope.$on('SAVE_CONFIGURATION', function () {
            self.saveConfiguration();
        });

        $scope.$on( 'CH_RECORD_SAVE', function () {
            self.saveData();
        } );
        //        $scope.$on( 'CH_RECORD_REVERSE', ( event, args ) => {
        //            self.reverseRecord( args.newChStatus );
        //        } );
        $scope.$on( 'CH_RECORD_PROCESS', function () {
            self.process();
        } );

        this.closureTextElement = {
            "id":         "taclosuretext",
            "isReadOnly": true,
            "dataSource": this,
            "bindValue":  "standardClosureModalValue"
        };

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("CHClosureId", displayAdminPane);

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.domain.isChUpdating) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element( '#warningMessChClose' ).modal( 'show' );
            }
        });

        $scope.$on( 'CREATE_LINKED_CA', function () {
            //Called from UI config tab of CH Type Setup
            self.createCa(self.scope.currentNumber);
        } );

        $scope.$on( 'CREATE_LINKED_NC', function () {
            //Called from UI config tab of CH Type Setup
            self.createNc(self.scope.currentNumber);
        } );

        $scope.$on('UI_CONFIG_LANGUAGE_CHANGED', () => {
            this.setLanguageFromUiConfiguration();
        });
    }

    setLanguageFromUiConfiguration() {
        const lang = lodash.get(this, "chTypeDomain.localizationService.modifiedLang", null);
        if (lang) {
            this.vari = [ lang ];
        }
    }

    loadData ( self ) {
        // No need to check where it came from, chList always loads current record
        self.dataLoading = true;
        this.chData = this.domain.getChData();
        this.chRecord = this.chData.chRecord;
        this.chType = this.chData.chTypeObject ? this.chData.chTypeObject : this.domain.getChType();
        this.chPwAdmin = this.domain.getPwadmin();
        if ( this.userData.restrictSupplier ) {
            this.getDefaultContacts();
        }
        if ( ( this.chRecord && this.chRecord.chsn ) || this.isFromChUIConfig ) {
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
        this.loadCHClosureData();
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions () {
        let self = this;
        this.sortableOptionsCHDrawer = {
            "connectWith": '#CHClosureId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        () => {
                self.chTypeDomain.recordEdited = true;
            },
        };
        this.sortableOptionsGeneralView = {
            "connectWith": '#CHClosureId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        () => {
                self.chTypeDomain.recordEdited = true;
            },
        };
        this.sortableOptionsStandardView = {
            "connectWith": '#CHClosureId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
            "stop":        () => {
                self.chTypeDomain.recordEdited = true;
            },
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
        }
    }

    initAttachmentBars () {
        this.clsAttachSettings = {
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

        this.standardClosureAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "CH",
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

    assignViewDataSources ( generalView, standardView, CHDrawerView ) {
        this.assignUILayoutDataSources( generalView );
        this.assignUILayoutDataSources( standardView );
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

    drilldownRevisedBy() {
        this.domain.findFormLoaded.tipinfodrilldownform = true;
        this.timeout(() => {
            this.viewInfoDrilldown(this.chLineItem.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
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
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName": "chLineItem",
                "bindValue":      "chLetter",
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
                "bindValue":      "letterHighest",
                "helpdoc_key":    "HIGHEST_LETTER"
            },
            {
                "id":             "revision",
                "elementType":    "number",
                "displayLabelID": "REVISION",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName": "chLineItem",
                "bindValue":      "revision",
                "drawRedBorder":  false,
                "helpdoc_key":    "REVISION"
            },
            {
                "id":                      "whoModified",
                "elementType":             "mixedcaseinput",
                "displayLabelID":          "REVISED_BY",
                "isVisible":               true,
                "isReadOnly":              true,
                "width":                   'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName":          "chLineItem",
                "bindValue":               "whoModified",
                "isDrilldown":             true,
                "drilldownClickEventName": "drilldownRevisedBy",
                "helpdoc_key":             "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                "id":             "dateModified",
                "elementType":    "input",
                "displayLabelID": "DATE_REVISED",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName": "chLineItem",
                "bindValue":      "dateModified",
                "helpdoc_key":    "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                "id":             "lineQty",
                "elementType":    "number",
                "displayLabelID": "QUANTITY",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName": "chLineItem",
                "bindValue":      "lineQty",
                "drawRedBorder":  false,
                "helpdoc_key":    "QUANTITY"
            },
            {
                "id":                "shipDate",
                "elementType":       "date",
                "displayLabelID":    "SHIP_DATE",
                "isVisible":         true,
                "isReadOnly":        false,
                "width":             'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName":    "chLineItem",
                "bindValue":         "shipDate",
                "drawRedBorder":     false,
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "DATE_SHIPPED"
            },
            {
                "id":                "trackingNumber",
                "elementType":       "input",
                "displayLabelID":    "TRACKING_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "maxlength":         30,
                "width":             'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName":    "chLineItem",
                "bindValue":         "trackingNumber",
                "drawRedBorder":     false,
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "TRACKING_NUMBER"
            },
            {
                "id":                "customerNotified",
                "elementType":       "checkbox",
                "displayLabelID":    "CUSTOMER_NOTIFIED",
                "isVisible":         true,
                "isReadOnly":        false,
                "width":             'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName":    "chLineItem",
                "bindValue":         "customerNotified",
                "drawRedBorder":     false,
                "ngChangeEventName": "dataModified",
                "helpdoc_key":       "CUSTOMER_NOTIFIED"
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
                "dataSourceName":          "chLineItem",
                "bindValue":               "clsCommentsText",
                "attachmentSettingsName":  "clsAttachSettings",
                "attachmentSaveEventName": "saveClsCommentsAttachments",
                "ngChangeEventName":       "updateClsCommentsText",
                "drawRedBorder":           false,
                "zoomMemoEventName":       "openZoomMemoForm",
                "helpdoc_key":             "CLOSURE_COMMENTS"
            },
        ];

        if (this.isFromChUIConfig && this.chTypeDomain) {
            [ ...this.generalView,
                ...this.standardView
            ]
                .forEach(element => {
                    if (element) {
                        element.localizationServiceName = "chTypeDomain.localizationService";
                        element.labelEditEnabled = this.userData.isWebAdmin;
                    }
                });
        }
    }

    loadCHClosureData () {
        this.bindDataToScreen();
    }

    /** bindDataToScreen binds the Ch Dispsotion information to the UI: Fields, grids and the Ch Dispsotion Objective attachment bar. */
    bindDataToScreen () {
        if ( !this.isFromChUIConfig && this.chRecord ) {
            this.updateWithChRecord(this.chRecord);
            if ( this.chData.chClosures && this.chData.chClosures.length > 0 ) {
                this.chLineItem = this.getCHLine( 0 );
                this.scope.currentNumber = 0;
                this.scope.letterHighest = this.chData.chClosures[this.chData.chClosures.length - 1].chLetter;
                this.chLineItemOrig = jQuery.extend( true, {}, this.chLineItem );
                this.updateViews(this);
            } else {
                this.chLineItem = {};
                this.scope.currentNumber = -1;
                this.creatingCH = true;
            }
        }
        // this.formatDate();
        this.loadUILayout();
    }

    enableDisableFields () {
        this.isChNonTraceable = this.chRecord.chSerials == 'F';
        if ( this.chPwAdmin.allowProcWcl == 'T' && this.chRecord.chStatus == 'WCL' ) {
            this.domain.setProcessEnabled( true );
        }
    }

    drawAsterisks () {
        this.lookUpUIElementById.clsCommentsText.isRequired = false;
        if ( this.chType.mustEnterClosureComment == "P" || this.chType.mustEnterClosureComment == "M" ) {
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
            self.validateChClosureata();
        } );
    }

    validateChClosureata ( continueWithEmptyComments ) {
        // for ( let i = 0; i < this.chData.chClosures.length; i++ ) {
        //     if ( this.lookUpUIElementById.clsCommentsText.isRequired && this.isNullOrEmpty( this.chData.chClosures[i].closeMtsn ) ) {
        //         if ( this.chType.mustEnterClosureComment == "P" ) {
        //             this.lookUpUIElementById.clsCommentsText.drawRedBorder = true;
        //             this.warningMessage = this.vari[0].CLS_COMMENTS_REQ + ": " + this.chData.chClosures[i].letterAndLine;
        //             angular.element( '#warningMessChClose' ).modal( 'show' );
        //             return false;
        //         } else if ( this.chType.mustEnterClosureComment == "M" && !continueWithEmptyComments ) {
        //             this.warningMessage = this.vari[0].CLS_COMMENTS_EMPTY_WARN + ": " + this.chData.chClosures[i].letterAndLine + ". ";
        //             angular.element( '#warnOnEmptyComment' ).modal( 'show' );
        //             return false;
        //         }
        //     }
        // }
        this.processToNextChStatus();
    }

    saveData ( cleanup ) {
        let chLineList = angular.copy( this.chData.chClosures );
        for ( var i = 0; i < chLineList.length; i++ ) {
            chLineList[i].shipDate = this.dateToFrmtDate( chLineList[i].shipDate );
        }
        let params = {
            "chClosures":   chLineList,
            "chsn":         this.chRecord.chsn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId
        };

        //this.domain.clearMemoText();
        let deferred = this.$q.defer();

        if ( cleanup ) {
            super.saveAndCleanup( params, cleanup );
            deferred.resolve( [] );
        } else {
            let self = this;
            this.chClosureService.saveChClosure( params ).then( data => {
                let dataaaaa = angular.copy(data);
                $log.info( 'Received: ', dataaaaa );
                let message = data.message;
                if ( message ) {
                    self.warningMessage = self.getVariMessage(message);
                    angular.element( '#warningMessChClose' ).modal( 'show' );
                } else {
                    self.chData.chClosures = data.chClosures;
                    super.chDataWasSaved ();
                    self.dataLoading = true;
                    self.saveCustomElementsData(self.chLineItem.chLetter);
                    self.chLineItem = self.getCHLine( self.scope.currentNumber );
                    // self.chLineItem.lineQty = self.getLineQtyFromChlineD( self.chLineItem.letterAndLine );
                    self.domain.setChData( self.chData );
                    self.updateWithChRecord(self.chData.chRecord);
                    if ( !self.processClick ) {
                        self.checkFromState();
                    }
                    self.updateViews(self).then( () => {
                        deferred.resolve();
                    });
                    setTimeout( function () {
                        self.dataLoading = false;
                    }, 250 );
                }
            } );
        }
        return deferred.promise;
    }

    checkFromState () {
        if ( this.siState == "app.sourceinspection.sourcenccriteriaselect" ) {
            this.$state.go( 'app.sourceinspection.sourceresults' );
        } else if ( this.siState == "app.shopfloorexecution.sfetestinspect.sfetestinspectnccreate" ) {
            this.$state.go( 'app.shopfloorexecution.sfetestinspect.sfetestinspectcreate' );
        } else if (this.siState == "app.shopfloorexecution.sfeipinspect.sfeipinspectresult") {
            this.$state.go('app.shopfloorexecution.sfeipinspect.sfeipinspectresult');
        }
    }

    processToNextChStatus () {
        let self = this;
        if ( this.chType.dfltApprGrpWcl && this.chType.dfltApprGrpWcl === this.chType.dfltApprGrpWcl.toLowerCase() ) {
            this.chRecord.chWhoResp = this.chType.dfltApprGrpWcl;
            this.processToNextStatus();
        } else if ( this.chType.dfltApprGrpWcl ) {
            let params = {
                "businessUnit":  this.userData.businessUnit,
                "approvalGroup": this.chType.dfltApprGrpWcl
            };
            this.chClosureService.getApprovalData( params )
                .then( data => {
                    if ( data.message ) {
                        if (self.vari[0][data.message]) {
                            self.warningMessage = self.vari[0][data.message];
                        } else {
                            self.warningMessage = data.message;
                        }
                        angular.element( '#warningMessChClose' ).modal( 'show' );
                    } else {
                        this.loginIdGridData = data.loginIdList;
                        if ( this.loginIdGridData && this.loginIdGridData.length > 0 ) {
                            this.loginIdGridConfig = this.getLoginIdGridConfig();
                            angular.element( '#loginIdModal' ).modal( 'show' );
                        } else {
                            this.chRecord.chWhoResp = data.approvalGroup;
                            this.processToNextStatus();
                        }
                    }
                } );
        } else {
            this.processToNextStatus();
        }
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
        gridConfig.columns = this.chClosureService.getLetterListGridColumns( this.vari[0] );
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
        this.chClosureService.getChLetterList(params).then(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.data.message] : data.data.message;
                angular.element('#warningMessChClose').modal('show');
            } else {
                this.letterListGridData = data.chLetterList;
            }
        });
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

    clickWarningYes () {
        this.userAcceptedAllWarnings = true;
        angular.element( '#warningMessYesNoChClose' ).modal( 'hide' );
        this.processToNextStatus();
    }

    processToNextStatus () {
        $log.info( 'processToNextStatus' );
        let self = this;
        let params = {
            "chsn":                    this.chRecord.chsn,
            "businessUnit":            this.userData.businessUnit,
            "loginId":                 this.userData.loginId,
            "userAcceptedAllWarnings": this.userAcceptedAllWarnings,
        };
        this.chClosureService.processToNextChStatus( params )
            .then( data => {
                if ( data.message && data.message == "LINKED_CA_MUST_BE_CLOSED_PRIOR_TO_CH_CLOSE") {
                    this.userAcceptedAllWarnings = false;
                    this.warningMessage = this.vari[0][data.message];
                    this.warningMessage = this.warningMessage.replace("%1%", data.openLinkedItems);
                    angular.element( '#warningMessChClose' ).modal( 'show' );
                } else if ( data.message && data.message == "LINKED_NC_MUST_BE_CLOSED_PRIOR_TO_CH_CLOSE") {
                    this.userAcceptedAllWarnings = false;
                    this.warningMessage = this.vari[0][data.message];
                    this.warningMessage = this.warningMessage.replace("%1%", data.openLinkedItems);
                    angular.element( '#warningMessChClose' ).modal( 'show' );
                } else {
                    if (data.message) {
                        this.chScope.$emit("SET_WARNING_MESS", this.getVariMessage(data.message));
                        angular.element('#warningMess').modal('show');
                    } else {
                        let reqParams = {
                            "chnumber":       data.chRecord.chnumber,
                            "loginId":        this.userData.loginId,
                            "businessUnit":   this.userData.businessUnit,
                            "chsn":           data.chRecord.chsn,
                            "siteCode":       data.chRecord.siteCode,
                            "supplierNumber": data.chRecord.chSupplier,
                            "securityGroups": this.userData.securityGroups
                        };
                        this.chClosureService.getChRecord( reqParams )
                            .then( chData => {
                                if ( chData.message ) {
                                    if (self.vari[0][chData.message]) {
                                        self.warningMessage = self.vari[0][chData.message];
                                    } else {
                                        self.warningMessage = chData.message;
                                    }
                                    angular.element( '#warningMessChClose' ).modal( 'show' );
                                } else {
                                    this.domain.setChData( chData );
                                    this.chRecord = chData.chRecord;
                                    this.updateWithChRecord(this.chRecord);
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
        if ( this.chRecord.chStatus == 'CLS' ) {
            // this.$state.go('app.complainthandling.chclosure', {}, { reload: true });
            super.navigateToPage( 'chclosure', {}, true );
            if ( this.siState == "app.sourceinspection.sourcenccriteriaselect" ) {
                this.$state.go( 'app.sourceinspection.sourceresults' );
            } else if ( this.siState == "app.shopfloorexecution.sfetestinspect.sfetestinspectnccreate" ) {
                this.$state.go( 'app.shopfloorexecution.sfetestinspect.sfetestinspectcreate' );
            }
        }
    }

    setActiveRecord ( index ) {
        $log.info( 'setActiveRecord' );
        if ( !this.isNullOrEmpty( this.chData.chClosures ) && index != this.scope.currentNumber && index >= 0 && index < this.chData.chClosures.length ) {
            let self = this;
            // No need to hit the server if nothing changed
            if (this.domain.isChUpdating) {
                this.saveData().then( function () {
                    self.chLineItem = self.getCHLine( index );
                    self.loadCustomElementsData(self.chLineItem.chLetter, self.chLineItem.lineNumber);
                    self.updateViews(self);
                } );
            } else {
                this.chLineItem = this.getCHLine( index );
                this.loadCustomElementsData(this.chLineItem.chLetter, this.chLineItem.lineNumber);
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
        this.setActiveRecord( this.chData.chClosures.length - 1 );
    }

    allowPrev() {
        return this.scope && this.scope.currentNumber > 0;
    }

    allowNext() {
        return this.scope && this.chData && this.chData.chClosures && this.scope.currentNumber  <  this.chData.chClosures.length - 1;
    }

    clickCancel () {
        $log.info( 'clickCancel' );
        // let currentIndex = this.getCurrentLineIndex(this.ncLineItem.letterAndLine);
        this.chLineItem = this.chData.chClosures[this.scope.currentNumber] = jQuery.extend( true, {}, this.chLineItemOrig );
        this.loadCustomElementsData(this.chLineItem.chLetter);
        this.updateViews(this);
    }

    getCHLine ( index ) {
        this.resetMemoTextFlags();
        let result = {};
        this.scope.currentNumber = -1;
        if ( index > -1 ) {
            if ( this.chData.chClosures && this.chData.chClosures.length > index ) {
                this.scope.currentNumber = index;
                result = this.chData.chClosures[index];
            }
        }
        $log.info("getCHLine: ", result);
        return result;
    }

    updateViews (self) {
        $log.info( 'updateViews chLineItem: ', self.chLineItem );
        // self.chLineItem.lineQty = self.getLineQtyFromChlineD( self.chLineItem.letterAndLine );
        let deferred = this.$q.defer();
        self.chLineItemOrig = jQuery.extend( true, {}, self.chLineItem );
        this.formatDate();
        self.clsAttachSettings.attachmentGrp = self.chLineItem.attachmentGrp;
        self.loadMemoTextForLetter(self).then( () => {
            $log.info("assignViewDataSources chLineItem: ", self.chLineItem);
            self.assignViewDataSources( self.generalView, self.standardView, self.CHDrawerView );
            deferred.resolve();
        });
        return deferred.promise;
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate() {
        if (this.chLineItem) {
            this.chLineItem.shipDate = this.chLineItem.shipDate ? this.frmtDateToDate(this.chLineItem.shipDate) : null;
        }
    }

    updateMemosTextForLetter () {
        if ( this.chLineItem.isTextRevised == 'T' ) {
            this.domain.setMemoText( this.chLineItem.closeMtsn, this.chLineItem.clsCommentsText );
        }
    }

    loadMemoTextForLetter (self) {
        $log.info("loadMemoTextForLetter start chLineItem: ", self.chLineItem);
        let descriptionMemoReqDto = {
            "moduleType":   "CH",
            "rStatus":      "A",
            "mtsn":         self.chLineItem.closeMtsn,
            "businessUnit": self.chLineItem.businessUnit
        };

        let deferred = this.$q.defer();
        if ( descriptionMemoReqDto.mtsn != null && descriptionMemoReqDto.mtsn != 0 ) {
            let clMemoText = self.domain.getMemoText( descriptionMemoReqDto.mtsn );

            if ( clMemoText ) {
                self.chLineItem.clsCommentsText = clMemoText;
                deferred.resolve();
                $log.info("loadMemoTextForLetter end chLineItem: ", self.chLineItem);
            } else {
                self.chClosureService.getMemoText( descriptionMemoReqDto )
                    .then( data => {
                        self.chLineItem.clsCommentsText = data.text;
                        self.domain.setMemoText( descriptionMemoReqDto.mtsn, data.text );
                        deferred.resolve();
                        $log.info("loadMemoTextForLetter end chLineItem: ", self.chLineItem);
                    } );
            }
        } else {
            self.chLineItem.clsCommentsText = "";
            deferred.resolve();
            $log.info("loadMemoTextForLetter end chLineItem: ", self.chLineItem);
        }
        return deferred.promise;
    }

    saveClsCommentsAttachments ( attachmentGrp ) {
        this.chLineItem.attachmentGrp = attachmentGrp;
        this.chLineItem.isAttachmentRevised = 'T';
        this.dataModified();
    }

    updateClsCommentsText () {
        console.log( "updateClsCommentsText" );
        this.chLineItem.isTextRevised = 'T';
        this.dataModified();
    }

    resetMemoTextFlags () {
        if ( this.chData.chClosures ) {
            for ( let i = 0; i < this.chData.chClosures.length; i++ ) {
                this.chData.chClosures[i].isTextRevised = 'F';
                this.chData.chClosures[i].isAttachmentRevised = 'F';
            }
        }
    }

    setScreenViewOnly () {
        this.setIsStatusViewOnly( true );
        this.clsAttachSettings.isViewOnly = true;
        $('#clsCommentsText').attr('contenteditable', false);
        let combinedArrayOfAllSection = [ this.generalView, this.standardView, this.CHDrawerView ];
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
            let chType = this.chType.chType;
            let typeRev = this.chType.typeRev;
            let params = {
                "loginId":      this.userData.loginId,
                "screenName":   this.name,
                "typeCode":     chType,
                "typeRev":      typeRev,
                "businessUnit": this.userData.businessUnit
            };
            super.loadUILayout( params ).then( result => {
                if ( result && angular.isString( result.layoutObject ) ) {
                    let uiLayoutObj = angular.fromJson( result.layoutObject );
                    if ( uiLayoutObj ) {
                        $log.info( "Loading custom layout from server" );
                        let allSavedElements = super.createAndLoadLookUpMap( [ uiLayoutObj.generalView, uiLayoutObj.standardView, uiLayoutObj.CHDrawerView ] );
                        let allDefaultElements = super.createAndLoadLookUpMap( [ this.generalView, this.standardView, this.CHDrawerView ] );
                        if ( uiLayoutObj.generalView ) {
                            this.generalView = this.mergeUiLayout( uiLayoutObj.generalView, this.generalView, allSavedElements, allDefaultElements );
                        }
                        if ( uiLayoutObj.standardView ) {
                            this.standardView = this.mergeUiLayout( uiLayoutObj.standardView, this.standardView, allSavedElements, allDefaultElements );
                        }
                        if ( uiLayoutObj.CHDrawerView ) {
                            this.CHDrawerView = this.mergeUiLayout( uiLayoutObj.CHDrawerView, this.CHDrawerView, allSavedElements, allDefaultElements );
                        }
                    }
                } else {
                    $log.info( "using default UI Layout for screen:" + params.screenName + " type:" + chType );
                    if ( result && result.message ) {
                        $log.warn( "Error from server on uiLoad: ", result.message );
                    }
                }
                this.assignViewDataSources( this.generalView, this.standardView, this.CHDrawerView );
                let combinedArrayOfAllSection = [ this.generalView, this.standardView, this.CHDrawerView ];
                this.lookUpUIElementById = super.createAndLoadLookUpMap( combinedArrayOfAllSection );
                if ( this.isNullOrEmpty( this.chData.chClosures ) && !this.isFromChUIConfig ) {
                    this.setScreenViewOnly();
                    this.isFirstLoad = true;
                }
                super.setHeaderInfo( this.chRecord, this.parentScope );
                if ( this.isFromChUIConfig ) {
                    this.setIsStatusViewOnly( true );
                } else if ( !this.userData.restrictSupplier ) {
                    if ( this.chRecord && this.chRecord.chStatus ) {
                        if ( !this.domain.userHasEditAccess || this.chRecord.chStatus != 'WCL' || this.chData.recordAlreadyLocked == true
                                || !this.hasClosureTabEditAccess || !this.domain.relatedChTypeAllowsEdit) {
                            this.setScreenViewOnly();
                        }
                    } else {
                        this.setScreenViewOnly();
                    }
                } else if ( this.userData.restrictSupplier ) {
                    if ( this.chRecord && this.chRecord.chStatus ) {
                        if ( !this.domain.userHasEditAccess || this.chRecord.chStatus != 'WCL' || this.chData.recordAlreadyLocked == true || !this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, this.chRecord.chWhoResp, this.enums.MODULE_NAME.CH )
                                || !this.hasClosureTabEditAccess || !this.domain.relatedChTypeAllowsEdit) {
                            this.setScreenViewOnly();
                        }
                    } else {
                        this.setScreenViewOnly();
                    }
                } else {
                    this.setScreenViewOnly();
                }

                if (!this.canEditThisRecord(this.chRecord)) {
                    this.setScreenViewOnly();
                }

                if (this.chRecord && this.chRecord.chsn > 0) {
                    this.checkRecordLockStatus(this.chRecord.chsn).then( data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
                                this.warningMessage = this.getVariMessage(data.message);
                                angular.element('#warningMessChClose').modal('show');
                            } else if ( data.isLocked && this.domain.lockedByOther) {
                                this.setScreenViewOnly();
                                if (data.lockedBy != this.userData.loginId) {
                                    this.warningMessage = this.generateRecordLockInfoMessage(data);
                                    angular.element('#warningMessChClose').modal('show');
                                }
                            } else {
                                this.subscribeRecordLockUpdate(this.chRecord);
                            }
                        }
                    });
                }
                if ( this.isFromChUIConfig != true ) {
                    this.enableDisableFields();
                    this.loadCustomElementsData(this.chLineItem.chLetter);
                } else {
                    this.setScreenViewOnly();
                }
                $('#clsCommentsText').attr('contenteditable', !this.lookUpUIElementById["clsCommentsText"].isReadOnly);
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
        return attachmentSettingsArray.filter(settings => settings);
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
                    angular.element( '#warningMessChClose' ).modal( 'show' );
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
        let CHDrawerView = this.getViewWithoutDataSources( this.CHDrawerView );

        let uiLayout = { "generalView": generalView, "standardView": standardView, "CHDrawerView": CHDrawerView };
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
        super.saveUILayout( params ).then( result => {
            if ( result.message ) {
                this.warningMessage = this.vari[0].ERROR_SAVING_UI_LAYOUT + result.message;
                angular.element( '#warningMessChClose' ).modal( 'show' );
            }
        } );
        //     }
        // });
    }

    openStandardTextFind() {
        let copyToAttachmentDTO = {
            "moduleType":    this.clsAttachSettings.moduleType,
            "rStatus":       "A",
            "businessUnit":  this.clsAttachSettings.businessUnit,
            "attachmentGrp": this.clsAttachSettings.attachmentGrp
        };
        this.domain.findFormLoaded.tipstandardtextfindform = true;
        this.timeout(() => {
            angular.element( '#standardTextQuery' ).modal( 'show' );
            openStandardTextFindForm( this, this.userData.businessUnit, "appliesToChClose", copyToAttachmentDTO );
        }, 0);
    }

    standardTextFindFormGridClickOK ( memo, attachmentGrp, attachmentGrpUpdated ) {
        angular.element( '#standardTextQuery' ).modal( 'hide' );
        if ( this.chLineItem.clsCommentsText ) {
            this.chLineItem.clsCommentsText = this.chLineItem.clsCommentsText + "\n" + memo;
        } else {
            this.chLineItem.clsCommentsText = memo;
        }
        if (attachmentGrpUpdated) {
            this.clsAttachSettings.attachmentGrp = attachmentGrp;
            this.chLineItem.attachmentGrp = attachmentGrp;
            this.chLineItem.isAttachmentRevised = 'T';
        }
        this.chLineItem.isTextRevised = 'T';
        this.dataModified();
    }

    getLoginIdGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.chClosureService.getLoginIdGridColumns( this.vari[0] );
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
                        this.updateMemosTextForLetter();
                    }
                    this.domain.lockedByOther = false;
                    this.notificationService.unsubscribe("CH" + this.chRecord.chsn + this.userData.businessUnit, this);
                    doLogout = false;
                    break;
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
                    if ( this.chRecord && this.chRecord.chsn > 0 ) {
                        this.saveData( true );
                        super.unlockCh( this.chRecord.chsn );
                        this.domain.lockedByOther = false;
                        this.notificationService.unsubscribe("CH" + this.chRecord.chsn + this.userData.businessUnit, this);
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
        angular.element( '#warningMessChClose' ).modal( 'show' );
    }

    setClosureEditAccess() {
        return (!this.objectIsEmpty(this.userData.menuAccessMap.CHtsClosure503) && this.userData.menuAccessMap.CHtsClosure503.accessType == 'E');
    }
}

export default chClosureController;
