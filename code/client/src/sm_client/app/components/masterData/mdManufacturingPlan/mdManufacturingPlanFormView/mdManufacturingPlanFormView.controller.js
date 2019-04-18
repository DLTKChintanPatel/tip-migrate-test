'use strict';

import MdManufacturingPlanController from '../mdManufacturingPlan.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../../grid/grid.controller';

class MdManufacturingPlanFormViewController extends MdManufacturingPlanController {
    constructor(dataService, mdManufacturingPlanDomain, mdManufacturingPlanFormViewService, $state, $stateParams, $q, $scope, $timeout) {
        super('mdManufacturingPlanFormView', dataService, mdManufacturingPlanDomain, mdManufacturingPlanFormViewService, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.dataService = dataService;
        this.domain = mdManufacturingPlanDomain;
        this.service = mdManufacturingPlanFormViewService;
        $scope.name = 'mdManufacturingPlanFromView';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        this.manufacturingPlanListGridData = [];
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        this.loadData();
    }

    loadData() {
        if(this.domain.manufacturingPlanList) {
            this.manufacturingPlanListGridData = this.domain.manufacturingPlanList;  
        }
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.selectedManufacturingPlan, false);
    }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.height = 200;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onContentReady = (e) => {
            //As we don't need to select any row initially
        };
        return gridConfig;
    }

    getListGridColumns(lang){
        let columns = [
           {            
               alignment: 'center',
               dataField: 'changeEvent',
               caption: lang.CHANGE_EVENT
           },
           {
               alignment: 'center',
               dataField: 'whoModified',
               caption: lang.REVISED_BY
           },
           {
               alignment: 'center',
               dataField: 'dateModified',
               caption: lang.DATE_REVISED
           },
           {
               alignment: 'center',
               dataField: 'businessUnit',
               caption: lang.BUSINESS_UNIT
           },
           {
               alignment: 'center',
               dataField: 'approvalStatus',
               caption: lang.APPROVAL_STATUS
           }
       ];
       return columns;
   }
}

export default MdManufacturingPlanFormViewController;