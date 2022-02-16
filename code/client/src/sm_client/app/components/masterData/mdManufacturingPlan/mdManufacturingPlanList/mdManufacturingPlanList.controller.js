'use strict';
// LINT_TAG AB9B3C5BD6E7AAD2D8F31180C7400DE2A289F07CF6ABE5B7E79509BCD659DACF
'use strict';
import $log from 'hlog';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';

import MdManufacturingPlanController from '../mdManufacturingPlan.controller';
class MdManufacturingPlanListController extends MdManufacturingPlanController {
    constructor(dataService, mdManufacturingPlanDomain, mdManufacturingPlanService, mdmanufacturingplanlistservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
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
        if (!this.$state.previousState.name.includes('mdmanufacturingplan')) {
            this.domain.displayDetail = false;
        }
        this.timeout = $timeout;

        if ($stateParams.data) {
            this.qeueryFromDashboard();
        }

        if (!this.domain.addCol) {
            this.domain.addCol = {};
        }

        this.domain.addCol.radio = {
            "model":  "latestWip",
            "radio1": { "val": "latestWip", "display": "LATEST_WIP_APPROVAL_REVISIONS", "check": true },
            "radio2": { "val": "latestAppr", "display": "LATEST_APPROVAL_REVISIONS", "check": false },
            "radio3": { "val": "all", "display": "ALL_PLANS_AND_REVISIONS", "check": false }
        };

        this.queryArg = {
            "queryType":           'MANUFAC_PLAN',
            "accessName":          '',
            "useDefault":          true,
            "loadFunction":        this.queryData,
            "autoLoad":            false,
            "ctx":                 this,
            "addCol":              this.domain.addCol,
            "hideQueryBuilder":    true,
            "hideSavedQueries":    true,
            "barCodeHandleMethod": this.barCodeHandleMethod,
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

    barCodeHandleMethod() {
        let barCodeString = this.valsrc['criteria-1'];
        if (barCodeString && barCodeString.startsWith('PN:')) {
            let keyValuePair = this.parseValueFromBarcodeString(barCodeString);
            if (this.colsrc.quickFields.find(item => item.id == this.colsrc['column-1']).name == 'Part Number') {
                if (keyValuePair['PN']) {
                    this.valsrc['criteria-1'] = keyValuePair['PN'];
                }
            }
        }
    }

    qeueryFromDashboard() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.mdManufacturingPlanListService.getManufacturingPlanForDashboard(params).then(res => {
            if (res.message) {
                this.showWarningMessage(res.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.manufacturingPlanListGridData = res.manufacturingPlanList;
                this.domain.currentRecordIndex = 0;
            }
        });
    }

    queryData(params, qsource) {
        if (!params) {
            params = {};
        }
        if (qsource == 'QF') {
            this.domain.qfQuery = angular.copy(params);
        }

        params.businessUnit = this.userData.businessUnit;
        params.rStatus = this.domain.addCol.showLine.val ? 'A' : 'I';
        $log.info('queryData: ', params);
        this.domain.lastQuery = angular.copy(params);
        this.mdManufacturingPlanListService.getManufacturingPlanQueryList(params).then(data => {
            $log.info('getManufacturingPlanQueryList: ', data);
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType, this.messageDialogBoxService)) {
                let warningMessage = this.getVariMessage(data.message);
                this.showWarningMessage(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let tempData = data.manufacturingPlanList.map(item => {
                    item.priorPlanOnHoldValue = item.priorPlanOnHold === 'T' ? true : false;
                    return item;
                });
                this.domain.manufacturingPlanListGridData = tempData;
                this.domain.currentRecordIndex = 0;
                if (tempData.length > 0) {
                    this.domain.currentSelectedRecord = angular.copy(tempData[0]);
                    this.updateGridRow();
                    this.domain.hideReactiveBtn = tempData[0].rStatus && tempData[0].rStatus == 'A';
                } else {
                    this.domain.hideReactiveBtn = true;
                    this.domain.currentSelectedRecord = {};
                }
            }
        });
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        //When user reload the page then vari is null that's why we are passing empty object to prevent exception
        gridConfig.columns = this.getListGridColumns(this.vari ? this.vari[0] : {});
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            self.domain.manufacturingPlanListGridDataResult = e.component.getVisibleRows().map(row => row.data);
            if (self.domain.manufacturingPlanListGridData.length > 0) {
                var keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && angular.equals(self.domain.currentSelectedRecord, {})) {
                    e.component.selectRowsByIndexes(0);
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecordOriginalData = e.component.getSelectedRowsData()[0];
                    self.domain.currentSelectedRecord = angular.copy(self.domain.currentSelectedRecordOriginalData);
                    self.domain.isScreenReadOnly = self.domain.isScreenReadOnly
                    || self.domain.currentSelectedRecord.rStatus == 'I' || self.planAccessType != 'E';
                    this.getManufacturingPlanRouteCodeData();
                } else {
                    self.domain.currentSelectedRecord = angular.copy(self.domain.currentSelectedRecordOriginalData);
                    self.setRecord();
                    self.updateGridRow();
                }
            }
        };

        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    //this.clearDomainFlags();
                    this.$state.go('app.masterdata.mdmanufacturingplan.mdmanufacturingplanformview');
                } else {
                    self.domain.currentSelectedRecordOriginalData = e.data;
                    self.domain.currentSelectedRecord = angular.copy(self.domain.currentSelectedRecordOriginalData);
                    self.domain.currentRecordIndex = self.domain.manufacturingPlanListGridDataResult.indexOf(e.data);
                    this.getManufacturingPlanRouteCodeData();
                }
            }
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
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'prodGroup',
                "caption":   lang.PRODUCT_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'partGroup',
                "caption":   lang.PART_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'commRefNum',
                "caption":   lang.COMMODITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'modelNumber',
                "caption":   lang.END_USE_PART_MODEL_NUM
            },
            {
                "alignment": 'center',
                "dataField": 'planNumber',
                "caption":   lang.PLAN_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'planRevision',
                "caption":   lang.PLAN_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'planApprovalStatus',
                "caption":   lang.PLAN_APPROVAL_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'planningType',
                "caption":   lang.PLANNING_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'planningApprovalType',
                "caption":   lang.PLAN_APPROVAL_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'alternate',
                "caption":   lang.ALTERNATE
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'partPlanner',
                "caption":   lang.PLANNER
            },
            {
                "alignment": 'center',
                "dataField": 'mrpRouteRev',
                "caption":   lang.MRP_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'routeNumber',
                "caption":   lang.ROUTING_NUMBER
            }
        ];

        return columns;
    }
}

export default MdManufacturingPlanListController;
