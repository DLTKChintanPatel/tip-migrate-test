'use strict';
import $log from 'hlog';
import OperationCodeController from '../operationCode.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../../grid/grid.controller';

class OperationCodeSkillLevelController extends OperationCodeController {
    constructor(operationCodeSkillLevelService, dataService, $state, operationcodedomain, $stateParams, $q, $scope, $location, $timeout) {
        super('operationCodeQuery', dataService, operationcodedomain,operationCodeSkillLevelService, $state, $stateParams, $q, $scope, $timeout, $location);
        super.activate();
        this.operationCodeSkillLevelService = operationCodeSkillLevelService;
        this.domain = operationcodedomain;
        this.warningMessage = ""
        this.gridInstance = null;
        this.gridConfig = this.getGridConfig();
        
        this.loadSkillLevelRelationList();

        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
    }
    getGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.capabilityCodeService.getSkillRelationGridColumns();
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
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
        gridConfig['onRowPrepared'] = (e) => {
            $log.info('onRowPrepared', e);
        }  
        return gridConfig;
    }

    loadSkillLevelRelationList(){
        let params ={
            operationCode: this.domain.operationCode,
            businessUnit: this.domain.businessUnit
        }
        this.operationCodeSkillLevelService.getOperationSkillRelationList(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message;
                angular.element("#operationCodeSkillWarningModal").modal("show");
            }
            else{
                if(data.opSkillRelationList){
                    this.domain.opSkillRelationListData = data.opSkillRelationList;
                }
                else{
                    this.domain.opSkillRelationListData = [];
                }
            }
        })
            
        

    }
}

export default OperationCodeSkillLevelController;