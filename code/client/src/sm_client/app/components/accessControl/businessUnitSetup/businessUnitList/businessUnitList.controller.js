// LINT_TAG 484C13C29A263420170C86F962BE9B53A69BE6583C6560F3ED44A1848BB500B9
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
        this.businessUnitListScope = $scope;
        this.domain = businessUnitSetupDomain;
        this.businessUnitListService = businessUnitListService;
        this.buListTreeViewContainer = this.enums.BUSINESS_UNIT_LIST_GRID_CONTAINER;
        // this.businessUnitListTreeView = this.enums.BUSINESS_UNIT_LIST_GENERIC_NAME;
        this.businessUnitListTreeView = [];
        this.loadData();
        
    }

    loadData(){
        if(!this.domain.businessUnitList || this.domain.businessUnitList.length == 0 ){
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
        gridConfig['keyExpr'] = "businessUnit";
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
