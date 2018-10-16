// LINT_TAG D8D001A2D134B749B599964B44B5B5908B2052634631F9A845FA373AF86D5084
'use strict';
import $log from 'hlog';
import AuditAdministrationController from '../../auditAdministration.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../../grid/grid.controller';

class AmProcessCodeListController extends AuditAdministrationController {
    constructor(amProcessCodeListService, dataService, $state, auditadministrationdomain, $stateParams, $q, $scope) {
        super('amProcessCodeList', dataService, auditadministrationdomain, $state, $stateParams, $q, $scope);
        // super.activate();
        this.amProcessCodeListGridContainer = 'amProcessCodeListGridContainer';
        this.dataService = dataService;
        this.amProcessCodeListService = amProcessCodeListService;
        this.auditadministrationdomain = auditadministrationdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.amProcessCodeListGridConfig = this.getGridConfig();
        this.amProcessListGridData = this.auditadministrationdomain.getProcessListForUI();

        this.mapSource = new DevExpress.data.DataSource({
            store: this.amProcessListGridData,
            paginate: false
        });  
        this.gridcanedit = false;
        var self = this

        $scope.$on('PROCESS_CHANGED',function(event,arg){
            self.changeSelectedRow();
         });
    }

    getGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.amProcessCodeListService.getProcessListGridColumns();
        gridConfig['paging'] = {
            pageSize: 10
        }
        gridConfig['height'] = 500
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
        }
        gridConfig['onInitialized'] = (e) =>{
            if(!this.isEmpty(this.auditadministrationdomain.processGridState)){
                if(!this.isEmpty(this.auditadministrationdomain.currentProcessCodeData)){
                    this.auditadministrationdomain.processGridState.selectedRowKeys = this.auditadministrationdomain.currentProcessCodeData
                }
                e.component.state(this.auditadministrationdomain.processGridState);
            }
        }
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {   
            $log.info('onContentReady', e);
            superOnContentReady(e); 
            let dataGrid = getGridInstance(this.amProcessCodeListGridContainer);
            let filter =  dataGrid.getCombinedFilter();
            let sortOptions =  dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            if(filter){
                this.auditadministrationdomain.currentProcessCodeData = {}
            }
            if(!this.isEmpty(this.auditadministrationdomain.currentProcessCodeData)){
                this.changeSelectedRow();
            }else{
                e.component.selectRowsByIndexes(0);
                this.auditadministrationdomain.currentProcessCodeData = e.component.getSelectedRowsData()[0]
                this.updateHeaderInfo(e.component.getSelectedRowsData()[0])
            }   
            this.mapSource.filter(filter ? filter: null);
            this.mapSource.sort(sortOptions ? sortOptions:null);
            this.auditadministrationdomain.processList = this.mapSource.store()._array;
            // dataGrid.filter(filter);
            let self_ = this
            if (filter || sortOptions){
                this.mapSource.load()
                .done(function (items) {
                    $log.info('My filtered datasource', items);
                    
                    self_.auditadministrationdomain.processList= items;
                });
            }

        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
            this.auditadministrationdomain.setCurrentProcessCodeData(e.selectedRowsData[0]);
            this.updateHeaderInfo(e.selectedRowsData[0]);
            
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.changeState();
            
        }
        gridConfig['onDisposing'] = (e) => {
            
            this.auditadministrationdomain.processGridState = e.component.state() ;
            $log.info('onDisposing', e);
            
        }
        return gridConfig;   
    }

    changeState(){
        this.$state.go('app.auditadministration.amprocesstocommoncrit');
    }

    updateHeaderInfo(data){
        if(data){
            this.auditadministrationdomain.currentProcessRecordIndex = this.auditadministrationdomain.processListForUI.indexOf(data);
            $("#processCode").val(data.processCode)
            $("#procCodeDesc").val(data.processDesc)
        }

    }

    changeSelectedRow(){
        let dataGrid = getGridInstance(this.amProcessCodeListGridContainer);
        dataGrid.selectRows(this.auditadministrationdomain.currentProcessCodeData, false);
    }

    isEmpty(obj) {
        for(var key in obj) {
            if(obj.hasOwnProperty(key))
                return false;
        }
        return true;
    }

}

export default AmProcessCodeListController;
