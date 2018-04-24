'use strict';
import $log from 'hlog';
import NonconformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller'

class NcApprovalsController extends NonconformanceController {
    constructor(ncApprovalsService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $location, $timeout) {
        super('ncApprovals', dataService, nonconformancedomain,ncApprovalsService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.stateName = $state.current.name;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.ncApprovalsService = ncApprovalsService;
        this.siState =this.domain.getSiStateData();
        this.processClick = false;
        this.ncApprovalsGridContainer = 'ncApprovalsGridContainer';
        this.ncApprovalsGridData = [];
        this.curruntRevision = "";
        this.viewOnly = true;
        this.parentScope = $scope.$parent.$parent.vm;
        this.internalUser = (this.userData.restrictSupplier == null? true:false);
        this.ncApprovalsgridCanEdit = false;
        if (this.vari){
            this.ncApprovalsGridConfig = this.getApprovalsGridConfig(this.vari);
        } else {
            let self = this;
            $scope.$on('LANGUAGE_READY',function(event,arg){
                self.vari = self.dataService.returnLanguage();
                self.ncApprovalsGridConfig = self.getApprovalsGridConfig(self.vari);
            });
        }
        this.commentsAttachSettings = {
            isViewOnly: true,
            moduleType: "NC",
            canInsertAttachment: false,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.updatecommentsAttachSettings = {
            isViewOnly: false,
            moduleType: "NC",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.setupAttachBars(this.commentsAttachSettings);
        this.setupAttachBars(this.updatecommentsAttachSettings);

        if ( !this.directLoad ) {
            this.ncIdentificationData = this.domain.getNcData();
            this.ncPwadmin = this.ncIdentificationData.ncPwadminObject;
            this.ncRecord = this.ncIdentificationData.ncRecord;
            if(this.userData.restrictSupplier) {
                this.getDefaultContacts();
            }
            this.ncIdentificationData.descriptionText= "";
            this.ncType = this.ncIdentificationData.ncTypeObject?this.ncIdentificationData.ncTypeObject:this.domain.getNcType();
            if((this.ncRecord && this.ncRecord.ncsn) || this.domain.getIsStateFromNcUIConfig() == true){
                this.activate();
            }
            else{
                this.warningMessage = this.vari[0].SAVE_IDENTIFICATION_FIRST
                angular.element('#warningMess').modal('show');
            }
        }

        $scope.$on('tip:logout', (event) => {
            $log.info("ncClosure tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        let self = this;
        $scope.$on('NC_RECORD_CHANGED', function(event,arg){
            self.$state.go(self.stateName, {}, {reload: self.stateName});
            self.activate();
         });

         $scope.$on('NC_RECORD_SAVE', function(event,arg){
            self.saveData();
        });

    }

    loadData(self) {
        self.getNc(self.domain.getSelectedListRow()).then(data => {
            $log.info("getNc data: " + data);
            self.domain.setNcData(data.data);
            self.ncIdentificationData = self.domain.getNcData();
            self.ncRecord = self.ncIdentificationData.ncRecord;
            if(self.userData.restrictSupplier) {
                self.getDefaultContacts();
            }
            self.ncPwadmin = self.ncIdentificationData.ncPwadminObject
            self.ncType = self.ncIdentificationData.ncTypeObject?self.ncIdentificationData.ncTypeObject:self.domain.getNcType();
            self.activate();
        });
    }

    activate() {
        super.activate();
        this.userData = this.dataService.getUser().getUserData();
        this.ApprUserName = this.userData.loginId;
        this.ncApprovalsData = this.domain.getNcData();
        if(this.ncApprovalsData.ncRecord){
            this.loadNCApprovalsGrid();
            this.commentsAttachSettings.attachmentGrp = this.ncRecord.attachGrpAppr;
        }
        this.addApprovalGrp = false;
        if(this.ncRecord){
            this.allowAccess();
            if(this.ncRecord.approvalMtsn){
                this.loadCommentMemoText();
            }

            super.lockNc(this.ncRecord.ncsn);
        }
    }

    allowAccess(){
        /*Based on menu item access set following flag
        For accessType == "E" default permissions will apply*/
        if(this.userData.restrictSupplier){
            if( !this.userData.menuAccessMap.PStsApprovals349){
                this.warningMessage = this.vari[0].NOT_AUTHORIZED_NC_WA;
                this.$state.go('error', { data: this.warningMessage });
            } else if( this.userData.menuAccessMap.PStsApprovals349.accessType == "E"){
                this.viewOnly = false;
            }
        }
        else if(!this.userData.restrictSupplier){
            if( !this.userData.menuAccessMap.NCtsApprovals349){
                this.warningMessage = this.vari[0].NOT_AUTHORIZED_NC_WA;
                this.$state.go('error', { data: this.warningMessage });
            } else if(this.userData.menuAccessMap.NCtsApprovals349.accessType == "E"){
                this.viewOnly = false;
            }
        }
        if((this.ncRecord.ncStatus != "WA") || (this.ncIdentificationData.recordAlreadyLocked)){
            this.viewOnly = true;
        }
        
    }

    getApprovalsGridConfig(vari){
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ncApprovalsService.getApprovalsGridColumns(vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['editing'] =  {
            mode: 'row'
        }
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding': false,
        }
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.selectedRowData = e.data;
        }
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady', e);
            var dataGrid = getGridInstance(this.ncApprovalsGridContainer);
            if(dataGrid){
                var keys = dataGrid.getSelectedRowKeys();
                if(keys.length == 0){
                    e.component.selectRowsByIndexes(0);
                    this.ncRowData = e.component.getSelectedRowsData(0)[0];
                    this.selectedRowData = this.ncRowData;
                }
            }
            if((this.ncPwadmin.alwApprGroupAdd == "T") || (this.ncIdentificationData.recordAlreadyLocked)){
                this.initDragging(e.element, this);
            }

            if(this.ncApprovalsGridData){
                if(this.ncApprovalsGridData.length > 0 && this.ncRecord.ncStatus == "WA"){
                    this.process();
                }
            }

        }
        gridConfig['forceIsoDateParsing'] = false;
        gridConfig['onRowPrepared'] = (e) => {
            $log.info('rowPrepared', e);
            if (e.rowType != 'data')
                return;
            e.rowElement.addClass('myRow').data('keyValue', e.key);
        }
        gridConfig['hoverStateEnabled'] = true;
        //gridConfig['stateStoring'] = initGridStateStoring(this, this.caListGridContainer, this.caListConfigGenericName);
       // gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.caListGridContainer, this.caListConfigGenericName, this.gridConfigList, this.vari[0], this.qyeryButton);
        return gridConfig;
    }

    loadNCApprovalsGrid() {
        let param = {
            "ncsn": this.ncApprovalsData.ncRecord.ncsn,
            "businessUnit": this.userData.businessUnit,
        }
        this.ncApprovalsService.getNCApprovalsData(param)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });
                }else{
                    this.ncApprovalsGridData = data.approvalsResponseDTO;
                    this.getCurruntRevision(this.ncApprovalsGridData );
                }
            });
    }

    getCurruntRevision(data){
        let revisions = [];
        for(let i=0; i < data.length; i++){
            revisions.push(data[i].revision);
        }
        revisions.sort();
        let result = revisions[revisions.length - 1];
        this.curruntRevision = result;
    }

    loadCommentMemoText(){
        let descriptionMemoReqDto = {
            moduleType: "NC",
            rStatus: "A",
            mtsn: this.ncRecord.approvalMtsn,
            businessUnit: this.userData.businessUnit
        };
        if (descriptionMemoReqDto.mtsn != null && descriptionMemoReqDto.mtsn != 0) {
            this.ncApprovalsService.getMemoText(descriptionMemoReqDto)
                .then(data => {
                    this.ncIdentificationData.descriptionText = data.text;
                });
        } else {
            this.ncIdentificationData.descriptionText = '';
        }
    }

    addMemoText(){
        this.updatecommentsAttachSettings.attachmentGrp = this.ncRecord.attachGrpAppr;
        angular.element('#approvalCommentsModel').modal('show');
    }

    saveComments(){
        let coRecordParams = angular.copy(this.ncRecord);
        coRecordParams.ncDateCreat = coRecordParams.ncDateCreat ? this.dateToFrmtDate(coRecordParams.ncDateCreat) : null;
        coRecordParams.ncDateReq = coRecordParams.ncDateReq ? this.dateToFrmtDate(coRecordParams.ncDateReq) : null;
        let descriptionMemoReqDto = {
            ncsn: this.ncRecord.ncsn,
            approvalDescription: this.ncIdentificationData.descriptionText,
            approvalMtsn: this.ncRecord.approvalMtsn,
            businessUnit: this.userData.businessUnit,
            ncRecord: coRecordParams
        };
        this.ncApprovalsService.updateApprovalComment(descriptionMemoReqDto)
        .then(data => {
            this.ncRecord = data.ncRecord;
            this.domain.ncData.ncRecord = this.ncRecord;
            angular.element('#approvalCommentsModel').modal('hide');
        });

    }
    addRequirement(){
        this.addApprovalGrp = true;
        openPersonApprovalGroupModal(this, "NC_APPROVALS");
    }

    saveCommentAttachments(attachmentGrp) {
        this.commentsAttachSettings.attachmentGrp = attachmentGrp;
        this.ncRecord.attachGrpAppr = attachmentGrp;
    }

    process(){
        let approvedList = [];
        for(let i=0; i<this.ncApprovalsGridData.length; i++){
            approvedList.push(this.ncApprovalsGridData[i].datetimeAppr);
        }
        let count = 0;
        for(let j=0; j<approvedList.length; j++){
            if(approvedList[j] == null){
                count = count + 1;
            }
        }
        if(count == 0){
            this.processToNextNcStatus();
        }
    }

    processToNextNcStatus(){
        let params = {
            ncsn: this.ncRecord.ncsn,
            businessUnit: this.userData.businessUnit,
            loginId: this.userData.loginId
        }
        this.ncApprovalsService.getNextStatusAssignTo(params).then(data => {
            if(data.message){
                this.warningMessage = data.message;
                angular.element('#warningMess').modal('show');
            }else{
                if(data.approvalGroup && data.approvalGroup.length > 0){
                    this.nextStatusAssignee = data.approvalGroup;
                    if(this.nextStatusAssignee === this.nextStatusAssignee.toLowerCase()){
                        this.ncRecord.ncWhoResp = this.nextStatusAssignee;
                        this.processToNextStatus();
                    }else{
                        params = {
                            businessUnit: this.userData.businessUnit,
                            approvalGroup: this.nextStatusAssignee
                        };
                        this.ncApprovalsService.getApprovalData(params).
                        then(data => {
                            if(data.message){
                                this.warningMessage = data.message;
                                angular.element('#warningMess').modal('show');
                            }
                            else{
                                this.loginIdGridData = data.loginIdList;
                                if(this.loginIdGridData && this.loginIdGridData.length > 0){
                                    this.loginIdGridConfig = this.getLoginIdGridConfig();
                                    angular.element('#loginIdModal').modal('show');
                                }
                                else{
                                    this.ncRecord.ncWhoResp = data.approvalGroup
                                    this.processToNextStatus();
                                }
                            }
                        })
                    }
                }else{
                    this.processToNextStatus();
                }
            }
        })
    }

    processToNextStatus(){
        let params = {
            ncsn: this.ncRecord.ncsn,
            businessUnit: this.userData.businessUnit,
            loginId: this.userData.loginId,
            ncWhoResp: this.ncRecord.ncWhoResp
        }
        this.ncApprovalsService.processToNextNcStatus(params)
            .then(data =>{
                if(data.message){
                    this.warningMessage = this.vari[0].COULD_NOT_MOVE_TO_NEXT_NC_STATUS;
                    angular.element('#warningMess').modal('show');
                }
                else{
                    let reqParams = {
                            ncnumber:data.ncRecord.ncnumber,
                            loginId:this.userData.loginId,
                            businessUnit:this.userData.businessUnit,
                            ncsn: data.ncRecord.ncsn,
                            siteCode: data.ncRecord.siteCode,
                            supplierNumber: data.ncRecord.ncSupplier,
                            securityGroups: this.userData.securityGroups
                        }
                        this.ncApprovalsService.getNcRecord(reqParams).
                            then(ncData => {
                                if(ncData.message){

                                }else{
                                    this.domain.setNcData(ncData);
                                    this.ncRecord = ncData.ncRecord;
                                    super.setHeaderInfo(this.ncRecord, this.parentScope);
                                    // this.eraseRedBorders();
                                    // Based on NC status change the state
                                    this.changeState();
                                }
                            })
                }
            });
    }

    changeState(){
        if(this.ncRecord.ncStatus == 'WA'){
            this.$state.go('app.nonconformance.ncapprovals');
        }
        else if(this.ncRecord.ncStatus == 'WCL'){
            this.$state.go('app.nonconformance.ncclosure');
        }
        else if(this.ncRecord.ncStatus == 'WCA'){
            this.$state.go('app.nonconformance.nccausecorrectiveaction');
        }
    }

    createNCApprovalGroup(newWhoResp){
        this.incrementOrd();
        let params = {
            ncsn: this.ncRecord.ncsn,
            enableApprovalByLocateCode: this.ncType.enableApprovalRelation == 'T'? true : false,
            locateCode: this.ncRecord.ncLocation,
            businessUnit: this.userData.businessUnit,
            loginId: this.userData.loginId,
            groupId: newWhoResp,
            asmntOrder: this.nextOrder,
            markNoNaAppr: this.ncApprovalsGridData && this.ncApprovalsGridData.length > 0? "F" : "T"
        }
        this.createApproval(params).then(data => {
                let message = data.message;
                if (message) {
                    if (message.indexOf("exception") >= 0) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.vari[0][message];
                    }
                    angular.element('#warningMess').modal('show');
                } else {
                    angular.element('#findAssigneeModel').modal('hide');
                    this.ncIdentificationData.ncRecord = data.ncRecord;
                    super.setHeaderInfo(this.ncIdentificationData.ncRecord, this.parentScope);
                    this.$state.go('app.nonconformance.ncapprovals', {}, {reload: 'app.nonconformance.ncapprovals'});
                }
        });

    }

    incrementOrd(){
        let orders = [];
        for(var i=0; i<this.ncApprovalsGridData.length; i++){
            orders.push(this.ncApprovalsGridData[i].asmntOrder);
        }
        orders.sort();
        let lastOrder = orders.slice(-1).pop();
        this.nextOrder = lastOrder + 1;
    }

    createApproval(params){
        return this.dataService.createOrUpdateNcApproval(params).then(result => result.data);
    }

    sortApprovals(){
        let sortApprovalsReqDto = {
            ncsn: this.ncRecord.ncsn,
            businessUnit: this.userData.businessUnit,
            ncApprList: this.ncApprovalsGridData
        };
        this.ncApprovalsService.sortApprovals(sortApprovalsReqDto)
            .then(data => {
                this.loadNCApprovalsGrid();
            });
    }

    initDragging($gridElement, self) {
        $gridElement.find('.myRow').draggable({
            cursor: "move",
            helper: 'clone',
            start: function(event, ui) {
            var $originalRow = $(this),
                $clonedRow = ui.helper;
            var $originalRowCells = $originalRow.children(),
                $clonedRowCells = $clonedRow.children();
            for (var i = 0; i < $originalRowCells.length; i++)
                $($clonedRowCells.get(i)).width($($originalRowCells.get(i)).width());
            $clonedRow
            .width($originalRow.width())
            .addClass('drag-helper');
            }
        });
        $gridElement.find('.myRow').droppable({
            drop: function(event, ui) {
                let draggingRowKey = ui.draggable.data("keyValue");
                let targetRowKey = $(event.target).data("keyValue");
                let draggingIndex = null;
                let targetIndex = null;
                if((draggingRowKey.revision == self.curruntRevision) && (targetRowKey.revision == self.curruntRevision)){
                    draggingIndex = self.ncApprovalsGridData.indexOf(draggingRowKey);
                    targetIndex = self.ncApprovalsGridData.indexOf(targetRowKey);
                    let draggingSequence = null;
                    let targetSequence = null;
                    draggingSequence = draggingRowKey.asmntOrder;
                    targetSequence = targetRowKey.asmntOrder;
                    var  draggingDirection = (targetSequence < draggingSequence) ? 1 : -1;
                    var moveTo = angular.copy(self.ncApprovalsGridData[targetIndex]);
                    for (var dataIndex = 0; dataIndex < self.ncApprovalsGridData.length; dataIndex++) {
                        if ((self.ncApprovalsGridData[dataIndex].asmntOrder > Math.min(targetSequence, draggingSequence)) && (self.ncApprovalsGridData[dataIndex].asmntOrder < Math.max(targetSequence, draggingSequence))) {
                            self.ncApprovalsGridData[dataIndex].asmntOrder += draggingDirection;
                        }
                    }
                    self.ncApprovalsGridData[targetIndex].asmntOrder += draggingDirection;
                    self.ncApprovalsGridData[draggingIndex].asmntOrder = moveTo.asmntOrder;
                    $gridElement.dxDataGrid("instance").refresh();
                    self.sortApprovals();

                }
            }
        });
    }

    markNotApplicable(markedTrue){
        if(!markedTrue){
            if(this.selectedRowData.na != null){
                this.warningMessage = "This approval has already been marked."
                angular.element('#warningMess').modal('show');
            }else{
                this.infoMessage = "Do you wish to mark as 'Not Applicable' the line assigned to " +this.selectedRowData.presp+ " ?"
                angular.element('#infoMess').modal('show');
            }
        }else{
            let params = {
                    ncsn: this.ncRecord.ncsn,
                    ncType: this.ncType.type,
                    businessUnit: this.userData.businessUnit,
                    groupId: this.selectedRowData.presp,
                    ncWhoResp: this.userData.loginId,
                    na: "T",
                    ncApprPk: this.selectedRowData.ncApprPk,
                    asmntOrder: this.selectedRowData.asmntOrder,
                    revision: this.selectedRowData.revision,
                    markNoNaAppr: this.selectedRowData.markNoNaAppr
                }
            this.createOrUpdateNcApproval = this.ncApprovalsService.createOrUpdateNcApproval(params)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.warningMessage = data.message;
                        angular.element('#warningMess').modal('show');
                    }else{
                        this.ncIdentificationData.ncRecord = data.ncRecord;
                        super.setHeaderInfo(this.ncIdentificationData.ncRecord, this.parentScope);
                        this.$state.go('app.nonconformance.ncapprovals', {}, {reload: 'app.nonconformance.ncapprovals'});
                        angular.element('#findAssigneeModel').modal('hide');
                    }
                });
        }

    }

    markAsApprove(clickedYes){
        if(!clickedYes){
            if(this.selectedRowData.datetimeAppr || this.selectedRowData.approvedby){
                this.warningMessage = "This approval has already been marked."
                angular.element('#warningMess').modal('show');
            }else{
                this.apprModelClear();
                let params={
                    loginid: this.userData.loginId,
                    businessUnit: this.userData.businessUnit,
                    responsibleForAppr: this.selectedRowData.presp,
                    moduleName: "NC"
                }
                this.validateApprovedGrp = this.ncApprovalsService.validateApprovedGrp(params)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.warningMessage = data.message;
                        angular.element('#warningMess').modal('show');
                    }else{
                        if(data.isValid == true){
                            this.markAsApprovalMsg = "Do you want to mark as 'Approved' the line assigned to "+ this.selectedRowData.presp +" ?";
                            angular.element('#markAsApproval').modal('show');
                        }else{
                            angular.element('#changeApprovalModel').modal('show');
                        }

                    }
                });
            }
        }else{
            let params = {
                ncsn: this.ncRecord.ncsn,
                ncType: this.ncType.type,
                businessUnit: this.userData.businessUnit,
                groupId: this.selectedRowData.presp,
                ncWhoResp: this.ApprUserName? this.ApprUserName : this.userData.loginId,
                na: "F",
                ncApprPk: this.selectedRowData.ncApprPk,
                asmntOrder: this.selectedRowData.asmntOrder,
                revision: this.selectedRowData.revision,
                markNoNaAppr: this.selectedRowData.markNoNaAppr
            }
            this.createOrUpdateNcApproval = this.ncApprovalsService.createOrUpdateNcApproval(params)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.warningMessage = data.message;
                        angular.element('#warningMess').modal('show');
                    }else{
                        this.apprModelClear();
                        this.ncIdentificationData.ncRecord = data.ncRecord;
                        super.setHeaderInfo(this.ncIdentificationData.ncRecord, this.parentScope);
                        this.$state.go('app.nonconformance.ncapprovals', {}, {reload: 'app.nonconformance.ncapprovals'});
                    }
                });
        }
    }

    changeAppr(){
        if(!this.ApprUserName && !this.ApprPassword){
            this.warningMessage = "Please enter a valid login and Password combination before continuing."
            angular.element('#warningMess').modal('show');
        }else{
            let params={
                loginid: this.ApprUserName,
                passwd: this.ApprPassword,
                businessUnit: this.userData.businessUnit,
                responsibleForAppr: this.selectedRowData.presp,
                userChanged: true,
                moduleName: "NC"
            }
            this.validateApprovedGrp = this.ncApprovalsService.validateApprovedGrp(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    angular.element('#changeApprovalModel').modal('hide');
                    this.warningMessage = data.message;
                    angular.element('#warningMess').modal('show');
                    this.apprModelClear();
                }else{
                    if(data.isValid == true){
                        angular.element('#changeApprovalModel').modal('hide');
                        this.markAsApprovalMsg = "Do you want to mark as 'Approved' the line assigned to "+ this.selectedRowData.presp +" ?";
                        angular.element('#markAsApproval').modal('show');
                    }else{
                        this.apprModelClear();
                        angular.element('#changeApprovalModel').modal('show');
                    }

                }
            });
        }
    }

    apprModelClear(){
        this.ApprUserName = null;
        this.ApprPassword = null;
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch(eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                // this.saveData();
                if ((!super.getGoingToState().includes("app.nonconformance") || super.getGoingToState().includes("app.nonconformance.nclist")) && this.ncRecord && this.ncRecord.ncsn) {
                    super.unlockNc(this.ncRecord.ncsn);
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
                if(this.ncRecord && this.ncRecord.ncsn >0){
                    super.unlockNc(this.ncRecord.ncsn);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    getDefaultContacts() {
        if(this.ncRecord){
            let params = {
                "supplier": this.ncRecord.ncSupplier,
                "siteCode": this.isNullOrEmpty(this.ncRecord.siteCode)? 'N/A' : this.ncRecord.siteCode,
                "businessUnit": this.ncRecord.businessUnit
            }
            this.dataService.getSupplierDefaultContacts(params).then(data =>{
                if (data.data.message){
                    this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP
                    angular.element('#warningMess').modal('show');
                } else {
                    if ( data.data.contactList.length > 0 ) {
                        this.defaultContacts[0] = data.data.contactList[0];
                        if ( data.data.contactList[1] ) {
                            this.defaultContacts[1] = data.data.contactList[1];
                        }
                    }
                }
            });
        }
    }

    reassignNcPrompt(){
        if(!this.isNullOrEmpty(this.ncRecord.ncsn)){
           if ( this.userData.restrictSupplier && this.defaultContacts.length == 0 ) {
               this.warningMessage = this.vari[0].NO_CONTACT_FOR_REASSIGN;
               angular.element('#warningMess').modal('show');
           } else{
               angular.element('#reassignModel').modal('show');
               openReassignModal(this.ncType, this, "NC");
           }
        }
        else{
            this.warningMessage = this.vari[0].SAVE_NC_FIRST
            angular.element('#warningMess').modal('show');
        }
   }

   reassignNc(newWhoResp){
       if(!this.isNullOrEmpty(this.ncRecord.ncsn)){
           let params = {
               businessUnit: this.userData.businessUnit,
               supplierNumber: this.ncRecord.ncSupplier,
               ncsn: this.ncRecord.ncsn,
               reassignComntText: this.reassignComntText? this.reassignComntText : null,
               newNcWhoResp: newWhoResp,
               isSupplier: this.userData.restrictSupplier? true: false
           }
           this.dataService.reassignNc(params).then(data =>{
               if(data.data.message){
                   this.warningMessage = data.data.message;
                   angular.element('#warningMess').modal('show');
               }
               else{
                   this.updateNcRecordFieldAfterReassign(data.data.ncRecord);
                   this.warningMessage = this.vari[0].NC_REASSIGNED_TO + " " + data.data.ncRecord.ncWhoResp;
                   angular.element('#warningMess').modal('show');
               }
           });
       }
       else{
           this.warningMessage = this.vari[0].SAVE_NC_FIRST
           angular.element('#warningMess').modal('show');
       }
   }

   updateNcRecordFieldAfterReassign(ncRecord){
       this.ncRecord.whoModified = ncRecord.whoModified,
       this.ncRecord.dateModified = ncRecord.dateModified,
       this.ncRecord.revision = ncRecord.revision,
       this.ncRecord.nextEscDate = ncRecord.nextEscDate,
       this.ncRecord.lastEscLoginId = ncRecord.lastEscLoginId,
       this.ncRecord.ncWhoResp = ncRecord.ncWhoResp,
       this.ncRecord.nonconformPk = ncRecord.nonconformPk
       super.setHeaderInfo(this.ncRecord, this.parentScope);
   }

   saveData(){
        this.checkFromState();
   }

   checkFromState(){
        if(this.siState == "app.sourceinspection.sourcenccriteriaselect"){
            this.$state.go('app.sourceinspection.sourceresults');
        }
    }

}
export default NcApprovalsController;
