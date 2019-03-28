// LINT_TAG 479C939E5B4E743871DBF3D19A582064B764E4E6B5C80A739A46466F3C178521
'use strict';
import $log from 'hlog';
import GTMasterController from '../gtMaster.controller'
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';
import {openMaintenanceDetails} from '../../../gageAndTool/common/maintenanceDetails/maintenanceDetails.controller';
import { openSupplierFindForm } from '../../../common/supplierFindForm/supplierFindForm.controller';
import { openProcedureCodeFindForm } from '../../../common/procedureCodeFindForm/procedureCodeFindForm.controller';

class GTMasterPreventiveMaintenanceController extends GTMasterController {
    constructor(gtMasterPreventiveMaintenanceService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout,$compile, gtmasterservice) {
        super(gtMasterPreventiveMaintenanceService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gtmasterservice)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.$compile = $compile;
        this.fromState = $stateParams.fromState;
        this.gtMasterPreventiveMaintenanceService = gtMasterPreventiveMaintenanceService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.gtMasterService = gtmasterservice;
        this.domain = gtmasterdomain;
        this.oldRecord = {};
        this.preventiveMaintenanceDataEdited = false;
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
                this.preventiveMaintenanceDataEdited = false;
            }
        })
    }

    getPreventiveMaintenanceGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": true,
        };
        
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            let dataGrid = getGridInstance(self.preventiveMaintenanceGridContainer);
            var keys = e.component.getSelectedRowKeys();
            if (self.preventiveMaintenanceListGridData && self.preventiveMaintenanceListGridData.length > 0) {
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes(0);
                    self.currentSelectedRecord = dataGrid.getKeyByRowIndex(0);
                    self.currentSelectedRecord = (self.preventiveMaintenanceListGridData && self.preventiveMaintenanceListGridData.length > 0) ? self.preventiveMaintenanceListGridData[0] : {};
                } else {
                    dataGrid.selectRows(self.currentSelectedRecord, false);
                    e.component.selectRowsByIndexes(self.preventiveMaintenanceListGridData.indexOf(self.currentSelectedRecord));
                    self.currentRecordIndex= self.preventiveMaintenanceListGridData.indexOf(self.currentSelectedRecord);
                    self.currentSelectedRecord = self.preventiveMaintenanceListGridData[self.preventiveMaintenanceListGridData.indexOf(self.currentSelectedRecord)];
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.currentRecordIndex = self.preventiveMaintenanceListGridData.indexOf(e.selectedRowsData[0]);
            self.currentSelectedRecord = self.preventiveMaintenanceListGridData[self.preventiveMaintenanceListGridData.indexOf(e.selectedRowsData[0])];
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.preventiveMaintenanceListGridData.indexOf(e.data);
            if (self.preventiveMaintenanceDataEdited == true && e.data != self.currentSelectedRecord) {
                e.cancel = true;
            } else {
                self.currentSelectedRecord = e.data;
                let dataGrid = getGridInstance(self.preventiveMaintenanceGridContainer);
                dataGrid.selectRows(self.currentSelectedRecord, false);
                self.oldRecord.gtMasterPk = e.data.gtMasterPk;
                self.gridDataCopyBeforeInserting = angular.copy(self.preventiveMaintenanceListGridData);
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.currentRecordIndex = self.preventiveMaintenanceListGridData.indexOf(e.selectedRowsData[0]);
            self.currentSelectedRecord = self.preventiveMaintenanceListGridData[self.preventiveMaintenanceListGridData.indexOf(e.selectedRowsData[0])];
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (self.preventiveMaintenanceDataEdited == false) {
                self.currentSelectedRecord = e.data;
                this.currentRecordIndex= this.preventiveMaintenanceListGridData.indexOf(e.data);
            }
            let dataGrid = getGridInstance(self.preventiveMaintenanceGridContainer);
            dataGrid.selectRows(self.currentSelectedRecord, false);

        };

        gridConfig.onCellClick = (e) => {
            if (e.data && e.data.businessUnit != self.userData.businessUnit) {
                e.component.columnOption("VNumber", "allowEditing", false);
                e.component.columnOption("commRefNum", "allowEditing", false);
                e.component.columnOption("maintainedIntOrExt", "allowEditing", false);
                e.component.columnOption("certificateNum", "allowEditing", false);
                e.component.columnOption("lastPmDate", "allowEditing", false);
                e.component.columnOption("pmDueDate", "allowEditing", false);
            } else {
                e.component.columnOption("VNumber", "allowEditing", true);
                e.component.columnOption("commRefNum", "allowEditing", true);
                e.component.columnOption("maintainedIntOrExt", "allowEditing", true);
                e.component.columnOption("certificateNum", "allowEditing", true);
                e.component.columnOption("lastPmDate", "allowEditing", true);
                e.component.columnOption("lastPmDate", "dateType", 'date');
                e.component.columnOption("pmDueDate", "dateType", 'date');
                e.component.columnOption("pmDueDate", "allowEditing", true);
            }

            if (self.preventiveMaintenanceDataEdited == true) {
                self.currentSelectedRecordCopy = angular.copy(e.data);
            } else {
                e.cancel = true;
            }

        }

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {

            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'VNumber') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.VNumber) {
                            container.append(`${options.data.VNumber} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openSupplierFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            type: "required",
                            message: self.vari[0].ENTER_VALID_SUPPLIER
                        },
                    ];
                }
                if (col.dataField === 'commRefNum') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.commRefNum) {
                            container.append(`${options.data.commRefNum} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openProcedureCodeFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            type: "required",
                            message: self.vari[0].ENTER_VALID_PROCEDURE
                        },
                    ];
                }
                if (col.dataField === 'maintainedIntOrExt') {
                    let IntOrExtList = ["I","E"];
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                store: IntOrExtList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr": 'type',
                        "displayExpr": 'type'
                    };
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            if (e.dataField == "VNumber") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.VNumber = args.value;
                    self.preventiveMaintenanceDataEdited = true;
                };
            }else if (e.dataField == "commRefNum") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.commRefNum = args.value;
                    self.preventiveMaintenanceDataEdited = true;
                };
            }else if (e.dataField == "maintainedIntOrExt") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.maintainedIntOrExt = args.value;
                    self.preventiveMaintenanceDataEdited = true;
                };
            }else if (e.dataField == "certificateNum") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.certificateNum = args.value;
                    self.preventiveMaintenanceDataEdited = true;
                };
            }else if (e.dataField == "lastPmDate") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.lastPmDate = args.value;
                    self.preventiveMaintenanceDataEdited = true;
                };
            }else if (e.dataField == "pmDueDate") {
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.pmDueDate = args.value;
                    self.preventiveMaintenanceDataEdited = true;
                };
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
                cssClass: 'readonly',
                allowEditing: false,
                caption: lang.PM_TYPE
            },
            {
                alignment: 'center',
                dataField: 'pmStatus',
                cssClass: 'readonly',
                allowEditing: false,
                caption: lang.PM_STATUS
            },
            {
                alignment: 'center',
                dataField: 'VNumber',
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
                dateType: 'date',
                caption: lang.DATE_LAST_MAINTAINED
            },
            {
                alignment: 'center',
                dataField: 'pmDueDate',
                dateType: 'date',
                caption: lang.DATE_NEXT_PM_DUE
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                cssClass: 'readonly',
                allowEditing: false,
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                cssClass: 'readonly',
                allowEditing: false,
                caption: lang.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'pmFrequency',
                cssClass: 'readonly',
                allowEditing: false,
                caption: lang.USES_FREQUENCY
            },
            {
                alignment: 'center',
                dataField: 'pmCalUses',
                cssClass: 'readonly',
                allowEditing: false,
                caption: lang.USES_SINCE_LAST_PM 
            },
           
            {
                alignment: 'center',
                dataField: 'pmTotalNumUses',
                cssClass: 'readonly',
                allowEditing: false,
                caption: lang.TOTAL_PM_USES_TO_DATE
            },
            {
                alignment: 'center',
                dataField: 'intervalType',
                cssClass: 'readonly',
                allowEditing: false,
                caption: lang.INTERVAL_TYPE
            },
            {
                alignment: 'center',
                dataField: 'intervalsQtyToDate',
                cssClass: 'readonly',
                allowEditing: false,
                caption: lang.CURRENT_INTERVAL
            },
            {
                alignment: 'center',
                dataField: 'pmLastIntervalCompleted',
                cssClass: 'readonly',
                allowEditing: false,
                caption: lang.LAST_INTERVAL_COMPLETED 
            },
            {
                alignment: 'center',
                dataField: 'pmIntervalFrequency',
                cssClass: 'readonly',
                allowEditing: false,
                caption: lang.INTERVAL_FREQUENCY 
            },
            {
                alignment: 'center',
                dataField: 'pmIntervalsDue',
                cssClass: 'readonly',
                allowEditing: false,
                caption: lang.INTERVAL_DUE 
            }
             
        ]
        return columns;
    }

    addPreventiveMaintenance() {
        this.preventiveMaintenanceNewRecord = true;
        this.preventiveMaintenanceDataEdited = true;
        let params = {
            isNew: true,
            businessUnit: this.userData.businessUnit
        }
        this.preventiveMaintenanceListGridData.push(params);
        this.currentSelectedRecord = params;
    }

    rowCancelChanges() {
        this.currentRecordIndex = this.preventiveMaintenanceListGridData.indexOf(this.currentSelectedRecord);
        if (this.preventiveMaintenanceNewRecord == true) {
            this.preventiveMaintenanceListGridData.splice(this.currentRecordIndex, 1);
            if (this.preventiveMaintenanceListGridData.length > 0) {
                if (this.currentRecordIndex == 0) {
                    this.currentSelectedRecord = this.preventiveMaintenanceListGridData[this.currentRecordIndex];
                } else {
                    this.currentRecordIndex--;
                    this.currentSelectedRecord = this.preventiveMaintenanceListGridData[this.currentRecordIndex];
                }
                let dataGrid = getGridInstance(this.preventiveMaintenanceGridContainer);
                dataGrid.selectRows(this.currentSelectedRecord, false);
            }
        } else {
            this.currentSelectedRecord = this.currentSelectedRecordCopy;
            this.preventiveMaintenanceListGridData[this.currentRecordIndex] = this.currentSelectedRecordCopy;
        }
        this.preventiveMaintenanceDataEdited = false;
        this.preventiveMaintenanceNewRecord = false;
    }

    savePreventiveMaintenance(){
        let data = [];
        let param = {
            "gtMasterPk": 0,
            "subToolNum": this.currentSelectedRecord.subToolNum ? this.currentSelectedRecord.subToolNum.toUpperCase() : null,
            "businessUnit": this.currentSelectedRecord.businessUnit,
            "isNew": this.currentSelectedRecord.isNew ? this.currentSelectedRecord.isNew : false
        };
        data.push(param);
        if (!this.multiSelectProgramFindForm) {
            this.saveUpdatePreventiveMaintenance(data);
        }
    }
    
    saveUpdatePreventiveMaintenance(data) {
        let params = {
            "gtTstStationRequestList": [],
            "toolNum": this.domain.currentSelectedRecord.toolNum
        };

        for (var i = 0; i < data.length; i++) {
            if (this.multiSelectProgramFindForm) {
                data[i].subToolNum = angular.copy(data[i].toolNum);
                data[i].isNew = true;
            }
            if(data[i].subToolNum){
                var exists = false;
                for (var j = 0; j < this.preventiveMaintenanceListGridData.length; j++) {
                    exists = false;
    
                    if (!this.multiSelectProgramFindForm && this.gridDataCopyBeforeInserting[j].subToolNum && (this.gridDataCopyBeforeInserting[j].subToolNum == data[i].subToolNum)) {
                        exists = true;
                        break;
                    } else if (this.multiSelectProgramFindForm && this.preventiveMaintenanceListGridData[j].subToolNum == data[i].subToolNum) {
                        exists = true;
                        break;
                    }
    
                }
                if (!exists) {
                    var gtTstStationRequest = {
                        "gtMasterPk": data[i].gtMasterPk ? data[i].gtMasterPk : 0,
                        "toolNumDesc": data[i].toolNumDesc,
                        "stockRoom":   data[i].stockRoom,
                        "locationCode": data[i].locationCode,
                        "subToolNum": data[i].subToolNum,
                        "whoModified": this.userData.loginId,
                        "dateModified": this.getCurrentDate(),
                        "businessUnit": data[i].businessUnit,
                        "isNew": data[i].isNew ? data[i].isNew : false
                    };
                    params.gtTstStationRequestList.push(gtTstStationRequest);
                    params.oldRecordKey = this.oldRecord.gtMasterPk ? this.oldRecord.gtMasterPk : 0;
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_SUB_TOOL_NUM_EXIST;
                    angular.element('#gtMastertestStationWarningModal').modal('show');
                    if (data[i].gtMasterPk == 0) {
                        //this.setParamOnError();
    
                    } else {
                        this.multiSelectProgramFindForm = false;
                    }              
                }
            }else{
                var exists = true;
                this.warningMessage = this.vari[0].ENTER_VALID_SUB_TOOL_NUMBER;
                angular.element('#gtMastertestStationWarningModal').modal('show');
                //this.setParamOnError();
            }
        }
        if (!exists) {
            this.dataService.saveAndUpdateGtTstStation(params).then(result => {
                if (result.data.message) {
                    // if (result.data.message == "ENTER_VALID_PROGRAM_CODE") {
                    //     this.warningMessage = this.vari[0].ENTER_VALID_SUB_TOOL_NUMBER;
                    //     angular.element('#gtMastertestStationWarningModal').modal('show');
                    //     if (this.oldRecord.gtMasterPk != 0) {
                    //         this.loadContractToProgramData();
                    //     }
                    // } else {
                        this.warningMessage = result.data.message;
                        angular.element('#gtMastertestStationWarningModal').modal('show');
                    // }

                } else {
                    
                    this.preventiveMaintenanceDataEdited = false;
                    this.relationNewRecord = false;
                    if (this.multiSelectProgramFindForm) {
                        this.preventiveMaintenanceDataEdited = false;
                        this.relationNewRecord = false;
                        this.multiSelectProgramFindForm = false;
                    }
                    this.domain.testStationData = result.data.gtTstStationList;
                    this.preventiveMaintenanceListGridData = this.domain.testStationData ? this.domain.testStationData : [];
                    this.currentSelectedRecord = this.preventiveMaintenanceListGridData[0] ? this.preventiveMaintenanceListGridData[0] : {};
                    getGridInstance(this.preventiveMaintenanceGridContainer).refresh();
                }
            });
        }
    }

    openSupplierFindForm () {
        angular.element( '#supplierQuery' ).modal( 'show' );
        openSupplierFindForm( this );
    }

    supplierFindFormGridClickOK ( selectedRow ) {
        angular.element( '#supplierQuery' ).modal( 'hide' );
        this.currentSelectedRecord.VNumber = selectedRow.supplierNumber;
    }

    validateSupplierAndGetSiteCodes(){
        //Do nothing
    }

    showMaintenanceDetails(controller){
        openMaintenanceDetails(controller, controller.domain.PrevcurrentSelectedRecord);
    }    openProcedureCodeFindForm() {
       angular.element('#ProcedureCodeQuery').modal('show');
        openProcedureCodeFindForm(this);
    }

    procedureCodeFindFormGridClickOK(selectedRow){
        angular.element('#ProcedureCodeQuery').modal('hide');
        this.currentSelectedRecord.commRefNum=selectedRow[0].commRefNum;
    }

}

export default GTMasterPreventiveMaintenanceController;
