// LINT_TAG CC2722D143E011D20A406CC5C28D3D54234115B199AA8FF9E1FD071FF1D64521
'use strict';
import $log from 'hlog';
import GTMasterController from '../gtMaster.controller'
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';

class GTMasterTestStationController extends GTMasterController {
    constructor(gtMasterTestStationService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, gtmasterservice) {
        super(gtMasterTestStationService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.gtMasterTestStationService = gtMasterTestStationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.gtMasterService = gtmasterservice;
        this.domain = gtmasterdomain;
        this.oldRecord = {};
        this.gridDataCopyBeforeInserting = [];

        this.gridTestStationListContainer = this.enums.GT_MASTER_TEST_LIST_GRID_CONTAINER;
        this.gridTestStationListGenericName = this.enums.GT_MASTER_TEST_LIST_GENERIC_NAME;
        this.gridMasterTestListConfigs = this.getMasterTestListGridConfigs(this);

        let self = this;

        self.gtMasterTestStationListGridData = [];
        if (self.domain.currentSelectedRecord) {
            self.getMasterTestStation();
        }
        $scope.$on('RECORD_CHANGED', function () {
            self.getMasterTestStation();
        });
        $scope.$on('DELETE_DATA', function () {
           // self.updateGridRow();
        });

    }

    getMasterTestStation(){
        let params={
            toolNum:this.domain.currentSelectedRecord.toolNum,
            businessUnit: this.userData.businessUnit
        };
        this.getgtMasterTestStation(params)
        .then(data=>{
            if(data.message){
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element('#warningMessGTTestStationFormView').modal('show');
            }
            else{
                this.domain.testStationData = data.gtTstStationList;
                this.gtMasterTestStationListGridData = this.domain.testStationData;
            }
        })
    }

    getgtMasterTestStation(req){
        return this.dataService.getgtMasterTestStation(req).then(result=>result.data)
    }

    
    updateGridRow() {
        let dataGrid = getGridInstance(this.gridTestStationListContainer);
        dataGrid.selectRows(this.currentTestStationSelectedRecord, false);
    }

    addTestStation() {
        
        this.testStationDataEdited = true;
        this.testStationNewRecord = true;
        let params = {
            isNew: true
        }
        this.gtMasterTestStationListGridData.push(params);
        this.currentTestStationSelectedRecord = params;
        let dataGrid = getGridInstance(this.gridTestStationListContainer);
        dataGrid.selectRows(this.currentTestStationSelectedRecord, false);
    }

    deleteProgramCodeRelation() {
        this.warningMessage = this.vari[0].DELETE_REC_YES_NO;
        angular.element('#yesNoProgramRelWarningModal').modal('show');
    }

    modelClickYes() {
        this.deleteRelation();
    }

    deleteRelation() {
        let params = {
            "gcontractProgramRelPk": this.currentTestStationSelectedRecord.gcontractProgramRelPk,
            "contract": this.domain.selectedContract.contract
        };
        this.dataService.deleteContractToProgramCode(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#contractToProgramRelWarningModal').modal('show');
            } else {
                this.gtMasterTestStationListGridData = data.data.contractProgramData;
                this.currentTestStationSelectedRecord = this.gtMasterTestStationListGridData[0] ? this.gtMasterTestStationListGridData[0] : {};
                getGridInstance(this.gridTestStationListContainer).refresh();
            }
        });
    }

    saveProgramDataRelation() {
        let data = [];
        let param = {
            "gcontractProgramRelPk": 0,
            "programCode": this.currentTestStationSelectedRecord.programCode ? this.currentTestStationSelectedRecord.programCode.toUpperCase() : null,
            "businessUnit": this.currentTestStationSelectedRecord.businessUnit
        };
        data.push(param);
        if (!this.multiSelectProgramFindForm) {
            this.saveContractToProgramRel(data);
        }
    }

    rowCancelChanges() {
        this.masterTestStationRecordIndex = this.gtMasterTestStationListGridData.indexOf(this.currentTestStationSelectedRecord);
        if (this.testStationNewRecord == true) {
            this.gtMasterTestStationListGridData.splice(this.masterTestStationRecordIndex, 1);
            if (this.gtMasterTestStationListGridData.length > 0) {
                if (this.masterTestStationRecordIndex == 0) {
                    this.currentTestStationSelectedRecord = this.gtMasterTestStationListGridData[this.masterTestStationRecordIndex];
                } else {
                    this.masterTestStationRecordIndex--;
                    this.currentTestStationSelectedRecord = this.gtMasterTestStationListGridData[this.masterTestStationRecordIndex];
                }
                let dataGrid = getGridInstance(this.gridTestStationListContainer);
                dataGrid.selectRows(this.currentTestStationSelectedRecord, false);
            }
        } else {
            this.currentTestStationSelectedRecord = this.currentTestStationSelectedRecordCopy;
            this.gtMasterTestStationListGridData[this.masterTestStationRecordIndex] = this.currentTestStationSelectedRecordCopy;
        }

        this.testStationDataEdited = false;
        this.testStationNewRecord = false;
    }

    getMasterTestListGridConfigs(self) {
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
            let dataGrid = getGridInstance(self.gridTestStationListContainer);
            var keys = e.component.getSelectedRowKeys();
            if (self.gtMasterTestStationListGridData && self.gtMasterTestStationListGridData.length > 0) {
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes(0);
                    self.currentTestStationSelectedRecord = dataGrid.getKeyByRowIndex(0);
                    self.currentTestStationSelectedRecord = (self.gtMasterTestStationListGridData && self.gtMasterTestStationListGridData.length > 0) ? self.gtMasterTestStationListGridData[0] : {};
                } else {
                    dataGrid.selectRows(self.currentTestStationSelectedRecord, false);
                    e.component.selectRowsByIndexes(self.gtMasterTestStationListGridData.indexOf(self.currentTestStationSelectedRecord));
                    self.masterTestStationRecordIndex= self.gtMasterTestStationListGridData.indexOf(self.currentTestStationSelectedRecord);
                    self.currentTestStationSelectedRecord = self.gtMasterTestStationListGridData[self.gtMasterTestStationListGridData.indexOf(self.currentTestStationSelectedRecord)];
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.masterTestStationRecordIndex= self.gtMasterTestStationListGridData.indexOf(e.selectedRowsData[0]);
            self.currentTestStationSelectedRecord = self.gtMasterTestStationListGridData[self.gtMasterTestStationListGridData.indexOf(e.selectedRowsData[0])];
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (self.relationDataEdited == false) {
                self.currentTestStationSelectedRecord = e.data;
                this.masterTestStationRecordIndex= this.gtMasterTestStationListGridData.indexOf(e.data);
            }
            let dataGrid = getGridInstance(self.gridTestStationListContainer);
            dataGrid.selectRows(self.currentTestStationSelectedRecord, false);
            if ((self.currentTestStationSelectedRecord.businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }
        };

        gridConfig.onCellClick = (e) => {
            if (e.data && e.data.businessUnit != self.userData.businessUnit) {
                self.disableDeleteButton = true;
                e.component.columnOption("subToolNumber", "allowEditing", false);
                e.component.columnOption("locationCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("subToolNumber", "allowEditing", true);
                e.component.columnOption("locationCode", "allowEditing", false);
            }
            if (self.relationDataEdited == false) {
                self.currentTestStationSelectedRecordCopy = angular.copy(e.data);
            } else {
                e.cancel = true;
            }

        }

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.gtMasterTestStationListGridData.indexOf(e.data);
            if (self.relationDataEdited == true && e.data != self.currentTestStationSelectedRecord) {
                e.cancel = true;
            } else {
                self.currentTestStationSelectedRecord = e.data;
                let dataGrid = getGridInstance(self.gridTestStationListContainer);
                dataGrid.selectRows(self.currentTestStationSelectedRecord, false);
                self.oldRecord.gtMasterPk = e.data.gtMasterPk;
                self.gridDataCopyBeforeInserting = angular.copy(self.gtMasterTestStationListGridData);
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'subToolNumber') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.subToolNumber) {
                            container.append(`${options.data.subToolNumber} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridProgramFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            type: "required",
                            message: self.vari[0].ENTER_VALID_PROGRAM_CODE
                        },
                    ];
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            if (e.dataField == "subToolNumber") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.subToolNumber = args.value;
                    self.relationDataEdited = true;
                };
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridTestStationListContainer, self.gridTestStationListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridTestStationListContainer, self.gridTestStationListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                alignment: 'center',
                dataField: 'subToolNum',
                caption: lang.SUB_TOOL_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'toolNumDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'gtStatusCode',
                caption: lang.TOOL_STATUS
            },
            {
                alignment: 'center',
                dataField: 'manufacturerSn',
                caption: lang.MANUFACTURER_SERIAL_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'calDueDate',
                caption: lang.DATE_NEXT_CALIBRATION_DUE
            },
            {
                alignment: 'center',
                dataField: 'stockRoom',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'gtype',
                caption: lang.TOOL_TYPE
            },
            {
                alignment: 'center',
                dataField: 'stockRoom',
                caption: lang.STOCK_ROOM
            },
            {
                alignment: 'center',
                dataField: 'locationCode',
                caption: lang.STOCK_ROOM_LOCATION
            },
            {
                alignment: 'center',
                dataField: 'custodian',
                caption: lang.CUSTODIAN
            },
            {
                alignment: 'center',
                dataField: 'owningOrganization',
                caption: lang.CUSTOMER
            },
            {
                alignment: 'center',
                dataField: 'owningDepartment',
                caption: lang.OWNING_DEPARTMENT
            },
            {
                alignment: 'center',
                dataField: 'owningContract',
                caption: lang.OWINING_CONTRACT
            },
            {
                alignment: 'center',
                dataField: 'locationCmnts',
                caption: lang.LOCATION_COMMENTS
            },
            {
                alignment: 'center',
                dataField: 'modelNum',
                caption: lang.MODEL_NO
            },
            {
                alignment: 'center',
                dataField: 'rangeNum',
                caption: lang.RANGE
            }
            
        ]
        return columns;
    }

    
    prevRecord() {
        if (this.gtMasterTestStationListGridData && this.gtMasterTestStationListGridData.length > 1 && this.masterTestStationRecordIndex > 0) {
            this.masterTestStationRecordIndex--;
            this.setRecord(this.gtMasterTestStationListGridData[this.masterTestStationRecordIndex]);
        }
    }

    nextRecord() {
        if (this.gtMasterTestStationListGridData && this.gtMasterTestStationListGridData.length > 1 && this.masterTestStationRecordIndex < this.gtMasterTestStationListGridData.length - 1) {
            this.masterTestStationRecordIndex++;
            this.setRecord(this.gtMasterTestStationListGridData[this.masterTestStationRecordIndex]);
        }
    }

    firstRecord() {
        if (this.gtMasterTestStationListGridData && this.gtMasterTestStationListGridData.length > 1) {
            this.masterTestStationRecordIndex = 0;
            this.setRecord(this.gtMasterTestStationListGridData[this.masterTestStationRecordIndex]);
        }
    }

    lastRecord() {
        if (this.gtMasterTestStationListGridData && this.gtMasterTestStationListGridData.length > 1) {
            this.masterTestStationRecordIndex = this.gtMasterTestStationListGridData.length - 1;
            this.setRecord(this.gtMasterTestStationListGridData[this.masterTestStationRecordIndex]);
        }
    }

    setRecord(record) {
        this.currentTestStationSelectedRecord = record;
        this.masterTestStationRecordIndex= this.gtMasterTestStationListGridData.indexOf(this.currentTestStationSelectedRecord);
        this.updateGridRow();
    }

    allowPrev() {
        return (this.gtMasterTestStationListGridData && this.domain.saveDataDisable && this.masterTestStationRecordIndex > 0) ? true : false;
    }

    allowNext() {
        return (this.gtMasterTestStationListGridData && this.domain.saveDataDisable && this.masterTestStationRecordIndex < (this.gtMasterTestStationListGridData.length - 1)) ? true : false;
    }


}

export default GTMasterTestStationController;