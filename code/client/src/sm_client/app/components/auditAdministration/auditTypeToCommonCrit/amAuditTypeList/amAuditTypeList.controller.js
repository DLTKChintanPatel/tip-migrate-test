// LINT_TAG 890E04BCD3CC63B45D8860C5ADD50B5C5A0EA26406115CCB9A6EC77FBE59CACE
'use strict';
import $log from 'hlog';
import AuditAdministrationController from '../../auditAdministration.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../../grid/grid.controller';

class AmAuditTypeListController extends AuditAdministrationController {
    constructor(amAuditTypeListService, dataService, $state, auditadministrationdomain, $stateParams, $q, $scope) {
        super('amAuditTypeList', dataService, auditadministrationdomain, $state, $stateParams, $q, $scope);
        // super.activate();
        this.amAuditTypeListGridContainer = 'amAuditTypeListGridContainer';
        this.dataService = dataService;
        this.scope = $scope
        this.amAuditTypeListService = amAuditTypeListService;
        this.auditadministrationdomain = auditadministrationdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.auditadministrationdomain.clearScreenFlags();
        this.auditadministrationdomain.isAuditTypeRelationActive = true
        this.amAuditTypeListGridData = []
        this.scope.$broadcast('STATE_LOADED', this);
        if(this.auditadministrationdomain.auditTypeListForUI && this.auditadministrationdomain.auditTypeListForUI.length > 0 ){
            this.amAuditTypeListGridData = this.auditadministrationdomain.auditTypeListForUI
            this.mapSource = new DevExpress.data.DataSource({
                store: this.amAuditTypeListGridData,
                paginate: false
            });  
            this.amAuditTypeListGridConfig = this.getGridConfig();
            
        }
        else{
            this.loadAuditTypeList()
        }


        this.gridcanedit = false;
        var self = this

        $scope.$on('AUDIT_TYPE_CHANGED',function(event,arg){
            self.changeSelectedRow();
         });
    }

    loadAuditTypeList(){
         this.amAuditTypeListService.getViewableAuditTypeList().then(data =>{
             if(data.message){

             }
             else{
                 this.amAuditTypeListGridData = data.amTypes
                 this.auditadministrationdomain.auditTypeListForUI = data.amTypes
                 this.mapSource = new DevExpress.data.DataSource({
                    store: this.amAuditTypeListGridData,
                    paginate: false
                });  
                this.amAuditTypeListGridConfig = this.getGridConfig();
                
             }
         })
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
            if(!this.isEmpty(this.auditadministrationdomain.auditTypeGridState)){
                if(!this.isEmpty(this.auditadministrationdomain.currentAuditTypeData)){
                    this.auditadministrationdomain.auditTypeGridState.selectedRowKeys = this.auditadministrationdomain.currentAuditTypeData
                }
                e.component.state(this.auditadministrationdomain.auditTypeGridState);
            }
        }
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {   
            superOnContentReady(e);
            let dataGrid = getGridInstance(this.amAuditTypeListGridContainer);
            let filter =  dataGrid.getCombinedFilter();
            let sortOptions =  dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            if(filter){
                this.auditadministrationdomain.currentAuditTypeData = {}
            }
            if(!this.isEmpty(this.auditadministrationdomain.currentAuditTypeData)){
                this.changeSelectedRow();
            }else{
                e.component.selectRowsByIndexes(0);
                this.auditadministrationdomain.currentAuditTypeData = e.component.getSelectedRowsData()[0]
                this.updateHeaderInfo(e.component.getSelectedRowsData()[0])
            }   
            this.mapSource.filter(filter ? filter: null);
            this.mapSource.sort(sortOptions ? sortOptions:null);
            this.auditadministrationdomain.auditTypeList = this.mapSource.store()._array;
            // dataGrid.filter(filter);
            let self_ = this
            if (filter || sortOptions){
                this.mapSource.load()
                .done(function (items) {
                    $log.info('My filtered datasource', items);
                    
                    self_.auditadministrationdomain.auditTypeList= items;
                });
            }

        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
            this.auditadministrationdomain.setCurrentAuditTypeCodeData(e.selectedRowsData[0]);
            this.updateHeaderInfo(e.selectedRowsData[0]);
            
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.changeState();
            
        }
        gridConfig['onDisposing'] = (e) => {
            
            this.auditadministrationdomain.auditTypeGridState = e.component.state() ;
            $log.info('onDisposing', e);
            
        }
        return gridConfig;   
    }

    changeState(){
        this.$state.go('app.auditadministration.amaudittypetocommoncrit');
    }

    updateHeaderInfo(data){
        if(data){
            this.auditadministrationdomain.currentAuditTypeRecordIndex = this.auditadministrationdomain.auditTypeListForUI.indexOf(data);
            $("#auditType").val(data.auditTypeCode)
            $("#auditTypeDesc").val(data.typeDesc)
        }

    }

    changeSelectedRow(){
        let dataGrid = getGridInstance(this.amAuditTypeListGridContainer);
        dataGrid.selectRows(this.auditadministrationdomain.currentAuditTypeData, false);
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
