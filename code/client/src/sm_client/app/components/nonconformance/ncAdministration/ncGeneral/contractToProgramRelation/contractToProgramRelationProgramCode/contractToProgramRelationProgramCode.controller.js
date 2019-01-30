// LINT_TAG 364F38383FB1500C42B69D2B7947A0F78755F5915F8D20AF4A70FE76FAB50DF9
'use strict';
import $log from 'hlog';
import contractToProgramRelationController from '../contractToProgramRelation.controller';
import { openProgramFindForm } from '../../../../../common/programFindForm/programFindForm.controller';
import GridController from '../../../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../../../grid/grid.controller';

class contractToProgramRelationProgramCodeController extends contractToProgramRelationController {
    constructor(contractToProgramRelationProgramCodeService, dataService, $state, contracttoprogramrelationdomain, $stateParams, $q, $scope, $compile, $timeout) {
        super('contractToProgramRelationProgramCode', dataService, contracttoprogramrelationdomain, contractToProgramRelationProgramCodeService, $state, $stateParams, $q, $scope, $timeout);

        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = contracttoprogramrelationdomain;
        this.contractToProgramRelationProgramCodeService = contractToProgramRelationProgramCodeService;
        this.userData = this.dataService.getUser().getUserData();

        this.contractToProgramRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();

        if (this.domain.contractProgramData && this.domain.contractProgramData.length > 0 && this.domain.selectedContract.contract == this.domain.contractProgramData[0].contract) {
            this.contractToProgramRelationGridData = this.domain.contractProgramData;
        } else if (this.domain.selectedContract) {
            this.loadContractToProgramData();
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectProgramFindForm = false;
        this.newRec = 0;
        this.continueModel = [];

        if (!this.vari) {
            this.initLanguage($timeout);
        }


        var self = this;
        $scope.$on('CONTRACT_CHANGED', function (event, arg) {
            self.contractToProgramRelationGridData = self.domain.contractProgramData;
            if (self.contractToProgramRelationGridData && self.contractToProgramRelationGridData.length > 0) {
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.contractToProgramRelationGridData[self.selectedRelationIndex];
                let dataGrid = getGridInstance(self.gridListContainer);
                dataGrid.selectRows(self.selectedRelation, false);
            }
            self.relationDataEdited = false;
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.relationDataEdited) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#contractToProgramRelWarningModal').modal('show');
            }
        })

        $scope.$on('tip:logout', () => {
            $log.info("contractToProgramRelationProgramCode tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }

    loadContractToProgramData() {
        let params = {
            businessUnit: this.userData.businessUnit,
            contract: this.domain.selectedContract.contract,
        }
        this.dataService.getContractProgramData(params)
            .then(data => {
                $log.info('contractProgramData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#contractToProgramRelWarningModal').modal('show');
                }
                else {
                    if (data.data.contractProgramData) {
                        this.domain.contractProgramData = data.data.contractProgramData;
                    } else {
                        this.domain.contractProgramData = [];
                    }
                    this.contractToProgramRelationGridData = this.domain.contractProgramData;
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
    }

    addProgramCodeRelation() {
        var self = this;
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params = {
            origBusinessUnit: this.userData.businessUnit,
            businessUnit: this.userData.businessUnit,
            gcontractProgramRelPk: 0
        }
        this.contractToProgramRelationGridData.push(params);
        this.selectedRelationIndex = this.contractToProgramRelationGridData.length - 1;
        this.selectedRelation = this.contractToProgramRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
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
            "gcontractProgramRelPk": this.selectedRelation.gcontractProgramRelPk,
            "contract": this.domain.selectedContract.contract
        };
        this.dataService.deleteContractToProgramCode(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#contractToProgramRelWarningModal').modal('show');
            } else {
                this.contractToProgramRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.contractToProgramRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.contractToProgramRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.contractToProgramRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = getGridInstance(this.gridListContainer);
                    dataGrid.selectRows(this.selectedRelation, false);
                }
                this.contractToProgramRelationGridData = data.data.contractProgramData;
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    saveProgramDataRelation() {
        let data = [];
        let param = {
            "gcontractProgramRelPk": 0,
            "programCode": this.selectedRelation.programCode ? this.selectedRelation.programCode.toUpperCase() : null,
            "businessUnit": this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectProgramFindForm) {
            this.saveContractToProgramRel(data);
        }
    }

    rowCancelChanges() {
        if (this.relationNewRecord == true) {
            this.contractToProgramRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.contractToProgramRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.contractToProgramRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
                    this.selectedRelation = this.contractToProgramRelationGridData[this.selectedRelationIndex];
                }
                let dataGrid = getGridInstance(this.gridListContainer);
                dataGrid.selectRows(this.selectedRelation, false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.contractToProgramRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.contractToProgramRelationProgramCodeService.getListGridColumns(this.vari[0], this.userData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": true,
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes(0);
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.contractToProgramRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.newRec);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.contractToProgramRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.contractToProgramRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }

            if ((e.selectedRowsData.length > 0) && (e.selectedRowsData[0].businessUnit != self.userData.businessUnit)) {
                self.disableDeleteButton = true;
            } else {
                self.disableDeleteButton = false;
            }

        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };

        gridConfig.onCellClick = (e) => {
            if (e.data && e.data.businessUnit != self.userData.businessUnit) {
                self.disableDeleteButton = true;
                e.component.columnOption("programCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("programCode", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.contractToProgramRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            self.selectedRelationCopy = angular.copy(self.selectedRelation);

        }

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.contractToProgramRelationGridData.indexOf(e.data);
            if (self.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
            self.oldRecord.gcontractProgramRelPk = e.data.gcontractProgramRelPk;
            self.gridDataCopyBeforeInserting = angular.copy(self.contractToProgramRelationGridData);
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'programCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.programCode) {
                            container.append(`${options.data.programCode} `);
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

            if (e.dataField == "programCode") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.programCode = args.value;
                    self.relationDataEdited = true;
                };
            }
        };


        return gridConfig;
    }

    //Find Form Start
    openGridProgramFindForm(index) {

        let datagrid = getGridInstance(this.gridListContainer);
        this.LocationGridkey = datagrid.getKeyByRowIndex(index);
        this.gridDataCopyBeforeInserting = angular.copy(this.contractToProgramRelationGridData);
        this.oldRecord = this.LocationGridkey;
        let findFormParams = {};
        findFormParams.moduleType = "NC";

        this.multiSelectProgramFindForm = false;
        angular.element('#programQuery').modal('show');
        openProgramFindForm(this, findFormParams, false);
    }

    openProgramFindForm() {
        angular.element('#programQuery').modal('show');
        let findFormParams = {};
        findFormParams.moduleType = "NC";

        this.multiSelectProgramFindForm = true;
        openProgramFindForm(this, findFormParams, true);
    }

    programFindFormGridClickOK(data) {
        angular.element('#programQuery').modal('hide');
        if (this.multiSelectProgramFindForm) {
            this.saveContractToProgramRel(data);
        } else {
            this.LocationGridkey.programCode = data[0].programCode;
            this.LocationGridkey.programDesc = data[0].programDesc;
            this.LocationGridkey.whoModified = this.userData.loginId;
            this.LocationGridkey.dateModified = this.getCurrentDate();
            this.LocationGridkey.businessUnit = data[0].businessUnit;
            this.LocationGridkey.origBusinessUnit = data[0].businessUnit;
            this.relationDataEdited = true;
            this.relationNewRecord = true;
        }

    }
    //Find Form End

    saveContractToProgramRel(data) {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.newRec = this.selectedRelationIndex;

        let params = {
            "gContractProgramRel": [],
            "contract": null
        };
        for (var i = 0; i < data.length; i++) {
            if(data[i].programCode){
                var exists = false;
                for (var j = 0; j < this.contractToProgramRelationGridData.length; j++) {
                    exists = false;
    
                    if (!this.multiSelectProgramFindForm && this.gridDataCopyBeforeInserting[j].programCode && (this.gridDataCopyBeforeInserting[j].programCode == data[i].programCode)) {
                        exists = true;
                        break;
                    } else if (this.multiSelectProgramFindForm && this.contractToProgramRelationGridData[j].programCode == data[i].programCode) {
                        exists = true;
                        break;
                    }
    
                }
                if (!exists) {
                    var ContractProgramRel = {
                        "gcontractProgramRelPk": 0,
                        "contract": this.domain.selectedContract.contract,
                        "programCode": data[i].programCode,
                        "whoModified": this.userData.loginId,
                        "dateModified": this.getCurrentDate(),
                        "businessUnit": data[i].businessUnit,
                        "origBusinessUnit": data[i].businessUnit,
                    };
                    params.gContractProgramRel.push(ContractProgramRel);
                    params.oldRecordKey = this.oldRecord.gcontractProgramRelPk ? this.oldRecord.gcontractProgramRelPk : 0;
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_CONTRACT_TO_PROGRAM_REL_EXIST
                    angular.element('#contractToProgramRelWarningModal').modal('show');
                    if (data[i].gcontractProgramRelPk == 0) {
                        this.setParamOnError();
    
                    } else {
                        this.multiSelectProgramFindForm = false;
                    }
    
                }
                params.contract = this.domain.selectedContract.contract;
            }else{
                var exists = true;
                this.warningMessage = this.vari[0].ENTER_VALID_PROGRAM_CODE;
                angular.element('#contractToProgramRelWarningModal').modal('show');
                this.setParamOnError();
            }
        }
        if (!exists) {
            this.dataService.saveContractToProgramCode(params).then(result => {
                if (result.data.message) {
                    if (result.data.message == "ENTER_VALID_PROGRAM_CODE") {
                        this.warningMessage = this.vari[0].ENTER_VALID_PROGRAM_CODE;
                        angular.element('#contractToProgramRelWarningModal').modal('show');
                        if (this.oldRecord.gcontractProgramRelPk != 0) {
                            this.loadContractToProgramData();
                        }
                    } else {
                        this.warningMessage = result.data.message;
                        angular.element('#contractToProgramRelWarningModal').modal('show');
                    }

                } else {
                    if (this.multiSelectProgramFindForm) {
                        this.relationDataEdited = false;
                        this.relationNewRecord = false;
                        this.multiSelectProgramFindForm = false;
                    }
                    this.contractToProgramRelationGridData = result.data.contractProgramData;
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
        }
    }

    setParamOnError(){
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }
    getCurrentDate() {
        let currentDate = new Date();
        currentDate = this.dateToFrmtDate(currentDate);
        return currentDate;
    }

}

export default contractToProgramRelationProgramCodeController;