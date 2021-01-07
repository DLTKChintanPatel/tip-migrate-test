// LINT_TAG CC31B1F1F4364F9A263216A305B259383F6E3785D4C089CAE53573DDA0D1BD64
'use strict';
import $log from 'hlog';
import GTMasterController from '../gtMaster.controller';
import GridController from './../../../grid/grid.controller';
import { initGridStateStoring, getToolBarConfig } from './../../../grid/grid.controller';

class GTMasterToolUsageController extends GTMasterController {
    constructor(gtMasterToolUsageService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gtmasterservice) {
        super(gtMasterToolUsageService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gtmasterservice);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.gtMasterToolUsageService = gtMasterToolUsageService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = gtmasterdomain;

        this.gridToolUsageListContainer = this.enums.GT_TOOL_USAGE_LIST_GRID_CONTAINER;
        this.gridToolUsageListGenericName = this.enums.GT_TOOL_USAGE_LIST_GENERIC_NAME;

        let self = this;

        self.routingListGridData = [];

        if (self.domain.currentSelectedRecord && self.domain.currentSelectedRecord.toolNum) {
            self.getMasterToolUsageData();
        }
        self.gridToolUsageListConfig = self.getToolUsageListGridConfigs();
        $scope.$on('RECORD_CHANGED', function () {
            self.getMasterToolUsageData();
        });
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.getMasterToolUsageData();
        } );
    }

    getgtMasterToolUsage(req) {
        return this.dataService.getgtMasterToolUsage(req).then(result=>result.data);
    }

    getMasterToolUsageData() {
        let params = {
            "toolNum":      this.domain.currentSelectedRecord.toolNum,
            "businessUnit": this.userData.businessUnit
        };
        this.getgtMasterToolUsage(params)
            .then(data=>{
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessGTMasterQuery').modal('show');
                } else {
                    this.domain.GTMasterToolUserData = data.gtMasterUsageList;
                    this.routingListGridData = this.domain.GTMasterToolUserData;
                }
            });
    }

    getToolUsageListGridConfigs() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getToolUsageListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e, true );
            var keys = e.component.getSelectedRowKeys();
            if (self.routingListGridData.length > 0) {
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes(0);
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridToolUsageListContainer, self.gridToolUsageListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridToolUsageListContainer, self.gridToolUsageListGenericName, self.gridToolUsageListConfig, self.vari[0]);
        };
        return gridConfig;
    }

    getToolUsageListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'module',
                "caption":   lang.MODULE
            },
            {
                "alignment": 'center',
                "dataField": 'moduleSn',
                "caption":   lang.SEQUENCE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'receiverNum',
                "caption":   lang.RECEIVED_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'dateUsed',
                "dataType":  'date',
                "caption":   lang.DATE_TOOL_USED
            },
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang.TOOL_USED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang.CRITERIA_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'operation',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'factoryCode',
                "caption":   lang.FACTORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'locateCode',
                "caption":   lang.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER
            }, {
                "alignment": 'center',
                "dataField": 'deptNumber',
                "caption":   lang.DEPARTMENT_NUMBER
            }, {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   lang.CONTRACT
            }, {
                "alignment": 'center',
                "dataField": 'programCode',
                "caption":   lang.PROGRAM_CODE
            }, {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            }, {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_STEP_ORDER
            }, {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang.PROJECT
            }
        ];
        return columns;
    }
}

export default GTMasterToolUsageController;
