'use strict';
import $log from 'hlog';
import OperationCodeController from '../operationCode.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';
import {openDefectCodeFindForm} from '../../../common/defectCodeFindForm/defectCodeFindForm.controller';

class OperationCodeDefectController extends OperationCodeController {
    constructor(operationCodeDefectRelationService, dataService, $state, operationcodedomain, $stateParams, $q, $scope, $location, $timeout) {
        super('operationCodeDefectRelation', dataService, operationcodedomain,operationCodeDefectRelationService, $state, $stateParams, $q, $scope, $timeout, $location);
        super.activate();
        this.operationCodeDefectRelationService = operationCodeDefectRelationService;
        this.domain = operationcodedomain;
        this.warningMessage = "";
        this.domain.firstLoad = false
        this.qyeryButton = false
        this.operationCodeDefectRelationListGridContainer = this.enums.OPERATION_CODE_DEFECT_RELATION_LIST_GRID_CONTAINER;
        this.operationCodeDefectRelationListGenericName = this.enums.OPERATION_CODE_DEFECT_RELATION_LIST_GENERIC_NAME;
        this.operationCodeDefectRelationListData = [];

        //this.gridConfig = this.getGridConfig();
                
        this.loadData();
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
    }

    loadData(){
        this.loadDefectRelationList();
        this.operationCodeDefectRelationListGridConfig = this.defectRelationSetGridConfig(this);
    }
    clickAdd(){
        $log.info("clickAdd");
        this.openDefectFindForm();
        //TODO: complete add with create/update function
    }
    openDefectFindForm(){
        $log.info('OPEN_DEFECT_POPUP');
        angular.element('#defectCodeQuery').modal('show');
        openDefectCodeFindForm(this, 'SN');
    }
    clickDelete(){
        $log.info("clickDelete");
        //TODO: complete delete with create/update function
    }
    clickCancel(){
        //simply refreshes the page, should remove temporary rows.
        this.loadData();
    }
    defectCodeFindFormGridClickOK(data){
        $log.info('queryhit: ', data);
        //TODO: take data from find form query and use create/update function
    }
    defectRelationSetGridConfig(self){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.operationCodeDefectRelationService.getDefectRelationGridColumns(this.vari[0]);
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
        gridConfig['stateStoring'] = initGridStateStoring(self, self.operationCodeDefectRelationListGridContainer, self.operationCodeDefectRelationListGenericName);
        gridConfig['onToolbarPreparing'] = (e) => {
            getToolBarConfig(e, self, self.operationCodeDefectRelationListGridContainer, self.operationCodeDefectRelationListGenericName, self.operationCodeDefectRelationListGridConfig, self.vari[0], self.qyeryButton);
        }
        return gridConfig;
    }

    loadDefectRelationList(){
        let params ={
            operationCode: this.domain.currentSelectedOperationRecord.operationCode,
            businessUnit: this.domain.currentSelectedOperationRecord.businessUnit,
        }
        this.operationCodeDefectRelationService.getOperationDefectRelationList(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message;
                angular.element("#operationCodeDefectRelationWarningModal").modal("show");
            }
            else{
                if(data.defectRelationList){
                    this.operationCodeDefectRelationListData = data.defectRelationList;
                }
                else{
                    this.operationCodeDefectRelationListData = [];
                }
            }
        })
            
        

    }
}

export default OperationCodeDefectController;