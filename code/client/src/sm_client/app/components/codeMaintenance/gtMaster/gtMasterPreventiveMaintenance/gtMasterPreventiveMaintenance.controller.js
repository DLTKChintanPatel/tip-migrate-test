// LINT_TAG 8E3E8904D404D4E944B12F243D30908E3E3BB28CA86F7676C84416C4D7A476D9
'use strict';
import $log from 'hlog';
import GTMasterController from '../gtMaster.controller'
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';

class GTMasterPreventiveMaintenanceController extends GTMasterController {
    constructor(gtMasterPreventiveMaintenanceService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout,$compile, gtmasterservice) {
        super(gtMasterPreventiveMaintenanceService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gtmasterservice)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.gtMasterPreventiveMaintenanceService = gtMasterPreventiveMaintenanceService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.gtMasterService = gtmasterservice;
        this.domain = gtmasterdomain;

        this.preventiveMaintenanceGridContainer = this.enums.GT_PREVENTIVE_MAINTENANCE_GRID_CONTAINER;
        this.preventiveMaintenanceGridGenericName = this.enums.GT_PREVENTIVE_MAINTENANCE_GENERIC_NAME;
        this.gridPreventiveMaintenanceConfig = this.getPreventiveMaintenanceGridConfigs(this);

        let self = this;

        self.preventiveMaintenanceListGridData = []
        // if (this.preventiveMaintenanceListGridData) {
        //     this.preventiveMaintenanceListGridData = this.preventiveMaintenanceListGridData;
        // }
        if (self.currentSelectedRecord) {
            self.getMasterPreventiveMaintenance();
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
        let dataGrid = getGridInstance(this.preventiveMaintenanceGridContainer);
        dataGrid.selectRows(this.currentSelectedRecord, false);
    }

    getMasterPreventiveMaintenance(){
        let params={
            toolNum:this.currentSelectedRecord.toolNum,
            businessUnit: this.userData.businessUnit
        };
        this.getgtMasterPreventiveMaintenance(params)
        .then(data=>{
            if(data.message){
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element('#warningMessGTMasterQuery').modal('show');
            }
            else{
                this.domain.gtMasterPreventMaintenanceData = data.gtPreventMaintenanceList;
                this.currentRecordIndex = null;
                this.currentSelectedRecord = null;
                this.preventiveMaintenanceListGridData = this.domain.gtMasterPreventMaintenanceData;
            }
        })
    }

    getPreventiveMaintenanceGridConfigs(self) {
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
            if (self.preventiveMaintenanceListGridData.length > 0) {
                if (keys.length == 0 && self.currentSelectedRecord == null) {
                    e.component.selectRowsByIndexes(0);
                    self.currentRecordIndex = 0;
                    self.currentSelectedRecord = (self.preventiveMaintenanceListGridData && self.preventiveMaintenanceListGridData.length > 0) ? self.preventiveMaintenanceListGridData[0] : {};
                } else {
                    e.component.selectRowsByIndexes(self.preventiveMaintenanceListGridData.indexOf(self.currentSelectedRecord));
                    self.currentRecordIndex = self.preventiveMaintenanceListGridData.indexOf(self.currentSelectedRecord);
                    self.currentSelectedRecord = self.preventiveMaintenanceListGridData[self.preventiveMaintenanceListGridData.indexOf(self.currentSelectedRecord)];
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.currentRecordIndex = self.preventiveMaintenanceListGridData.indexOf(e.selectedRowsData[0]);
            self.currentSelectedRecord = self.preventiveMaintenanceListGridData[self.preventiveMaintenanceListGridData.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (gridDoubleClick(e)) {
                self.navToFormViewTab();
            } else {
                this.currentSelectedRecord = e.data;
                this.currentRecordIndex = this.preventiveMaintenanceListGridData.indexOf(e.data);
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.preventiveMaintenanceGridContainer, self.preventiveMaintenanceGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.preventiveMaintenanceGridContainer, self.preventiveMaintenanceGridGenericName, self.gridConfigList, self.vari[0]);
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

}

export default GTMasterPreventiveMaintenanceController;