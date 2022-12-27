// LINT_TAG 5274F762C7B942FAD63057704414BD18845A01046FB7835DB2EA2F918F1BB66F
'use strict';
import $log from 'hlog';
import NonconformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance } from '../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
// import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller'
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class NcApprovalsController extends NonconformanceController {
    constructor ( ncApprovalsService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, notificationService, shopfloorexecutiondomain ) {
        super( 'ncApprovals', dataService, nonconformancedomain, ncApprovalsService, $state, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService, notificationService, shopfloorexecutiondomain );
        this.stateName = $state.current.name;
        this.location = $location;
        this.ncScope = $scope;
        this.scope = $scope;
        this.stateParams = $stateParams;
        this.fromState = $stateParams.fromState;
        this.ncApprovalsService = ncApprovalsService;
        this.siState = this.domain.getSiStateData();
        this.processClick = false;
        this.ncApprovalsGridContainer = 'ncApprovalsGridContainer';
        this.ncApprovalsGridData = [];
        this.curruntRevision = "";
        this.parentScope = $scope.$parent.$parent.vm;
        this.internalUser = ( this.userData.restrictSupplier == null ? true : false );
        this.ncApprovalsgridCanEdit = false;
        this.$scope = $scope;
        this.$compile = $compile;
        this.messageDialogBoxService = messageDialogBoxService;
        this.forceLoginChange = null;
        // if (window.localStorage.getItem('ssoapproverlogin')  ==  "true" ) {
        //     this.ncRecord.ncsn = $stateParams.ncsn;
        // }
        this.setIsStatusViewOnly( false );
        this.loadData( this );

        if ( this.vari ) {
            this.ncApprovalsGridConfig = this.getApprovalsGridConfig( this.vari );
        } else {
            let self = this;
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.ncApprovalsGridConfig = self.getApprovalsGridConfig( self.vari );
            } );
        }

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
        $scope.$on( 'NC_RECORD_SAVE', function () {
            self.saveData();
        } );
        //        $scope.$on( 'NC_RECORD_REVERSE', ( event, args ) => {
        //            self.reverseRecord( args.newNcStatus );
        //        } );
        $scope.$on( 'NC_RECORD_PROCESS', function () {
            self.process(true, true);
        } );

        if ($stateParams.reverse) {
            this.handleReverse();
        }
    }

    loadData ( self ) {
        // No need to check where it came from, ncList always loads current record
        this.ncData = this.domain.getNcData();
        this.ncRecord = this.ncData.ncRecord;
        this.ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
        this.ncPwAdmin = this.domain.getPwadmin();

        if ( this.userData.restrictSupplier ) {
            this.getDefaultContacts();
        }

        if (!this.canEditThisRecord(this.ncRecord) || this.isShopFloorNcViewOnly()) {
            this.setScreenViewOnly(false);
        }

        this.checkRecordLockStatus(this.ncRecord.ncsn).then( data => {
            if (!this.objectIsEmpty(data)) {
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if ( data.isLocked && this.domain.lockedByOther) {
                    this.setScreenViewOnly(false);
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

        if ( ( self.ncRecord && self.ncRecord.ncsn ) || self.domain.getIsStateFromNcUIConfig() == true ) {
            self.activate();
        } else {
            if (this.domain.isNcUpdating || this.domain.isNcCreating) {
                self.warningMessage = self.vari[0].SAVE_IDENTIFICATION_FIRST;
                angular.element( '#warningMessNcAppr' ).modal( 'show' );
            }
        }
    }

    activate () {
        super.activate();
        this.initAttachmentBars();
        // this.userData = this.dataService.getUser().getUserData();
        this.ApprUserName = this.userData.loginId;
        if ( this.ncRecord ) {
            this.loadNCApprovalsGrid();
            this.commentsAttachSettings.attachmentGrp = this.ncRecord.attachGrpAppr;
            this.updateWithNcRecord(this.ncRecord);
        }
        this.addApprovalGrp = false;
        if ( this.ncRecord ) {
            this.allowAccess();
            if ( this.ncRecord.approvalMtsn ) {
                this.loadCommentMemoText();
            }

            // 40707 - Unlock record at WA status
            // if (!this.getIsStatusViewOnly()) {
            //     super.lockNc( this.ncRecord.ncsn );
            // }
        }
    }

    initAttachmentBars () {
        this.commentsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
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
            "moduleType":          "NC",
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
        this.domain.allAttachmentBars = [ this.updatecommentsAttachSettings ];
    }

    allowAccess() {
        /*Based on menu item access set following flag
        For accessType == "E" default permissions will apply*/
        if (!this.userData.menuAccessMap.NCtsApprovals349) {
            this.warningMessage = this.vari[0].NOT_AUTHORIZED_NC_WA;
            this.$state.go('error', { "data": this.warningMessage });
        } else if (this.userData.menuAccessMap.NCtsApprovals349.accessType == "E") {
            this.setIsStatusViewOnly(false);
        } else if (this.userData.menuAccessMap.NCtsApprovals349.accessType == "V") {
            this.setIsStatusViewOnly(true);
        }
        if ((this.ncRecord.ncStatus != "WA") || (this.ncData.recordAlreadyLocked)) {
            this.setIsStatusViewOnly(true);
        }
        this.setReadOnlyFlagForSupplierRestrictedUser().then(() => {
            if (this.readOnlyForSupplierRestrictedUser) {
                this.setIsStatusViewOnly(true);
            }
        });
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

    unlockRecord() {
        super.unlockNc(this.ncRecord.ncsn);
    }

    getIsStatusViewOnly () {
        return this.isStatusViewOnly;
    }

    getApprovalsGridConfig ( vari ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncApprovalsService.getApprovalsGridColumns( vari[0], this.$scope, this.$compile );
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
            var dataGrid = getGridInstance( this.ncApprovalsGridContainer );
            if ( dataGrid ) {
                var keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 ) {
                    e.component.selectRowsByIndexes( 0 );
                    this.ncRowData = e.component.getSelectedRowsData( 0 )[0];
                    this.selectedRowData = this.ncRowData;
                } else if (keys.length > 0) {
                    this.ncRowData = e.component.getSelectedRowsData( 0 )[0];
                    this.selectedRowData = this.ncRowData;
                }
            }
            if ( ( this.ncPwAdmin.alwApprGroupAdd == "T" ) || ( this.ncData.recordAlreadyLocked ) ) {
                this.initDragging( e.element, this );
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

    loadNCApprovalsGrid () {
        let param = {
            "ncsn":         this.ncData.ncRecord.ncsn,
            "businessUnit": this.userData.businessUnit,
        };
        this.ncApprovalsService.getNCApprovalsData( param )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.ncApprovalsGridData = data.approvalsResponseDTO;
                    this.getCurruntRevision( this.ncApprovalsGridData );
                    this.changeSelection(this.ncApprovalsGridData);
                    if ( this.ncApprovalsGridData ) {
                        if ( this.ncApprovalsGridData.length > 0 && this.ncRecord.ncStatus == "WA" ) {
                            this.process(this.stateParams.canAutoProcess);
                        }
                    }
                }
            } );
    }

    changeSelection(ncApprovalsGridData) {
        for (let record of ncApprovalsGridData) {
            if (record.approvalStatus == null || record.approvalStatus != 'ACC') {
                let dataGrid = getGridInstance(this.ncApprovalsGridContainer);
                dataGrid.selectRows(record, false);
                dataGrid.refresh();
                break;
            }
        }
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
            "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         this.ncRecord.approvalMtsn,
            "businessUnit": this.userData.businessUnit
        };
        if ( descriptionMemoReqDto.mtsn != null && descriptionMemoReqDto.mtsn != 0 ) {
            this.ncApprovalsService.getMemoText( descriptionMemoReqDto )
                .then( data => {
                    this.ncData.descriptionText = data.text;
                } );
        } else {
            this.ncData.descriptionText = '';
        }
    }

    addMemoText () {
        this.previousComments = this.ncData.descriptionText;
        this.previousMemoAttachemnt = this.ncRecord.attachGrpAppr;
        this.updatecommentsAttachSettings.attachmentGrp = this.ncRecord.attachGrpAppr;
        super.lockNc(this.ncRecord.ncsn);
        angular.element( '#approvalCommentsModel' ).modal( 'show' );
    }

    saveComments () {
        saveAttachmentBars(this.domain.allAttachmentBars).then(() => {
            let coRecordParams = angular.copy( this.ncRecord );
            coRecordParams.ncDateCreat = coRecordParams.ncDateCreat ? this.dateToFrmtDateDetailed( coRecordParams.ncDateCreat ) : null;
            coRecordParams.dueDate = coRecordParams.dueDate ? this.dateToFrmtDate(coRecordParams.dueDate) : null;
            // coRecordParams.ncDateReq = coRecordParams.ncDateReq ? this.dateToFrmtDate( coRecordParams.ncDateReq ) : null;
            let descriptionMemoReqDto = {
                "ncsn":                this.ncRecord.ncsn,
                "approvalDescription": this.ncData.descriptionText,
                "approvalMtsn":        this.ncRecord.approvalMtsn,
                "businessUnit":        this.userData.businessUnit,
                "ncRecord":            coRecordParams
            };
            this.ncApprovalsService.updateApprovalComment( descriptionMemoReqDto )
                .then( data => {
                    this.ncRecord = data.ncRecord;
                    this.domain.ncData.ncRecord = this.ncRecord;
                    super.unlockNc(this.ncRecord.ncsn);
                    this.previousComments = this.ncData.descriptionText;
                    this.previousMemoAttachemnt = this.ncRecord.attachGrpAppr;
                    angular.element( '#approvalCommentsModel' ).modal( 'hide' );
                } );
        });
    }
    addRequirement () {
        super.lockNc(this.ncRecord.ncsn);
        this.addApprovalGrp = true;
        this.domain.findFormLoaded.reassign = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openPersonApprovalGroupModal( this, "NC_APPROVALS_NO_DEFAULT" );
        }, 0);
    }

    saveCommentAttachments ( attachmentGrp ) {
        this.commentsAttachSettings.attachmentGrp = attachmentGrp;
        this.ncRecord.attachGrpAppr = attachmentGrp;
    }

    process (canAutoProcess, processButtonPressed) {
        if (canAutoProcess) {
            let approvedList = [];
            for ( let i = 0; i < this.ncApprovalsGridData.length; i++ ) {
                if (this.ncApprovalsGridData[i].revision == this.ncRecord.ncRev) {
                    approvedList.push( this.ncApprovalsGridData[i].datetimeAppr );
                }
            }
            let count = 0;
            for ( let j = 0; j < approvedList.length; j++ ) {
                if ( approvedList[j] == null ) {
                    count = count + 1;
                }
            }
            if ( count == 0 ) {
                this.processToNextNcStatus();
            } else {
                if (processButtonPressed) {
                    this.warningMessage = this.vari[0].ALL_RECORDS_MUST_BE_APPROVED;
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        }
    }

    processToNextNcStatus () {
        let params = {
            "ncsn":         this.ncRecord.ncsn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId
        };
        this.ncApprovalsService.getNextStatusAssignTo( params ).then( data => {
            if ( data.message ) {
                this.warningMessage = data.message;
                angular.element( '#warningMessNcAppr' ).modal( 'show' );
            } else {
                if ( data.approvalGroup && data.approvalGroup.length > 0 ) {
                    this.nextStatusAssignee = data.approvalGroup;
                    if ( this.nextStatusAssignee === this.nextStatusAssignee.toLowerCase() ) {
                        this.ncRecord.ncWhoResp = this.nextStatusAssignee;
                        this.processToNextStatus();
                    } else {
                        params = {
                            "businessUnit":  this.userData.businessUnit,
                            "approvalGroup": this.nextStatusAssignee
                        };
                        this.ncApprovalsService.getApprovalData( params )
                            .then( result => {
                                if ( result.message ) {
                                    this.warningMessage = this.vari[0][result.message];
                                    angular.element( '#warningMessNcAppr' ).modal( 'show' );
                                } else {
                                    this.loginIdGridData = result.loginIdList;
                                    if ( this.loginIdGridData && this.loginIdGridData.length > 0 ) {
                                        this.loginIdGridConfig = this.getLoginIdGridConfig();
                                        this.doProcessToNextStatus = true;
                                        angular.element( '#loginIdModal' ).modal( 'show' );
                                    } else {
                                        this.ncRecord.ncWhoResp = result.approvalGroup;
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
            self.ncApprovalsService.getApprovalData(params)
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
        gridConfig.columns = this.ncApprovalsService.getLoginIdGridColumns( this.vari[0] );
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

    processToNextStatus () {
        let params = {
            "ncsn":         this.ncRecord.ncsn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "ncWhoResp":    this.ncRecord.ncWhoResp
        };
        this.ncApprovalsService.processToNextNcStatus( params )
            .then( data =>{
                if (data.message && data.message.includes("PROCESSING_NC_TYPE_TO_CLOSE_STATUS_NOT_ALLOWED")) {
                    self.warningMessage = self.getVariMessage(data.message);
                    this.messageDialogBoxService.show(self.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if ( data.message && data.message != "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                    if (data.message == "DISPOSITION_PREVENT_CLOSURE_ON_WCL") {
                        this.warningMessage = this.vari[0].DISPOSITION_PREVENT_CLOSURE_ON_WCL;
                        angular.element( '#warningMessNcAppr' ).modal( 'show' );
                    } else if (data.message.includes(this.vari[0].A_CORRECTIVE_ACTION_DOCUMENT_IS_REQUIRED_BEFORE_PROCESSING_OF_THIS_NONCONFORMANCE_CAN_CONTINUE)) {
                        this.warningMessage = data.message;
                        angular.element( '#warningMessNcAppr' ).modal( 'show' );
                    } else {
                        this.warningMessage = this.vari[0].COULD_NOT_MOVE_TO_NEXT_NC_STATUS;
                        angular.element( '#warningMessNcAppr' ).modal( 'show' );
                    }
                } else {
                    if (data.message == "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                        this.warningMessage = this.vari[0].IP_MOD_LINK_CAN_NOT_BE_COMPLETED;
                        angular.element('#warningMessNcAppr').modal('show');
                    }
                    let reqParams = {
                        "ncnumber":       this.ncRecord.ncnumber,
                        "loginId":        this.userData.loginId,
                        "businessUnit":   this.userData.businessUnit,
                        "ncsn":           this.ncRecord.ncsn,
                        "siteCode":       this.ncRecord.siteCode,
                        "supplierNumber": this.ncRecord.ncSupplier,
                        "securityGroups": this.userData.securityGroups
                    };
                    this.ncApprovalsService.getNcRecord( reqParams )
                        .then( ncData => {
                            if ( ncData.message ) {
                                this.warningMessage = ncData.message;
                                angular.element('#warningMessNcAppr').modal('show');
                            } else {
                                this.domain.setNcData( ncData );
                                this.ncRecord = ncData.ncRecord;
                                this.updateWithNcRecord(this.ncRecord);
                                // this.eraseRedBorders();
                                // Based on NC status change the state
                                this.changeState();
                            }
                        } );
                }
            } );
    }

    changeState () {
        this.clearSelectedLetterAndLine();
        if ( this.ncRecord.ncStatus == 'WA' ) {
            super.navigateToPage( 'ncapprovals' );
            // this.$state.go('app.nonconformance.ncapprovals');
        } else if ( this.ncRecord.ncStatus == 'WCL' || this.ncRecord.ncStatus == 'CLS') {
            super.navigateToPage( 'ncclosure' );
            // this.$state.go('app.nonconformance.ncclosure');
        } else if ( this.ncRecord.ncStatus == 'WCA' ) {
            super.navigateToPage( 'nccausecorrectiveaction' );
            // this.$state.go('app.nonconformance.nccausecorrectiveaction');
        }
        if (this.domain.isShopFloorNc) {
            this.scope.$emit('UPDATE_STEP_NC_STATUS');
        }
    }

    createNCApprovalGroup ( newWhoResp,  approvalGroup) {
        this.incrementOrd();
        let params = {
            "ncsn":                       this.ncRecord.ncsn,
            "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.ncRecord.ncLocation,
            "businessUnit":               this.userData.businessUnit,
            "loginId":                    this.userData.loginId,
            "groupId":                    approvalGroup ? approvalGroup : newWhoResp,
            "asmntOrder":                 this.nextOrder,
            "markNoNaAppr":               this.ncApprovalsGridData && this.ncApprovalsGridData.length > 0 ? "F" : "T",
            "isCreateApprovalGroup":      true,
            "ncWhoResp":                  this.userData.loginId
        };
        this.createApproval( params ).then( data => {
            let message = data.message;
            if ( message ) {
                if ( message.indexOf( "exception" ) >= 0 ) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message];
                }
                angular.element( '#warningMessNcAppr' ).modal( 'show' );
            } else {
                angular.element( '#findAssigneeModel' ).modal( 'hide' );
                this.ncData.ncRecord = data.ncRecord;
                this.updateWithNcRecord( this.ncData.ncRecord );
                super.unlockNc(this.ncRecord.ncsn);
                super.navigateToPage( 'ncapprovals', {}, true );
                // this.$state.go('app.nonconformance.ncapprovals', {}, {reload: 'app.nonconformance.ncapprovals'});
            }
        } );
    }

    approvalGroupFindFormGridClickCancel () {
        super.unlockNc(this.ncRecord.ncsn);
    }

    incrementOrd () {
        let orders = [];
        for ( var i = 0; i < this.ncApprovalsGridData.length; i++ ) {
            orders.push( this.ncApprovalsGridData[i].asmntOrder );
        }
        orders.sort();
        let lastOrder = orders.slice( -1 ).pop();
        this.nextOrder = lastOrder + 1;
    }

    createApproval ( params ) {
        return this.dataService.createOrUpdateNcApproval( params ).then( result => result.data );
    }

    sortApprovals () {
        let self = this;
        let sortApprovalsReqDto = {
            "ncsn":         this.ncRecord.ncsn,
            "businessUnit": this.userData.businessUnit,
            "ncApprList":   this.ncApprovalsGridData
        };
        this.ncApprovalsService.sortApprovals( sortApprovalsReqDto )
            .then( function () {
                self.loadNCApprovalsGrid();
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
                    draggingIndex = self.ncApprovalsGridData.indexOf( draggingRowKey );
                    targetIndex = self.ncApprovalsGridData.indexOf( targetRowKey );
                    let draggingSequence = null;
                    let targetSequence = null;
                    draggingSequence = draggingRowKey.asmntOrder;
                    targetSequence = targetRowKey.asmntOrder;
                    var draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
                    var moveTo = angular.copy( self.ncApprovalsGridData[targetIndex] );
                    for ( var dataIndex = 0; dataIndex < self.ncApprovalsGridData.length; dataIndex++ ) {
                        if ( ( self.ncApprovalsGridData[dataIndex].asmntOrder > Math.min( targetSequence, draggingSequence ) ) && ( self.ncApprovalsGridData[dataIndex].asmntOrder < Math.max( targetSequence, draggingSequence ) ) ) {
                            self.ncApprovalsGridData[dataIndex].asmntOrder += draggingDirection;
                        }
                    }
                    self.ncApprovalsGridData[targetIndex].asmntOrder += draggingDirection;
                    self.ncApprovalsGridData[draggingIndex].asmntOrder = moveTo.asmntOrder;
                    $gridElement.dxDataGrid( "instance" ).refresh();
                    $gridElement.dxDataGrid( "instance" ).repaint();
                    self.sortApprovals();
                }
            }
        } );
    }

    markNotApplicable ( markedTrue, approvalGroup ) {
        super.lockNc(this.ncRecord.ncsn);
        if ( !markedTrue ) {
            if ( this.selectedRowData.na != null ) {
                this.warningMessage = "This approval has already been marked.";
                angular.element( '#warningMessNcAppr' ).modal( 'show' );
            } else {
                this.infoMessage = "Do you wish to mark as 'Not Applicable' the line assigned to " + this.selectedRowData.presp + " ?";
                angular.element( '#infoMess' ).modal( 'show' );
            }
        } else {
            let params = {
                "ncsn":           this.ncRecord.ncsn,
                "ncType":         this.ncType.type,
                "businessUnit":   this.userData.businessUnit,
                "groupId":        this.selectedRowData.presp,
                "ncWhoResp":      this.userData.loginId,
                "approvalStatus": "N/A",
                "ncApprPk":       this.selectedRowData.ncApprPk,
                "asmntOrder":     this.selectedRowData.asmntOrder,
                "revision":       this.selectedRowData.revision,
                "markNoNaAppr":   this.selectedRowData.markNoNaAppr,
                //"apprGroup":      this.selectedRowData.presp
                "apprGroup":      approvalGroup ? approvalGroup : "",
            };
            this.createOrUpdateNcApproval = this.ncApprovalsService.createOrUpdateNcApproval( params )
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        if (data.message == "CHECK_APPROVAL_FORCE_APPROVAL") {
                            this.getApprovalData(data.ncRecord.ncWhoResp, "N/A");
                        } else {
                            this.warningMessage = data.message;
                            angular.element( '#warningMessNcAppr' ).modal( 'show' );
                        }
                    } else {
                        this.ncData.ncRecord = data.ncRecord;
                        super.setHeaderInfo( this.ncData.ncRecord, this.parentScope );
                        super.unlockNc(this.ncRecord.ncsn);
                        super.navigateToPage( 'ncapprovals', { 'canAutoProcess': true }, true );
                        // this.$state.go('app.nonconformance.ncapprovals', {}, {reload: 'app.nonconformance.ncapprovals'});
                        angular.element( '#findAssigneeModel' ).modal( 'hide' );
                    }
                } );
        }
    }

    markAsApprove ( clickedYes, approvalGroup ) {
        super.lockNc(this.ncRecord.ncsn);
        if ( !clickedYes ) {
            if ( this.selectedRowData.datetimeAppr || this.selectedRowData.approvedby ) {
                this.warningMessage = "This approval has already been marked.";
                angular.element( '#warningMessNcAppr' ).modal( 'show' );
            } else {
                this.apprModelClear();
                let params = {
                    "loginid":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "responsibleForAppr": this.selectedRowData.presp,
                    "moduleName":         "NC",
                    "moduleSn":           this.ncRecord.ncsn,
                };
                this.validateApprovedGrp = this.ncApprovalsService.validateApprovedGrp( params )
                    .then( data => {
                        $log.info( 'Received: ', data );
                        if ( data.message ) {
                            this.warningMessage = data.message;
                            angular.element( '#warningMessNcAppr' ).modal( 'show' );
                        } else {
                            if ( data.isValid == true ) {
                                //alert('Admin as approver');
                                this.markAsApprovalMsg = "Do you want to mark as 'Approved' the line assigned to " + this.userData.loginId + " ?";
                                angular.element( '#markAsApproval' ).modal( 'show' );
                            } else if (window.localStorage.getItem('ssoapproverlogin')  ==  "true") {
                                if (this.userData.setupObj && this.userData.setupObj.suppressSsoApproval != 'T' ) {
                                    window.localStorage.setItem('ncType', this.ncType.typeCode);
                                    window.localStorage.setItem('businessUnit', this.userData.businessUnit);
                                    window.localStorage.setItem('groupId', this.selectedRowData.presp);
                                    window.localStorage.setItem('responsibleForAppr', window.localStorage.loginId);
                                    window.localStorage.setItem('approvalStatus', 'ACC');
                                    window.localStorage.setItem('ncApprPk', this.selectedRowData.ncApprPk);
                                    window.localStorage.setItem('asmntOrder', this.selectedRowData.asmntOrder);
                                    window.localStorage.setItem('revision', this.selectedRowData.revision);
                                    window.localStorage.setItem('markNoNaAppr', this.selectedRowData.markNoNaAppr);
                                    window.localStorage.setItem('apprGroup', approvalGroup ? approvalGroup : '""');
                                    window.localStorage.setItem('userChanged', true);
                                    window.localStorage.setItem('moduleName', 'NC');
                                    window.localStorage.setItem('moduleSn', this.ncRecord.ncsn);
                                    window.localStorage.setItem('ncNumber', this.ncRecord.ncnumber);
                                    super.unlockNc(this.ncRecord.ncsn);
                                    window.open("../saml/login", '_blank');
                                    $('#newuserDetectMessage').modal('show');
                                } else {
                                    this.warningMessage = this.vari[0].FORCE_RE_AUTHENTICATION_FOR_APPROVAL_WARNING;
                                    angular.element( '#warningMessNcAppr' ).modal( 'show' );
                                }
                            } else {
                                //alert('Tip Authentication Approval');
                                angular.element( '#changeApprovalModel' ).modal( 'show' );
                            }
                        }
                    });
            }
        } else {
            let params = {
                "ncsn":           this.ncRecord.ncsn,
                "ncType":         this.ncType.type,
                "businessUnit":   this.userData.businessUnit,
                "groupId":        this.selectedRowData.presp,
                "ncWhoResp":      this.ApprUserName ? this.ApprUserName : this.userData.loginId,
                "approvalStatus": "ACC",
                "ncApprPk":       this.selectedRowData.ncApprPk,
                "asmntOrder":     this.selectedRowData.asmntOrder,
                "revision":       this.selectedRowData.revision,
                "markNoNaAppr":   this.selectedRowData.markNoNaAppr,
                "apprGroup":      approvalGroup ? approvalGroup : "",
            };
            this.createOrUpdateNcApproval = this.ncApprovalsService.createOrUpdateNcApproval( params )
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        if (data.message == "CHECK_APPROVAL_FORCE_APPROVAL") {
                            this.getApprovalData(data.ncRecord.ncWhoResp, "ACC");
                        } else if ( data.message == "USER_NOT_ASSIGNED_TO_PROGRAM_PROJECT_APPR_REL" || data.message == "USER_NOT_ASSIGNED_TO_PROGRAM_APPR_REL" || data.message == "USER_NOT_ASSIGNED_TO_PROJECT_APPR_REL" ) {
                            let warningMessage = this.vari[0][data.message];
                            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OKCANCEL)
                                .then(response => {
                                    if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                                        this.forceLoginChange = () => {
                                            this.markAsApprove(true);
                                        };
                                        angular.element( '#changeLoginModel' ).modal( 'show' );
                                    }
                                });
                        } else {
                            this.warningMessage = data.message;
                            angular.element( '#warningMessNcAppr' ).modal( 'show' );
                        }
                    } else {
                        this.apprModelClear();
                        this.ncData.ncRecord = data.ncRecord;
                        super.unlockNc(this.ncRecord.ncsn);
                        super.setHeaderInfo( this.ncData.ncRecord, this.parentScope );
                        super.navigateToPage( 'ncapprovals', { 'canAutoProcess': true }, true );
                        // this.$state.go('app.nonconformance.ncapprovals', {}, {reload: 'app.nonconformance.ncapprovals'});
                    }
                } );
        }
    }

    changeLogin() {
        //alert('Entering changeLogin');
        angular.element( '#changeLoginModel' ).modal( 'hide' );
        if ( !this.ApprUserName && !this.ApprPassword ) {
            this.warningMessage = "Please enter a valid login and Password combination before continuing.";
            angular.element( '#changeLoginModel' ).modal( 'show' );
        } else {
            let params = {
                "loginid":            this.ApprUserName,
                "passwd":             this.ApprPassword,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "userChanged":        true,
                "moduleName":         "NC",
                "moduleSn":           this.ncRecord.ncsn,
            };
            this.validateApprovedGrp = this.ncApprovalsService.validateApprovedGrp( params )
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        angular.element( '#changeLoginModel' ).modal( 'hide' );
                        this.warningMessage = data.message;
                        angular.element( '#warningMessNcAppr' ).modal( 'show' );
                        this.apprModelClear();
                    } else {
                        if ( data.isValid == true ) {
                            let action = this.forceLoginChange;
                            this.forceLoginChange = null;
                            if (action) {
                                action();
                            }
                        } else {
                            this.apprModelClear();
                            angular.element( '#changeLoginModel' ).modal( 'show' );
                        }
                    }
                });
        }
    }

    getApprovalData(record, status) {
        let self = this;
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "approvalGroup": record
        };
        this.ncApprovalsService.getApprovalData( params )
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
                            this.markAsApprove(true, record.ncWhoResp);
                        } else if (status === "REJ") {
                            this.markAsReject(true, record.ncWhoResp);
                        } else if (status === "N/A") {
                            this.markNotApplicable(true, record.ncWhoResp);
                        }
                    }
                }
            } );
    }

    forceLoginIdModalClickCancel() {
        //do nothing else for now this might be disabled in the future - rjs
        super.unlockNc(this.ncRecord.ncsn);
        angular.element( '#forceLoginIdModal' ).modal( 'hide' );
    }

    forceLoginIdModalClickOk() {
        angular.element( '#forceLoginIdModal' ).modal( 'hide' );
        this.markAsApprove(true, this.assignToTemp);
    }

    forceLoginIdModalRejClickCancel() {
        //do nothing else for now this might be disabled in the future - rjs
        super.unlockNc(this.ncRecord.ncsn);
        angular.element( '#forceLoginIdModalRej' ).modal( 'hide' );
    }

    forceLoginIdModalRejClickOk() {
        angular.element( '#forceLoginIdModalRej' ).modal( 'hide' );
        this.markAsReject(true, this.assignToTemp);
    }

    forceLoginIdModalNaClickCancel() {
        //do nothing else for now this might be disabled in the future - rjs
        super.unlockNc(this.ncRecord.ncsn);
        angular.element( '#forceLoginIdModalNa' ).modal( 'hide' );
    }

    forceLoginIdModalNaClickOk() {
        angular.element( '#forceLoginIdModalNa' ).modal( 'hide' );
        this.markNotApplicable(true, this.assignToTemp);
    }

    //copyed functionality not ideal but works for now
    markAsReject( clickedYes, approvalGroup ) {
        //alert('Entering to Mark As Reject');
        super.lockNc(this.ncRecord.ncsn);
        if ( !clickedYes ) {
            if ( this.selectedRowData.datetimeAppr || this.selectedRowData.approvedby ) {
                this.warningMessage = "This approval has already been marked.";
                angular.element( '#warningMessNcAppr' ).modal( 'show' );
            } else {
                this.apprModelClear();
                let params = {
                    "loginid":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "responsibleForAppr": this.selectedRowData.presp,
                    "moduleName":         "NC",
                    "moduleSn":           this.ncRecord.ncsn,
                };
                this.validateApprovedGrp = this.ncApprovalsService.validateApprovedGrp( params )
                    .then( data => {
                        $log.info( 'Received: ', data );
                        if ( data.message ) {
                            this.warningMessage = data.message;
                            angular.element( '#warningMessNcAppr' ).modal( 'show' );
                        } else {
                            if ( data.isValid == true ) {
                                this.markAsApprovalMsg = "Do you want to mark as 'Reject' the line assigned to " + this.selectedRowData.presp + " ?";
                                angular.element( '#markAsReject' ).modal( 'show' );
                            } else if (window.localStorage.getItem('ssoapproverlogin')  ==  "true") {
                                if (this.userData.setupObj && this.userData.setupObj.suppressSsoApproval != 'T' ) {
                                    window.localStorage.setItem('ncType', this.ncType.typeCode);
                                    window.localStorage.setItem('businessUnit', this.userData.businessUnit);
                                    window.localStorage.setItem('groupId', this.selectedRowData.presp);
                                    window.localStorage.setItem('responsibleForAppr', window.localStorage.loginId);
                                    window.localStorage.setItem('approvalStatus', 'REJ');
                                    window.localStorage.setItem('ncApprPk', this.selectedRowData.ncApprPk);
                                    window.localStorage.setItem('asmntOrder', this.selectedRowData.asmntOrder);
                                    window.localStorage.setItem('revision', this.selectedRowData.revision);
                                    window.localStorage.setItem('markNoNaAppr', this.selectedRowData.markNoNaAppr);
                                    window.localStorage.setItem('apprGroup', approvalGroup ? approvalGroup : '""');
                                    window.localStorage.setItem('userChanged', true);
                                    window.localStorage.setItem('moduleName', 'NC');
                                    window.localStorage.setItem('moduleSn', this.ncRecord.ncsn);
                                    window.localStorage.setItem('ncNumber', this.ncRecord.ncnumber);
                                    window.open("../saml/login", '_blank');
                                    $('#newuserDetectMessage').modal('show');
                                } else {
                                    this.warningMessage = this.vari[0].FORCE_RE_AUTHENTICATION_FOR_APPROVAL_WARNING;
                                    angular.element( '#warningMessNcAppr' ).modal( 'show' );
                                }
                            } else {
                                angular.element( '#changeRejectModel' ).modal( 'show' );
                            }
                        }
                    } );
            }
        } else {
            let params = {
                "ncsn":           this.ncRecord.ncsn,
                "ncType":         this.ncType.type,
                "businessUnit":   this.userData.businessUnit,
                "groupId":        this.selectedRowData.presp,
                "ncWhoResp":      this.ApprUserName ? this.ApprUserName : this.userData.loginId,
                "approvalStatus": "REJ",
                "ncApprPk":       this.selectedRowData.ncApprPk,
                "asmntOrder":     this.selectedRowData.asmntOrder,
                "revision":       this.selectedRowData.revision,
                "markNoNaAppr":   this.selectedRowData.markNoNaAppr,
                //"apprGroup":      this.selectedRowData.presp,
                "apprGroup":      approvalGroup ? approvalGroup : "",
            };
            this.createOrUpdateNcApproval = this.ncApprovalsService.createOrUpdateNcApproval( params )
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        if (data.message == "CHECK_APPROVAL_FORCE_APPROVAL") {
                            this.getApprovalData(this.selectedRowData.presp, "REJ");
                        } else if ( data.message == "USER_NOT_ASSIGNED_TO_PROGRAM_PROJECT_APPR_REL" || data.message == "USER_NOT_ASSIGNED_TO_PROGRAM_APPR_REL" || data.message == "USER_NOT_ASSIGNED_TO_PROJECT_APPR_REL" ) {
                            let warningMessage = this.vari[0][data.message];
                            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OKCANCEL)
                                .then(response => {
                                    if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                                        this.forceLoginChange = () => {
                                            this.markAsReject(true);
                                        };
                                        angular.element( '#changeLoginModel' ).modal( 'show' );
                                    }
                                });
                        } else {
                            this.warningMessage = data.message;
                            angular.element( '#warningMessNcAppr' ).modal( 'show' );
                        }
                    } else {
                        this.apprModelClear();
                        this.ncData.ncRecord = data.ncRecord;
                        super.unlockNc(this.ncRecord.ncsn);
                        super.setHeaderInfo( this.ncData.ncRecord, this.parentScope );
                        super.navigateToPage( 'ncapprovals', {}, true );
                        // this.$state.go('app.nonconformance.ncapprovals', {}, {reload: 'app.nonconformance.ncapprovals'});
                    }
                } );
        }
    }

    changeAppr () {
        if ( !this.ApprUserName && !this.ApprPassword ) {
            this.warningMessage = "Please enter a valid login and Password combination before continuing.";
            angular.element( '#warningMessNcAppr' ).modal( 'show' );
        } else {
            let params = {
                "loginid":            this.ApprUserName,
                "passwd":             this.ApprPassword,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "userChanged":        true,
                "moduleName":         "NC",
                "moduleSn":           this.ncRecord.ncsn,
            };
            this.validateApprovedGrp = this.ncApprovalsService.validateApprovedGrp( params )
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        angular.element( '#changeApprovalModel' ).modal( 'hide' );
                        this.warningMessage = data.message;
                        angular.element( '#warningMessNcAppr' ).modal( 'show' );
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
            this.warningMessage = "Please enter a valid login and Password combination before continuing.";
            angular.element( '#warningMessNcAppr' ).modal( 'show' );
        } else {
            let params = {
                "loginid":            this.ApprUserName,
                "passwd":             this.ApprPassword,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "userChanged":        true,
                "moduleName":         "NC",
                "moduleSn":           this.ncRecord.ncsn,
            };
            this.validateApprovedGrp = this.ncApprovalsService.validateApprovedGrp( params )
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        angular.element( '#changeRejectModel' ).modal( 'hide' );
                        this.warningMessage = data.message;
                        angular.element( '#warningMessNcAppr' ).modal( 'show' );
                        this.apprModelClear();
                    } else {
                        if ( data.isValid == true ) {
                            angular.element( '#changeRejectModel' ).modal( 'hide' );
                            this.markAsApprovalMsg = "Do you want to mark as 'Reject' the line assigned to " + this.selectedRowData.presp + " ?";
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

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange": {
                // Done button is enabled and User is not allowed to change state without clicking the Done button.
                if (this.canClickDone() && !this.domain.isDoneButtonClicked && this.ncRecord && this.ncRecord.ncsn
                    && (this.invalidGoingToStateForSFETestInspection() || this.invalidGoingToStateForSNTestInspection())) {
                    if (event) {
                        event.preventDefault();
                    }
                    let message = this.getVariMessage("PLEASE_COMPLETE_THE_NONCONFORMANCE_PROCESS_BY_HITTING_DONE_BUTTON");
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    break;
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
                }
                this.domain.lockedByOther = false;
                if (this.ncRecord) {
                    this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                }
                doLogout = false;
                break;
            }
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
                if ( this.ncRecord && this.ncRecord.ncsn > 0 ) {
                    super.unlockNc(this.ncRecord.ncsn, true);
                    if (this.ncRecord) {
                        this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                    }
                }
                doLogout = false;
                break;
        }
        return doLogout;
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
                    angular.element( '#warningMessNcAppr' ).modal( 'show' );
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

    saveData () {
        this.checkFromState();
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

    drilldownApprovedBy(index) {
        let datagrid = getGridInstance(this.ncApprovalsGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.domain.findFormLoaded.infoDrillDown = true;
                setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                    this.viewInfoDrilldown(data.approvedby, this.vari[0].TRANSACTED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }

    drilldownRespFor(index) {
        let datagrid = getGridInstance(this.ncApprovalsGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.domain.findFormLoaded.infoDrillDown = true;
                setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                    this.viewInfoDrilldown(data.presp, this.vari[0].RESP_FOR_APPROVAL, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }

    getEditorConfig() {
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.ncData.descriptionText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfig2() {
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.ncData.descriptionText',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }

    clearComments() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.ncData.descriptionText = this.previousComments;
            this.ncRecord.attachGrpAppr = this.previousMemoAttachemnt;
        });
    }
}
export default NcApprovalsController;
