// LINT_TAG CB07CA8D50D470093E151CA8271D2C9E9EFAD757D5E9AEC51A3F2E8212A3AC36
'use strict';
import $log from 'hlog';
import AuditTypeToCommonRelationController from '../amAuditTypeToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../../grid/grid.controller';

class AmAuditTypeListController extends AuditTypeToCommonRelationController {
    constructor(amAuditTypeListService, dataService, $state, amaudittypetocommonrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('amAuditTypeList', dataService, amaudittypetocommonrelationdomain, amAuditTypeListService, $state, $stateParams, $q, $scope, $timeout);
        this.amAuditTypeListGridContainer = 'amAuditTypeListGridContainer';
        this.dataService = dataService;
        this.scope = $scope
        this.amAuditTypeListService = amAuditTypeListService;
        this.domain = amaudittypetocommonrelationdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.amAuditTypeListGridConfig = this.getGridConfig();
        this.amAuditTypeListGridData = this.domain.getAuditTypeListForUI();
        this.mapSource = new DevExpress.data.DataSource({
            store: this.amAuditTypeListGridData,
            paginate: false
        });

        this.gridcanedit = false;
        var self = this

        $scope.$on('AUDIT_TYPE_RECORD_CHANGED',function(event,arg){
            self.changeSelectedRow();
         });
    }

    getGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.amAuditTypeListService.getAuditTypeListGridColumns(this.vari[0]);
        gridConfig['paging'] = {
            pageSize: 10
        }
        gridConfig['height'] = 500
        gridConfig.keyExpr = [ 'amTypePk', 'businessUnit' ];
        gridConfig.focusedRowEnabled = true;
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
                this.domain.currentAuditTypeData = e.component.getSelectedRowsData()[0];
                dataGrid.option("focusedRowIndex", this.domain.currentRecordIndex );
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
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.changeState();
            }
        };
        gridConfig['onDisposing'] = (e) => {
            
            this.domain.auditTypeGridState = e.component.state() ;
            $log.info('onDisposing', e);
            
        }
        return gridConfig;   
    }

    changeState(){
        this.$state.go('app.amaudittypetocommonrelation.amaudittypetocommoncrit');
    }

    changeSelectedRow(){
        let dataGrid = getGridInstance(this.amAuditTypeListGridContainer);
        dataGrid.selectRows(this.domain.currentAuditTypeData, false);
        dataGrid.option("focusedRowIndex", this.domain.currentRecordIndex );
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
