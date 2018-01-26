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
        this.ncIdentificationData = this.domain.getNcData();
        // this.ncPwadmin = this.domain.getNcPwadmin();
        this.ncRecord = this.ncIdentificationData.ncRecord;
        this.ncIdentificationData.descriptionText= "";
        this.viewOnly = true;
        this.ncType = this.ncIdentificationData.ncTypeObject? this.ncIdentificationData.ncTypeObject:this.domain.getNcType();
        this.parentScope = $scope.$parent.$parent.vm;
        this.internalUser = (this.userData.restrictSupplier == null? true:false);
        this.ncApprovalsgridCanEdit = false;
        this.internalUser = (this.userData.restrictSupplier == null? true:false);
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
            // if(this.ncPwadmin.alwApprGroupAdd === "T"){
            //     this.initDragging(e.element, this); 
            // }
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
        this.ncApprovalsGridData = this.ncApprovalsService.getNCApprovalsData(param)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }else{
                    this.ncApprovalsGridData = data.approvalsResponseDTO;
                }
            });
    }
    

}
export default NcApprovalsController;
