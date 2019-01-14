// LINT_TAG 2CCBD7152D1BB156C8E8D0830BFB97B74E505B851E6CE976CDCE3840E7333D42
'use strict';
import $log from 'hlog';
import documentManagementController from '../documentManagement.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance } from '../../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../../common/reassigneeFindForm/reassigneeFindForm.controller';

class DmApprovalsController extends documentManagementController {
    constructor(dmApprovalsService, dataService, $state, documentManagementdomain, $stateParams, $q, $scope, $compile, $location, $timeout) {
        super('dmApprovals', dataService, documentManagementdomain, dmApprovalsService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.stateName = $state.current.name;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.dmApprovalsService = dmApprovalsService;
        this.$scope = $scope;
        this.$compile = $compile;
        this.dmApprovalsGridContainer = 'dmApprovalsGridContainer';
        this.domain.setProcessEnabled(false);
        this.setIsStatusViewOnly(true);
        this.todayDate = new Date();
        this.parentScope = $scope.$parent.$parent.vm;
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
        this.defaultContacts = [];
        if (this.userData.restrictSupplier) {
            this.getDefaultContacts();
        }
        this.dmApprovalsgridCanEdit = false;

        if (this.vari) {
            this.dmApprovalsGridConfig = this.getApprovalsGridConfig(this.vari);
        } else {
            let self = this;
            $scope.$on('LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.dmApprovalsGridConfig = self.getApprovalsGridConfig(self.vari);
            });
        }

        this.commentsAttachSettings = {
            "isViewOnly": true,
            "moduleType": "CA",
            "canInsertAttachment": false,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false
        };

        this.updatecommentsAttachSettings = {
            "isViewOnly": false,
            "moduleType": "CA",
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false
        };

        this.setupAttachBars(this.commentsAttachSettings);
        this.setupAttachBars(this.updatecommentsAttachSettings);
        $scope.$on('tip:logout', () => {
            $log.info("dmApprovals tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        let self = this;
        $scope.$on('CA_RECORD_CHANGED', function () {
            self.$state.go(self.stateName, {}, { "reload": self.stateName });
            self.activate();
        });

        $scope.$on('DM_PROCESS_SAVE', () => {
            this.process();
        });

        this.activate();
    }

    process() {
        let params = {
            'dmsn': this.domain.documentBean.dmsn,
            'businessUnit': this.domain.documentBean.businessUnit,
            'dmStatus': this.domain.documentBean.dmStatus
        }
        this.dataService.documentProcessToNextStatus(params)
        .then( data => {
            $log.info( 'Received: ', data );
            if ( data.message ) {
                this.$state.go( 'error', { "data": data.message } );
            } else {
                this.domain.setProcessEnabled(true);
                this.domain.documentBean = data.data.dmDocument;
                if (this.domain.documentBean.dmStatus === 'WA') {
                    this.$state.go("app.documentmanagement.dmapprovals");
                } else if (this.domain.documentBean.dmStatus === 'WR') {
                    this.$state.go("app.documentmanagement.dmrelease");
                } else if (this.domain.documentBean.dmStatus === 'REL'){
                    this.$state.go("app.documentmanagement.dmrelease");
                }
            }
        });
    }

    activate() {
        super.activate();
        // this.caData = this.domain.getCaData();
        // this.caPwadmin = this.domain.getCaPwadmin();
        // this.caRecord = this.caData.caResults;
        // this.caData.descriptionText = "";
        // this.curruntRevision = "";
        // this.caType = this.caData.caTypes ? this.caData.caTypes : this.domain.getCaType();

        // if ( this.caRecord ) {
        //     this.loadCAApprovalsGrid();
        //     this.commentsAttachSettings.attachmentGrp = this.caRecord.attachGrpAppr;
        // }
        // this.addApprovalGrp = false;
        this.applyMenuItemAccess();
        // if ( this.caRecord && this.caRecord.casn > 0 ) {
        //     this.applyMenuItemAccess();
        //     this.loadCommentMemoText();
        //     super.lockCa( this.caRecord.casn );
        // }
        if (this.domain.documentBean.dmsn) {
            this.loadDmApprovalsGrid();
            // this.commentsAttachSettings.attachmentGrp = this.caRecord.attachGrpAppr;
        }
    }

    setIsStatusViewOnly(disabled) {
        this.isStatusViewOnly = disabled;
    }

    applyMenuItemAccess() {
        // this.domain.userHasEditAccess = false;
        // if ( super.getUserCanViewPage( this, this.userData.menuAccessMap.PStsApprovals336, this.userData.menuAccessMap.CAtsApprovals336 ) ) {
        //     if ( super.getUserHasEditAccess( this, this.userData.menuAccessMap.PStsApprovals336, this.userData.menuAccessMap.CAtsApprovals336 ) ) {
        //         this.setIsStatusViewOnly( false );
        //         this.domain.userHasEditAccess = true;
        //     } else {
        //         this.setIsStatusViewOnly( true );
        //     }
        // } else {
        //     this.setIsStatusViewOnly( true );
        //     this.warningMessage = this.vari[0].NOT_AUTHORIZED_CA_WA;
        //     this.$state.go( 'error', { "data": this.warningMessage } );
        // }
        this.setIsStatusViewOnly(false);
    }

    getApprovalsGridConfig(vari) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.dmApprovalsService.getApprovalsGridColumns(vari[0], this.$scope, this.$compile);
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding': false,
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            this.selectedRowData = e.data;
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.dmApprovalsGridContainer);
            if (dataGrid) {
                var keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes(0);
                    this.caRowData = e.component.getSelectedRowsData(0)[0];
                    this.selectedRowData = this.caRowData;
                }
            }
        };
        gridConfig.forceIsoDateParsing = false;
        gridConfig.onRowPrepared = (e) => {
            $log.info('rowPrepared', e);
            if (e.rowType != 'data') {
                return;
            }
            e.rowElement.addClass('myRow').data('keyValue', e.key);
        };
        gridConfig.hoverStateEnabled = true;
        return gridConfig;
    }

    loadDmApprovalsGrid() {
        let param = {
            "dmsn": this.domain.documentBean.dmsn,
            "businessUnit": this.userData.businessUnit,
        };
        this.dmApprovalsGridData = this.dataService.getDmAppr(param)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                } else {
                    this.dmApprovalsGridData = data.data.dmApprList;
                    this.getCurruntRevision(this.dmApprovalsGridData);
                }
            });
    }

    getCurruntRevision(data) {
        let revisions = [];
        for (let i = 0; i < data.length; i++) {
            revisions.push(data[i].revision);
        }
        revisions.sort();
        let result = revisions[revisions.length - 1];
        this.curruntRevision = result;
    }

    getDefaultContacts() {
        if (this.caRecord) {
            let params = {
                "supplier": this.caRecord.caSupplier,
                "siteCode": this.caRecord.siteCode,
                "businessUnit": this.caRecord.businessUnit
            };
            this.dataService.getSupplierDefaultContacts(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP;
                    angular.element('#warningMessDmAppr').modal('show');
                } else {
                    if (data.data.contactList.length > 0) {
                        this.defaultContacts[0] = data.data.contactList[0];
                        if (data.data.contactList[1]) {
                            this.defaultContacts[1] = data.data.contactList[1];
                        }
                    }
                }
            });
        }
    }

    addRequirement() {
        this.addApprovalGrp = true;
        openPersonApprovalGroupModal(this, "DM_APPROVALS");
    }

    approvalGroupClickOk(newWhoResp) {
        this.incrementOrd();
        let params = {
            "dmApprPk": 0,
            "dmsn": this.domain.documentBean.dmsn,
            "docRev": this.domain.documentBean.docRev,
            "approvedBy": null,
            "businessUnit": this.userData.businessUnit,
            "datetimeAppr": null,
            "presp": newWhoResp.loginId,
            "asmntOrder": this.nextOrder,
            "approvalStatus": null,
            "isNew": true

        };
        this.createApproval(params).then(data => {
            let message = data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message];
                }
                angular.element('#warningMessDmAppr').modal('show');
            } else {
                angular.element('#findAssigneeModel').modal('hide');
                this.dmApprovalsGridData = data.dmApprGroup;
                // super.setHeaderInfo( this.caData.caResults, this.parentScope );
                // this.$state.go( 'app.documentmanagement.dmapprovals', {}, { "reload": 'app.documentmanagement.dmapprovals' } );
            }
        });
    }

    incrementOrd() {
        let orders = [];
        for (var i = 0; i < this.dmApprovalsGridData.length; i++) {
            orders.push(this.dmApprovalsGridData[i].asmntOrder);
        }
        orders.sort();
        let lastOrder = orders.slice(-1).pop();
        this.nextOrder = lastOrder + 1;
    }

    createApproval(params) {
        return this.dataService.saveOrUpdateDmAppr(params).then(result => result.data);
    }

    initDragging($gridElement, self) {
        $gridElement.find('.myRow').draggable({
            "cursor": "move",
            "helper": 'clone',
            "start": function (event, ui) {
                var $originalRow = $(this),
                    $clonedRow = ui.helper;
                var $originalRowCells = $originalRow.children(),
                    $clonedRowCells = $clonedRow.children();
                for (var i = 0; i < $originalRowCells.length; i++) {
                    $($clonedRowCells.get(i)).width($($originalRowCells.get(i)).width());
                }
                $clonedRow
                    .width($originalRow.width())
                    .addClass('drag-helper');
            }
        });
        $gridElement.find('.myRow').droppable({
            "drop": function (event, ui) {
                let draggingRowKey = ui.draggable.data("keyValue");
                let targetRowKey = $(event.target).data("keyValue");
                let draggingIndex = null;
                let targetIndex = null;
                if ((draggingRowKey.revision == self.curruntRevision) && (targetRowKey.revision == self.curruntRevision)) {
                    draggingIndex = self.dmApprovalsGridData.indexOf(draggingRowKey);
                    targetIndex = self.dmApprovalsGridData.indexOf(targetRowKey);
                    let draggingSequence = null;
                    let targetSequence = null;
                    draggingSequence = draggingRowKey.asmntOrder;
                    targetSequence = targetRowKey.asmntOrder;
                    var draggingDirection = (targetSequence < draggingSequence) ? 1 : -1;
                    var moveTo = angular.copy(self.dmApprovalsGridData[targetIndex]);
                    for (var dataIndex = 0; dataIndex < self.dmApprovalsGridData.length; dataIndex++) {
                        if ((self.dmApprovalsGridData[dataIndex].asmntOrder > Math.min(targetSequence, draggingSequence)) && (self.dmApprovalsGridData[dataIndex].asmntOrder < Math.max(targetSequence, draggingSequence))) {
                            self.dmApprovalsGridData[dataIndex].asmntOrder += draggingDirection;
                        }
                    }
                    self.dmApprovalsGridData[targetIndex].asmntOrder += draggingDirection;
                    self.dmApprovalsGridData[draggingIndex].asmntOrder = moveTo.asmntOrder;
                    $gridElement.dxDataGrid("instance").refresh();
                    $gridElement.dxDataGrid("instance").repaint();
                    self.sortApprovals();
                }
            }
        });
    }

    markNotAppli() {
        if (this.selectedRowData.approvalStatus === 'N/A') {
            this.warningMessage = "This approval has already been marked.";
            angular.element('#warningMessDmAppr').modal('show');
        } else {
            this.infoMessage = "Do you wish to mark as 'Not Applicable' the line assigned to " + this.selectedRowData.presp + " ?";
            angular.element('#infoMess').modal('show');
        }
    }

    yesMarkNotAppli() {
        console.log('asbshj');
        let params = {
            "dmApprPk": this.selectedRowData.dmApprPk,
            "dmsn": this.domain.documentBean.dmsn,
            "docRev": this.domain.documentBean.docRev,
            "approvedBy": this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
            "datetimeAppr": this.dateToFrmtDate(this.todayDate),
            "presp": this.selectedRowData.presp,
            "asmntOrder": this.selectedRowData.asmntOrder,
            "approvalStatus": 'N/A',
            "isNew": false

        };
        this.createApproval(params).then(data => {
            let message = data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message];
                }
                angular.element('#warningMessDmAppr').modal('show');
            } else {
                angular.element('#infoMess').modal('hide');
                this.dmApprovalsGridData = data.dmApprGroup;
                if (data.dmDocument !== null) {
                    this.domain.documentBean = data.dmDocument;
                    if (this.domain.documentBean.dmStatus === 'WR') {
                        this.$state.go("app.documentmanagement.dmrelease");
                    } else if (this.domain.documentBean.dmStatus === 'REL') {
                        this.$state.go("app.documentmanagement.dmrelease");
                    }
                }
                // super.setHeaderInfo( this.caData.caResults, this.parentScope );
                // this.$state.go( 'app.documentmanagement.dmapprovals', {}, { "reload": 'app.documentmanagement.dmapprovals' } );
            }
        });
    }

    markAsApprove() {
        if (this.selectedRowData.datetimeAppr || this.selectedRowData.approvedby) {
            this.warningMessage = "This approval has already been marked.";
            angular.element('#warningMessDmAppr').modal('show');
        } else {
            let params = {
                "loginid": this.userData.loginId,
                "businessUnit": this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "moduleName": "CA"
            };
            this.validateApprovedGrp = this.dmApprovalsService.validateApprovedGrp(params)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.warningMessage = data.message;
                        angular.element('#warningMessDmAppr').modal('show');
                    } else {
                        if (data.isValid == true) {
                            this.markAsApprovalMsg = "Do you want to mark as 'Approved' the line assigned to " + this.selectedRowData.presp + " ?";
                            angular.element('#markAsApproval').modal('show');
                        } else {
                            angular.element('#changeApprovalModel').modal('show');
                        }
                    }
                });
        }
    }

    changeAppr() {
        if (!this.ApprUserName && !this.ApprPassword) {
            angular.element('#changeApprovalModel').modal('hide');
            this.warningMessage = "Please enter a valid login and Password combination before continuing.";
            angular.element('#warningMessDmAppr').modal('show');
        } else {
            let params = {
                "loginid": this.ApprUserName,
                "passwd": this.ApprPassword,
                "businessUnit": this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "userChanged": true,
                "moduleName": "DM"
            };
            this.validateApprovedGrp = this.dmApprovalsService.validateApprovedGrp(params)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        angular.element('#changeApprovalModel').modal('hide');
                        this.warningMessage = data.message;
                        angular.element('#warningMessDmAppr').modal('show');
                        this.apprModelClear();
                    } else {
                        if (data.isValid == true) {
                            angular.element('#changeApprovalModel').modal('hide');
                            this.markAsApprovalMsg = "Do you want to mark as 'Approved' the line assigned to " + this.selectedRowData.presp + " ?";
                            angular.element('#markAsApproval').modal('show');
                        } else {
                            this.apprModelClear();
                            angular.element('#changeApprovalModel').modal('show');
                        }
                    }
                });
        }
    }

    apprModelClear() {
        this.ApprUserName = null;
        this.ApprPassword = null;
    }

    yesMarkAsApproved() {
        console.log('asbshj');
        let params = {
            "dmApprPk": this.selectedRowData.dmApprPk,
            "dmsn": this.domain.documentBean.dmsn,
            "docRev": this.domain.documentBean.docRev,
            "approvedBy": this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
            "datetimeAppr": this.dateToFrmtDate(this.todayDate),
            "presp": this.selectedRowData.presp,
            "asmntOrder": this.selectedRowData.asmntOrder,
            "approvalStatus": 'ACC',
            "isNew": false
        };
        this.createApproval(params).then(data => {
            let message = data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message];
                }
                angular.element('#warningMessDmAppr').modal('show');
            } else {
                angular.element('#markAsApproval').modal('hide');
                this.dmApprovalsGridData = data.dmApprGroup;
                if (data.dmDocument !== null) {
                    this.domain.documentBean = data.dmDocument;
                    if (this.domain.documentBean.dmStatus === 'WR') {
                        this.$state.go("app.documentmanagement.dmrelease");
                    } else if (this.domain.documentBean.dmStatus === 'REL') {
                        this.$state.go("app.documentmanagement.dmrelease");
                    }
                }
                // super.setHeaderInfo( this.caData.caResults, this.parentScope );
                // this.$state.go( 'app.documentmanagement.dmapprovals', {}, { "reload": 'app.documentmanagement.dmapprovals' } );
            }
        });
    }

    loadCommentMemoText() {
        let descriptionMemoReqDto = {
            "moduleType": "CA",
            "rStatus": "A",
            "mtsn": this.caRecord.approvalMtsn ? this.caRecord.approvalMtsn : 0,
            "businessUnit": this.userData.businessUnit
        };
        this.dmApprovalsService.getMemoText(descriptionMemoReqDto)
            .then(data => {
                this.caData.descriptionText = data.text;
            });
    }

    addMemoText() {
        this.updatecommentsAttachSettings.attachmentGrp = this.caRecord.attachGrpAppr;
        angular.element('#approvalCommentsModel').modal('show');
    }

    saveComments() {
        let coRecordParams = angular.copy(this.caRecord);
        super.formatDatesDB(coRecordParams);
        // coRecordParams.caDateReq = coRecordParams.caDateReq ? this.dateToFrmtDate( coRecordParams.caDateReq ) : null;
        // coRecordParams.dateResponseReceived = coRecordParams.dateResponseReceived ? this.dateToFrmtDate( coRecordParams.dateResponseReceived ) : null;
        // coRecordParams.caExtension = coRecordParams.caExtension ? this.dateToFrmtDate( coRecordParams.caExtension ) : null;
        let descriptionMemoReqDto = {
            "casn": this.caRecord.casn,
            "approvalDescription": this.caData.descriptionText,
            "approvalMtsn": this.caRecord.approvalMtsn,
            "businessUnit": this.userData.businessUnit,
            "caRecord": coRecordParams
        };
        this.dmApprovalsService.updateApprovalComment(descriptionMemoReqDto)
            .then(data => {
                this.domain.setCaRecord(data.caRecord);
                angular.element('#approvalCommentsModel').modal('hide');
            });
    }

    process() {
        let approvedList = [];
        for (let i = 0; i < this.dmApprovalsGridData.length; i++) {
            approvedList.push(this.dmApprovalsGridData[i].datetimeAppr);
        }
        let count = 0;
        for (let j = 0; j < approvedList.length; j++) {
            if (approvedList[j] == null) {
                count = count + 1;
            }
        }
        if (count == 0) {
            this.processToWFL();
        }
    }

    processToWFL() {
        let params = {
            "nextState": 'WFL',
            "currentState": this.caRecord.caStatus,
            "casn": this.caRecord.casn,
            "caType": this.caType.type,
            "enableApprovalByLocateCode": this.caType.enableApprovalRelation == 'T' ? true : false,
            "locateCode": this.caRecord.caLocation,
            "businessUnit": this.userData.businessUnit,
            "loginId": this.userData.loginId,
            "isCreateApprovalGroup": false,
            "isInternalUser": this.internalUser
        };
        this.processCa(params).then(data => {
            let message = data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message];
                }
                angular.element('#warningMessDmAppr').modal('show');
            } else {
                this.caData.caResults = data.caRecord;
                this.$state.go('app.correctiveaction.cafollowup', params);
                super.setHeaderInfo(this.caData.caResults, this.parentScope);
            }
        });
    }

    saveCommentAttachments(attachmentGrp) {
        this.commentsAttachSettings.attachmentGrp = attachmentGrp;
        this.caRecord.attachGrpAppr = attachmentGrp;
    }

    sortApprovals() {
        let self = this;
        let sortApprovalsReqDto = {
            "casn": this.caRecord.casn,
            "businessUnit": this.userData.businessUnit,
            "caApprList": this.dmApprovalsGridData
        };
        this.dmApprovalsService.sortApprovals(sortApprovalsReqDto)
            .then(() => {
                self.loadCAApprovalsGrid();
            });
    }

    cleanup(eventType) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                // this.saveData();
                if ((!super.getGoingToState().includes("app.correctiveaction") || super.getGoingToState().includes("app.correctiveaction.calist")) && this.caRecord && this.caRecord.casn > 0) {
                    super.unlockCa(this.caRecord.casn);
                }
                doLogout = false;
                break;
            case "tip:download":
                if (this.commentsAttachSettings.viewingDoc || this.updatecommentsAttachSettings.viewingDoc) {
                    this.commentsAttachSettings.viewingDoc = false;
                    this.updatecommentsAttachSettings.viewingDoc = false;
                    doLogout = false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup();
                if (this.caRecord && this.caRecord.casn > 0) {
                    super.unlockCa(this.caRecord.casn);
                }

                doLogout = false;
                break;
        }
        return doLogout;
    }

    drilldownApprovedBy(index) {
        let datagrid = getGridInstance(this.dmApprovalsGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.approvedby, this.vari[0].APPROVED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    displayErrorMessage(message) {
        this.warningMessage = message;
        angular.element('#warningMessDmAppr').modal('show');
    }

    markAsReject() {
        if (this.selectedRowData.datetimeAppr || this.selectedRowData.approvedby) {
            this.warningMessage = "This approval has already been marked.";
            angular.element('#warningMessDmAppr').modal('show');
        } else {
            let params = {
                "loginid": this.userData.loginId,
                "businessUnit": this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "moduleName": "CA"
            };
            this.validateApprovedGrp = this.dmApprovalsService.validateApprovedGrp(params)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.warningMessage = data.message;
                        angular.element('#warningMessDmAppr').modal('show');
                    } else {
                        if (data.isValid == true) {
                            this.markAsApprovalMsg = "Do you want to mark as 'Reject' the line assigned to " + this.selectedRowData.presp + " ?";
                            angular.element('#infoMessForRej').modal('show');
                        } else {
                            angular.element('#changeRejectModel').modal('show');
                        }
                    }
                });
        }
    }

    yesMarkasReject() {
        console.log('yesMarkasReject');
        let params = {
            "dmApprPk": this.selectedRowData.dmApprPk,
            "dmsn": this.domain.documentBean.dmsn,
            "docRev": this.domain.documentBean.docRev,
            "approvedBy": this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
            "datetimeAppr": this.dateToFrmtDate(this.todayDate),
            "presp": this.selectedRowData.presp,
            "asmntOrder": this.selectedRowData.asmntOrder,
            "approvalStatus": 'REJ',
            "isNew": false
        };
        this.createApproval(params).then(data => {
            let message = data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message];
                }
                angular.element('#warningMessDmAppr').modal('show');
            } else {
                angular.element('#infoMessForRej').modal('hide');
                this.dmApprovalsGridData = data.dmApprGroup;
                if (data.dmDocument !== null) {
                    this.domain.documentBean = data.dmDocument;
                    if (this.domain.documentBean.dmStatus === 'WR') {
                        this.$state.go("app.documentmanagement.dmrelease");
                    } else if (this.domain.documentBean.dmStatus === 'REL') {
                        this.$state.go("app.documentmanagement.dmrelease");
                    }
                }
                // super.setHeaderInfo( this.caData.caResults, this.parentScope );
                // this.$state.go( 'app.documentmanagement.dmapprovals', {}, { "reload": 'app.documentmanagement.dmapprovals' } );
            }
        });
    }

    changeRej() {
        if (!this.ApprUserName && !this.ApprPassword) {
            angular.element('#changeRejectModel').modal('hide');
            this.warningMessage = "Please enter a valid login and Password combination before continuing.";
            angular.element('#warningMessDmAppr').modal('show');
        } else {
            let params = {
                "loginid": this.ApprUserName,
                "passwd": this.ApprPassword,
                "businessUnit": this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "userChanged": true,
                "moduleName": "DM"
            };
            this.validateApprovedGrp = this.dmApprovalsService.validateApprovedGrp(params)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        angular.element('#changeRejectModel').modal('hide');
                        this.warningMessage = data.message;
                        angular.element('#warningMessDmAppr').modal('show');
                        this.apprModelClear();
                    } else {
                        if (data.isValid == true) {
                            angular.element('#changeRejectModel').modal('hide');
                            this.markAsApprovalMsg = "Do you want to mark as 'Reject' the line assigned to " + this.selectedRowData.presp + " ?";
                            angular.element('#infoMessForRej').modal('show');
                        } else {
                            this.apprModelClear();
                            angular.element('#changeRejectModel').modal('show');
                        }
                    }
                });
        }
    }
}

export default DmApprovalsController;
