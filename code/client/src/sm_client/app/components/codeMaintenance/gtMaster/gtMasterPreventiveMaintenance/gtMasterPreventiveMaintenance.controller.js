// LINT_TAG AF4E61933E6C3DDE2C7AE51EBDDFE105BC5A8ABAD90EAB1E64338601B674F5D7
'use strict';
import $log from 'hlog';
import GTMasterController from '../gtMaster.controller'
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';
import {openMaintenanceDetails} from '../../../gageAndTool/common/maintenanceDetails/maintenanceDetails.controller';
class GTMasterPreventiveMaintenanceController extends GTMasterController {
    constructor(gtMasterPreventiveMaintenanceService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, gtmasterservice) {
        super(gtMasterPreventiveMaintenanceService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.gtMasterPreventiveMaintenanceService = gtMasterPreventiveMaintenanceService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.gtMasterService = gtmasterservice;
        this.domain = gtmasterdomain;

        this.gridListContainer = this.enums.GT_MASTER_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.GT_MASTER_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        this.routingListGridData = []
        // if (this.domain.originalGridData) {
        //     this.routingListGridData = this.domain.originalGridData;
        // }
        if (this.domain.currentSelectedRecord) {
            let params={
                toolNum:this.domain.currentSelectedRecord.toolNum,
                businessUnit: this.userData.businessUnit
            };
            this.getgtMasterPreventiveMaintenance(params)
            .then(data=>{
                if(data.message){
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessGTMasterQuery').modal('show');
                }
                else{
                    this.domain.GTMasterPreventMaintenanceData = data.gtPreventMaintenanceList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    //this.navToListTab();
                }
            })
            this.routingListGridData = this.domain.GTMasterPreventMaintenanceData;
        }
        $scope.$on('RECORD_CHANGED', function () {
            self.updateGridRow();
        });
        $scope.$on('DELETE_DATA', function () {
            self.updateGridRow();
        });

    }
    getgtMasterPreventiveMaintenance(req){
        return this.dataService.getgtMasterPreventiveMaintenance(req).then(result=>result.data)
    }
    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (self.domain.originalGridData.length > 0) {
                if (keys.length == 0 && self.domain.currentSelectedRecord == null) {
                    e.component.selectRowsByIndexes(0);
                    self.domain.currentRecordIndex = 0;
                    self.domain.PrevcurrentSelectedRecord = (self.domain.originalGridData && self.domain.originalGridData.length > 0) ? self.domain.originalGridData[0] : {};
                } else {
                    e.component.selectRowsByIndexes(self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord));
                    self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord);
                    self.domain.PrevcurrentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord)];
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(e.selectedRowsData[0]);
            self.domain.PrevcurrentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (gridDoubleClick(e)) {
                self.navToFormViewTab();
            } else {
                this.domain.PrevcurrentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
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
                alignment: 'center',
                dataField: 'pmType',
                caption: lang.PM_TYPE
            },
            {
                alignment: 'center',
                dataField: 'pmStatus',
                caption: lang.PM_STATUS
            },
            {
                alignment: 'center',
                dataField: 'toolNumRev',
                caption: lang.SUPPLIER
            },
            {
                alignment: 'center',
                dataField: 'commRefNum',
                caption: lang.PROCEDURE_CODE
            },
            {
                alignment: 'center',
                dataField: 'maintainedIntOrExt',
                caption: lang.MAINTAINED_INTERNAL_EXTERNAL
            },
            {
                alignment: 'center',
                dataField: 'certificateNum',
                caption: lang.CERTIFICATE_NO
            },
            {
                alignment: 'center',
                dataField: 'lastPmDate',
                caption: lang.DATE_LAST_MAINTAINED
            },
            {
                alignment: 'center',
                dataField: 'pmDueDate',
                caption: lang.DATE_NEXT_PM_DUE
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
                dataField: 'pmFrequency',
                caption: lang.USES_FREQUENCY
            },
            {
                alignment: 'center',
                dataField: 'pmCalUses',
                caption: lang.USES_SINCE_LAST_PM 
            },
           
            {
                alignment: 'center',
                dataField: 'pmTotalNumUses',
                caption: lang.TOTAL_PM_USES_TO_DATE
            },
            {
                alignment: 'center',
                dataField: 'intervalType',
                caption: lang.INTERVAL_TYPE
            },
            {
                alignment: 'center',
                dataField: 'intervalsQtyToDate',
                caption: lang.CURRENT_INTERVAL
            },
            {
                alignment: 'center',
                dataField: 'pmLastIntervalCompleted',
                caption: lang.LAST_INTERVAL_COMPLETED 
            },
            {
                alignment: 'center',
                dataField: 'pmIntervalFrequency',
                caption: lang.INTERVAL_FREQUENCY 
            },
            {
                alignment: 'center',
                dataField: 'pmIntervalsDue',
                caption: lang.INTERVAL_DUE 
            }
             
        ]
        return columns;
    }

    showMaintenanceDetails(controller){
        openMaintenanceDetails(controller, controller.domain.PrevcurrentSelectedRecord);
    }

}

export default GTMasterPreventiveMaintenanceController;