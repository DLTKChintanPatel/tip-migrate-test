// LINT_TAG B0F58D64EEA9002A0738607821A55F85AAAD36959AD01234D968168D5ABE8477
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
        this.gridListContainer = this.enums.MD_CONTRACT_CODE_TO_PROGRAM_RELATION_GRID_CONTAINER;
        this.gridListConfig = this.getListGridConfigs();

        if (this.domain.contractProgramData && this.domain.contractProgramData.length > 0 && this.domain.selectedContract.contract == this.domain.contractProgramData[0].contract) {
            this.contractToProgramRelationGridData = angular.copy(this.domain.contractProgramData);
        } else if (this.domain.selectedContract) {
            this.loadContractToProgramData();
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectProgramFindForm = false;
        this.continueModel = [];

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        var self = this;
        $scope.$on('CONTRACT_CHANGED', function (event, arg) {
            self.contractToProgramRelationGridData = self.domain.contractProgramData;
            if (self.contractToProgramRelationGridData && self.contractToProgramRelationGridData.length > 0) {
                self.selectedRelation = self.contractToProgramRelationGridData[0];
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
        });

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
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedContract.businessUnit : this.userData.businessUnit,
            "contract":     this.domain.selectedContract.contract,
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getContractProgramData(params)
            .then(data => {
                $log.info('contractProgramData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#contractToProgramRelWarningModal').modal('show');
                } else {
                    if (data.data.contractProgramData && data.data.contractProgramData.length > 0) {
                        this.domain.contractProgramData = angular.copy(data.data.contractProgramData);
                        this.contractToProgramRelationGridData = angular.copy(data.data.contractProgramData);
                        this.selectedRelation = this.contractToProgramRelationGridData[0];
                    } else {
                        this.domain.contractProgramData = [];
                        this.contractToProgramRelationGridData = [];
                        this.selectedRelation = {};
                    }
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
    }

    addProgramCodeRelation() {
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        this.multiSelectProgramFindForm = false;
        let params = {
            "origBusinessUnit":      this.userData.businessUnit,
            "businessUnit":          this.userData.businessUnit,
            "gcontractProgramRelPk": 0
        };
        this.contractToProgramRelationGridData.push(params);
        this.selectedRelation = params;
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.selectedRelation, false);
    }

    deleteProgramCodeRelation() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#yesNoProgramRelWarningModal').modal('show');
    }

    modelClickYes() {
        this.deleteRelation();
    }

    deleteRelation() {
        let params = {
            "gcontractProgramRelPk": this.selectedRelation.gcontractProgramRelPk,
            "contract":              this.domain.selectedContract.contract,
            "businessUnit":          this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedContract.businessUnit : this.userData.businessUnit,
            "queryLbu":              this.domain.usingChildren,
        };
        this.dataService.deleteContractToProgramCode(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#contractToProgramRelWarningModal').modal('show');
            } else {
                this.domain.contractProgramData = angular.copy(data.data.contractProgramData);
                this.contractToProgramRelationGridData = data.data.contractProgramData;
                this.selectedRelation = this.contractToProgramRelationGridData[0] ? this.contractToProgramRelationGridData[0] : {};
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    saveProgramDataRelation() {
        let data = [];
        let param = {
            "gcontractProgramRelPk": 0,
            "programCode":           this.selectedRelation.programCode ? this.selectedRelation.programCode.toUpperCase() : null,
            "businessUnit":          this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectProgramFindForm) {
            this.saveContractToProgramRel(data);
        }
    }

    rowCancelChanges() {
        this.selectedRelationIndex = this.contractToProgramRelationGridData.indexOf(this.selectedRelation);
        if (this.relationNewRecord == true) {
            this.contractToProgramRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.contractToProgramRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.contractToProgramRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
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
        gridConfig.columns = self.contractToProgramRelationProgramCodeService.getListGridColumns(this.vari[0], this.userData, self);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.gridListContainer);
            var keys = e.component.getSelectedRowKeys();
            let lastSelectedRow = self.selectedRelation;
            if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                e.component.selectRowsByIndexes(0);
                self.selectedRelation = dataGrid.getKeyByRowIndex(0);
            } else if (lastSelectedRow) {
                dataGrid.selectRows(self.selectedRelation, false);
            }

            if ((self.selectedRelation && self.selectedRelation.businessUnit != self.userData.businessUnit) || self.domain.screenIsViewOnly || !self.selectedRelation) {
                self.disableDeleteButton = true;
                e.component.columnOption("locateCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("locateCode", "allowEditing", true);
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (self.relationDataEdited == false) {
                    self.selectedRelation = e.data;
                }
                let dataGrid = getGridInstance(self.gridListContainer);
                dataGrid.selectRows(self.selectedRelation, false);
                if ((self.selectedRelation.businessUnit != self.userData.businessUnit)) {
                    self.disableDeleteButton = true;
                } else {
                    self.disableDeleteButton = false;
                }
            }
        };

        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || self.domain.screenIsViewOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption("programCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("programCode", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.selectedRelationCopy = angular.copy(e.data);
            } else {
                e.cancel = true;
            }
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.contractToProgramRelationGridData.indexOf(e.data);
            if (self.relationDataEdited == true && e.data != self.selectedRelation) {
                e.cancel = true;
            } else {
                self.selectedRelation = e.data;
                let dataGrid = getGridInstance(self.gridListContainer);
                dataGrid.selectRows(self.selectedRelation, false);
                self.oldRecord.gcontractProgramRelPk = e.data.gcontractProgramRelPk;
                self.gridDataCopyBeforeInserting = angular.copy(self.contractToProgramRelationGridData);
            }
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
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.screenIsViewOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridProgramFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.programCode,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.relationDataEdited = true;
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.screenIsViewOnly) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openGridProgramFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].ENTER_VALID_PROGRAM_CODE
                        },
                    ];
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            // if (e.dataField == "programCode") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         e.row.data.programCode = args.value;
            //         self.relationDataEdited = true;
            //     };
            // }
        };

        return gridConfig;
    }

    //Find Form Start
    openGridProgramFindForm(index) {
        let datagrid = getGridInstance(this.gridListContainer);
        this.LocationGridkey = datagrid.getKeyByRowIndex(index);
        if (this.relationDataEdited && this.LocationGridkey != this.selectedRelation) {
            return;
        }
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
        }
    }
    //Find Form End

    saveContractToProgramRel(data) {
        this.relationDataEdited = false;
        this.relationNewRecord = false;

        let params = {
            "gContractProgramRel": [],
            "contract":            this.domain.selectedContract.contract
        };

        let exists = false;

        for (var i = 0; !exists && i < data.length; i++) {
            if (data[i].programCode) {
                for (var j = 0; j < this.contractToProgramRelationGridData.length; j++) {
                    if (!this.multiSelectProgramFindForm && this.gridDataCopyBeforeInserting.length > j && this.gridDataCopyBeforeInserting[j].programCode && (this.gridDataCopyBeforeInserting[j].programCode == data[i].programCode)) {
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
                        "contract":              this.domain.selectedContract.contract,
                        "programCode":           data[i].programCode,
                        "whoModified":           this.userData.loginId,
                        "dateModified":          this.getCurrentDate(),
                        "businessUnit":          data[i].businessUnit,
                        "origBusinessUnit":      data[i].businessUnit,
                    };
                    params.gContractProgramRel.push(ContractProgramRel);
                    params.oldRecordKey = this.oldRecord.gcontractProgramRelPk ? this.oldRecord.gcontractProgramRelPk : 0;
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_CONTRACT_TO_PROGRAM_REL_EXIST;
                    if (data[i].gcontractProgramRelPk == 0 && !this.multiSelectProgramFindForm) {
                        this.setParamOnError();
                    }
                }
            } else {
                exists = true;
                this.warningMessage = this.vari[0].ENTER_VALID_PROGRAM_CODE;
                if (!this.multiSelectProgramFindForm) {
                    this.setParamOnError();
                }
            }
        }

        if (exists) {
            angular.element('#contractToProgramRelWarningModal').modal('show');
        } else {
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedContract.businessUnit : this.userData.businessUnit,
            params.queryLbu = this.domain.usingChildren;
            this.dataService.saveContractToProgramCode(params).then(result => {
                if (result.data.message) {
                    if (result.data.message == "ENTER_VALID_PROGRAM_CODE") {
                        this.warningMessage = this.vari[0].ENTER_VALID_PROGRAM_CODE;
                        angular.element('#contractToProgramRelWarningModal').modal('show');
                        if (this.oldRecord.gcontractProgramRelPk != 0) {
                            this.loadContractToProgramData();
                        }
                    } else {
                        this.warningMessage = this.getVariMessage(result.data.message);
                        angular.element('#contractToProgramRelWarningModal').modal('show');
                    }
                    if (!this.multiSelectProgramFindForm) {
                        this.setParamOnError();
                    }
                } else {
                    this.relationDataEdited = false;
                    this.relationNewRecord = false;
                    this.domain.contractProgramData =  angular.copy(result.data.contractProgramData);
                    this.contractToProgramRelationGridData = result.data.contractProgramData;
                    this.selectedRelation = this.contractToProgramRelationGridData[0] ? this.contractToProgramRelationGridData[0] : {};
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
        }
    }

    setParamOnError() {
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
