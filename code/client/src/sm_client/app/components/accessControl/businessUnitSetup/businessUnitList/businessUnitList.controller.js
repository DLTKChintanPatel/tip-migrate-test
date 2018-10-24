// LINT_TAG C1895A25BAD36F474867002441E16D0D9AC784DFDEA2ED27E74657AF2FABD7CA
'use strict';
import $log from 'hlog';
import BusinessUnitSetupController from '../businessUnitSetup.controller';
import GridController from '../../../grid/grid.controller';
import {
    gridGetSelectedRowKeys,
    getGridInstance,
    gridDoubleClick,
    getQueryConfig,
    getToolBarConfig,
    initGridStateStoring
} from '../../../grid/grid.controller';

import TreeListController from '../../../treeList/treeList.controller';

class BusinessUnitListController extends BusinessUnitSetupController {
    constructor(dataService, businessUnitSetupDomain, businessUnitListService, $state, $stateParams, $q, $scope, $timeout) {
        super('businessUnitList', dataService, businessUnitSetupDomain, businessUnitListService, $state, $stateParams, $q, $scope, $timeout);
        super.activate();
        this.dataService = dataService;
        this.$state = $state;
        this.businessUnitListScope = $scope;
        this.domain = businessUnitSetupDomain;
        this.businessUnitListService = businessUnitListService;
        this.buListTreeViewContainer = this.enums.BUSINESS_UNIT_LIST_GRID_CONTAINER;
        if($stateParams && $stateParams.accessType){
            this.domain.accessType = $stateParams.accessType;
        }
        this.businessUnitListTreeView = [];
        this.loadData();
        
    }

    loadData(){
        if(!this.$state.previousState.name.includes("app.accesscontrol.businessunitsetup") || !this.domain.businessUnitList || this.domain.businessUnitList.length == 0 ){
            this.domain.showBuHistory = false;
            this.businessUnitListService.getAllBusinessUnitList().then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element('#buSetupListWarningModal').modal('show');
                } else {
                    if (data.businessUnitList) {
                        this.domain.businessUnitList = data.businessUnitList
                        this.businessUnitListTreeView =  data.businessUnitList
                    } else {
                        this.domain.businessUnitList = [];
                        this.businessUnitListTreeView = [];
                    }
                }
            });
        }
        else{
            this.businessUnitListTreeView =  this.domain.businessUnitList
        }
        this.buListTreeOptions = this.getTreeListGridConfig();
    }

    getTreeListGridConfig(){
        let gridConfig = new TreeListController().getGridDefaultConfig();
        gridConfig['columns'] = this.businessUnitListService.getBusinessUnitListColumns(this.vari[0]);
        gridConfig['height'] = 550
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
        }
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        if(this.domain.showBuHistory){
            gridConfig['keyExpr'] = "businessUnitRev";
        }
        else{
            gridConfig['keyExpr'] = "businessUnit";
        }
        
        gridConfig['parentIdExpr'] = "parentId";
        gridConfig['showRowLines'] = true;    
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
            this.domain.setCurrentRecord(e.selectedRowsData[0]);
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info( 'onRowClick', e );
        }

        return gridConfig;
    }
}

export default BusinessUnitListController;
