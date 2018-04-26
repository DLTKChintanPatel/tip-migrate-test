'use strict';
import $log from 'hlog';
import SfeIPInspectController from '../sfeIPInspect.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';


class SfeIPInspectListController extends SfeIPInspectController{
    constructor(sfeIpInspectListService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout) {
        super('sfeIpInspectList', dataService, shopfloorexecutiondomain, sfeIpInspectListService, $state, $stateParams, $q, $scope, $timeout);
        
        this.$stateParams = $stateParams;
        $log.info("IPInspect Constructor for[",name,"]");

        this.parentScope = $scope.$parent.$parent.vm;
        this.ipService = sfeIpInspectListService;
        this.sfeIPInspectListGridContainer = 'sfeIPInspectListGridContainer';
        this.sfeIPListgridCanEdit = false;
        this.partOnHold = false;
        this.selectedPartNumber = null;
        this.selectedDescription = null;
        this.userHasSkillLevel = false;
        this.selectedPartOnHold = false;
        this.results = null;
        this.disabledMessage = null;
        var self = this;
        if (this.vari){
            this.sfeIPInspectGridConfig = this.getListGridConfig(this.vari[0]);
            this.getGridData(this.vari[0]);
        } else {
            $scope.$on('LANGUAGE_READY',function(event,arg){
                self.vari = self.dataService.returnLanguage();
                self.sfeIPInspectGridConfig = self.getListGridConfig(self.vari[0]);
                this.getGridData(self.vari[0]);
            });       
        }

        this.activate();
    }

    activate() {
        super.activate();
    }

    getListGridConfig(lang) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ipService.getIPInspectListColumns(lang);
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

    getGridData(lang) {
        var self = this;
        if(this.domain.currentOperationInfo.woOperationStepRecord){
            let parms = {
                "workOrder": this.domain.currentOperationInfo.woOperationStepRecord.workOrder,
                "operation": this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                "stepOrder": this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
                "stepOrderSub": this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,                        
            };
            this.ipService.getIPInspectionListing(parms).then(data => {
                $log.info('IPInspectList Received: ', data);
                if ( data.message ) {
                    // error message
                    if ( lang[data.message] ) {
                        self.warningMessage = lang[data.message];
                    } else {
                        self.warningMessage = data.message;
                    }
                    angular.element('#warningMess').modal('show');
                } else {
                    self.sfeIPInspectListGridData = data.records;
                }
                
            });
        
        }
    }    


}

export default SfeIPInspectListController;
