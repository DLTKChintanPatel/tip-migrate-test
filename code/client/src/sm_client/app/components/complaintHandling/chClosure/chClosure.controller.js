// LINT_TAG 157FE0962B204AD630D2981C5641CBA1CABEE648A9DA30E60686B3DA2EBA7172
'use strict';
import $log from 'hlog';
import ComplaintHandlingController from '../complainthandling.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance } from '../../grid/grid.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';

class chClosureController extends ComplaintHandlingController {
    constructor ( chClosureService, dataService, $state, complainthandlingdomain, $stateParams, $q, $scope, $compile, $location, $timeout, chTypeDomain ) {
        super( 'chClosure', dataService, complainthandlingdomain, chClosureService, $state, $stateParams, $q, $scope, $compile, $timeout, $location );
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
        this.serialAssignGridContainer = 'serialAssignGridContainer';
        this.traceGridContainer = 'traceGridContainer';
        this.assignGridContainer = 'assignGridContainer';
        this.loginIdContainer = 'loginIdContainer';
        this.serialAssignGridData = [];
        this.location = $location;
        this.scope = {};
        this.chLineItem = {};
        this.scope.currentNumber = 0;
        this.isFirstLoad = false;
        this.isTaskPlanEnable = false;
        this.isFromChUIConfig = false;
        if ( this.$state.current.name.includes('chtypeuiconfig') ) {
            this.isFromChUIConfig = true;
            this.domain.clear();
            this.chTypeDomain = chTypeDomain;
            this.domain.setChType(this.chTypeDomain.currentSelectedRecord);
            $scope.$on('CH_TYPE_RECORD_CHANGED', () => {
                this.$state.go(this.stateName, {}, { "reload": this.stateName });
            });
            $scope.$on('CH_SHOW_HISTORY_CHANGED', () => {
                this.$state.go(this.stateName, {}, { "reload": this.stateName });
            });
        }
        this.defaultContacts = [];
        this.traceGridData = [];
        this.assignGridData = [];
        this.chLineItemOrig = {};
        this.chSerialMasterListBasedOnLetterForAssign = [];
        this.chSerialMasterListBasedOnLetterForTrace = [];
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

        $scope.$on( 'CH_MODIFY_KEY_DATA_UPDATED', () => {
            this.getAllocatedBasedOnLetter();
        } );
        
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
        this.handleAdminUIPaneOpenClose("CHClosureId",displayAdminPane);

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
            self.serialAssignGridConfig = self.getSerialAssignGridConfig();
        });
        if( self.vari ) {
            self.serialAssignGridConfig = self.getSerialAssignGridConfig();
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
        this.checkIfTaskPlanExist();
    }

    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions () {
        this.sortableOptionsCHDrawer = {
            "connectWith": '#CHClosureId .tipitem',
            'ui-floating': true,
            "helper": 'clone',
        };
        this.sortableOptionsGeneralView = {
            "connectWith": '#CHClosureId .tipitem',
            'ui-floating': true,
            "helper": 'clone'
        };
        this.sortableOptionsStandardView = {
            "connectWith": '#CHClosureId .tipitem',
            'ui-floating': true,
            "helper": 'clone'
        };

        if ( this.userData.isWebAdmin == false ) {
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

    checkIfTaskPlanExist () {
        if ( !this.isFromChUIConfig && this.chData && ( ( this.chType.activateDis == 'F' && this.chData.chlines ) || ( this.chType.activateDis == 'T' && this.chData.chlinesD ) ) ) {
            if ( this.chType.activateDispositionManager == 'T' ) {
                this.isTaskPlanEnable = false;
            } else {
                if ( this.chType.activateDis == 'F' ) {
                    for ( let i = 0;i < this.chData.chlines.length;i++ ) {
                        if ( this.chData.chlines[i].detailTaskPlanReq == 'T' ) {
                            this.isTaskPlanEnable = true;
                            break;
                        }
                    }
                } else {
                    for ( let i = 0;i < this.chData.chlinesD.length;i++ ) {
                        if ( this.chData.chlinesD[i].detailTaskPlanReq == 'T' ) {
                            this.isTaskPlanEnable = true;
                            break;
                        }
                    }
                }
            }
        }
    }

    assignViewDataSources ( generalView, standardView, CHDrawerView ) {
        this.assignUILayoutDataSources( generalView );
        this.assignUILayoutDataSources( standardView );
        this.assignUILayoutDataSources( CHDrawerView );
    }

    dataModified () {
        if ( this.chRecord.chsn && !this.dataLoading ) {
            this.domain.isChUpdating = true;
        }
    }

    drilldownRevisedBy() {
        this.viewInfoDrilldown(this.chLineItem.loginid, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    defaultUiFields () {
        this.CHDrawerView = [

        ];
        this.generalView = [
            {
                "id":             "letterAndLine",
                "elementType":    "input",
                "displayLabelID": "LETTER",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName": "chLineItem",
                "bindValue":      "letterAndLine",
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
            },
            {
                "id":             "loginId",
                "elementType":    "mixedcaseinput",
                "displayLabelID": "REVISED_BY",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName": "chLineItem",
                "bindValue":      "loginid",
                "isDrilldown":    true,
                "drilldownClickEventName": "drilldownRevisedBy"
            },
            {
                "id":             "ndate",
                "elementType":    "input",
                "displayLabelID": "DATE_REVISED",
                "isVisible":      true,
                "isReadOnly":     true,
                "width":          'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName": "chLineItem",
                "bindValue":      "ndate",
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
                "drawRedBorder":  false
            },
            {
                "id":                "physicalQty",
                "elementType":       "number",
                "displayLabelID":    "PHYSICAL_QUANTITY",
                "isVisible":         true,
                "isReadOnly":        false,
                "width":             'col-xs-6 col-sm-3 col-md-3',
                "dataSourceName":    "chLineItem",
                "bindValue":         "physicalQty",
                "drawRedBorder":     false,
                "ngChangeEventName": "dataModified",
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
                "zoomMemoEventName":       "openZoomMemoForm"
            },
        ];
    }

    loadCHClosureData () {
        this.bindDataToScreen();
    }

    /** bindDataToScreen binds the Ch Dispsotion information to the UI: Fields, grids and the Ch Dispsotion Objective attachment bar. */
    bindDataToScreen () {
        if ( !this.isFromChUIConfig && this.chRecord ) {
            if ( this.chRecord.chSerials == 'T' || this.chRecord.chLotControlled == 'T' ) {
                this.loadSerialAssignGridWithData();
            }
            this.updateWithChRecord(this.chRecord);
            if ( this.chData.chlinesCls && this.chData.chlinesCls.length > 0 ) {
                this.chLineItem = this.getCHLine( 0 );
                this.scope.currentNumber = 0;
                this.scope.highestLine = this.chData.chlinesCls[this.chData.chlinesCls.length - 1].letterAndLine;
                this.scope.lineNumber = this.chData.chlinesCls[this.chData.chlinesCls.length - 1].lineNumber;
                this.chLineItemOrig = jQuery.extend( true, {}, this.chLineItem );
                this.getAllocatedBasedOnLetter(this);
                this.updateViews(this);
            } else {
                this.chLineItem = {};
                this.scope.highestLine = 'A1';
                this.scope.lineNumber = 0;
            }
        }
        // this.formatDate();
        this.loadUILayout();
    }

    enableDisableFields () {
        this.isChNonTraceable = ( this.chRecord.chSerials == 'F' && this.chRecord.chLotControlled == 'F' );
        this.lookUpUIElementById.physicalQty.isReadOnly = ( !this.isChNonTraceable || this.getIsStatusViewOnly() );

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
            self.validateChlinesData();
        } );
    }

    validateChlinesData ( continueWithEmptyComments ) {
        for ( let i = 0; i < this.chData.chlinesCls.length; i++ ) {
            if ( this.lookUpUIElementById.clsCommentsText.isRequired && this.isNullOrEmpty( this.chData.chlinesCls[i].closeMtsn ) ) {
                if ( this.chType.mustEnterClosureComment == "P" ) {
                    this.lookUpUIElementById.clsCommentsText.drawRedBorder = true;
                    this.warningMessage = this.vari[0].CLS_COMMENTS_REQ + ": " + this.chData.chlinesCls[i].letterAndLine;
                    angular.element( '#warningMessChClose' ).modal( 'show' );
                    return false;
                } else if ( this.chType.mustEnterClosureComment == "M" && !continueWithEmptyComments ) {
                    this.warningMessage = this.vari[0].CLS_COMMENTS_EMPTY_WARN + ": " + this.chData.chlinesCls[i].letterAndLine + ". ";
                    angular.element( '#warnOnEmptyComment' ).modal( 'show' );
                    return false;
                }
            }
            if ( this.getLineQtyFromChlineD( this.chData.chlinesCls[i].letterAndLine ) > this.chData.chlinesCls[i].physicalQty ) {
                this.lookUpUIElementById.physicalQty.drawRedBorder = true;
                this.warningMessage = this.vari[0].PHYSICAL_QTY_VALIDATION + ": " + this.chData.chlinesCls[i].letterAndLine;
                angular.element( '#warningMessChClose' ).modal( 'show' );
                return false;
            }
        }
        this.processToNextChStatus();
    }

    saveData ( cleanup ) {
        let chLineList = angular.copy( this.chData.chlinesCls );
        for ( var i = 0; i < chLineList.length; i++ ) {
            chLineList[i].ndate = this.dateToFrmtDate( chLineList[i].ndate );
        }
        let params = {
            "chLineClsList": chLineList,
            "chsn":          this.chRecord.chsn,
            "businessUnit":  this.userData.businessUnit,
            "loginId":       this.userData.loginId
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
                    self.chData.chlinesCls = data.chLineClsList;
                    super.chDataWasSaved ();
                    self.dataLoading = true;
                    self.saveCustomElementsData(self.chLineItem.chLetter, self.chLineItem.lineNumber);
                    self.chLineItem = self.getCHLine( self.scope.currentNumber );
                    self.chLineItem.lineQty = self.getLineQtyFromChlineD( self.chLineItem.letterAndLine );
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
        }
        else if(this.siState == "app.shopfloorexecution.sfeipinspect.sfeipinspectresult"){
            this.$state.go('app.shopfloorexecution.sfeipinspect.sfeipinspectresult');
        }
    }

    processToNextChStatus () {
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
                        this.warningMessage = data.message;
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
        let params = {
            "chsn":                    this.chRecord.chsn,
            "businessUnit":            this.userData.businessUnit,
            "loginId":                 this.userData.loginId,
            "userAcceptedAllWarnings": this.userAcceptedAllWarnings,
        };
        this.chClosureService.processToNextChStatus( params )
            .then( data => {
                if ( data.message && data.message != "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                    this.userAcceptedAllWarnings = false;
                    this.warningMessage = this.vari[0][data.message];
                    if ( this.isNullOrEmpty( this.warningMessage ) ) {
                        this.warningMessage = this.vari[0].COULD_NOT_MOVE_TO_NEXT_CH_STATUS;
                    }

                    let msgElement = ( data.messageType == 'WARNING' ) ? '#warningMessYesNoChClose' : '#warningMessChClose';
                    angular.element( msgElement ).modal( 'show' );
                } else {
                    if(data.message == "IP_MOD_LINK_CAN_NOT_BE_COMPLETED"){
                        this.chScope.$emit("SET_WARNING_MESS",this.vari[0].IP_MOD_LINK_CAN_NOT_BE_COMPLETED);
                        angular.element('#warningMess').modal('show'); 
                    }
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

    getLineQtyFromChlineD ( letterAndLine ) {
        let lineQty = 0;
        if ( this.chData.chlinesD ) {
            for ( let i = 0; i < this.chData.chlinesD.length; i++ ) {
                if ( this.chData.chlinesD[i].letterAndLine == letterAndLine ) {
                    lineQty = this.chData.chlinesD[i].lineQty;
                    break;
                }
            }
        } else {
            for ( let i = 0; i < this.chData.chlines.length; i++ ) {
                if ( ( this.chData.chlines[i].chletter + "1" ) == letterAndLine ) {
                    lineQty = this.chData.chlines[i].lineQty;
                    break;
                }
            }
        }

        return lineQty;
    }

    getCurrentLineIndex ( letterAndLine ) {
        let index = 0;
        for ( let i = 0; i < this.chData.chlinesCls.length; i++ ) {
            if ( this.chData.chlinesCls[i].letterAndLine == letterAndLine ) {
                index = i;
            }
        }
        return index;
    }

    setActiveRecord ( index ) {
        $log.info( 'setActiveRecord' );
        if ( !this.isNullOrEmpty( this.chData.chlinesCls ) && index != this.scope.currentNumber && index >= 0 && index < this.chData.chlinesCls.length ) {
            let self = this;
            // No need to hit the server if nothing changed
            if (this.domain.isChUpdating) {
                this.saveData().then( function () {
                    self.chLineItem = self.getCHLine( index );
                    self.loadCustomElementsData(self.chLineItem.chLetter, self.chLineItem.lineNumber);
                    self.getAllocatedBasedOnLetter(self);
                    self.updateViews(self);
                } );
            } else {
                this.chLineItem = this.getCHLine( index );
                this.loadCustomElementsData(this.chLineItem.chLetter, this.chLineItem.lineNumber);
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
        this.setActiveRecord( this.chData.chlinesCls.length - 1 );
    }

    clickCachel () {
        $log.info( 'clickCancel' );
        // let currentIndex = this.getCurrentLineIndex(this.ncLineItem.letterAndLine);
        this.chLineItem = this.chData.chlinesCls[this.scope.currentNumber] = jQuery.extend( true, {}, this.chLineItemOrig );
        this.loadCustomElementsData(this.chLineItem.chLetter, this.chLineItem.lineNumber);
        this.updateViews(this);
    }

    getCHLine ( index ) {
        this.resetMemoTextFlags();
        let result = {};
        this.scope.currentNumber = -1;
        if ( index > -1 ) {
            if ( this.chData.chlinesCls && this.chData.chlinesCls.length > index ) {
                this.scope.currentNumber = index;
                result = this.chData.chlinesCls[index];
            }
        }
        $log.info("getCHLine: ", result);
        return result;
    }

    updateViews (self) {
        $log.info( 'updateViews chLineItem: ', self.chLineItem );
        self.chLineItem.lineQty = self.getLineQtyFromChlineD( self.chLineItem.letterAndLine );
        let deferred = this.$q.defer();
        self.chLineItemOrig = jQuery.extend( true, {}, self.chLineItem );
        // this.formatDate();
        self.clsAttachSettings.attachmentGrp = self.chLineItem.attachmentGrp;
        self.loadMemoTextForLetter(self).then( () => {
            $log.info("assignViewDataSources chLineItem: ", self.chLineItem);
            self.assignViewDataSources( self.generalView, self.standardView, self.CHDrawerView );
            deferred.resolve();
        });
        return deferred.promise;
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
    }

    updateClsCommentsText () {
        console.log( "updateClsCommentsText" );
        this.chLineItem.isTextRevised = 'T';
        this.dataModified();
    }

    resetMemoTextFlags () {
        if ( this.chData.chlinesCls ) {
            for ( let i = 0; i < this.chData.chlinesCls.length; i++ ) {
                this.chData.chlinesCls[i].isTextRevised = 'F';
                this.chData.chlinesCls[i].isAttachmentRevised = 'F';
            }
        }
    }

    setScreenViewOnly () {
        this.setIsStatusViewOnly( true );
        this.clsAttachSettings.isViewOnly = true;
        let combinedArrayOfAllSection = [ this.generalView, this.standardView, this.CHDrawerView ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
    }

    setIsStatusViewOnly ( disabled ) {
        this.isStatusViewOnly = disabled;
        this.domain.setProcessEnabled( !disabled );
        if(this.isStatusViewOnly) {
            if(this.chRecord && this.chRecord.chsn > 0) {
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
            let chType = this.chType.typeCode;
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
                if ( this.isNullOrEmpty( this.chData.chlinesD ) && !this.isFromChUIConfig ) {
                    this.setScreenViewOnly();
                    this.isFirstLoad = true;
                }
                super.setHeaderInfo( this.chRecord, this.parentScope );
                if ( this.isFromChUIConfig ) {
                    this.setIsStatusViewOnly( true );
                } else if ( !this.userData.restrictSupplier ) {
                    if ( this.chRecord && this.chRecord.chStatus ) {
                        if ( !this.domain.userHasEditAccess || this.chRecord.chStatus != 'WCL' || this.chData.recordAlreadyLocked == true ) {
                            this.setScreenViewOnly();
                        }
                    } else {
                        this.setScreenViewOnly();
                    }
                } else if ( this.userData.restrictSupplier ) {
                    if ( this.chRecord && this.chRecord.chStatus ) {
                        //TODO: Need to remove after TUG
                        // if(!this.userData.menuAccessMap.PStsClosure349 && this.userData.isWebAdmin != true){
                        //     this.$state.go('error', { data: "User do not have access to the screen: Closure (CLS)" });
                        // }
                        // else if((this.userData.menuAccessMap.PStsClosure349.accessType == 'V' && this.userData.isWebAdmin != true) || this.chRecord.chStatus != 'WCL'){
                        //     this.setScreenViewOnly();
                        // }
                        if ( !this.domain.userHasEditAccess || this.chRecord.chStatus != 'WCL' || this.chData.recordAlreadyLocked == true || !this.isSameLoginIdOrValidApprGrpMember( this.userData.loginId, this.chRecord.chWhoResp, this.enums.MODULE_NAME.CH ) ) {
                            this.setScreenViewOnly();
                        }
                    } else {
                        this.setScreenViewOnly();
                    }
                } else {
                    this.setScreenViewOnly();
                }
                if (this.chRecord && this.chRecord.chsn > 0) {
                    if (!this.getIsStatusViewOnly()) {
                        super.lockCh(this.chRecord.chsn);
                    }
                }
                if ( this.isFromChUIConfig != true ) {
                    this.enableDisableFields();
                    this.loadCustomElementsData(this.chLineItem.chLetter, this.chLineItem.lineNumber);
                }
    
                // this.updateViews();
                this.drawAsterisks();
            } );
        });
    }

    openTaskPlanning () {
        $log.info( 'openTaskPlanning' );
        this.saveData().then( () => {
            let params = {
                "currentLetter":    this.chLineItem.chLetter,
                "fromState":        this.$state.current.name,
                "recordIsViewOnly": this.getIsStatusViewOnly(),
                "lineNumber":       this.chLineItem.lineNumber
            };
            if (this.domain.isShopFloorCh) {
                this.$state.go('app.shopfloorexecution.sfecomplainthandling.sfechtaskplan', params);
            } else {
                this.$state.go('app.complainthandling.chtaskplan', params);
            }
        });
    }

    getDefaultContacts () {
        if ( this.chRecord ) {
            let params = {
                "supplier":     this.chRecord.chSupplier,
                "siteCode":     this.isNullOrEmpty( this.chRecord.siteCode ) ? 'N/A' : this.chRecord.siteCode,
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
        this.saveChType().then( success => {
            if(success) {
                this.updateRecordsToElementsRelation();
                let chType = this.chType.typeCode;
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
            }
        });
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
        gridConfig.columns = this.chClosureService.getSerialAssignGridColumns( this.vari[0] );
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
        gridConfig.columns = this.chClosureService.getTraceGridColumns( this.vari[0] );
        gridConfig.height = 200;
        gridConfig.scrolling = {
            "mode": 'infinte'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClickForTrace', e );
            this.setDataToGlobalVar( e );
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
        return gridConfig;
    }

    /* Assign grid */
    getAssignGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.chClosureService.getAssignGridColumns( this.vari[0] );
        gridConfig.height = 200;
        gridConfig.scrolling = {
            "mode": 'infinte'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClickForAssign', e );
            this.setDataToGlobalVar( e );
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
        return gridConfig;
    }

    setDataToGlobalVar ( e ) {
        this.moveData = e.component.getSelectedRowsData();
        this.eventObjFor = e;
    }

    moveTraceToAssign () {
        this.insertChSerialCls( this.moveData );
    }

    moveAssignToTrace () {
        this.deleteChSerialCls( this.moveData );
    }

    loadAllocateDeallocateTrace ( chSerialMasterListBasedOnLetterForTrace ) {
        this.traceGridData = [];
        if ( chSerialMasterListBasedOnLetterForTrace ) {
            for ( var i = 0; i < chSerialMasterListBasedOnLetterForTrace.length; i++ ) {
                let element = {
                    "chsn":         chSerialMasterListBasedOnLetterForTrace[i].chsn,
                    "chLetter":     this.chLineItem.chLetter,
                    "serialNumber": chSerialMasterListBasedOnLetterForTrace[i].sn,
                    "lotCode":      chSerialMasterListBasedOnLetterForTrace[i].lotCode,
                    "dateCode":     chSerialMasterListBasedOnLetterForTrace[i].dateCode,
                    "heatCode":     chSerialMasterListBasedOnLetterForTrace[i].heatCode,
                    "businessUnit": chSerialMasterListBasedOnLetterForTrace[i].businessUnit,
                    "quantity":     chSerialMasterListBasedOnLetterForTrace[i].quantity,
                    "chTransactSn": chSerialMasterListBasedOnLetterForTrace[i].chTransactSn
                };
                this.traceGridData.push( element );
            }
        }
    }

    loadAllocateDeallocateAssign ( chSerialMasterListBasedOnLetterForAssign ) {
        this.assignGridData = [];
        if ( chSerialMasterListBasedOnLetterForAssign ) {
            for ( var i = 0; i < chSerialMasterListBasedOnLetterForAssign.length; i++ ) {
                let element = {
                    "chsn":         chSerialMasterListBasedOnLetterForAssign[i].chsn,
                    "chLetter":     this.chLineItem.chLetter,
                    "serialNumber": chSerialMasterListBasedOnLetterForAssign[i].sn,
                    "lotCode":      chSerialMasterListBasedOnLetterForAssign[i].lotCode,
                    "dateCode":     chSerialMasterListBasedOnLetterForAssign[i].dateCode,
                    "heatCode":     chSerialMasterListBasedOnLetterForAssign[i].heatCode,
                    "businessUnit": chSerialMasterListBasedOnLetterForAssign[i].businessUnit,
                    "quantity":     chSerialMasterListBasedOnLetterForAssign[i].quantity,
                    "chTransactSn": chSerialMasterListBasedOnLetterForAssign[i].chTransactSn
                };
                this.assignGridData.push( element );
            }
        }
        this.serialAssignGridData = this.assignGridData;
    }

    getAllocatedBasedOnLetter (self, notUpdateViews) {
        if ( self.chRecord.chSerials == 'T' || self.chRecord.chLotControlled == 'T' ) {
            let params = {
                "chsn":         self.chRecord.chsn,
                "businessUnit": self.userData.businessUnit,
                "chLetter":     self.chLineItem.chLetter,
                "lineNumber":   self.chLineItem.lineNumber
            };
            self.chClosureService.getAllocatedBasedOnLetterForCls( params )
                .then( data => {
                    if ( data.message ) {

                    } else {
                        if ( data.chSerialMasterList || data.chSerialMasterForUnassigned ) {
                            self.chSerialMasterListBasedOnLetterForAssign = data.chSerialMasterList;
                            self.chSerialMasterListBasedOnLetterForTrace = data.chSerialMasterForUnassigned;
                            self.loadAllocateDeallocateAssign( self.chSerialMasterListBasedOnLetterForAssign );
                            self.loadAllocateDeallocateTrace( self.chSerialMasterListBasedOnLetterForTrace );
                        }
                    }
                    self.updateQuantityBasedOnGrid();
                    if ( notUpdateViews ) {

                    } else {
                        self.updateViews(self);
                    }
                } );
        }
        self.updateViews(self);
    }

    insertChSerialCls ( moveData ) {
        let chSerailClsList = [];
        for ( var i = 0; i < moveData.length; i++ ) {
            let element = {
                "chsn":         moveData[i].chsn,
                "chLetter":     moveData[i].chLetter,
                "businessUnit": moveData[i].businessUnit,
                "chTransactSn": moveData[i].chTransactSn,
                "quantity":     moveData[i].quantity,
                "lineNumber":   this.chLineItem.lineNumber
            };
            chSerailClsList.push( element );
        }
        let params = {
            "chSerialClsList": chSerailClsList
        };
        let self = this;
        this.chClosureService.saveChSerialClsPerLetterPerTracebility( params )
            .then( data => {
                if ( data.message ) {

                } else {
                    self.getAllocatedBasedOnLetter(self, true);
                    self.moveData = [];
                }
            } );
    }

    deleteChSerialCls ( moveData ) {
        let chSerailClsList = [];
        for ( var i = 0; i < moveData.length; i++ ) {
            let element = {
                "chsn":         moveData[i].chsn,
                "chLetter":     moveData[i].chLetter,
                "businessUnit": moveData[i].businessUnit,
                "chTransactSn": moveData[i].chTransactSn,
                "quantity":     moveData[i].quantity,
            };
            chSerailClsList.push( element );
        }
        let params = {
            "chSerialClsList": chSerailClsList
        };
        let self = this;
        this.chClosureService.deleteChSerialCls( params )
            .then( data => {
                if ( data.message ) {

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
            this.chLineItem.physicalQty = quantity;
            this.updateViews(this);
        }
    }

    showStandardClosure () {
        this.standardClosureGridConfig = this.getStandardClosureGridConfig();
        this.standardClosureModalValue = '';
        this.chClosureService.getStandardClosureData()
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
        gridConfig.columns = this.chClosureService.getStandardClosureGridColumns( this.vari[0] );
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e); 
            e.component.selectRowsByIndexes( 0 );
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
            "moduleType":   "CH",
            "rStatus":      "A",
            "mtsn":         selectedRowData.standCloseMtsn,
            "businessUnit": selectedRowData.businessUnit
        };
        if ( standardClosureMemoReqDto.mtsn != null && standardClosureMemoReqDto.mtsn != 0 ) {
            this.chClosureService.getMemoText( standardClosureMemoReqDto )
                .then( data => {
                    this.standardClosureModalValue = data.text;
                } );
        } else {
            this.standardClosureModalValue = '';
        }
        this.standardDispoAttachSettings.businessUnit = selectedRowData.businessUnit;
        this.standardClosureAttachSettings.attachmentGrp = selectedRowData.attachmentGrp || 0;
    }

    appendStandardClosure () {
        this.chLineItem.clsCommentsText = ( this.chLineItem.clsCommentsText || '' ) + '\n' + ( this.standardClosureModalValue || '' );
        this.updateClsCommentsText();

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
                    this.chLineItem.attachmentGrp = this.clsAttachSettings.attachmentGrp = result.data;
                    this.chLineItem.isAttachmentRevised = 'T';
                } );
        }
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
            this.setData( e.data );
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
                case "tip:logout":
                    super.cleanup();
                    if ( this.chRecord && this.chRecord.chsn > 0 ) {
                        this.saveData( true );
                        super.unlockCh( this.chRecord.chsn );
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
}

export default chClosureController;
