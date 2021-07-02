// LINT_TAG 7B4B4ED87EF03AD51513FE7311E26A13870CBE02F2AC427F6AE39B268C120C1A
'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance } from '../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
// import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';

class CaApprovalsController extends CorrectiveActionController {
    constructor ( caApprovalsService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, notificationService ) {
        super( 'caApprovals', dataService, correctiveactiondomain, caApprovalsService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService, $compile, notificationService );
        this.scope = $scope;
        this.stateName = $state.current.name;
        this.location = $location;
        this.stateParams = $stateParams;
        this.fromState = $stateParams.fromState;
        this.caApprovalsService = caApprovalsService;
        this.$scope = $scope;
        this.$compile = $compile;
        this.userData = this.dataService.getUser().getUserData();
        this.caApprovalsGridContainer = 'caApprovalsGridContainer';
        this.setIsStatusViewOnly( true );
        this.forceLoginIdApprAction = null;
        this.parentScope = $scope.$parent.$parent.vm;
        this.internalUser = ( this.userData.restrictSupplier == null ? true : false );
        this.defaultContacts = [];
        this.forceLoginIdApprContainer = 'forceLoginIdApprContainer';
        this.forceLoginIdApprGridConfig = this.forceLoginIdApprGridConfig();
        this.forceLoginIdApprGridData = [];
        this.messageDialogBoxService = messageDialogBoxService;
        if ( this.userData.restrictSupplier ) {
            this.getDefaultContacts();
        }
        this.caApprovalsgridCanEdit = false;

        this.domain.sName = $state.current.name;

        if ( this.vari ) {
            this.caApprovalsGridConfig = this.getApprovalsGridConfig( this.vari );
        } else {
            let self = this;
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.caApprovalsGridConfig = self.getApprovalsGridConfig( self.vari );
            } );
        }

        this.getHistory();

        this.commentsAttachSettings = {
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

        this.updatecommentsAttachSettings = {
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

        this.setupAttachBars( this.commentsAttachSettings );
        this.setupAttachBars( this.updatecommentsAttachSettings );

        this.domain.allAttachmentBarSettings = [ this.updatecommentsAttachSettings ];

        $scope.$on( 'tip:logout', () => {
            $log.info( "caApprovals tip:logout" );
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

        $scope.$on( 'CA_RECORD_PROCESS', function (event, opt) {
            if (opt && opt.assignTo) {
                console.log("child", opt.assignTo);
                self.process(opt.assignTo, true);
            } else {
                self.process(null, true);
            }
        } );

        this.activate();
    }

    activate () {
        super.activate();
        this.caData = this.domain.getCaData();
        this.caPwadmin = this.domain.getCaPwadmin();
        this.caRecord = this.caData.caResults;
        this.caData.descriptionText = "";
        this.curruntRevision = "";
        this.getApprRejectReasons();
        this.caType = this.caData.caTypes ? this.caData.caTypes : this.domain.getCaType();
        this.ApprUserName = this.userData.loginId;
        if ( this.caRecord ) {
            this.loadCAApprovalsGrid();
            this.commentsAttachSettings.attachmentGrp = this.caRecord.attachGrpAppr;
            this.checkRecordLockStatus(this.caRecord.casn).then( data => {
                if (!this.objectIsEmpty(data)) {
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        angular.element('#warningMessCaAppr').modal('show');
                    } else if ( data.isLocked && this.domain.lockedByOther) {
                        this.setScreenViewOnly(true);
                        if (data.lockedBy != this.userData.loginId) {
                            this.warningMessage = this.generateRecordLockInfoMessage(data);
                            angular.element('#warningMessCaAppr').modal('show');
                        }
                    } else {
                        if (this.notificationService) {
                            this.notificationService.subscribe("CA" + this.caRecord.casn + this.userData.businessUnit, this);
                        }
                    }
                }
            });
        }
        this.addApprovalGrp = false;
        if ( this.caRecord && this.caRecord.casn > 0 ) {
            this.applyMenuItemAccess();
            this.loadCommentMemoText();
            // super.lockCa( this.caRecord.casn );
            super.setHeaderInfo(this.caRecord, this.parentScope);
        }

        if (this.caRecord && this.caRecord.caStatus != "WA") {
            this.domain.setProcessEnabled( false );
        } else {
            this.domain.setProcessEnabled( true );
        }
    }

    getApprRejectReasons () {
        let params = {
            "apprRejectQuery": {
                "apprRejectReason": null,
                "apprRejectDesc":   null,
                "appliesToCa":      'T',
                "appliesToCh":      null,
                "appliesToDm":      null,
                "appliesToNc":      null
            },
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getApprRejectList( params )
            .then( data => {
                $log.info( 'apprRejectList: ', data );
                if ( data.data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.apprRejectReasons = data.data.apprRejectList;
                    for (let reason of this.apprRejectReasons) {
                        if (reason.apprRejectDesc) {
                            reason.apprRejectText = `${reason.apprRejectReason} - ${reason.apprRejectDesc}`;
                        } else {
                            reason.apprRejectText = reason.apprRejectReason;
                        }
                    }
                    this.apprRejectReasons.sort((first, second) => {
                        return first.apprRejectText.localeCompare(second.apprRejectText);
                    });
                }
            } );
    }

    requestApprReject () {
        this.apprRejectReason = null;
        this.apprRejectComment = "";
        this.apprRejectReasonConfirmed = false;
        this.apprRejectCommentConfirmed = false;
        this.reqApprRejectReason = this.caType.caTypeExt.reqApprRejectReason == 'P';
        this.reqApprRejectComment = this.caType.caTypeExt.reqApprRejectComment == 'P';
        angular.element('#apprRejectReason').modal('show');
    }

    apprReject () {
        if (this.caType.caTypeExt.reqApprRejectReason == 'P' && !this.apprRejectReason) {
            this.messageDialogBoxService.show(this.getVariMessage('PLEASE_ENTER_AN_APPROVAL_REJECTION_REASON_BEFORE_CONTINUING'), this.enums.MESSAGE_DIALOG_BOX.OK);
            this.apprRejectReasonConfirmed = false;
            this.apprRejectCommentConfirmed = false;
            this.timeout(() => {
                $('#apprRejectReasonField').focus();
            }, 100);
            this.unlockRecord();
            return;
        }
        if (this.caType.caTypeExt.reqApprRejectComment == 'P' && !this.stripTagsAndWhitespaceFromHTML(this.apprRejectComment)) {
            this.messageDialogBoxService.show(this.getVariMessage('PLEASE_ENTER_AN_APPROVAL_REJECTION_COMMENT_BEFORE_CONTINUING'), this.enums.MESSAGE_DIALOG_BOX.OK);
            this.apprRejectReasonConfirmed = false;
            this.apprRejectCommentConfirmed = false;
            this.timeout(() => {
                $('#apprRejectCommentField').focus();
            }, 100);
            this.unlockRecord();
            return;
        }
        if (!this.apprRejectReasonConfirmed) {
            if (this.caType.caTypeExt.reqApprRejectReason == 'M' && !this.apprRejectReason) {
                this.messageDialogBoxService.show(this.getVariMessage('YOU_HAVE_NOT_ENTERED_AN_APPROVAL_REJECTION_REASON_DO_YOU_WISH_TO_CONTINUE'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                    if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.apprRejectReasonConfirmed = true;
                        this.apprReject();
                        return;
                    } else {
                        this.apprRejectReasonConfirmed = false;
                        this.apprRejectCommentConfirmed = false;
                        this.timeout(() => {
                            $('#apprRejectReasonField').focus();
                        }, 100);
                        this.unlockRecord();
                    }
                });
                return;
            }
        }
        if (!this.apprRejectCommentConfirmed) {
            if (this.caType.caTypeExt.reqApprRejectComment == 'M' && !this.stripTagsAndWhitespaceFromHTML(this.apprRejectComment)) {
                this.messageDialogBoxService.show(this.getVariMessage('YOU_HAVE_NOT_ENTERED_AN_APPROVAL_REJECTION_COMMENT_DO_YOU_WISH_TO_CONTINUE'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                    if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.apprRejectCommentConfirmed = true;
                        this.apprReject();
                        return;
                    } else {
                        this.apprRejectReasonConfirmed = false;
                        this.apprRejectCommentConfirmed = false;
                        this.timeout(() => {
                            $('#apprRejectCommentField').focus();
                        }, 100);
                        this.unlockRecord();
                    }
                });
                return;
            }
        }
        angular.element('#apprRejectReason').modal('hide');
        let newComment = this.caData.descriptionText;
        if (this.apprRejectComment) {
            this.caData.descriptionText = this.caData.descriptionText + '<br>' + this.apprRejectComment;
            this.caData.currentDescriptionText = this.caData.descriptionText;
        }
        let coRecordParams = angular.copy( this.caRecord );
        super.formatDatesDB ( coRecordParams );
        let descriptionMemoReqDto = {
            "casn":                this.caRecord.casn,
            "approvalDescription": this.caData.descriptionText,
            "approvalMtsn":        this.caRecord.approvalMtsn,
            "businessUnit":        this.userData.businessUnit,
            "caRecord":            coRecordParams
        };
        this.caApprovalsService.updateApprovalComment( descriptionMemoReqDto )
            .then( data => {
                this.domain.setCaRecord( data.caRecord );
                this.yesMarkAsReject();
            } );
    }

    getEditorConfigApprRejectComment() {
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.readOnly = false;
        editorConfig.bindingOptions = {
            "value":    'vm.apprRejectComment',
            "disabled": 'false'
        };
        return editorConfig;
    }

    setIsStatusViewOnly ( disabled ) {
        disabled = disabled || !this.domain.relatedCaTypeAllowsEdit;
        this.isStatusViewOnly = disabled;
    }

    applyMenuItemAccess () {
        this.domain.userHasEditAccess = false;
        if ( super.getUserCanViewPage( this, this.userData.menuAccessMap.CAtsApprovals336 ) ) {
            if ( super.getUserHasEditAccess( this, this.userData.menuAccessMap.CAtsApprovals336 )
                    && this.caRecord && this.caRecord.caStatus == "WA" ) {
                this.setIsStatusViewOnly( false );
                this.domain.userHasEditAccess = true;
            } else {
                this.setIsStatusViewOnly( true );
            }
        } else {
            this.setIsStatusViewOnly( true );
            this.warningMessage = this.vari[0].NOT_AUTHORIZED_CA_WA;
            this.$state.go( 'error', { "data": this.warningMessage } );
        }
    }

    getApprovalsGridConfig ( vari ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.caApprovalsService.getApprovalsGridColumns( vari[0], this.$scope, this.$compile );
        gridConfig.columnAutoWidth = true;
        gridConfig.sorting = {
            "mode": 'multiple'
        };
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
            let selectedRow = e.component.getSelectedRowsData()[0];
            this.commentsReadOnly = selectedRow.revision != this.curruntRevision;
            if (!this.commentsReadOnly) {
                this.caData.currentDescriptionText = this.caData.descriptionText;
                this.commentsAttachSettings.attachmentGrp = this.caRecord.attachGrpAppr;
            } else {
                for (let item of this.correctHistList) {
                    if (selectedRow.revision == item.caRev) {
                        this.commentsAttachSettings.attachmentGrp = item.attachGrpAppr;
                        let descriptionMemoReqDto = {
                            "moduleType":   "CA",
                            "rStatus":      "A",
                            "mtsn":         item.approvalMtsn ? item.approvalMtsn : 0,
                            "businessUnit": item.businessUnit
                        };
                        this.caApprovalsService.getMemoText( descriptionMemoReqDto ).then( data => {
                            this.caData.currentDescriptionText = data.text;
                        } );
                        break;
                    }
                }
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.selectedRowData = e.data;
            }
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            if (this.caApprovalsGridData && this.caApprovalsGridData.length > 0) {
                $log.info( 'onContentReady' );
                superOnContentReady( e );
                var dataGrid = getGridInstance( this.caApprovalsGridContainer );
                if ( dataGrid ) {
                    var keys = dataGrid.getSelectedRowKeys();
                    if ( keys.length == 0 ) {
                        e.component.selectRowsByIndexes( 0 );
                        this.caRowData = e.component.getSelectedRowsData( 0 )[0];
                        this.selectedRowData = this.caRowData;
                    }
                }
                if ( ( this.caPwadmin.alwApprGroupAdd == "T" ) && ( !this.caData.recordAlreadyLocked ) ) {
                    this.initDragging( e.element, this );
                }
                if ( this.caApprovalsGridData ) {
                    if ( this.caApprovalsGridData.length > 0 && this.caRecord.caStatus == "WA" ) {
                        this.process(null, this.stateParams.canAutoProcess);
                    }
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

    loadCAApprovalsGrid () {
        let param = {
            "casn":         this.caData.caResults.casn,
            "businessUnit": this.userData.businessUnit,
        };
        this.caApprovalsGridData = this.caApprovalsService.getCAApprovalsData( param )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.caApprovalsGridData = data.approvalsResponseDTO;
                    this.getCurruntRevision( this.caApprovalsGridData );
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

    getDefaultContacts () {
        if ( this.caRecord && this.caRecord.caSupplier ) {
            let params = {
                "supplier":     this.caRecord.caSupplier,
                "siteCode":     this.isNullOrEmpty( this.caRecord.siteCode ) ? 'N/A' : this.caRecord.siteCode,
                "businessUnit": this.caRecord.businessUnit
            };
            this.dataService.getSupplierDefaultContacts( params ).then( data =>{
                if ( data.data.message ) {
                    this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP;
                    angular.element( '#warningMessCaAppr' ).modal( 'show' );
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

    addRequirement () {
        super.lockCa( this.caRecord.casn );
        this.findFormLoaded.reassign = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.addApprovalGrp = true;
            openPersonApprovalGroupModal( this, "CA_APPROVALS_NO_DEFAULT" );
        }, 0);
    }

    approvalGroupFindFormGridClickCancel () {
        super.unlockCa( this.caRecord.casn );
    }

    createCAApprovalGroup ( newWhoResp ) {
        this.incrementOrd();
        let params = {

            "casn":                       this.caRecord.casn,
            "caType":                     this.caType.type,
            "enableApprovalByLocateCode": this.caType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.caRecord.caLocation,
            "businessUnit":               this.userData.businessUnit,
            "loginId":                    this.userData.loginId,
            "groupId":                    newWhoResp,
            "asmntOrder":                 this.nextOrder,
            "isInternalUser":             this.isInternalUser,
            "isInsert":                   true

        };
        this.createApproval( params ).then( data => {
            let message = data.message;
            if ( message ) {
                if ( message.indexOf( "exception" ) >= 0 ) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message];
                }
                angular.element( '#warningMessCaAppr' ).modal( 'show' );
            } else {
                angular.element( '#findAssigneeModel' ).modal( 'hide' );
                this.caData.caResults = data.caRecord;
                super.setHeaderInfo( this.caData.caResults, this.parentScope );
                super.unlockCa( this.caRecord.casn );
                this.$state.go( 'app.correctiveaction.caapprovals', {}, { "reload": 'app.correctiveaction.caapprovals' } );
            }
        } );
    }
    incrementOrd () {
        let orders = [];
        for ( var i = 0; i < this.caApprovalsGridData.length; i++ ) {
            orders.push( this.caApprovalsGridData[i].asmntOrder );
        }
        orders.sort();
        let lastOrder = orders.slice( -1 ).pop();
        this.nextOrder = lastOrder + 1;
    }

    createApproval ( params ) {
        return this.dataService.createOrUpdateCaApproval( params ).then( result => result.data );
    }

    unlockRecord() {
        super.unlockCa( this.caRecord.casn );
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
                    $( $clonedRowCells.get( i ) ).width( $( $originalRowCells.get( i ) ).width() );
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
                    draggingIndex = self.caApprovalsGridData.indexOf( draggingRowKey );
                    targetIndex = self.caApprovalsGridData.indexOf( targetRowKey );
                    let draggingSequence = null;
                    let targetSequence = null;
                    draggingSequence = draggingRowKey.asmntOrder;
                    targetSequence = targetRowKey.asmntOrder;
                    var draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
                    var moveTo = angular.copy( self.caApprovalsGridData[targetIndex] );
                    for ( var dataIndex = 0; dataIndex < self.caApprovalsGridData.length; dataIndex++ ) {
                        if ( ( self.caApprovalsGridData[dataIndex].asmntOrder > Math.min( targetSequence, draggingSequence ) ) && ( self.caApprovalsGridData[dataIndex].asmntOrder < Math.max( targetSequence, draggingSequence ) ) ) {
                            self.caApprovalsGridData[dataIndex].asmntOrder += draggingDirection;
                        }
                    }
                    self.caApprovalsGridData[targetIndex].asmntOrder += draggingDirection;
                    self.caApprovalsGridData[draggingIndex].asmntOrder = moveTo.asmntOrder;
                    $gridElement.dxDataGrid( "instance" ).refresh();
                    $gridElement.dxDataGrid( "instance" ).repaint();
                    self.sortApprovals();
                }
            }
        } );
    }

    markNotAppli () {
        super.lockCa( this.caRecord.casn );
        if ( this.selectedRowData.datetimeAppr != null ) {
            this.warningMessage = "This approval has already been marked.";
            angular.element( '#warningMessCaAppr' ).modal( 'show' );
        } else {
            this.infoMessage = "Do you wish to mark as 'Not Applicable' the line assigned to " + this.selectedRowData.presp + " ?";
            angular.element( '#infoMess' ).modal( 'show' );
        }
    }

    yesMarkNotAppli (reassignTo) {
        let params = {

            "casn":           this.caRecord.casn,
            "caType":         this.caType.type,
            "businessUnit":   this.userData.businessUnit,
            "groupId":        this.selectedRowData.presp,
            "caWhoResp":      this.userData.loginId,
            "approvalStatus": "N/A",
            "caApprPk":       this.selectedRowData.caApprPk,
            "asmntOrder":     this.selectedRowData.asmntOrder,
            "revision":       this.selectedRowData.revision,
            "isInsert":       false,
            "reassignTo":     reassignTo,
        };
        this.markNotApplicable = this.caApprovalsService.markNotApplicable( params )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    if (data.message === "ASSIGN_LOGIN") {
                        this.forceLoginIdApprAction = () => {
                            this.yesMarkNotAppli(this.assignToNext);
                        };
                        this.forceLoginIdAppr(data.loginIdList);
                    } else {
                        if (this.vari[0][data.message]) {
                            this.warningMessage = this.vari[0][data.message];
                            angular.element( '#warningMessCaAppr' ).modal( 'show' );
                        } else {
                            this.warningMessage = data.message;
                            angular.element( '#warningMessCaAppr' ).modal( 'show' );
                        }
                    }
                } else {
                    this.caData.caResults = data.caRecord;
                    super.setHeaderInfo( this.caData.caResults, this.parentScope );
                    super.unlockCa( this.caRecord.casn );
                    this.$state.go( 'app.correctiveaction.caapprovals', { 'canAutoProcess': true }, { "reload": 'app.correctiveaction.caapprovals' } );
                }
            } );
    }

    markAsApprove () {
        super.lockCa( this.caRecord.casn );
        if ( this.selectedRowData.datetimeAppr || this.selectedRowData.approvedby ) {
            this.warningMessage = "This approval has already been marked.";
            angular.element( '#warningMessCaAppr' ).modal( 'show' );
        } else {
            let params = {
                "loginid":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "moduleName":         "CA"
            };
            this.validateApprovedGrp = this.caApprovalsService.validateApprovedGrp( params )
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        this.warningMessage = data.message;
                        angular.element( '#warningMessCaAppr' ).modal( 'show' );
                    } else {
                        if ( data.isValid == true ) {
                            this.markAsApprovalMsg = "Do you want to mark as 'Approved' the line assigned to " + this.selectedRowData.presp + " ?";
                            this.ApprUserName = this.userData.loginId;
                            $log.info( 'ApprUserName: ', this.ApprUserName );
                            angular.element( '#markAsApproval' ).modal( 'show' );
                        } else if (window.localStorage.getItem('ssoapproverlogin')  ==  "true") {
                            if (this.userData.setupObj && this.userData.setupObj.suppressSsoApproval != 'T') {
                                window.localStorage.setItem('moduleSn', this.caRecord.casn);
                                window.localStorage.setItem('caType', this.caType.type);
                                window.localStorage.setItem('businessUnit', this.userData.businessUnit);
                                window.localStorage.setItem('groupId', this.selectedRowData.presp);
                                window.localStorage.setItem('caWhoResp', this.ApprUserName ? this.ApprUserName : this.userData.loginId);
                                window.localStorage.setItem('approvalStatus', "ACC");
                                window.localStorage.setItem('caApprPk', this.selectedRowData.caApprPk);
                                window.localStorage.setItem('asmntOrder', this.selectedRowData.asmntOrder);
                                window.localStorage.setItem('revision', this.selectedRowData.revision);
                                window.localStorage.setItem('isInsert', false);
                                window.localStorage.setItem('moduleName', 'CA');
                                window.localStorage.setItem('userChanged', true);

                                super.unlockCa( this.caRecord.casn );
                                window.open("../saml/login", '_blank');
                                $('#newuserDetectMessage').modal('show');
                            } else {
                                this.warningMessage = this.vari[0].FORCE_RE_AUTHENTICATION_FOR_APPROVAL_WARNING;
                                angular.element( '#warningMessCaAppr' ).modal( 'show' );
                            }
                        } else {
                            this.changeApprovalType = "APR";
                            angular.element( '#changeApprovalModel' ).modal( 'show' );
                        }
                    }
                } );
        }
    }

    markAsReject () {
        super.lockCa( this.caRecord.casn );
        if ( this.selectedRowData.datetimeAppr || this.selectedRowData.approvedby ) {
            this.warningMessage = "This approval has already been marked.";
            angular.element( '#warningMessCaAppr' ).modal( 'show' );
        } else {
            let params = {
                "loginid":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "moduleName":         "CA"
            };
            this.validateApprovedGrp = this.caApprovalsService.validateApprovedGrp( params )
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        this.warningMessage = data.message;
                        angular.element( '#warningMessCaAppr' ).modal( 'show' );
                    } else {
                        if ( data.isValid == true ) {
                            this.markAsApprovalMsg = this.vari[0].MARK_LINE_AS_REJECT;
                            this.markAsApprovalMsg = this.markAsApprovalMsg.replace("%1%", this.selectedRowData.presp);
                            angular.element( '#markAsReject' ).modal( 'show' );
                        } else if (window.localStorage.getItem('ssoapproverlogin')  ==  "true") {
                            if (this.userData.setupObj && this.userData.setupObj.suppressSsoApproval != 'T') {
                                window.localStorage.setItem('moduleSn', this.caRecord.casn);
                                window.localStorage.setItem('caType', this.caType.type);
                                window.localStorage.setItem('businessUnit', this.userData.businessUnit);
                                window.localStorage.setItem('groupId', this.selectedRowData.presp);
                                window.localStorage.setItem('caWhoResp', this.ApprUserName ? this.ApprUserName : this.userData.loginId);
                                window.localStorage.setItem('approvalStatus', "REJ");
                                window.localStorage.setItem('caApprPk', this.selectedRowData.caApprPk);
                                window.localStorage.setItem('asmntOrder', this.selectedRowData.asmntOrder);
                                window.localStorage.setItem('revision', this.selectedRowData.revision);
                                window.localStorage.setItem('isInsert', false);
                                window.localStorage.setItem('moduleName', 'CA');
                                window.localStorage.setItem('userChanged', true);

                                window.open("../saml/login", '_blank');
                                $('#newuserDetectMessage').modal('show');
                            } else {
                                this.warningMessage = this.vari[0].FORCE_RE_AUTHENTICATION_FOR_APPROVAL_WARNING;
                                angular.element('#warningMessCaAppr').modal('show');
                            }
                        } else {
                            this.changeApprovalType = "REJ";
                            angular.element( '#changeApprovalModel' ).modal( 'show' );
                        }
                    }
                } );
        }
    }

    changeAppr () {
        if ( !this.ApprUserName && !this.ApprPassword ) {
            angular.element( '#changeApprovalModel' ).modal( 'hide' );
            this.warningMessage = "Please enter a valid login and Password combination before continuing.";
            angular.element( '#warningMessCaAppr' ).modal( 'show' );
        } else {
            let params = {
                "loginid":            this.ApprUserName,
                "passwd":             this.ApprPassword,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "userChanged":        true,
                "moduleName":         "CA"
            };
            this.validateApprovedGrp = this.caApprovalsService.validateApprovedGrp( params )
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        angular.element( '#changeApprovalModel' ).modal( 'hide' );
                        this.warningMessage = data.message;
                        angular.element( '#warningMessCaAppr' ).modal( 'show' );
                        this.apprModelClear();
                    } else {
                        if ( data.isValid == true ) {
                            angular.element( '#changeApprovalModel' ).modal( 'hide' );
                            if (this.changeApprovalType == "REJ") {
                                this.markAsApprovalMsg = this.vari[0].MARK_LINE_AS_REJECT;
                                this.markAsApprovalMsg = this.markAsApprovalMsg.replace("%1%", this.selectedRowData.presp);
                                angular.element( '#markAsReject' ).modal( 'show' );
                            } else {
                                this.markAsApprovalMsg = "Do you want to mark as 'Approved' the line assigned to " + this.selectedRowData.presp + " ?";
                                angular.element( '#markAsApproval' ).modal( 'show' );
                            }
                        } else {
                            this.apprModelClear();
                            angular.element( '#changeApprovalModel' ).modal( 'show' );
                        }
                    }
                } );
        }
    }

    apprModelClear () {
        this.ApprUserName = null;
        this.ApprPassword = null;
    }

    forceLoginIdAppr(loginList) {
        this.forceLoginIdApprGridData = loginList;
        angular.element( '#forceLoginIdApprModal' ).modal( 'show' );
    }

    forceLoginIdApprGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getLoginIdGridApprColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            if (this.forceLoginIdApprGridData && this.forceLoginIdApprGridData.length > 0) {
                $log.info( 'onContentReady', e );
                superOnContentReady(e);
                let dataGrid = getGridInstance( this.forceLoginIdApprContainer );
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

    getLoginIdGridApprColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'approvalGroup',
                "caption":   lang.APPROVAL_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang.LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'firstName',
                "caption":   lang.FIRST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'lastName',
                "caption":   lang.LAST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_MODIFIED
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.WHO_MODIFIED
            }

        ];
        return columns;
    }

    setData ( data ) {
        if ( data ) {
            this.assignToNext = data.loginid;
        }
    }

    forceLoginIdApprCancel() {
        this.forceLoginIdApprAction = null;
        super.unlockCa( this.caRecord.casn );
        angular.element( '#forceLoginIdApprModal' ).modal( 'hide' );
    }

    forceLoginIdApprOk() {
        let dataGrid = getGridInstance( this.forceLoginIdApprContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        this.assignToNext = selectedRows[0].loginid;
        angular.element( '#forceLoginIdApprModal' ).modal( 'hide' );
        let action = this.forceLoginIdApprAction;
        this.forceLoginIdApprAction = null;
        if (action) {
            action();
        }
    }

    yesMarkAsApproved (reassignTo) {
        var dataGrid = getGridInstance( this.caApprovalsGridContainer );
        let selectedRowData = dataGrid.getSelectedRowsData()[0];
        $log.info( 'ApprUserName: ', this.ApprUserName );
        let params = {
            "casn":           this.caRecord.casn,
            "caType":         this.caType.type,
            "businessUnit":   this.userData.businessUnit,
            "groupId":        selectedRowData.presp,
            "caWhoResp":      this.ApprUserName ? this.ApprUserName : this.userData.loginId,
            "approvalStatus": "ACC",
            "caApprPk":       selectedRowData.caApprPk,
            "asmntOrder":     selectedRowData.asmntOrder,
            "revision":       selectedRowData.revision,
            "isInsert":       false,
            "reassignTo":     reassignTo,
        };
        this.markNotApplicable = this.caApprovalsService.markNotApplicable( params )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    if (data.message === "ASSIGN_LOGIN") {
                        this.forceLoginIdApprAction = () => {
                            this.yesMarkAsApproved(this.assignToNext);
                        };
                        this.forceLoginIdAppr(data.loginIdList);
                    } else {
                        if (this.vari[0][data.message]) {
                            this.warningMessage = this.vari[0][data.message];
                            angular.element( '#warningMessCaAppr' ).modal( 'show' );
                        } else {
                            this.warningMessage = data.message;
                            angular.element( '#warningMessCaAppr' ).modal( 'show' );
                        }
                    }
                } else {
                    this.caData.caResults = data.caRecord;
                    this.apprModelClear();
                    super.setHeaderInfo( this.caData.caResults, this.parentScope );
                    super.unlockCa( this.caRecord.casn );
                    this.$state.go( 'app.correctiveaction.caapprovals', { 'canAutoProcess': true }, { "reload": 'app.correctiveaction.caapprovals' } );
                }
            } );
    }

    yesMarkAsReject (reassignTo) {
    //yesMarkAsReject () {
        var dataGrid = getGridInstance( this.caApprovalsGridContainer );
        let selectedRowData = dataGrid.getSelectedRowsData()[0];
        $log.info( 'ApprUserName: ', this.ApprUserName );
        let params = {
            "casn":              this.caRecord.casn,
            "caType":            this.caType.type,
            "businessUnit":      this.userData.businessUnit,
            "groupId":           selectedRowData.presp,
            "caWhoResp":         this.ApprUserName ? this.ApprUserName : this.userData.loginId,
            "approvalStatus":    "REJ",
            "caApprPk":          selectedRowData.caApprPk,
            "asmntOrder":        selectedRowData.asmntOrder,
            "revision":          selectedRowData.revision,
            "isInsert":          false,
            //"reassignTo":     this.caRecord.caWhoResp,
            "reassignTo":        reassignTo,
            "apprRejectReason":  this.apprRejectReason,
            "apprRejectComment": this.apprRejectComment
        };
        this.markNotApplicable = this.caApprovalsService.markNotApplicable( params )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    //should never go into this logic based on badri but im keeping it here incase we want to add it back in
                    if (data.message === "ASSIGN_LOGIN") {
                        this.forceLoginIdApprAction = () => {
                            this.yesMarkAsReject(this.assignToNext);
                        };
                        this.forceLoginIdAppr(data.loginIdList);
                    } else {
                        this.warningMessage = data.message;
                        angular.element( '#warningMessCaAppr' ).modal( 'show' );
                    }
                } else {
                    this.caData.caResults = data.caRecord;
                    this.apprModelClear();
                    super.setHeaderInfo( this.caData.caResults, this.parentScope );
                    super.unlockCa( this.caRecord.casn );
                    this.$state.go( 'app.correctiveaction.caapprovals', {}, { "reload": 'app.correctiveaction.caapprovals' } );
                }
            } );
    }

    loadCommentMemoText () {
        let descriptionMemoReqDto = {
            "moduleType":   "CA",
            "rStatus":      "A",
            "mtsn":         this.caRecord.approvalMtsn ? this.caRecord.approvalMtsn : 0,
            "businessUnit": this.userData.businessUnit
        };
        this.caApprovalsService.getMemoText( descriptionMemoReqDto )
            .then( data => {
                this.caData.descriptionText = data.text;
            } );
    }

    addMemoText () {
        this.previousComments = this.caData.descriptionText;
        this.previousMemoAttachemnt = this.caRecord.attachGrpAppr;
        this.updatecommentsAttachSettings.attachmentGrp = this.caRecord.attachGrpAppr;
        super.lockCa( this.caRecord.casn );
        angular.element( '#approvalCommentsModel' ).modal( 'show' );
    }

    saveComments () {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            let coRecordParams = angular.copy( this.caRecord );
            super.formatDatesDB ( coRecordParams );
            // coRecordParams.caDateReq = coRecordParams.caDateReq ? this.dateToFrmtDate( coRecordParams.caDateReq ) : null;
            // coRecordParams.dateResponseReceived = coRecordParams.dateResponseReceived ? this.dateToFrmtDate( coRecordParams.dateResponseReceived ) : null;
            // coRecordParams.caExtension = coRecordParams.caExtension ? this.dateToFrmtDate( coRecordParams.caExtension ) : null;
            let descriptionMemoReqDto = {
                "casn":                this.caRecord.casn,
                "approvalDescription": this.caData.descriptionText,
                "approvalMtsn":        this.caRecord.approvalMtsn,
                "businessUnit":        this.userData.businessUnit,
                "caRecord":            coRecordParams
            };
            this.caApprovalsService.updateApprovalComment( descriptionMemoReqDto )
                .then( data => {
                    this.domain.setCaRecord( data.caRecord );
                    super.unlockCa( this.caRecord.casn );
                    angular.element( '#approvalCommentsModel' ).modal( 'hide' );
                    this.caData.currentDescriptionText = this.caData.descriptionText;
                } );
        });
    }

    process (reassignTo, canAutoProcess) {
        if (canAutoProcess) {
            let approvedList = [];
            for ( let i = 0; i < this.caApprovalsGridData.length; i++ ) {
                if (this.caApprovalsGridData[i].revision == this.caRecord.caRev) {
                    approvedList.push( this.caApprovalsGridData[i].datetimeAppr );
                }
            }
            let count = 0;
            for ( let j = 0; j < approvedList.length; j++ ) {
                if ( approvedList[j] == null ) {
                    count = count + 1;
                }
            }
            if ( count == 0 ) {
                this.processToWFL(reassignTo);
            }
        }
    }

    processToWFL (reassignTo) {
        let params = {
            "nextState":                  'WFL',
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
            if (message === "ASSIGN_LOGIN") {
                this.parentScope.forceLoginIdOpen(data.loginIdList);
            } else if ( message ) {
                if ( message.indexOf( "exception" ) >= 0 ) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message];
                }
                angular.element( '#warningMessCaAppr' ).modal( 'show' );
            } else {
                this.caData.caResults = data.caRecord;
                this.domain.currentGridResults[this.domain.currentCaRecordIndex] = this.caData.caResults;
                this.domain.setSelectedListRow(this.caData.caResults);
                if (this.objectIsEmpty(this.userData.menuAccessMap.CAtsFollowup336) || this.userData.menuAccessMap.CAtsFollowup336 == 'N') {
                    this.$state.go( this.$state.current.name, {}, { "reload": this.$state.current.name } );
                } else {
                    this.domain.canLoadFollowUpCommentData = true;
                    this.$state.go( 'app.correctiveaction.cafollowup', params );
                }
                super.setHeaderInfo( this.caData.caResults, this.parentScope );
            }
        } );
    }

    saveCommentAttachments ( attachmentGrp ) {
        this.commentsAttachSettings.attachmentGrp = attachmentGrp;
        this.caRecord.attachGrpAppr = attachmentGrp;
    }

    sortApprovals () {
        let self = this;
        let sortApprovalsReqDto = {
            "casn":         this.caRecord.casn,
            "businessUnit": this.userData.businessUnit,
            "caApprList":   this.caApprovalsGridData
        };
        this.caApprovalsService.sortApprovals( sortApprovalsReqDto )
            .then( () => {
                self.loadCAApprovalsGrid();
            } );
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
                    this.domain.lockedByOther = false;
                }
                if ( !super.getGoingToState().includes( "app.correctiveaction" ) ) {
                    this.domain.setCaReturnState(null);
                    this.domain.clearPreviousStateData();
                }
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
                if ( this.caRecord && this.caRecord.casn > 0 ) {
                    super.unlockCa( this.caRecord.casn );
                }

                doLogout = false;
                break;
        }
        return doLogout;
    }

    drilldownApprovedBy(index) {
        let datagrid = getGridInstance(this.caApprovalsGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.findFormLoaded.infoDrillDown = true;
                setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                    this.viewInfoDrilldown(data.approvedby, this.vari[0].APPROVED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }

    drilldownRespFor(index) {
        let datagrid = getGridInstance(this.caApprovalsGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.findFormLoaded.infoDrillDown = true;
                setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
                    this.viewInfoDrilldown(data.presp, this.vari[0].RESPONSIBLE_APPRO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
                }, 0);
            });
        }
    }

    displayErrorMessage ( message ) {
        this.warningMessage = message;
        angular.element( '#warningMessCaAppr' ).modal( 'show' );
    }

    getHistory () {
        if ( this.domain.selectedListRow ) {
            let params = {
                "casn":         this.domain.selectedListRow.casn,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getCorrectHistList( params ).then(result => result.data).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#warningMessCaAction" ).modal( "show" );
                } else {
                    if ( data.correctHistList ) {
                        this.correctHistList = data.correctHistList;
                    } else {
                        this.correctHistList = [];
                    }
                }
            });
        } else {
            this.correctHistList = [];
        }
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        // editorConfig.readOnly = 'true';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {

            });
        };
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.caData.currentDescriptionText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfig2() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        // editorConfig.readOnly = 'true';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {

            });
        };
        this.curruntRevision;
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.caData.descriptionText',
            "readOnly": 'vm.commentsReadOnly',
            "disabled": 'vm.commentsReadOnly'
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

export default CaApprovalsController;
