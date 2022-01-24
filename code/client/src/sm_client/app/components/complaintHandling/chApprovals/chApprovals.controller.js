// LINT_TAG DE01CB174B1F2C1CAB658FA74EA0C009A130F68BA174785159C51877AC118C76
'use strict';
import $log from 'hlog';
import ComplaintHandlingController from '../complainthandling.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance } from '../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
// import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller'
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class ChApprovalsController extends ComplaintHandlingController {
    constructor ( chApprovalsService, dataService, $state, complainthandlingdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, notificationService ) {
        super( 'chApprovals', dataService, complainthandlingdomain, chApprovalsService, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService, notificationService );
        this.stateName = $state.current.name;
        this.location = $location;
        this.chScope = $scope;
        this.stateParams = $stateParams;
        this.fromState = $stateParams.fromState;
        this.chApprovalsService = chApprovalsService;
        this.siState = this.domain.getSiStateData();
        this.processClick = false;
        this.chApprovalsGridContainer = 'chApprovalsGridContainer';
        this.chApprovalsGridData = [];
        this.curruntRevision = "";
        this.parentScope = $scope.$parent.$parent.vm;
        this.internalUser = ( this.userData.restrictSupplier == null ? true : false );
        this.chApprovalsgridCanEdit = false;
        this.$scope = $scope;
        this.$compile = $compile;
        this.validateUnAuthorizedAccess("CHtsApprovals503");
        this.setIsStatusViewOnly( false );
        this.domain.sName = this.lastDotName(this.$state.current.name);
        this.loadData( this );

        if ( this.vari ) {
            this.chApprovalsGridConfig = this.getApprovalsGridConfig( this.vari );
        } else {
            let self = this;
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.chApprovalsGridConfig = self.getApprovalsGridConfig( self.vari );
            } );
        }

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
        $scope.$on( 'CH_RECORD_SAVE', function () {
            self.saveData();
        } );
        //        $scope.$on( 'CH_RECORD_REVERSE', ( event, args ) => {
        //            self.reverseRecord( args.newChStatus );
        //        } );
        $scope.$on( 'CH_RECORD_PROCESS', function () {
            self.process(true);
        } );
    }

    loadData ( self ) {
        // No need to check where it came from, chList always loads current record
        this.chData = this.domain.getChData();
        this.chRecord = this.chData.chRecord;
        this.chType = this.chData.chTypeObject ? this.chData.chTypeObject : this.domain.getChType();
        this.chPwAdmin = this.domain.getPwadmin();

        if ( this.userData.restrictSupplier ) {
            this.getDefaultContacts();
        }

        if ( ( self.chRecord && self.chRecord.chsn ) || self.domain.getIsStateFromChUIConfig() == true ) {
            self.activate();
        }
        // else {
        //     if (this.domain.isChUpdating || this.domain.isChCreating) {
        //         self.warningMessage = self.vari[0].SAVE_IDENTIFICATION_FIRST;
        //         angular.element( '#warningMessChAppr' ).modal( 'show' );
        //     }
        // }
    }

    activate () {
        super.activate();
        this.initAttachmentBars();
        // this.userData = this.dataService.getUser().getUserData();
        this.ApprUserName = this.userData.loginId;

        if (!this.canEditThisRecord(this.chRecord)) {
            this.setScreenViewOnly();
        }

        if ( this.chRecord ) {
            this.loadCHApprovalsGrid();
            this.commentsAttachSettings.attachmentGrp = this.chRecord.attachGrpAppr;
            this.updateWithChRecord(this.chRecord);
            this.checkRecordLockStatus(this.chRecord.chsn).then( data => {
                if (!this.objectIsEmpty(data)) {
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        angular.element('#warningMessChAppr').modal('show');
                    } else if ( data.isLocked && this.domain.lockedByOther) {
                        this.setScreenViewOnly();
                        if (data.lockedBy != this.userData.loginId) {
                            this.warningMessage = this.generateRecordLockInfoMessage(data);
                            angular.element('#warningMessChAppr').modal('show');
                        }
                    } else {
                        this.subscribeRecordLockUpdate(this.chRecord);
                    }
                }
            });
        }
        this.addApprovalGrp = false;
        if ( this.chRecord ) {
            this.allowAccess();
            if ( this.chRecord.approvalMtsn ) {
                this.loadCommentMemoText();
            }
            if (!this.getIsStatusViewOnly()) {
                super.lockCh( this.chRecord.chsn );
            }
        }
    }

    initAttachmentBars () {
        this.commentsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "CH",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.updatecommentsAttachSettings = {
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

        this.setupAttachBars( this.commentsAttachSettings );
        this.setupAttachBars( this.updatecommentsAttachSettings );
        this.domain.allAttachmentBarSettings = [ this.updatecommentsAttachSettings ];
    }

    allowAccess() {
        /*Based on menu item access set following flag
        For accessType == "E" default permissions will apply*/
        if (!this.userData.menuAccessMap.CHtsApprovals503) {
            this.warningMessage = this.vari[0].NOT_AUTHORIZED_CH_WA;
            this.$state.go('error', { "data": this.warningMessage });
        } else if (this.userData.menuAccessMap.CHtsApprovals503.accessType == "E") {
            this.setIsStatusViewOnly(false);
        } else if (this.userData.menuAccessMap.CHtsApprovals503.accessType == "V") {
            this.setIsStatusViewOnly(true);
        }
        if ((this.chRecord.chStatus != "WA") || (this.chData.recordAlreadyLocked)) {
            this.setIsStatusViewOnly(true);
        }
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

    getApprovalsGridConfig ( vari ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.chApprovalsService.getApprovalsGridColumns( vari[0], this.$scope, this.$compile );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.selectedRowData = e.data;
            }
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var dataGrid = getGridInstance( this.chApprovalsGridContainer );
            if ( dataGrid ) {
                var keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 ) {
                    e.component.selectRowsByIndexes( 0 );
                    this.chRowData = e.component.getSelectedRowsData( 0 )[0];
                    this.selectedRowData = this.chRowData;
                }
            }
            if ( ( this.chPwAdmin.alwApprGroupAdd == "T" ) || ( this.chData.recordAlreadyLocked ) ) {
                this.initDragging( e.element, this );
            }

            if ( this.chApprovalsGridData ) {
                if ( this.chApprovalsGridData.length > 0 && this.chRecord.chStatus == "WA" ) {
                    this.process(this.stateParams.canAutoProcess);
                }
            }
        };
        gridConfig.forceIsoDateParsing = false;
        gridConfig.onRowPrepared = ( e ) => {
            $log.info( 'rowPrepared', e );
            if ( e.rowType != 'data' ) {
                return;
            }
            e.rowElement.addClass( 'myRow' ).data( 'keyValue', e.key );
        };
        gridConfig.hoverStateEnabled = true;
        //gridConfig['stateStoring'] = initGridStateStoring(this, this.caListGridContainer, this.caListConfigGenericName);
        // gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.caListGridContainer, this.caListConfigGenericName, this.gridConfigList, this.vari[0], this.qyeryButton);
        return gridConfig;
    }

    loadCHApprovalsGrid () {
        let param = {
            "chsn":         this.chData.chRecord.chsn,
            "businessUnit": this.userData.businessUnit,
        };
        this.chApprovalsService.getCHApprovalsData( param )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.chApprovalsGridData = data.approvalsResponseDTO;
                    this.getCurruntRevision( this.chApprovalsGridData );
                    this.domain.setProcessEnabled(!this.isStatusViewOnly && this.checkAllApproved());
                }
            } );
    }

    getCurruntRevision ( data ) {
        let revisions = [];
        for ( let i = 0; i < data.length; i++ ) {
            revisions.push( data[i].revision );
        }
        revisions.sort();
        let result = revisions[revisions.length - 1];
        this.curruntRevision = result;
    }

    loadCommentMemoText () {
        let descriptionMemoReqDto = {
            "moduleType":   "CH",
            "rStatus":      "A",
            "mtsn":         this.chRecord.approvalMtsn,
            "businessUnit": this.userData.businessUnit
        };
        if ( descriptionMemoReqDto.mtsn != null && descriptionMemoReqDto.mtsn != 0 ) {
            this.chApprovalsService.getMemoText( descriptionMemoReqDto )
                .then( data => {
                    this.chData.descriptionText = data.text;
                } );
        } else {
            this.chData.descriptionText = '';
        }
    }

    addMemoText () {
        this.updatecommentsAttachSettings.attachmentGrp = this.chRecord.attachGrpAppr;
        angular.element( '#approvalCommentsModel' ).modal( 'show' );
    }

    saveComments () {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            let coRecordParams = angular.copy( this.chRecord );
            coRecordParams.chDateCreat = coRecordParams.chDateCreat ? this.dateToFrmtDate( coRecordParams.chDateCreat ) : null;
            coRecordParams.chDateReq = coRecordParams.chDateReq ? this.dateToFrmtDate( coRecordParams.chDateReq ) : null;
            let descriptionMemoReqDto = {
                "chsn":                this.chRecord.chsn,
                "approvalDescription": this.chData.descriptionText,
                "approvalMtsn":        this.chRecord.approvalMtsn,
                "businessUnit":        this.userData.businessUnit,
                "chRecord":            coRecordParams
            };
            this.chApprovalsService.updateApprovalComment( descriptionMemoReqDto )
                .then( data => {
                    this.chRecord = data.chRecord;
                    this.domain.chData.chRecord = this.chRecord;
                    angular.element( '#approvalCommentsModel' ).modal( 'hide' );
                } );
        });
    }

    cancelComments () {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings);
    }

    addRequirement () {
        this.domain.findFormLoaded.tipreassigneefindform = true;
        this.timeout(() => {
            this.addApprovalGrp = true;
            openPersonApprovalGroupModal( this, "CH_APPROVALS" );
        }, 0);
    }

    saveCommentAttachments ( attachmentGrp ) {
        this.commentsAttachSettings.attachmentGrp = attachmentGrp;
        this.chRecord.attachGrpAppr = attachmentGrp;
    }

    process ( canAutoProcess ) {
        if (canAutoProcess && this.checkAllApproved()) {
            this.processToNextChStatus();
        }
    }

    processToNextChStatus () {
        let params = {
            "chsn":         this.chRecord.chsn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId
        };
        this.chApprovalsService.getNextStatusAssignTo( params ).then( data => {
            if ( data.message ) {
                this.warningMessage = data.message;
                angular.element( '#warningMessChAppr' ).modal( 'show' );
            } else {
                if ( data.approvalGroup && data.approvalGroup.length > 0 ) {
                    this.nextStatusAssignee = data.approvalGroup;
                    if ( this.nextStatusAssignee === this.nextStatusAssignee.toLowerCase() ) {
                        this.chRecord.chWhoResp = this.nextStatusAssignee;
                        this.processToNextStatus();
                    } else {
                        params = {
                            "businessUnit":  this.userData.businessUnit,
                            "approvalGroup": this.nextStatusAssignee
                        };
                        this.chApprovalsService.getApprovalData( params )
                            .then( result => {
                                if ( result.message ) {
                                    if (self.vari[0][result.message]) {
                                        self.warningMessage = self.vari[0][result.message];
                                    } else {
                                        self.warningMessage = result.message;
                                    }
                                    angular.element( '#warningMessChAppr' ).modal( 'show' );
                                } else {
                                    this.loginIdGridData = result.loginIdList;
                                    if ( this.loginIdGridData && this.loginIdGridData.length > 0 ) {
                                        this.loginIdGridConfig = this.getLoginIdGridConfig();
                                        this.doProcessToNextStatus = true;
                                        angular.element( '#loginIdModal' ).modal( 'show' );
                                    } else {
                                        this.chRecord.chWhoResp = result.approvalGroup;
                                        this.processToNextStatus();
                                    }
                                }
                            } );
                    }
                } else {
                    this.processToNextStatus();
                }
            }
        } );
    }

    processToNextStatus () {
        let self = this;
        let params = {
            "chsn":         this.chRecord.chsn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "chWhoResp":    this.chRecord.chWhoResp
        };
        this.chApprovalsService.processToNextChStatus( params )
            .then( data =>{
                if ( data.message && data.message != "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                    this.warningMessage = this.vari[0].COULD_NOT_MOVE_TO_NEXT_CH_STATUS;
                    angular.element( '#warningMessChAppr' ).modal( 'show' );
                } else {
                    if (data.message == "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                        this.warningMessage = this.vari[0].IP_MOD_LINK_CAN_NOT_BE_COMPLETED;
                        angular.element('#warningMessChAppr').modal('show');
                    }
                    let reqParams = {
                        "chnumber":       this.chRecord.chnumber,
                        "loginId":        this.userData.loginId,
                        "businessUnit":   this.userData.businessUnit,
                        "chsn":           this.chRecord.chsn,
                        "siteCode":       this.chRecord.siteCode,
                        "supplierNumber": this.chRecord.chSupplier,
                        "securityGroups": this.userData.securityGroups
                    };
                    this.chApprovalsService.getChRecord( reqParams )
                        .then( chData => {
                            if ( chData.message ) {
                                if (self.vari[0][chData.message]) {
                                    self.warningMessage = self.vari[0][chData.message];
                                } else {
                                    self.warningMessage = chData.message;
                                }
                                angular.element('#warningMessChAppr').modal('show');
                            } else {
                                this.domain.setChData( chData );
                                this.chRecord = chData.chRecord;
                                this.updateWithChRecord(this.chRecord);
                                // this.eraseRedBorders();
                                // Based on CH status change the state
                                this.changeState();
                            }
                        } );
                }
            } );
    }

    changeState () {
        if ( this.chRecord.chStatus == 'WA' ) {
            super.navigateToPage( 'chapprovals' );
            // this.$state.go('app.complainthandling.chapprovals');
        } else if ( this.chRecord.chStatus == 'WCL' || this.chRecord.chStatus == 'CLS') {
            super.navigateToPage( 'chclosure' );
            // this.$state.go('app.complainthandling.chclosure');
        } else if ( this.chRecord.chStatus == 'WCA' ) {
            super.navigateToPage( 'chcausecorrectiveaction' );
            // this.$state.go('app.complainthandling.chcausecorrectiveaction');
        }
    }

    createCHApprovalGroup ( newWhoResp, approvalGroup) {
        this.incrementOrd();
        let params = {
            "chsn":                       this.chRecord.chsn,
            "enableApprovalByLocateCode": this.chType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.chRecord.chLocation,
            "businessUnit":               this.userData.businessUnit,
            "loginId":                    this.userData.loginId,
            "groupId":                    approvalGroup ? approvalGroup : newWhoResp,
            "asmntOrder":                 this.nextOrder,
            "isCreateApprovalGroup":      true,
            "markNoNaAppr":               this.chApprovalsGridData && this.chApprovalsGridData.length > 0 ? "F" : "T"
        };
        this.createApproval( params ).then( data => {
            let message = data.message;
            if ( message ) {
                if ( message.indexOf( "exception" ) >= 0 ) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message];
                }
                angular.element( '#warningMessChAppr' ).modal( 'show' );
            } else {
                angular.element( '#findAssigneeModel' ).modal( 'hide' );
                this.chData.chRecord = data.chRecord;
                this.updateWithChRecord( this.chData.chRecord );
                super.navigateToPage( 'chapprovals', {}, true );
                // this.$state.go('app.complainthandling.chapprovals', {}, {reload: 'app.complainthandling.chapprovals'});
            }
        } );
    }

    incrementOrd () {
        let orders = [];
        for ( var i = 0; i < this.chApprovalsGridData.length; i++ ) {
            orders.push( this.chApprovalsGridData[i].asmntOrder );
        }
        orders.sort();
        let lastOrder = orders.slice( -1 ).pop();
        this.nextOrder = lastOrder + 1;
    }

    createApproval ( params ) {
        return this.dataService.createOrUpdateChApproval( params ).then( result => result.data );
    }

    sortApprovals () {
        let self = this;
        let sortApprovalsReqDto = {
            "chsn":         this.chRecord.chsn,
            "businessUnit": this.userData.businessUnit,
            "chApprList":   this.chApprovalsGridData
        };
        this.chApprovalsService.sortApprovals( sortApprovalsReqDto )
            .then( function () {
                self.loadCHApprovalsGrid();
            } );
    }

    initDragging ( $gridElement, self ) {
        $gridElement.find( '.myRow' ).draggable( {
            "cursor": "move",
            "helper": 'clone',
            "start":  function ( event, ui ) {
                var $originalRow = $( this ),
                    $clonedRow = ui.helper;
                var $originalRowCells = $originalRow.children(),
                    $clonedRowCells = $clonedRow.children();
                for ( var i = 0; i < $originalRowCells.length; i++ ) {
                    $( $clonedRowCells.get ( i ) ).width ( $( $originalRowCells.get ( i ) ).width() );
                }
                $clonedRow
                    .width( $originalRow.width() )
                    .addClass( 'drag-helper' );
            }
        } );
        $gridElement.find( '.myRow' ).droppable( {
            "drop": function ( event, ui ) {
                let draggingRowKey = ui.draggable.data( "keyValue" );
                let targetRowKey = $( event.target ).data( "keyValue" );
                let draggingIndex = null;
                let targetIndex = null;
                if ( ( draggingRowKey.revision == self.curruntRevision ) && ( targetRowKey.revision == self.curruntRevision ) ) {
                    draggingIndex = self.chApprovalsGridData.indexOf( draggingRowKey );
                    targetIndex = self.chApprovalsGridData.indexOf( targetRowKey );
                    let draggingSequence = null;
                    let targetSequence = null;
                    draggingSequence = draggingRowKey.asmntOrder;
                    targetSequence = targetRowKey.asmntOrder;
                    var draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
                    var moveTo = angular.copy( self.chApprovalsGridData[targetIndex] );
                    for ( var dataIndex = 0; dataIndex < self.chApprovalsGridData.length; dataIndex++ ) {
                        if ( ( self.chApprovalsGridData[dataIndex].asmntOrder > Math.min( targetSequence, draggingSequence ) ) && ( self.chApprovalsGridData[dataIndex].asmntOrder < Math.max( targetSequence, draggingSequence ) ) ) {
                            self.chApprovalsGridData[dataIndex].asmntOrder += draggingDirection;
                        }
                    }
                    self.chApprovalsGridData[targetIndex].asmntOrder += draggingDirection;
                    self.chApprovalsGridData[draggingIndex].asmntOrder = moveTo.asmntOrder;
                    $gridElement.dxDataGrid( "instance" ).refresh();
                    $gridElement.dxDataGrid( "instance" ).repaint();
                    self.sortApprovals();
                }
            }
        } );
    }

    markNotApplicable ( markedTrue, approvalGroup ) {
        if ( !markedTrue ) {
            if ( this.selectedRowData.na != null ) {
                this.warningMessage = "This approval has already been marked.";
                angular.element( '#warningMessChAppr' ).modal( 'show' );
            } else {
                this.infoMessage = "Do you wish to mark as 'Not Applicable' the line assigned to " + this.selectedRowData.presp + " ?";
                angular.element( '#infoMess' ).modal( 'show' );
            }
        } else {
            let params = {
                "chsn":           this.chRecord.chsn,
                "chType":         this.chType.chType,
                "businessUnit":   this.userData.businessUnit,
                "groupId":        this.selectedRowData.presp,
                "chWhoResp":      this.userData.loginId,
                "approvalStatus": "N/A",
                "chApprPk":       this.selectedRowData.chApprPk,
                "asmntOrder":     this.selectedRowData.asmntOrder,
                "revision":       this.selectedRowData.revision,
                "markNoNaAppr":   this.selectedRowData.markNoNaAppr,
                "apprGroup":      approvalGroup ? approvalGroup : "",
            };
            this.createOrUpdateChApproval = this.chApprovalsService.createOrUpdateChApproval( params )
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        if (data.message == "CHECK_APPROVAL_FORCE_APPROVAL") {
                            this.getApprovalData(data.chRecord.chWhoResp, "N/A");
                        } else {
                            this.warningMessage = data.message;
                            angular.element( '#warningMessChAppr' ).modal( 'show' );
                        }
                    } else {
                        this.chData.chRecord = data.chRecord;
                        super.setHeaderInfo( this.chData.chRecord, this.parentScope );
                        super.navigateToPage( 'chapprovals', { 'canAutoProcess': true }, true );
                        // this.$state.go('app.complainthandling.chapprovals', {}, {reload: 'app.complainthandling.chapprovals'});
                        angular.element( '#findAssigneeModel' ).modal( 'hide' );
                    }
                } );
        }
    }

    markAsApprove ( clickedYes, approvalGroup ) {
        if ( !clickedYes ) {
            if ( this.selectedRowData.datetimeAppr || this.selectedRowData.approvedby ) {
                this.warningMessage = "This approval has already been marked.";
                angular.element( '#warningMessChAppr' ).modal( 'show' );
            } else {
                this.apprModelClear();
                let params = {
                    "loginid":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "responsibleForAppr": this.selectedRowData.presp,
                    "moduleName":         "CH"
                };
                this.validateApprovedGrp = this.chApprovalsService.validateApprovedGrp( params )
                    .then( data => {
                        $log.info( 'Received: ', data );
                        if ( data.message ) {
                            this.warningMessage = data.message;
                            angular.element( '#warningMessChAppr' ).modal( 'show' );
                        } else {
                            if ( data.isValid == true ) {
                                this.markAsApprovalMsg = "Do you want to mark as 'Approved' the line assigned to " + this.selectedRowData.presp + " ?";
                                angular.element( '#markAsApproval' ).modal( 'show' );
                            } else if (window.localStorage.getItem('ssoapproverlogin')  ==  "true" && this.userData.setupObj.suppressSsoApproval != 'T') {
                                window.localStorage.setItem('moduleSn', this.chRecord.chsn);
                                window.localStorage.setItem('chType', this.chType.chType);
                                window.localStorage.setItem('businessUnit', this.userData.businessUnit);
                                window.localStorage.setItem('groupId', this.selectedRowData.presp);
                                window.localStorage.setItem('chWhoResp', this.ApprUserName ? this.ApprUserName : this.userData.loginId);
                                window.localStorage.setItem('approvalStatus', "ACC");
                                window.localStorage.setItem('chApprPk', this.selectedRowData.chApprPk);
                                window.localStorage.setItem('asmntOrder', this.selectedRowData.asmntOrder);
                                window.localStorage.setItem('revision', this.selectedRowData.revision);
                                window.localStorage.setItem('markNoNaAppr', this.selectedRowData.markNoNaAppr);
                                window.localStorage.setItem('isInsert', false);
                                window.localStorage.setItem('moduleName', 'CH');
                                window.localStorage.setItem('userChanged', true);

                                window.open("../saml/login", '_blank');
                                $('#newuserDetectMessage').modal('show');
                            } else {
                                angular.element( '#changeApprovalModel' ).modal( 'show' );
                            }
                        }
                    } );
            }
        } else {
            let params = {
                "chsn":           this.chRecord.chsn,
                "chType":         this.chType.chType,
                "businessUnit":   this.userData.businessUnit,
                "groupId":        this.selectedRowData.presp,
                "chWhoResp":      this.ApprUserName ? this.ApprUserName : this.userData.loginId,
                "approvalStatus": "ACC",
                "chApprPk":       this.selectedRowData.chApprPk,
                "asmntOrder":     this.selectedRowData.asmntOrder,
                "revision":       this.selectedRowData.revision,
                "markNoNaAppr":   this.selectedRowData.markNoNaAppr,
                "apprGroup":      approvalGroup ? approvalGroup : ""
            };
            this.createOrUpdateChApproval = this.chApprovalsService.createOrUpdateChApproval( params )
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        if (data.message == "CHECK_APPROVAL_FORCE_APPROVAL") {
                            this.getApprovalData(data.chRecord.chWhoResp, "ACC");
                        } else {
                            this.warningMessage = data.message;
                            angular.element( '#warningMessChAppr' ).modal( 'show' );
                        }
                    } else {
                        this.apprModelClear();
                        this.chData.chRecord = data.chRecord;
                        super.setHeaderInfo( this.chData.chRecord, this.parentScope );
                        super.navigateToPage( 'chapprovals', { 'canAutoProcess': true }, true );
                        // this.$state.go('app.complainthandling.chapprovals', {}, {reload: 'app.complainthandling.chapprovals'});
                    }
                } );
        }
    }

    markAsReject( clickedYes, approvalGroup ) {
        if ( !clickedYes ) {
            if ( this.selectedRowData.datetimeAppr || this.selectedRowData.approvedby ) {
                this.warningMessage = this.vari[0].APPROVAL_HAS_ALREADY_BEEN_MARKED;
                angular.element( '#warningMessChAppr' ).modal( 'show' );
            } else {
                this.apprModelClear();
                let params = {
                    "loginid":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "responsibleForAppr": this.selectedRowData.presp,
                    "moduleName":         "CH"
                };
                this.validateApprovedGrp = this.chApprovalsService.validateApprovedGrp( params )
                    .then( data => {
                        $log.info( 'Received: ', data );
                        if ( data.message ) {
                            this.warningMessage = data.message;
                            angular.element( '#warningMessChAppr' ).modal( 'show' );
                        } else {
                            if ( data.isValid == true ) {
                                this.markAsApprovalMsg = this.vari[0].DO_YOU_WANT_TO_MARK_AS_REJECT_THE_LINE_ASSIGNED_TO.replace( "%1%", this.selectedRowData.presp );
                                angular.element( '#markAsReject' ).modal( 'show' );
                            } else if (window.localStorage.getItem('ssoapproverlogin')  ==  "true" && this.userData.setupObj.suppressSsoApproval != 'T') {
                                window.localStorage.setItem('moduleSn', this.chRecord.chsn);
                                window.localStorage.setItem('chType', this.chType.chType);
                                window.localStorage.setItem('businessUnit', this.userData.businessUnit);
                                window.localStorage.setItem('groupId', this.selectedRowData.presp);
                                window.localStorage.setItem('chWhoResp', this.ApprUserName ? this.ApprUserName : this.userData.loginId);
                                window.localStorage.setItem('approvalStatus', "REJ");
                                window.localStorage.setItem('chApprPk', this.selectedRowData.chApprPk);
                                window.localStorage.setItem('asmntOrder', this.selectedRowData.asmntOrder);
                                window.localStorage.setItem('revision', this.selectedRowData.revision);
                                window.localStorage.setItem('markNoNaAppr', this.selectedRowData.markNoNaAppr);
                                window.localStorage.setItem('isInsert', false);
                                window.localStorage.setItem('moduleName', 'CH');
                                window.localStorage.setItem('userChanged', true);

                                window.open("../saml/login", '_blank');
                                $('#newuserDetectMessage').modal('show');
                            } else {
                                angular.element( '#changeRejectModel' ).modal( 'show' );
                            }
                        }
                    } );
            }
        } else {
            let params = {
                "chsn":           this.chRecord.chsn,
                "chType":         this.chType.chType,
                "businessUnit":   this.userData.businessUnit,
                "groupId":        this.selectedRowData.presp,
                "chWhoResp":      this.ApprUserName ? this.ApprUserName : this.userData.loginId,
                "approvalStatus": "REJ",
                "chApprPk":       this.selectedRowData.chApprPk,
                "asmntOrder":     this.selectedRowData.asmntOrder,
                "revision":       this.selectedRowData.revision,
                "markNoNaAppr":   this.selectedRowData.markNoNaAppr,
                "apprGroup":      approvalGroup ? approvalGroup : "",
            };
            this.createOrUpdateChApproval = this.chApprovalsService.createOrUpdateChApproval( params )
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        if (data.message == "CHECK_APPROVAL_FORCE_APPROVAL") {
                            this.getApprovalData(data.chRecord.chWhoResp, "REJ");
                        } else {
                            this.warningMessage = data.message;
                            angular.element( '#warningMessChAppr' ).modal( 'show' );
                        }
                    } else {
                        this.apprModelClear();
                        this.chData.chRecord = data.chRecord;
                        super.setHeaderInfo( this.chData.chRecord, this.parentScope );
                        super.navigateToPage( 'chapprovals', {}, true );
                    }
                } );
        }
    }

    getApprovalData(record, status) {
        let self = this;
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "approvalGroup": record
        };
        this.chApprovalsService.getApprovalData( params )
            .then( appData =>  {
                if ( appData.message ) {
                    if (self.vari[0][appData.message]) {
                        self.warningMessage = self.vari[0][appData.message];
                    } else {
                        self.warningMessage = appData.message;
                    }
                    angular.element( '#warningMessNcAppr' ).modal( 'show' );
                } else {
                    this.loginIdGridData = appData.loginIdList;
                    if ( this.loginIdGridData && this.loginIdGridData.length > 0 ) {
                        this.loginIdGridConfig = this.getLoginIdGridConfig();
                        if (status === "ACC") {
                            angular.element( '#forceLoginIdModal' ).modal( 'show' );
                        } else if (status === "REJ") {
                            angular.element( '#forceLoginIdModalRej' ).modal( 'show' );
                        } else if (status === "N/A") {
                            angular.element( '#forceLoginIdModalNa' ).modal( 'show' );
                        }
                    } else {
                        if (status === "ACC") {
                            this.markAsApprove(true, record.chWhoResp);
                        } else if (status === "REJ") {
                            this.markAsReject(true, record.chWhoResp);
                        } else if (status === "N/A") {
                            this.markNotApplicable(true, record.chWhoResp);
                        }
                    }
                }
            } );
    }

    getLoginIdGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.chApprovalsService.getLoginIdGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let dataGrid = getGridInstance( this.loginIdContainer );
            if ( dataGrid ) {
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 ) {
                    e.component.selectRowsByIndexes( 0 );
                    this.setData( e.component.getSelectedRowsData( 0 )[0] );
                } else {
                    this.setData( e.component.getSelectedRowsData( 0 ) );
                }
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

    loginIdModalClickOk () {
        this.chRecord.chWhoResp = this.assignToTemp;
        angular.element( '#loginIdModal' ).modal( 'hide' );
        if (this.doProcessToNextStatus) {
            this.processToNextStatus();
        } else {
            super.setHeaderInfo( this.chRecord, this.parentScope );
            //this.domain.isChUpdating = true;
            super.reassignCh(this.chRecord.chWhoResp);
        }
    }

    loginIdModalClickCancel() {
        //do nothing else for now this might be disabled in the future - rjs
        super.unlockNc(this.chRecord.chsn);
        angular.element( '#loginIdModal' ).modal( 'hide' );
    }

    forceLoginIdModalClickCancel() {
        //do nothing else for now this might be disabled in the future - rjs
        super.unlockNc(this.chRecord.chsn);
        angular.element( '#forceLoginIdModal' ).modal( 'hide' );
    }

    forceLoginIdModalClickOk() {
        angular.element( '#forceLoginIdModal' ).modal( 'hide' );
        this.markAsApprove(true, this.assignToTemp);
    }

    forceLoginIdModalRejClickCancel() {
        //do nothing else for now this might be disabled in the future - rjs
        super.unlockNc(this.chRecord.chsn);
        angular.element( '#forceLoginIdModalRej' ).modal( 'hide' );
    }

    forceLoginIdModalRejClickOk() {
        angular.element( '#forceLoginIdModalRej' ).modal( 'hide' );
        this.markAsReject(true, this.assignToTemp);
    }

    forceLoginIdModalNaClickCancel() {
        //do nothing else for now this might be disabled in the future - rjs
        super.unlockNc(this.chRecord.chsn);
        angular.element( '#forceLoginIdModalNa' ).modal( 'hide' );
    }

    forceLoginIdModalNaClickOk() {
        angular.element( '#forceLoginIdModalNa' ).modal( 'hide' );
        this.markNotApplicable(true, this.assignToTemp);
    }

    changeAppr () {
        if ( !this.ApprUserName && !this.ApprPassword ) {
            this.warningMessage = "Please enter a valid login and Password combination before continuing.";
            angular.element( '#warningMessChAppr' ).modal( 'show' );
        } else {
            let params = {
                "loginid":            this.ApprUserName,
                "passwd":             this.ApprPassword,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "userChanged":        true,
                "moduleName":         "CH"
            };
            this.validateApprovedGrp = this.chApprovalsService.validateApprovedGrp( params )
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        angular.element( '#changeApprovalModel' ).modal( 'hide' );
                        this.warningMessage = data.message;
                        angular.element( '#warningMessChAppr' ).modal( 'show' );
                        this.apprModelClear();
                    } else {
                        if ( data.isValid == true ) {
                            angular.element( '#changeApprovalModel' ).modal( 'hide' );
                            this.markAsApprovalMsg = "Do you want to mark as 'Approved' the line assigned to " + this.selectedRowData.presp + " ?";
                            angular.element( '#markAsApproval' ).modal( 'show' );
                        } else {
                            this.apprModelClear();
                            angular.element( '#changeApprovalModel' ).modal( 'show' );
                        }
                    }
                } );
        }
    }

    changeRej () {
        if ( !this.ApprUserName && !this.ApprPassword ) {
            this.warningMessage = this.vari[0].ENTER_VALID_LOGIN_AND_PASSWORD_COMBINATION_BEFORE_CONTINUING;
            angular.element( '#warningMessChAppr' ).modal( 'show' );
        } else {
            let params = {
                "loginid":            this.ApprUserName,
                "passwd":             this.ApprPassword,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "userChanged":        true,
                "moduleName":         "NC"
            };
            this.validateApprovedGrp = this.chApprovalsService.validateApprovedGrp( params )
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        angular.element( '#changeRejectModel' ).modal( 'hide' );
                        this.warningMessage = data.message;
                        angular.element( '#warningMessChAppr' ).modal( 'show' );
                        this.apprModelClear();
                    } else {
                        if ( data.isValid == true ) {
                            angular.element( '#changeRejectModel' ).modal( 'hide' );
                            this.markAsApprovalMsg = this.vari[0].DO_YOU_WANT_TO_MARK_AS_REJECT_THE_LINE_ASSIGNED_TO.replace( "%1%", this.selectedRowData.presp );
                            angular.element( '#markAsReject' ).modal( 'show' );
                        } else {
                            this.apprModelClear();
                            angular.element( '#changeRejectModel' ).modal( 'show' );
                        }
                    }
                } );
        }
    }

    apprModelClear () {
        this.ApprUserName = null;
        this.ApprPassword = null;
    }

    clickOkWarnModal () {
        angular.element( '#warningMessChAppr' ).modal( 'hide' );
        if ( this.warningMessage == this.vari[0].SAVE_IDENTIFICATION_FIRST ) {
            // this.$state.go('app.complainthandling.chidentification');
            super.navigateToPage( 'chidentification' );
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
                if ( ( !super.getGoingToState().includes( "app.complainthandling" ) || super.getGoingToState().includes( "app.complainthandling.chlist" ) ) && this.chRecord && this.chRecord.chsn ) {
                    super.unlockCh( this.chRecord.chsn );
                }
                this.domain.lockedByOther = false;
                doLogout = false;
                break;
            case "tip:download":
                if ( this.commentsAttachSettings.viewingDoc || this.updatecommentsAttachSettings.viewingDoc ) {
                    this.commentsAttachSettings.viewingDoc = false;
                    this.updatecommentsAttachSettings.viewingDoc = false;
                    doLogout = false;
                }
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                if ( this.chRecord && this.chRecord.chsn > 0 ) {
                    super.unlockCh( this.chRecord.chsn );
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    getDefaultContacts () {
        if ( this.chRecord && this.chRecord.chSupplier) {
            let params = {
                "supplier":     this.chRecord.chSupplier,
                "siteCode":     this.isNullOrEmpty( this.chRecord.siteCode ) ? 'N/A' : this.chRecord.siteCode,
                "businessUnit": this.chRecord.businessUnit
            };
            this.dataService.getSupplierDefaultContacts( params ).then( data =>{
                if ( data.data.message ) {
                    this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP;
                    angular.element( '#warningMessChAppr' ).modal( 'show' );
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

    saveData () {
        this.checkFromState();
    }

    checkFromState () {
        if ( this.siState == "app.sourceinspection.sourcenccriteriaselect" ) {
            this.$state.go( 'app.sourceinspection.sourceresults' );
        } else if ( this.siState == "app.shopfloorexecution.sfetestinspect.sfetestinspectchcreate" ) {
            this.$state.go( 'app.shopfloorexecution.sfetestinspect.sfetestinspectcreate' );
        } else if (this.siState == "app.shopfloorexecution.sfeipinspect.sfeipinspectresult") {
            this.$state.go('app.shopfloorexecution.sfeipinspect.sfeipinspectresult');
        }
    }

    drilldownApprovedBy(index) {
        let datagrid = getGridInstance(this.chApprovalsGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.domain.findFormLoaded.tipinfodrilldownform = true;
                this.timeout(() => {
                    this.viewInfoDrilldown(data.approvedby, this.vari[0].APPROVED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.chData.descriptionText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfig2() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.chData.descriptionText',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }

    checkAllApproved() {
        return this.chApprovalsGridData.every(record =>
            !(record.revision == this.chRecord.chRev && this.isNullOrEmpty(record.datetimeAppr)));
    }
}
export default ChApprovalsController;
