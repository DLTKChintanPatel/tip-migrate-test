// LINT_TAG 2991E3D63F3E4D08467983612E6296568C9B65254FD7F668F2DE4B8C8B80ABF9
'use strict';
import $log from 'hlog';
import GridController from '../../../components/grid/grid.controller';
import { getGridInstance } from '../../../components/grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import ComponentController from '../../../components/components.controller';
// import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';

class GaApprovalsController extends ComponentController {
    constructor(dataService, gaApprovalsService, $state, $stateParams, $q, $scope, $compile, $location, messageDialogBoxService) {
        super( 'gaApprovals', dataService, $state, $q, $scope);
        this.vari = this.dataService.returnLanguage();
        this.dataService = dataService;
        this.parentVm = $scope.$parent.vm;
        this.stateName = $state.current.name;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.$scope = $scope;
        this.$compile = $compile;
        this.gaApprovalsService = gaApprovalsService;
        this.gaApprovalsGridContainer = 'gaApprovalsGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.gaApprovalsgridCanEdit = false;
        this.disableReadyForApproval = true;
        this.moduleInfo = this.parentVm.moduleInfo;
        this.messageDialogBoxService = messageDialogBoxService;

        this.$onInit = ()=>{
            this.activate();
        };

        let self = this;
        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        if ( this.vari[0] ) {
            this.vari[0] = this.vari[0];
        } else {
            this.vari = this.dataService.returnLanguage();
        }
        $scope.$on( 'tip:logout', () => {
            $log.info( "gaApprovals tip:logout" );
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

        $scope.$on( 'GA_RECORD_CHANGED', function () {
            self.$state.go( self.stateName, {}, { "reload": self.stateName } );
            self.activate();
        } );

        this.messageHandler = (event) => {
            if (event.data === 'iframe_close') {
                $log.info("CAPTURED iframe_close.");
                if (this.cleanup("unloadHandler")) {
                    this.logout(true);
                } else {
                    this.logout(false);
                }
            }
        };
        this.activate();
    }

    activate () {
        super.activate();
        if ( this.businessUnit != null ) {
            this.commentsAttachSettings = {
                "isViewOnly":          true,
                "moduleType":          this.planItem == "INSTRUCTIONS" ? 'SN' : 'G',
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
                "moduleType":          this.planItem == "INSTRUCTIONS" ? 'SN' : 'G',
                "canInsertAttachment": true,
                "maxAttachmentSize":   0,
                "allowProprietary":    false,
                "canShowProprietary":  false,
                "businessUnit":        "",
                "attachmentGrp":       0,
                "viewingDoc":          false
            };

            this.setupAttachBars(this.commentsAttachSettings);
            this.setupAttachBars(this.updatecommentsAttachSettings);
            this.loadGAApprovalsGrid();
        }
    }

    loadGAApprovalsGrid () {
        let param = {
            "planItem":     this.planItem,
            "planNumber":   this.planNumber,
            "planRevision": this.planRevision,
            "itemValue":    this.itemValue,
            "specInstSn":   this.specInstSn,
            "businessUnit": this.businessUnit
        };
        this.gaApprovalsGridData = this.gaApprovalsService.getGAApprovalsData( param )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    // TODO:
                } else {
                    this.gaApprovalsGridData = data.gplanApprList;
                }
            } );
    }

    updateModuleInfo(param) {
        this.moduleInfo.planNumber = param.planNumber;
        this.moduleInfo.planRevision = param.planRevision;
    }

    getApprovalsGridConfig ( vari ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.gaApprovalsService.getApprovalsGridColumns(vari, this.$scope, this.$compile);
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
            this.selectedRowData = e.data;
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            var dataGrid = getGridInstance( this.gaApprovalsGridContainer );
            if ( dataGrid ) {
                var keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 ) {
                    e.component.selectRowsByIndexes( 0 );
                    this.gaRowData = e.component.getSelectedRowsData( 0 )[0];
                    this.selectedRowData = this.gaRowData;
                }
            }
            // // TODO: mdpwadmin
            // if ( ( this.gaPwadmin.alwApprGroupAdd == "T" ) && ( !this.caData.recordAlreadyLocked ) ) {
            //     this.initDragging( e.element, this );
            // }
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
        return gridConfig;
    }

    addRequirement () {
        openPersonApprovalGroupModal( this, "CA_APPROVALS" );
    }

    createCAApprovalGroup(newWhoResp) {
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
        this.createApproval(params).then(data => {
            let message = data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message];
                }
                angular.element('#warningMessCaAppr').modal('show');
            } else {
                angular.element('#findAssigneeModel').modal('hide');
                this.caData.caResults = data.caRecord;
                super.setHeaderInfo(this.caData.caResults, this.parentScope);
                this.$state.go('app.correctiveaction.caapprovals', {}, {
                    "reload": 'app.correctiveaction.caapprovals'
                });
            }
        });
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
                    draggingIndex = self.gaApprovalsGridData.indexOf( draggingRowKey );
                    targetIndex = self.gaApprovalsGridData.indexOf( targetRowKey );
                    let draggingSequence = null;
                    let targetSequence = null;
                    draggingSequence = draggingRowKey.asmntOrder;
                    targetSequence = targetRowKey.asmntOrder;
                    var draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
                    var moveTo = angular.copy( self.gaApprovalsGridData[targetIndex] );
                    for ( var dataIndex = 0; dataIndex < self.gaApprovalsGridData.length; dataIndex++ ) {
                        if ( ( self.gaApprovalsGridData[dataIndex].asmntOrder > Math.min( targetSequence, draggingSequence ) ) && ( self.gaApprovalsGridData[dataIndex].asmntOrder < Math.max( targetSequence, draggingSequence ) ) ) {
                            self.gaApprovalsGridData[dataIndex].asmntOrder += draggingDirection;
                        }
                    }
                    self.gaApprovalsGridData[targetIndex].asmntOrder += draggingDirection;
                    self.gaApprovalsGridData[draggingIndex].asmntOrder = moveTo.asmntOrder;
                    $gridElement.dxDataGrid( "instance" ).refresh();
                    $gridElement.dxDataGrid( "instance" ).repaint();
                    self.sortApprovals();
                }
            }
        } );
    }

    showWarningMessage(message) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    validateApproval(status) {
        let params = {
            "loginid":            this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
            "responsibleForAppr": this.selectedRowData.approvedBy,
            "moduleName":         "G" // not necessary but to avoid null pointer exception
        };
        this.gaApprovalsService.validateApprovedGrp(params)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    if (data.isValid == true) {
                        this.markApprovalAs(status);
                    } else {
                        this.nextStatus = status;
                        angular.element('#changeApprovalModel').modal('show');
                    }
                }
            });
    }

    markApprovalAs(status) {
        let message = "";
        if (status == "ACC") {
            message = this.getVariMessage("MARK_LINE_AS_APPROVED");
        } else if (status == "REJ") {
            message = this.getVariMessage("MARK_LINE_AS_REJECT");
        } else if (status == "N/A") {
            message = this.getVariMessage("MARK_NOT_APPLICABLE_WARN");
        }
        message.replace("%1%", this.selectedRowData.approvedBy);
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.continueMarkApprovalAs(status);
                }
            });
    }

    continueMarkApprovalAs(status) {
        let params = {
            "planNumber":         this.planNumber,
            "planRevision":       this.planRevision,
            "planApprovalStatus": status,
            "businessUnit":       this.businessUnit,
            "approvalList":       [ this.selectedRowData ]
        };
        this.gaApprovalsService.createUpdatePlanApprovals(params)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    let approved = false;
                    if (data.approvalList && data.approvalList.length) {
                        data.approvalList.forEach(approval => {
                            if ( approval.planItem == this.planItem &&
                                approval.itemValue == this.itemValue &&
                                approval.specInstSn == this.specInstSn &&
                                approval.planApprovalStatus == "APPROVED" ) {
                                approved = true; // TODO: reload the parent object
                            }
                        });
                    }
                    this.loadGAApprovalsGrid();
                }
            });
    }

    changeAppr () {
        if ( !this.ApprUserName && !this.ApprPassword ) {
            this.showWarningMessage("ENTER_VALID_LOGIN_AND_PASSWORD_COMBINATION_BEFORE_CONTINUING");
        } else {
            let params = {
                "loginid":            this.ApprUserName,
                "passwd":             this.ApprPassword,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.approvedBy,
                "userChanged":        true,
                "moduleName":         "G" // not necessary but to avoid null pointer exception
            };
            angular.element('#changeApprovalModel').modal('hide');
            this.validateApprovedGrp = this.gaApprovalsService.validateApprovedGrp( params )
                .then( data => {
                    $log.info( 'Received: ', data );
                    if (data.message) {
                        this.showWarningMessage(data.message);
                        this.apprModelClear();
                    } else {
                        if ( data.isValid == true ) {
                            this.markApprovalAs(this.nextStatus);
                            this.apprModelClear();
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

    loadCommentMemoText () {
        let descriptionMemoReqDto = {
            "moduleType":   "CA", //this.moduleInfo.planItem
            "rStatus":      "A",
            "mtsn":         this.caRecord.approvalMtsn ? this.caRecord.approvalMtsn : 0,
            "businessUnit": this.userData.businessUnit
        };
        this.gaApprovalsService.getMemoText( descriptionMemoReqDto )
            .then( data => {
                this.caData.descriptionText = data.text;
            } );
    }

    addMemoText () {
        //this.updatecommentsAttachSettings.attachmentGrp = this.caRecord.attachGrpAppr;
        angular.element( '#approvalCommentsModel' ).modal( 'show' );
    }

    saveComments () {
        let coRecordParams = angular.copy( this.caRecord );
        this.formatDatesDB ( coRecordParams );

        let descriptionMemoReqDto = {
            "casn":                this.caRecord.casn,
            "approvalDescription": this.caData.descriptionText,
            "approvalMtsn":        this.caRecord.approvalMtsn,
            "businessUnit":        this.userData.businessUnit,
            "caRecord":            coRecordParams
        };
        this.gaApprovalsService.updateApprovalComment( descriptionMemoReqDto )
            .then( data => {
                this.parentVm.setCaRecord( data.caRecord );
                angular.element( '#approvalCommentsModel' ).modal( 'hide' );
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
            "caApprList":   this.gaApprovalsGridData
        };
        this.gaApprovalsService.sortApprovals( sortApprovalsReqDto )
            .then( () => {
                self.loadGAApprovalsGrid();
            } );
    }

    cleanup ( eventType ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( ( !super.getGoingToState().includes( this.moduleInfo.parentUrl ) || super.getGoingToState().includes(this.moduleInfo.listUrl) ) && this.caRecord && this.caRecord.casn > 0 ) {
                    this.parentVm.setCaReturnState(null);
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
            case "tip:logout":
                super.cleanup();
                if ( this.caRecord && this.caRecord.casn > 0 ) {
                    1 == 1;
                }

                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default GaApprovalsController;
