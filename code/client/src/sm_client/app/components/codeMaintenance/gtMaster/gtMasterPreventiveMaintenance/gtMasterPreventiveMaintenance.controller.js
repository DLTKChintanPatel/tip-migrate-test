// LINT_TAG 6938F2745A97E6EE2FB258DCE2FFFB4C1E16480BE0CB320F0AD9BDD0D55306B4
'use strict';
import $log from 'hlog';
import GTMasterController from '../gtMaster.controller'
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';
import {openMaintenanceDetails} from '../../../gageAndTool/common/maintenanceDetails/maintenanceDetails.controller';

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

    // savePreventiveMaintenance(){
    //     let data = [];
    //     let param = {
    //         "gtMasterPk": 0,
    //         "subToolNum": this.currentTestStationSelectedRecord.subToolNum ? this.currentTestStationSelectedRecord.subToolNum.toUpperCase() : null,
    //         "businessUnit": this.currentTestStationSelectedRecord.businessUnit,
    //         "isNew": this.currentTestStationSelectedRecord.isNew ? this.currentTestStationSelectedRecord.isNew : false
    //     };
    //     data.push(param);
    //     if (!this.multiSelectProgramFindForm) {
    //         this.saveUpdatePreventiveMaintenance(data);
    //     }
    // }
    
    // saveUpdatePreventiveMaintenance(data) {
    //     let params = {
    //         "gtTstStationRequestList": [],
    //         "toolNum": this.domain.currentSelectedRecord.toolNum
    //     };

    //     for (var i = 0; i < data.length; i++) {
    //         if (this.multiSelectProgramFindForm) {
    //             data[i].subToolNum = angular.copy(data[i].toolNum);
    //             data[i].isNew = true;
    //         }
    //         if(data[i].subToolNum){
    //             var exists = false;
    //             for (var j = 0; j < this.gtMasterTestStationListGridData.length; j++) {
    //                 exists = false;
    
    //                 if (!this.multiSelectProgramFindForm && this.gridDataCopyBeforeInserting[j].subToolNum && (this.gridDataCopyBeforeInserting[j].subToolNum == data[i].subToolNum)) {
    //                     exists = true;
    //                     break;
    //                 } else if (this.multiSelectProgramFindForm && this.gtMasterTestStationListGridData[j].subToolNum == data[i].subToolNum) {
    //                     exists = true;
    //                     break;
    //                 }
    
    //             }
    //             if (!exists) {
    //                 var gtTstStationRequest = {
    //                     "gtMasterPk": data[i].gtMasterPk ? data[i].gtMasterPk : 0,
    //                     "toolNumDesc": data[i].toolNumDesc,
    //                     "stockRoom":   data[i].stockRoom,
    //                     "locationCode": data[i].locationCode,
    //                     "subToolNum": data[i].subToolNum,
    //                     "whoModified": this.userData.loginId,
    //                     "dateModified": this.getCurrentDate(),
    //                     "businessUnit": data[i].businessUnit,
    //                     "isNew": data[i].isNew ? data[i].isNew : false
    //                 };
    //                 params.gtTstStationRequestList.push(gtTstStationRequest);
    //                 params.oldRecordKey = this.oldRecord.gtMasterPk ? this.oldRecord.gtMasterPk : 0;
    //             } else {
    //                 this.warningMessage = this.vari[0].DUPLICATE_SUB_TOOL_NUM_EXIST;
    //                 angular.element('#gtMastertestStationWarningModal').modal('show');
    //                 if (data[i].gtMasterPk == 0) {
    //                     //this.setParamOnError();
    
    //                 } else {
    //                     this.multiSelectProgramFindForm = false;
    //                 }              
    //             }
    //         }else{
    //             var exists = true;
    //             this.warningMessage = this.vari[0].ENTER_VALID_SUB_TOOL_NUMBER;
    //             angular.element('#gtMastertestStationWarningModal').modal('show');
    //             //this.setParamOnError();
    //         }
    //     }
    //     if (!exists) {
    //         this.dataService.saveAndUpdateGtTstStation(params).then(result => {
    //             if (result.data.message) {
    //                 // if (result.data.message == "ENTER_VALID_PROGRAM_CODE") {
    //                 //     this.warningMessage = this.vari[0].ENTER_VALID_SUB_TOOL_NUMBER;
    //                 //     angular.element('#gtMastertestStationWarningModal').modal('show');
    //                 //     if (this.oldRecord.gtMasterPk != 0) {
    //                 //         this.loadContractToProgramData();
    //                 //     }
    //                 // } else {
    //                     this.warningMessage = result.data.message;
    //                     angular.element('#gtMastertestStationWarningModal').modal('show');
    //                 // }

    //             } else {
                    
    //                 this.relationDataEdited = false;
    //                 this.relationNewRecord = false;
    //                 if (this.multiSelectProgramFindForm) {
    //                     this.relationDataEdited = false;
    //                     this.relationNewRecord = false;
    //                     this.multiSelectProgramFindForm = false;
    //                 }
    //                 this.domain.testStationData = result.data.gtTstStationList;
    //                 this.gtMasterTestStationListGridData = this.domain.testStationData ? this.domain.testStationData : [];
    //                 this.currentTestStationSelectedRecord = this.gtMasterTestStationListGridData[0] ? this.gtMasterTestStationListGridData[0] : {};
    //                 getGridInstance(this.gridTestStationListContainer).refresh();
    //             }
    //         });
    //     }
    // }

    showMaintenanceDetails(controller){
        openMaintenanceDetails(controller, controller.domain.PrevcurrentSelectedRecord);
    }

}

export default GTMasterPreventiveMaintenanceController;
