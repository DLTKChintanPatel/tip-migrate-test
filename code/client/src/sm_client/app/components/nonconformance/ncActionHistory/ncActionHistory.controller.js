'use strict';
import $log from 'hlog';
import NonconformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

class NcActionHistoryController extends NonconformanceController {
    constructor(ncActionHistoryService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $location, $timeout) {
        super('ncActionHistory', dataService, nonconformancedomain, ncActionHistoryService, $state, $stateParams, $q, $scope, $timeout, $location);
        super.activate();
        this.stateName = $state.current.name;
        this.domain = nonconformancedomain;
        this.ncActionHistoryService = ncActionHistoryService;
        this.warningMessage = "";
        
        this.ncActionHistoryGridContainer = this.enums.NONCONFORMANCE_ACTION_HISTORY_GRID_CONTAINER;
        this.ncActionHistoryGenericName = this.enums.NONCONFORMANCE_ACTION_HISTORY_GENERIC_NAME;
        this.ncActionHistoryData = [];
        
        this.count = 0;
        this.currentActionHistoryComments;
        
        let self = this;
        this.screenIsViewOnly = true;
        if (this.userData.suppliers && this.userData.suppliers.length > 0) {
            $state.go(this.$state.previousState.name);
        }else{
        //if((this.userData.menuAccessMap.NCfrmNcProcess65 && this.userData.menuAccessMap.NCfrmNcProcess65!='N')){
            if(this.vari){
                this.ncActionHistoryGridConfig = this.getActionHistoryGridConfig(this);
            }else{
                $scope.$on('LANGUAGE_READY', function (event, arg) {
                    self.vari = self.dataService.returnLanguage();
                    self.ncActionHistoryGridConfig = self.getActionHistoryGridConfig(self);
                });
            }
            this.loadData();
            $scope.$on('NC_RECORD_CHANGED', function(event,arg){
                self.$state.go(self.stateName, {}, {reload: self.stateName});
                // self.activate();
            });
        }
    }

    loadData(){
        this.screenIsViewOnly = true;
        if(this.domain.selectedListRow){
            let params ={
                ncsn : this.domain.selectedListRow.ncsn,
                businessUnit : this.userData.businessUnit
            }
            this.ncActionHistoryService.getActionHistoryList(params).then(data =>{
                if(data.message){
                    this.warningMessage = data.message;
                    angular.element("#ncActionHistoryWarningModal").modal("show");
                }
                else{
                    if(data.ncActionHistoryList){
                        this.ncActionHistoryData = data.ncActionHistoryList;
                    }
                    else{
                        this.ncActionHistoryData = [];
                    }
                }
            })
        }
    }
    
    getActionHistoryGridConfig(self){
        this.screenIsViewOnly = true;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.ncActionHistoryService.getActionHistoryGridColumns(this.vari[0], self);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
        }
        gridConfig['paging'] = {
            enabled: false
        }
        gridConfig['scrolling'] = {
            mode: "virtual"
        }
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
            let dataGrid = getGridInstance(this.ncActionHistoryGridContainer);
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            let params = {
                mtsn : e.data.agingMtsn,
                businessUnit : this.userData.businessUnit
            }
            this.getActionHistoryComments(params);
        }

        gridConfig['stateStoring'] = initGridStateStoring(self, self.ncActionHistoryGridContainer, self.ncActionHistoryGenericName);
        gridConfig['onToolbarPreparing'] = (e) => {
            getToolBarConfig(e, self, self.ncActionHistoryGridContainer, self.ncActionHistoryGenericName, self.ncActionHistoryGridConfig, self.vari[0], self.qyeryButton);
        }
        return gridConfig;
    }

    getActionHistoryComments(params){
        
        this.currentActionHistoryComments = '';
        this.ncActionHistoryService.getComments(params)
           .then(data => {
               $log.info('Received: ', data);
               if (data.message) {
                   this.$state.go('error', { data: data.message });                    
               }
               this.currentActionHistoryComments = data.text;
               $log.info('RESULTS: ', this.currentActionHistoryComments);
           });
    }
}

export default NcActionHistoryController;