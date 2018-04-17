'use strict';
import $log from 'hlog';
import OperationCodeController from '../operationCode.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';
import SkillLevelFindFormController from '../../../common/skillLevelFindForm/skillLevelFindForm.controller'

class OperationCodeSkillLevelController extends OperationCodeController {
    constructor(operationCodeSkillLevelRelationService, dataService, $state, operationcodedomain, $stateParams, $q, $scope, $location, $timeout) {
        super('operationCodeSkillLevelRelation', dataService, operationcodedomain,operationCodeSkillLevelRelationService, $state, $stateParams, $q, $scope, $timeout, $location);
        super.activate();
        this.operationCodeSkillLevelRelationService = operationCodeSkillLevelRelationService;
        this.domain = operationcodedomain;
        this.warningMessage = "";
        this.qyeryButton = false
        this.domain.firstLoad = false
        this.operationCodeSkillLevelRelationListGridContainer = this.enums.OPERATION_CODE_SKILL_LEVEL_RELATION_LIST_GRID_CONTAINER;
        this.operationCodeSkillLevelRelationListGenericName = this.enums.OPERATION_CODE_SKILL_LEVEL_RELATION_LIST_GENERIC_NAME;
        this.operationCodeSkillRelationListData = [];

        //this.gridConfig = this.getGridConfig();
                
        this.loadData();
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
    }

    loadData(){
        this.loadSkillLevelRelationList();
        this.operationCodeSkillLevelRelationListGridConfig = this.skillRelationSetGridConfig(this);
    }
    clickAdd(){
        $log.info("clickAdd");
        this.openSkillLevelForm();
    }
    clickDelete(){
        $log.info("clickDelete");
        //TODO: complete delete with create/update function
    }
    clickCancel(){
        this.loadData();
    }
    skillLevelFindFormGridClickOK(data){
        $log.info('queryhit: ', data);
        //TODO: take data from find form query and use create/update function
    }
    openSkillLevelForm(){
        angular.element('#skillLevelQuery').modal('show');
        openSkillLevelFindForm(this, 'SN');
    }
    skillRelationSetGridConfig(self){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.operationCodeSkillLevelRelationService.getSkillRelationGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['export'] = {
            enabled: true
        }
        gridConfig['paging'] = {
            pageSize: 0
        }
        gridConfig['height'] = 500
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
        gridConfig['stateStoring'] = initGridStateStoring(self, self.operationCodeSkillLevelRelationListGridContainer, self.operationCodeSkillLevelRelationListGenericName);
        gridConfig['onToolbarPreparing'] = (e) => {
            getToolBarConfig(e, self, self.operationCodeSkillLevelRelationListGridContainer, self.operationCodeSkillLevelRelationListGenericName, self.operationCodeSkillLevelRelationListGridConfig, self.vari[0], self.qyeryButton);
        }
        return gridConfig;
    }

    loadSkillLevelRelationList(){
        if(this.domain.currentSelectedOperationRecord && this.domain.currentSelectedOperationRecord.operationCode){
            let params ={
                operationCode: this.domain.currentSelectedOperationRecord.operationCode,
                businessUnit: this.domain.currentSelectedOperationRecord.businessUnit,
            }
            this.operationCodeSkillLevelRelationService.getOperationSkillRelationList(params).then(data =>{
                if(data.message){
                    this.warningMessage = data.message;
                    angular.element("#operationCodeSkillRelationWarningModal").modal("show");
                }
                else{
                    if(data.opSkillRelationList){
                        this.operationCodeSkillRelationListData = data.opSkillRelationList;
                    }
                    else{
                        this.operationCodeSkillRelationListData = [];
                    }
                }
            })
        }
    }
}

export default OperationCodeSkillLevelController;