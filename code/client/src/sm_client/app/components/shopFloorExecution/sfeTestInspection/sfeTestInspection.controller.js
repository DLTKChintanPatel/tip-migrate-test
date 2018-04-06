'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import WorkOrderFindForm from '../../common/workOrderFindForm/workOrderFindForm';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';

class SfeTestInspectionController extends ShopFloorExecutionController {
    constructor(sfeTestInspectionService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout) {
        super('sfeTestInspection', dataService, shopfloorexecutiondomain, sfeTestInspectionService, $state, $stateParams, $q, $scope, $timeout, $location);
        $log.info("sfeTestInspection");
        this.location = $location;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tiService = sfeTestInspectionService;
        this.sfeTestInspectionGridContainer = 'sfeTestInspectionGridContainer';
        this.sfeListgridCanEdit = false;
        this.partOnHold = false;
        this.selectedPartNumber = null;
        this.selectedDescription = null;
        this.userHasSkillLevel = false;
        this.selectedPartOnHold = false;
        this.results = null;
        this.disabledMessage = null;
        var self = this;
        if (this.vari){
                this.sfeTestInspectionGridConfig = this.getListGridConfig(this.vari);
            } else {
                $scope.$on('LANGUAGE_READY',function(event,arg){
                    self.vari = self.dataService.returnLanguage();
                    self.sfeTestInspectionGridConfig = self.getListGridConfig(self.vari);
                });       
            }
        this.activate();
}

    activate(){
        super.activate();    
        this.getGridAndData()
            .then(hasMoreThanOne => {    
                $log.info('TestInspectListController', hasMoreThanOne);
            });
    }

    getListGridConfig(vari){
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.tiService.getTestInspectListColumns(vari[0]);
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
        gridConfig['paging'] = {
            pageSize: 10
        }
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
        }        
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);     
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        }        
        return gridConfig;   
    }

    getGridAndData() {
        if(this.domain.currentOperationInfo.woOperationStepRecord){
            let parms = {
                workOrder: this.domain.currentOperationInfo.woOperationStepRecord.workOrder,
                operationCode: this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                stepOrder: this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
                stepOrderSub: this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,                        
                businessUnit: super.getUser().getUserData().businessUnit,
                masterBusinessUnit: super.getUser().getUserData().masterBusinessUnit,
                serials: null,
                loginid: super.getUser().getUserData().loginId
            };
        return this.tiService.getTestInspectionListing(parms)
            .then(data => {
                $log.info('Received: ', data);
                this.results = data;
                this.sfeTestInspectionGridData = data.testInspectList;
                this.selectedPartNumber = data.partNumber;
                this.selectedDescription = data.partDescription;
                this.selectedPartOnHold = data.partIsOnHold;
                this.userHasSkillLevel = data.userHasSkillLevel;
                
                if (!this.userHasSkillLevel){
                    this.disabledMessage = "Skill not assigned";
                } else if (this.selectedPartOnHold){
                    this.disabledMessage = "Part on hold";
                }

                // if ((data.testInspectList && data.testInspectList.length === 0) && (this.userHasSkillLevel && !this.selectedPartOnHold)) {
                //     this.navToTestInspectDetail(data, false);
                // }

                return (this.hasMoreThanOneRow(data.testInspectList));
            });
        
        }
    }

}
export default SfeTestInspectionController;
