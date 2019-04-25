'use strict';
// LINT_TAG EF1018ED12780729BAB24275FD936D54742AA3C91FD04691B544F2EFDDDA59DF
'use strict';
import $log from 'hlog';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';

import MdManufacturingPlanController from '../mdManufacturingPlan.controller';
class MdManufacturingPlanListController extends MdManufacturingPlanController {
    constructor(dataService, mdManufacturingPlanDomain,mdManufacturingPlanService, mdmanufacturingplanlistservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('mdManufacturingPlanList', dataService, mdManufacturingPlanDomain, mdManufacturingPlanService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.domain = mdManufacturingPlanDomain;
        this.mdManufacturingPlanListService = mdmanufacturingplanlistservice;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        let self = this;
        this.gridListContainer = this.enums.MD_MANUFACTURING_PLAN_GRID_LIST_CONTAINER;
        this.gridListGenericName = this.enums.MD_MANUFACTURING_PLAN_GRID_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);
        this.timeout = $timeout;

        this.queryArg = {
            "queryType": 'MANUFAC_PLAN',
            "accessName": '',
            "useDefault": true,
            "loadFunction": this.queryData,
            "autoLoad": false,
            "ctx": this,
            "addCol": this.domain.addCol,
            "hideQueryBuilder": true,
            "hideSavedQueries": true
            //TO DO update domail.addCol
        };

        $scope.$on('SEND_QB_PREP', function () {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });
        
        $scope.$on('MANUFACTURING_PLAN_RECORD_CHANGED', function ( ) {
            self.updateGridRow();
        });

        if (!this.vari) {
            this.initLanguage($timeout);
        }
    }

    queryData(params) {
        if (!params) {
            params = {};
        }

        params.businessUnit = this.userData.businessUnit;
        params.rStatus = this.domain.addCol.showLine.val ? 'A' : 'I';
        $log.info('queryData: ', params);
        this.domain.lastQuery = angular.copy(params);
        this.mdManufacturingPlanListService.getManufacturingPlanQueryList(params).then(data => {
            $log.info('getManufacturingPlanQueryList: ', data);
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.showWarningMessage(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.manufacturingPlanListGridData = data.manufacturingPlanList;
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = {};
            }
        });
    }

    updateGridRow(){
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e ); 
            self.domain.manufacturingPlanListGridDataResult = e.component.getVisibleRows().map(row => row.data);
            if(self.domain.manufacturingPlanListGridData.length > 0){
                var keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && angular.equals(self.domain.currentSelectedRecord, {})) {
                    e.component.selectRowsByIndexes(0);
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecordOriginalData = e.component.getSelectedRowsData()[0];
                    self.domain.currentSelectedRecord = angular.copy(self.domain.currentSelectedRecordOriginalData);
                } else {
                    self.updateGridRow();
                }
            }
        };

        gridConfig.onRowClick = ( e ) => {
            self.domain.currentSelectedRecordOriginalData = e.data;
            self.domain.currentSelectedRecord = angular.copy(self.domain.currentSelectedRecordOriginalData);
            self.domain.currentRecordIndex = self.domain.manufacturingPlanListGridDataResult.indexOf(e.data);
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };

        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'partRevision',
                caption: lang.PART_REVISION
            },
            {
                alignment: 'center',
                dataField: 'prodGroup',
                caption: lang.PRODUCT_GROUP
            },
            {
                alignment: 'center',
                dataField: 'partGroup',
                caption: lang.PART_GROUP
            },
            {
                alignment: 'center',
                dataField: 'commRefNum',
                caption: lang.COMMODITY_CODE
            },
            {
                alignment: 'center',
                dataField: 'modelNumber',
                caption: lang.END_USE_PART_MODEL_NUM
            },
            {
                alignment: 'center',
                dataField: 'planNumber',
                caption: lang.PLAN_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'planApprovalStatus',
                caption: lang.PLAN_APPROVAL_STATUS
            },
            {
                alignment: 'center',
                dataField: 'planningType',
                caption: lang.PLANNING_TYPE
            },
            {
                alignment: 'center',
                dataField: 'planningApprovalType',
                caption: lang.PLAN_APPROVAL_TYPE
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
                dataField: 'partPlanner',
                caption: lang.PLANNER
            }
        ];

        return columns;
    }
}

export default MdManufacturingPlanListController;