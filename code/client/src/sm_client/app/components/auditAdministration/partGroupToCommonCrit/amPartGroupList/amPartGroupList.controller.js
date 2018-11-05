// LINT_TAG BCD694A1011A51A49ACB9115CA70FB093A913969D6EC1D313B7F9A553E9E4B16
'use strict';
import $log from 'hlog';
import AuditAdministrationController from '../../auditAdministration.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../../grid/grid.controller';

class AmPartGroupListController extends AuditAdministrationController {
    constructor(amPartGroupListService, dataService, $state, auditadministrationdomain, $stateParams, $q, $scope) {
        super('amPartGroupList', dataService, auditadministrationdomain, $state, $stateParams, $q, $scope);
        // super.activate();
        this.amPartGroupListGridContainer = 'amPartGroupListGridContainer';
        this.dataService = dataService;
        this.scope = $scope
        this.amPartGroupListService = amPartGroupListService;
        this.auditadministrationdomain = auditadministrationdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.auditadministrationdomain.clearScreenFlags();
        this.auditadministrationdomain.isPartGroupRelationActive = true
        this.amPartGroupListGridConfig = this.getGridConfig();
        this.amPartGroupListGridData = this.auditadministrationdomain.getPartGroupListForUI();
        this.mapSource = new DevExpress.data.DataSource({
            store: this.amPartGroupListGridData,
            paginate: false
        });

        this.gridcanedit = false;
        var self = this

        $scope.$on('PART_GROUP_CHANGED',function(event,arg){
            self.changeSelectedRow();
         });
    }

    getGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.amPartGroupListService.getPartGroupListGridColumns();
        gridConfig['paging'] = {
            pageSize: 10
        }
        gridConfig['height'] = 500
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
        }
        gridConfig['onInitialized'] = (e) =>{
            if(!this.isEmpty(this.auditadministrationdomain.partGroupGridState)){
                if(!this.isEmpty(this.auditadministrationdomain.currentPartGroupData)){
                    this.auditadministrationdomain.partGroupGridState.selectedRowKeys = this.auditadministrationdomain.currentPartGroupData
                }
                e.component.state(this.auditadministrationdomain.partGroupGridState);
            }
        }
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {   
            superOnContentReady(e);
            let dataGrid = getGridInstance(this.amPartGroupListGridContainer);
            let filter =  dataGrid.getCombinedFilter();
            let sortOptions =  dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            if(filter){
                this.auditadministrationdomain.currentPartGroupData = {}
            }
            if(!this.isEmpty(this.auditadministrationdomain.currentPartGroupData)){
                this.changeSelectedRow();
            }else{
                e.component.selectRowsByIndexes(0);
                this.auditadministrationdomain.currentPartGroupData = e.component.getSelectedRowsData()[0]
                this.updateHeaderInfo(e.component.getSelectedRowsData()[0])
            }   
            this.mapSource.filter(filter ? filter: null);
            this.mapSource.sort(sortOptions ? sortOptions:null);
            this.auditadministrationdomain.partGroupList = this.mapSource.store()._array;
            // dataGrid.filter(filter);
            let self_ = this
            if (filter || sortOptions){
                this.mapSource.load()
                .done(function (items) {
                    $log.info('My filtered datasource', items);
                    
                    self_.auditadministrationdomain.partGroupList= items;
                });
            }

        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
            this.auditadministrationdomain.setCurrentPartGroupData(e.selectedRowsData[0]);
            this.updateHeaderInfo(e.selectedRowsData[0]);
            
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.changeState();
            
        }
        gridConfig['onDisposing'] = (e) => {
            
            this.auditadministrationdomain.partGroupGridState = e.component.state() ;
            $log.info('onDisposing', e);
            
        }
        return gridConfig;   
    }

    changeState(){
        this.$state.go('app.auditadministration.ampartgrouptocommoncrit');
    }

    updateHeaderInfo(data){
        if(data){
            this.auditadministrationdomain.currentPartGroupRecordIndex = this.auditadministrationdomain.partGroupListForUI.indexOf(data);
            $("#partGroup").val(data.partGroup)
            $("#partGroupDesc").val(data.partGroupDesc)
        }

    }

    changeSelectedRow(){
        let dataGrid = getGridInstance(this.amPartGroupListGridContainer);
        dataGrid.selectRows(this.auditadministrationdomain.currentPartGroupData, false);
    }

    isEmpty(obj) {
        for(var key in obj) {
            if(obj.hasOwnProperty(key))
                return false;
        }
        return true;
    }

}

export default AmPartGroupListController;
