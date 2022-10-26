// LINT_TAG E54FF2C9730C08545D0C85AEDBC86B8A14B44BEB438C859D4F511048CF87C1F3
'use strict';
import $log from 'hlog';
import GridController from '../../../components/grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig } from '../../../components/grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import ComponentController from '../../../components/components.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class GaApprovalsController extends ComponentController {
    constructor(dataService, gaApprovalsService, $state, $stateParams, $q, $scope, $compile, $location, messageDialogBoxService, $timeout) {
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
        this.gaApprovalsGridContainer = this.enums.GENERIC_APPROVALS_GRID_CONTAINER;
        this.gaApprovalsGridGenericName = this.enums.GENERIC_APPROVALS_GRID_GENERIC_NAME;
        this.userData = this.dataService.getUser().getUserData();
        this.gaApprovalsgridCanEdit = false;
        this.moduleInfo = this.parentVm.moduleInfo;
        this.$timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.screenName = this.stateName.includes("workinstruction") ? "workInstruction" : null;
        let self = this;

        this.$onInit = ()=>{
            this.activate();
        };
        $scope.$on('APPROVAL_PARENT_RECORD_CHANGED', () => {
            this.activate();
        });

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        if (!this.vari) {
            this.initLanguage($timeout);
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

        this.getSfeSetup();
        this.activate();
    }

    getSfeSetup() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
        };
        return this.dataService.getSFEPwAdmin(params)
            .then(result => result.data)
            .then(data => {
                this.sfeSetup = data.sfePwAdmin;
            });
    }

    activate () {
        let ids = [
            '#changeApprovalModel',
            '#approvalCommentsModel'
        ];
        for (let id of ids) {
            $(id).find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
            $(id).find('.modal-dialog').draggable({ "handle": '.modal-header' });
            $(id).on('show.bs.modal', function () {
                $(this).find('.modal-body').css({
                    'max-height': '100%'
                });
            });
            $(id).on('shown.bs.modal', function () {
                $(document).off('focusin.modal');
            });
        }
        super.activate();
        if (this.businessUnit != null && this.planNumber != null && this.planRevision != null) {
            if (!this.planApprovalType && (this.planItem == 'OPERATION CODE' || this.planItem == "INSTRUCTIONS") ) {
                let params = {
                    "planNumber":   this.planNumber,
                    "planRevision": this.planRevision,
                    "businessUnit": this.userData.businessUnit
                };
                this.gaApprovalsService.getMfgPlanByNumberAndRevision(params).then(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else if (data.gManufacturingPlan) {
                        this.planApprovalType = data.gManufacturingPlan.planningApprovalType;
                    }
                });
            }
            this.commentsAttachSettings = {
                "isViewOnly":          true,
                "moduleType":          this.planItem == "INSTRUCTIONS" ? 'SN' : 'G',
                "canInsertAttachment": false,
                "maxAttachmentSize":   0,
                "allowProprietary":    false,
                "canShowProprietary":  false,
                "businessUnit":        "",
                "attachmentGrp":       this.parentObject.attachGrpAppr ? this.parentObject.attachGrpAppr : 0,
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
                "attachmentGrp":       this.parentObject.attachGrpAppr ? this.parentObject.attachGrpAppr : 0,
                "viewingDoc":          false
            };
            this.memoText = "";
            this.setupAttachBars(this.commentsAttachSettings);
            this.setupAttachBars(this.updatecommentsAttachSettings);
            this.loadGAApprovalsGrid();
            this.loadCommentMemoText();
        } else {
            this.commentsAttachSettings = {
                "isViewOnly":          this.viewOnly,
                "moduleType":          'G',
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
                "moduleType":          'G',
                "canInsertAttachment": true,
                "maxAttachmentSize":   0,
                "allowProprietary":    false,
                "canShowProprietary":  false,
                "businessUnit":        "",
                "attachmentGrp":       0,
                "viewingDoc":          false
            };
            this.memoText = "";
            this.setupAttachBars(this.commentsAttachSettings);
            this.setupAttachBars(this.updatecommentsAttachSettings);
            this.gaApprovalsGridConfig = this.getApprovalsGridConfig(this.vari ? this.vari[0] : {});
        }

        this.dateCompleted = null;
        this.whoCompleted = null;
        if (this.parentObject && this.parentObject.planApprovalStatus && this.parentObject.planApprovalStatus != "NEW") {
            if (this.planItem == 'ROUTING' || this.planItem == 'OPERATION CODE' || this.planItem == 'INSTRUCTIONS') {
                this.setDateCompletedAndCompletedBy(this.parentObject);
            } else {
                if (this.parentObject.dateModifiedRouting && !this.fromMdWorkOrder) {
                    this.dateCompleted = this.dateToFrmtDateDetailedWithoutAmPm(this.parentObject.dateModifiedRouting);
                }
                if (this.parentObject.whoModifiedRouting && !this.fromMdWorkOrder) {
                    this.whoCompleted = this.parentObject.whoModifiedRouting;
                }
            }
        }
    }

    isViewOnly() {
        return this.viewOnly || this.objectIsEmpty(this.parentObject) || this.planApprovalStatus == "APPROVED";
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
                    this.showWarningMessage(data.message);
                } else {
                    this.gaApprovalsGridData = data.gplanApprList ? data.gplanApprList : [];
                    // this.gaApprovalsGridData = this.gaApprovalsGridData.sort((a, b) => a.asmntOrder - b.asmntOrder);
                    this.gaApprovalsGridData = this.gaApprovalsGridData.sort((a, b) => (a.revision == b.revision) ? (a.asmntOrder - b.asmntOrder) : (b.revision - a.revision));
                    //When user reload the page then vari is null that's why we are passing empty object to prevent exception
                    this.gaApprovalsGridConfig = this.getApprovalsGridConfig(this.vari ? this.vari[0] : {});
                    let dataGrid = getGridInstance(this.gaApprovalsGridContainer);
                    if (dataGrid) {
                        dataGrid.deselectAll();
                    }
                }
            } );
    }

    getApprovalsGridConfig ( vari ) {
        if (!this.planItem) {
            return;
        }
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        let showAssignOrder = this.screenName == "workInstruction" ? true : false;
        gridConfig.columns = this.gaApprovalsService.getApprovalsGridColumns(vari, this.$scope, this.$compile, this.planItem, showAssignOrder);
        gridConfig.columnAutoWidth = true;
        gridConfig.height = 300;
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.pageSize = 8;
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': "vm.gridcanedit",
            'editing.allowDeleting': "vm.gridcanedit",
            'editing.allowAdding':   "vm.gridcanedit",
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            superOnRowScroll(e);
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.selectedRowData = e.data;
            }
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            var dataGrid = getGridInstance( this.gaApprovalsGridContainer );
            if ( dataGrid ) {
                var keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 ) {
                    if (this.gaApprovalsGridData && this.gaApprovalsGridData.length > 0) {
                        this.gaRowData = this.gaApprovalsGridData.filter(row => row.transactedBy == null)[0];
                        if (this.gaRowData) {
                            e.component.selectRows(this.gaRowData, false);
                            this.selectedRowData = this.gaRowData;
                        }
                    }
                }
            }
            if ((this.sfeSetup.alwAddRequirement == "T") && (!this.isViewOnly())) {
                this.initDragging( e.element, this );
            }
        };
        gridConfig.onRowPrepared = ( e ) => {
            $log.info( 'rowPrepared', e );
            if ( e.rowType != 'data' ) {
                return;
            }
            e.rowElement.addClass( 'myRow' ).data( 'keyValue', e.key );
        };
        gridConfig.stateStoring = initGridStateStoring(this, this.gaApprovalsGridContainer, this.gaApprovalsGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, this, this.gaApprovalsGridContainer, this.gaApprovalsGridGenericName, this.gridConfigList, this.vari[0]);
        };
        return gridConfig;
    }

    readyForApproval() {
        if (this.shouldValidateOperationSteps && !this.validateOperationStepsList(this.parentVm.domain.workInstructions.opListGridData)) {
            return;
        }
        let d = $.Deferred();
        if (!this.planApprovalType) {
            let warningMessage = this.vari[0].PLEASE_ENTER_PLAN_APPROVAL_TYPE_BEFORE_CONTINUING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            let params = {
                "specInstSn":            this.specInstSn,
                "planItem":              this.planItem,
                "planNumber":            this.planNumber,
                "planRevision":          this.planRevision,
                "businessUnit":          this.businessUnit,
                "itemValue":             this.itemValue,
                "gPlanningApprovalType": this.planApprovalType,
                "screenName":            this.screenName
            };
            this.dateCompleted = null;
            this.whoCompleted = null;
            this.gaApprovalsService.readyForApproval(params).then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.reload(data);
                }
            });
        }
    }

    cancelApproval () {
        let message = this.getVariMessage('DO_YOU_WISH_TO_CANCEL_APPROVAL');
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                let params = {
                    "planItem":                  this.planItem,
                    "itemValue":                 this.itemValue,
                    "specInstSn":                this.specInstSn,
                    "planNumber":                this.planNumber,
                    "businessUnit":              this.businessUnit,
                    "planRevision":              this.planRevision,
                    "gPlanningApprovalType":     this.planningApprovalType,
                    "revisionForCancelApproval": this.stateName.includes("workinstruction") ? this.revision : null,
                };
                this.gaApprovalsService.cancelApproval(params).then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (this.planItem == 'WORK ORDER') {
                            let params1 = {
                                "workOrder":    this.itemValue,
                                "businessUnit": this.businessUnit
                            };
                            this.dataService.getWorkOrder(params1).then(response => response.data).then(data1 => {
                                if (data.message) {
                                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    this.reload(data1.workOrder);
                                }
                            });
                        }
                    }
                });
            }
        });
    }

    reload (data) {
        this.loadGAApprovalsGrid();
        this.notifyParentToUpdateData(data);
        if (data.gWorkOrderResponse) {
            if (data.gWorkOrderResponse.dateModifiedRouting && !this.fromMdWorkOrder) {
                this.dateCompleted = this.dateToFrmtDateDetailedWithoutAmPm(data.gWorkOrderResponse.dateModifiedRouting);
            }
            if (data.gWorkOrderResponse.whoModifiedRouting && !this.fromMdWorkOrder) {
                this.whoCompleted = data.gWorkOrderResponse.whoModifiedRouting;
            }
        }
    }

    notifyParentToUpdateData(data) {
        if (this.parentVm.refreshWorkOrder) {
            this.parentVm.refreshWorkOrder(data.gWorkOrderResponse, data.updatedChildWorkOrders);
        }
        if (this.parentVm.refreshParentData) {
            this.parentVm.refreshParentData();
        }
        if (this.parentVm.refreshSpecInstData && data.snSpecInstructionsResponse) {
            this.parentVm.refreshSpecInstData(data.snSpecInstructionsResponse);
        }
    }

    addRequirement () {
        this.addApprovalGrp = true;
        openPersonApprovalGroupModal( this, "CA_APPROVALS_NO_DEFAULT" );
    }

    createCAApprovalGroup(newWhoResp) {
        let newApproval = {
            "planItem":     this.planItem,
            "itemValue":    this.itemValue,
            "specInstSn":   this.specInstSn ? this.specInstSn : 0,
            "planNumber":   this.planNumber,
            "planRevision": this.planRevision,
            "businessUnit": this.businessUnit,
            "revision":     "" + this.revision,
            "approvedBy":   newWhoResp,
        };
        let params = {
            "planNumber":         this.planNumber,
            "planRevision":       this.planRevision,
            "businessUnit":       this.businessUnit,
            "planApprovalStatus": "NULL",
            "approvalList":       [ newApproval ],
            "screenName":         this.screenName
        };
        angular.element('#findAssigneeModel').modal('hide');
        this.gaApprovalsService.createUpdatePlanApprovals(params).then(data => {
            let message = data.message;
            if (message) {
                this.showWarningMessage(message);
            } else {
                this.loadGAApprovalsGrid();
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
                self.gaApprovalsGridData = self.gaApprovalsGridData.sort((a, b) => a.asmntOrder - b.asmntOrder);
                $gridElement.dxDataGrid( "instance" ).refresh();
                $gridElement.dxDataGrid( "instance" ).repaint();
                self.sortApprovals();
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
            "responsibleForAppr": this.selectedRowData.approvedBy
        };
        this.gaApprovalsService.validateApprovedGrp(params)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    if (data.isValid == true) {
                        this.markApprovalAs(status);
                    } else {
                        if ( this.userData.samlUser != true || (this.userData.samlUser == true && this.userData.setupObj.suppressSsoApproval != 'T')) {
                            this.nextStatus = status;
                            angular.element('#changeApprovalModel').modal('show');
                        } else {
                            let message = this.vari[0].FORCE_RE_AUTHENTICATION_FOR_APPROVAL_WARNING;
                            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    }
                }
            });
    }

    markApprovalAs(status) {
        if ( !this.validationFinish && this.planItem === "WORK ORDER" && this.parentObject.planApprovalStatus === "WAITING") {
            let params = {
                "project":      this.parentObject.project,
                "businessUnit": this.userData.businessUnit
            };
            this.gaApprovalsService.getWoApprovalValidationResult(params)
                .then(data => {
                    if (data.message) {
                        if (data.message === "NO_VALIDATION_REQUIRED") {
                            this.validationFinish = true;
                            this.markApprovalAs(status);
                        } else {
                            this.nextStatus = status;
                            let message = this.getVariMessage(data.message);
                            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK)
                                .then(res => {
                                    if (res === this.enums.MESSAGE_DIALOG_BOX.OK) {
                                        // show change approval modal
                                        angular.element("#changeApprovalModel").modal('show');
                                        this.checkLoginId = true;
                                    }
                                });
                        }
                    } else {
                        this.validationFinish = true;
                        this.markApprovalAs(status);
                    }
                });
            return;
        }
        let message = "";
        if (status == "ACC") {
            message = this.getVariMessage("MARK_LINE_AS_APPROVED");
        } else if (status == "REJ") {
            message = this.getVariMessage("MARK_LINE_AS_REJECT");
        } else if (status == "N/A") {
            message = this.getVariMessage("MARK_NOT_APPLICABLE_WARN");
        }
        message = message.replace("%1%", this.selectedRowData.approvedBy);
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.continueMarkApprovalAs(status);
                }
            });

        this.validationFinish = false;
    }

    continueMarkApprovalAs(status) {
        let params = {
            "planNumber":         this.planNumber,
            "planRevision":       this.planRevision,
            "planApprovalStatus": status,
            "businessUnit":       this.businessUnit,
            "approvalList":       [ this.selectedRowData ],
            "workOrder":          this.planItem === "WORK ORDER" ? this.parentObject.workOrder : null,
            "screenName":         this.screenName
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
                                approval.planApprovalStatus == "APPROVED" ) {
                                approved = true;
                            }
                        });
                        if (approved) {
                            this.notifyParentToUpdateData(data);
                        }
                    }
                    this.loadGAApprovalsGrid();
                }
            });
    }

    changeAppr () {
        if ( !this.ApprUserName && !this.ApprPassword ) {
            this.showWarningMessage("ENTER_VALID_LOGIN_AND_PASSWORD_COMBINATION_BEFORE_CONTINUING");
        } else if (this.checkLoginId) {
            this.checkLoginId = false;
            angular.element('#changeApprovalModel').modal('hide');
            let params = {
                "project":      this.parentObject.project,
                "loginId":      this.ApprUserName,
                "businessUnit": this.userData.businessUnit
            };
            this.gaApprovalsService.getWoApprovalValidationResult(params)
                .then(data => {
                    if (data.message) {
                        if (data.message === "NO_VALIDATION_REQUIRED") {
                            this.changeAppr();
                        } else {
                            let message = this.getVariMessage(data.message);
                            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK)
                                .then(res => {
                                    if (res === this.enums.MESSAGE_DIALOG_BOX.OK) {
                                        // show change approval modal
                                        this.checkLoginId = true;
                                        angular.element("#changeApprovalModel").modal('show');
                                    }
                                });
                        }
                    } else {
                        this.changeAppr();
                    }
                });
        } else {
            let params = {
                "loginid":            this.ApprUserName,
                "passwd":             this.ApprPassword,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.approvedBy,
                "userChanged":        true,
            };
            angular.element('#changeApprovalModel').modal('hide');
            this.gaApprovalsService.validateApprovedGrp( params )
                .then( data => {
                    $log.info( 'Received: ', data );
                    if (data.message) {
                        this.showWarningMessage(data.message);
                        this.apprModelClear();
                    } else {
                        if (data.isValid == true) {
                            this.validationFinish = true;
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
        let params = {
            "moduleType":   this.planItem == "INSTRUCTIONS" ? 'SN' : 'G',
            "rStatus":      "A",
            "mtsn":         this.parentObject.approvalMtsn ? this.parentObject.approvalMtsn : 0,
            "businessUnit": this.userData.businessUnit
        };
        this.gaApprovalsService.getMemoText( params )
            .then( res => {
                if (res.message) {
                    this.showWarningMessage(res.message);
                } else {
                    this.memoText = res.text;
                    this.memoTextModal = this.memoText;
                }
            } );
    }

    addMemoText () {
        angular.element( '#approvalCommentsModel' ).modal( 'show' );
    }

    saveComments () {
        saveAttachmentBars([ this.updatecommentsAttachSettings ]).then(() => {
            let params = {
                "approvalDescription": this.memoTextModal,
                "planItem":            this.planItem,
                "gOperation":          this.planItem == "OPERATION CODE" ? this.parentObject : null,
                "snSpecInstructions":  this.planItem == "INSTRUCTIONS" ? this.parentObject : null,
                "gRouteCode":          this.planItem == "ROUTING" ? this.parentObject : null,
                "gManufacturingPlan":  this.planItem == "PLAN HEADER" ? this.parentObject : null,
                "gWorkOrder":          this.planItem == "WORK ORDER" ? this.parentObject : null,
                "businessUnit":        this.userData.businessUnit
            };

            this.gaApprovalsService.updateApprovalComment( params )
                .then( data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        angular.element( '#approvalCommentsModel' ).modal( 'hide' );
                        this.$timeout(() => {
                            this.memoText = this.memoTextModal;
                            let refreshData = {
                                "gWorkOrderResponse":         data.gWorkOrder,
                                "snSpecInstructionsResponse": data.snSpecInstructions
                            };
                            this.notifyParentToUpdateData(refreshData);
                        }, 0);
                    }
                } );
        });
    }

    clearComments() {
        cancelAttachmentBars([ this.updatecommentsAttachSettings ]).then(() => {
            this.memoTextModal = this.memoText;
        });
    }

    saveCommentAttachments ( attachmentGrp ) {
        this.commentsAttachSettings.attachmentGrp = attachmentGrp;
        this.parentObject.attachGrpAppr = attachmentGrp;
    }

    sortApprovals () {
        let self = this;
        let sortApprovalsReqDto = {
            "businessUnit": this.userData.businessUnit,
            "approvalList": this.gaApprovalsGridData.filter(row => row.planItem == this.planItem)
        };
        this.gaApprovalsService.sortApprovals( sortApprovalsReqDto )
            .then( (data) => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    self.loadGAApprovalsGrid();
                }
            } );
    }

    getEditorConfigForIns() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.memoText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigForComments() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.memoTextModal',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }

    setDateCompletedAndCompletedBy(record) {
        if (!this.fromMdWorkOrder) {
            if (record.dateModified) {
                this.dateCompleted = this.dateToFrmtDateDetailedWithoutAmPm(record.dateModified);
            }
            if (record.whoModified) {
                this.whoCompleted = record.whoModified;
            }
        }
    }
}

export default GaApprovalsController;
