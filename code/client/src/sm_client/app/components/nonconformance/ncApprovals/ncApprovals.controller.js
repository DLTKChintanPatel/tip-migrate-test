'use strict';
import $log from 'hlog';
import NonconformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';

class NcApprovalsController extends NonconformanceController {
    constructor(ncApprovalsService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $location, $timeout) {
        super('ncApprovals', dataService, nonconformancedomain, $state, $stateParams, $q, $scope, $timeout, $location);
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.ncApprovalsService = ncApprovalsService;
        this.ncApprovalsGridContainer = 'ncApprovalsGridContainer';
        this.ncApprovalsGridData = [];
        this.ncIdentificationData = this.domain.getNcData();
        this.ncPwadmin = this.ncIdentificationData.ncPwadminObject;
        this.ncRecord = this.ncIdentificationData.ncRecord;
        this.ncIdentificationData.descriptionText= "";
        this.viewOnly = true;
        this.ncType = this.ncIdentificationData.ncTypeObject? this.ncIdentificationData.ncTypeObject:this.domain.getNcType();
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

    this.activate();
    
    }

    activate() {
        super.activate();
        this.userData = this.dataService.getUser().getUserData();
        this.ncApprovalsData = this.domain.getNcData(); 
        if(this.ncApprovalsData.ncRecord){
            this.loadNCApprovalsGrid();    
        }
        this.addApprovalGrp = false;
        if(this.ncRecord){
            this.allowAccess();
            // this.loadCommentMemoText();
        }
    }

    allowAccess(){
        if(this.userData.menuAccessMap.NCtsApprovals349){
            if(this.userData.menuAccessMap.NCtsApprovals349.accessType == 'E'){
                this.viewOnly = false;
            }
        }
        if(this.ncRecord.ncStatus != "WA"){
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
            if(this.ncPwadmin.alwApprGroupAdd === "T"){
                this.initDragging(e.element, this); 
            }
            // if(this.ncApprovalsGridData){
            //     if(this.ncApprovalsGridData.length > 0 && this.ncRecord.ncStatus == "WA"){
            //         this.process(); 
            //     }      
            // }
             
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
                }
            });
    }
    
    addRequirement(){
        this.addApprovalGrp = true;
        openPersonApprovalGroupModal(this, "NC");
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
            asmntOrder: this.nextOrder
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
        });
    }

    markNotApplicable(){
        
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
                    asmntOrder: this.selectedRowData.asmntOrder
                }
            this.markNotApplicable = this.ncApprovalsService.markNotApplicable(params)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.$state.go('error', { data: data.message });                    
                    }else{
                        this.ncIdentificationData.ncRecord = data.ncRecord;
                        super.setHeaderInfo(this.ncIdentificationData.ncRecord, this.parentScope);
                        this.$state.go('app.nonconformance.ncapprovals', {}, {reload: 'app.nonconformance.ncapprovals'});
                        angular.element('#findAssigneeModel').modal('hide');                        
                    }
                });
        }

    }

}
export default NcApprovalsController;
