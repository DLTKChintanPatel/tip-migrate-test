'use strict';
import $log from 'hlog';
import SfeTestInspectController from '../sfetestinspect.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';
import { checkItemMasterControl } from '../../../common/itemMasterControlForm/itemMasterControlForm.controller';
import WorkOrderFindForm from '../../../common/workOrderFindForm/workOrderFindForm';
import PartNumberFindForm from '../../../common/partNumberFindForm/partNumberFindForm';

class SfeTestInspectListController extends SfeTestInspectController {
    constructor(sfeTestInspectListService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout) {
        super('sfeTestInspectList', dataService, shopfloorexecutiondomain, sfeTestInspectListService, $state, $stateParams, $q, $scope, $timeout);
        $log.info("sfeTestInspectList");
        this.location = $location;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tiService = sfeTestInspectListService;
        this.sfeTestInspectionGridContainer = 'sfeTestInspectionGridContainer';
        this.sfeListgridCanEdit = false;
        this.partOnHold = false;
        this.selectedPartNumber = null;
        this.selectedDescription = null;
        this.userHasSkillLevel = false;
        this.selectedPartOnHold = false;
        this.results = null;
        this.disabledMessage = null;
        if(this.domain.currentOperationInfo.woOperationStepRecord && this.domain.currentOperationInfo.woOperationStepRecord.operationStatus === 'S'){
            if(this.domain.sfePwAdmin.shopFloorInspection == 'F'){
                this.disableCreatetest = true;
            }else{
                this.disableCreatetest = false;   
            }
        }else{ 
            this.disableCreatetest = true;
        }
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

        this.$stateParams = $stateParams;
        $log.info("TestInspect Constructor for[",name,"]");
        $scope.$on('tip:logout', (event) => {
            $log.info("sfeTestInspectList tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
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
                this.selectedOperationCode = this.domain.currentOperationInfo.woOperationStepRecord.operationCode;
                this.selectedStepOrder = this.domain.currentOperationInfo.woOperationStepRecord.stepOrder;
                this.selectedStepOrderSub = this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub;
                
                if (!this.userHasSkillLevel){
                    this.warningMessage = this.vari[0].SKILL_REQ_1 + this.selectedOperationCode + this.vari[0].SKILL_REQ_2 + this.selectedStepOrder + this.vari[0].SKILL_REQ_3 + this.selectedStepOrderSub + this.vari[0].SKILL_REQ_4;
                    angular.element('#warningMess').modal('show');
                } else if (this.selectedPartOnHold){
                    this.warningMessage = this.vari[0].PART_ON_HOLD_ITEM_MASTER;
                    angular.element('#warningMessYesNo').modal('show');
                }

                if ((data.testInspectList && data.testInspectList.length === 0) && (this.userHasSkillLevel && !this.selectedPartOnHold)) {
                    this.navToTestInspectDetail(data, false);
                }

                return (this.hasMoreThanOneRow(data.testInspectList));
            });
        
        }
    }
    modalContinue(){
        // Allow user to click & view current Part Hold details
        checkItemMasterControl(this, this.selectedPartNumber, null, true);
    }
 
    navToTestInspectDetail(data, autoNavigated) {
        let parms = {};
        $log.info('navToTestInspectDetail');
        this.$state.go('app.shopfloorexecution.sfetestinspect.sfetestinspectcreate', { data: parms });
    }


}
export default SfeTestInspectListController;
