// LINT_TAG A3D03BC7A80EBE229A73FD2D20E6B998FF1F031ADFAE7FA957B0D4AFA630E0DE
'use strict';
import $log from 'hlog';
import AuditTypeToCommonRelationController from '../amAuditTypeToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class AmAuditTypeListController extends AuditTypeToCommonRelationController {
    constructor(amAuditTypeListService, dataService, $state, amaudittypetocommonrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('amAuditTypeList', dataService, amaudittypetocommonrelationdomain, amAuditTypeListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.amAuditTypeListGridContainer = 'amAuditTypeListGridContainer';
        this.dataService = dataService;
        this.scope = $scope
        this.amAuditTypeListService = amAuditTypeListService;
        this.domain = amaudittypetocommonrelationdomain;
        this.userData = this.dataService.getUser().getUserData();
        // this.domain.clearScreenFlags();
        // this.domain.isAuditTypeRelationActive = true
        this.amAuditTypeListGridConfig = this.getGridConfig();
        this.amAuditTypeListGridData = this.domain.getAuditTypeListForUI();
        this.mapSource = new DevExpress.data.DataSource({
            store: this.amAuditTypeListGridData,
            paginate: false
        });

        this.gridcanedit = false;
        var self = this

        $scope.$on('AUDIT_TYPE_CHANGED',function(event,arg){
            self.changeSelectedRow();
         });
    }

    getGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.amAuditTypeListService.getAuditTypeListGridColumns();
        gridConfig['paging'] = {
            pageSize: 10
        }
        gridConfig['height'] = 500
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
        }
        gridConfig['onInitialized'] = (e) =>{
            if(!this.isEmpty(this.domain.auditTypeGridState)){
                if(!this.isEmpty(this.domain.currentAuditTypeData)){
                    this.domain.auditTypeGridState.selectedRowKeys = this.domain.currentAuditTypeData
                }
                e.component.state(this.domain.auditTypeGridState);
            }
        }
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {   
            superOnContentReady(e);
            let dataGrid = getGridInstance(this.amAuditTypeListGridContainer);
            let filter =  dataGrid.getCombinedFilter();
            let sortOptions =  dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            if(filter){
                this.domain.currentAuditTypeData = {}
            }
            if(!this.isEmpty(this.domain.currentAuditTypeData)){
                this.changeSelectedRow();
            }else{
                e.component.selectRowsByIndexes(0);
                this.domain.currentAuditTypeData = e.component.getSelectedRowsData()[0]
                this.updateHeaderInfo(e.component.getSelectedRowsData()[0])
            }   
            this.mapSource.filter(filter ? filter: null);
            this.mapSource.sort(sortOptions ? sortOptions:null);
            this.domain.auditTypeList = this.mapSource.store()._array;
            // dataGrid.filter(filter);
            let self_ = this
            if (filter || sortOptions){
                this.mapSource.load()
                .done(function (items) {
                    $log.info('My filtered datasource', items);
                    
                    self_.domain.auditTypeList= items;
                });
            }

        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
            this.domain.setCurrentAuditTypeCodeData(e.selectedRowsData[0]);
            this.updateHeaderInfo(e.selectedRowsData[0]);
            
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.changeState();
            
        }
        gridConfig['onDisposing'] = (e) => {
            
            this.domain.auditTypeGridState = e.component.state() ;
            $log.info('onDisposing', e);
            
        }
        return gridConfig;   
    }

    changeState(){
        this.$state.go('app.amaudittypetocommonrelation.amaudittypetocommoncrit');
    }

    updateHeaderInfo(data){
        if(data){
            this.domain.currentAuditTypeRecordIndex = this.domain.auditTypeListForUI.indexOf(data);
            $("#auditType").val(data.auditTypeCode)
            $("#auditTypeDesc").val(data.typeDesc)
        }

    }

    changeSelectedRow(){
        let dataGrid = getGridInstance(this.amAuditTypeListGridContainer);
        dataGrid.selectRows(this.domain.currentAuditTypeData, false);
    }

    isEmpty(obj) {
        for(var key in obj) {
            if(obj.hasOwnProperty(key))
                return false;
        }
        return true;
    }

}

export default AmAuditTypeListController;
