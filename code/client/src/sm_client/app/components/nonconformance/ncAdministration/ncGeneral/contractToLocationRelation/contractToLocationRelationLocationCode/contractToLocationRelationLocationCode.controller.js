// LINT_TAG B78C275F47256DC55A7800BD3D1E44264F4BBE052B2FB4CF82669F19871D8682
'use strict';
import $log from 'hlog';
import contractToLocationRelationController from '../contractToLocationRelation.controller';
import { openLocationFindForm } from '../../../../../common/locationFindForm/locationFindForm.controller';
import GridController from '../../../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../../../grid/grid.controller';

class contractToLocationRelationLocationCodeController extends contractToLocationRelationController {
    constructor(contractToLocationRelationLocationCodeService, dataService, $state, contracttolocationrelationdomain, $stateParams, $q, $scope, $compile, $timeout) {
        super('contractToLocationRelationLocationCode', dataService, contracttolocationrelationdomain, contractToLocationRelationLocationCodeService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = contracttolocationrelationdomain;
        this.contractToLocationRelationLocationCodeService = contractToLocationRelationLocationCodeService;
        this.userData = this.dataService.getUser().getUserData();

        this.contractToLocationRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = this.enums.MD_CONTRACT_CODE_TO_LOCATION_RELATION_GRID_CONTAINER;
        this.gridListConfig = this.getListGridConfigs();

        if (this.domain.contractLocationData && this.domain.contractLocationData.length > 0 && this.domain.selectedContract.contract == this.domain.contractLocationData[0].contract) {
            this.contractToLocationRelationGridData = this.domain.contractLocationData;
        } else if (this.domain.selectedContract) {
            this.loadContractToLocationData();
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectLocationFindForm = false;
        this.continueModel = [];

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        var self = this;
        $scope.$on('CONTRACT_CHANGED', function (event, arg) {
            self.contractToLocationRelationGridData = self.domain.contractLocationData;
            if (self.contractToLocationRelationGridData && self.contractToLocationRelationGridData.length > 0) {
                self.selectedRelation = self.contractToLocationRelationGridData[0];
                let dataGrid = getGridInstance(self.gridListContainer);
                dataGrid.selectRows(self.selectedRelation, false);
            }
            self.relationDataEdited = false;
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.relationDataEdited) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#contractToLocationRelWarningModal').modal('show');
            }
        });

        $scope.$on('tip:logout', () => {
            $log.info("contractToLocationRelationLocationCode tip:logout");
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

    loadContractToLocationData() {
        let params = {
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedContract.businessUnit : this.userData.businessUnit,
            "contract":     this.domain.selectedContract.contract,
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getContractLocationData(params)
            .then(data => {
                $log.info('contractLocationData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#contractToLocationRelWarningModal').modal('show');
                } else {
                    if (data.data.contractLocationData) {
                        this.domain.contractLocationData = data.data.contractLocationData;
                    } else {
                        this.domain.contractLocationData = [];
                    }
                    this.contractToLocationRelationGridData = this.domain.contractLocationData;
                    this.selectedRelation = this.contractToLocationRelationGridData[0] ? this.contractToLocationRelationGridData[0] : {};
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
    }

    addLocationCodeRelation() {
        var self = this;
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params = {
            "origBusinessUnit":       this.userData.businessUnit,
            "businessUnit":           this.userData.businessUnit,
            "gcontractLocationRelPk": 0
        };
        this.contractToLocationRelationGridData.push(params);
        this.selectedRelation = params;
        this.newRec = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.selectedRelation, false);
    }

    deleteLocationCodeRelation() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#yesNoPartNumberRelWarningModal').modal('show');
    }

    modelClickYes() {
        this.deleteRelation();
    }

    deleteRelation() {
        let params = {
            "gcontractLocationRelPk": this.selectedRelation.gcontractLocationRelPk,
            "contract":               this.domain.selectedContract.contract,
            "businessUnit":           this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedContract.businessUnit : this.userData.businessUnit,
            "queryLbu":               this.domain.usingChildren,
        };
        this.dataService.deleteContractToLocationCode(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#contractToLocationRelWarningModal').modal('show');
            } else {
                this.contractToLocationRelationGridData = data.data.contractLocationData;
                this.selectedRelation = this.contractToLocationRelationGridData[0] ? this.contractToLocationRelationGridData[0] : {};
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    saveLocationDataRelation() {
        let data = [];
        let param = {
            "gcontractLocationRelPk": 0,
            "locateCode":             this.selectedRelation.locateCode ? this.selectedRelation.locateCode.toUpperCase() : null,
            "businessUnit":           this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectLocationFindForm) {
            this.saveContractToLocationRel(data);
        }
    }

    rowCancelChanges() {
        this.selectedRelationIndex = this.contractToLocationRelationGridData.indexOf(this.selectedRelation);
        if (this.relationNewRecord == true) {
            this.contractToLocationRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.contractToLocationRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.contractToLocationRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.selectedRelation = this.contractToLocationRelationGridData[this.selectedRelationIndex];
                }
                let dataGrid = getGridInstance(this.gridListContainer);
                dataGrid.selectRows(this.selectedRelation, false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.contractToLocationRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.contractToLocationRelationLocationCodeService.getListGridColumns(this.vari[0]);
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
            if (!this.contractToLocationRelationGridData || this.contractToLocationRelationGridData.length == 0) {
                self.selectedRelation = null;
            } else if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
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
                if ((e.data && e.data.businessUnit != self.userData.businessUnit) || self.domain.screenIsViewOnly) {
                    self.disableDeleteButton = true;
                    e.component.columnOption("locateCode", "allowEditing", false);
                } else {
                    self.disableDeleteButton = false;
                    e.component.columnOption("locateCode", "allowEditing", true);
                }
            }
        };

        gridConfig.onCellClick = (e) => {
            if (self.relationDataEdited == false) {
                self.selectedRelation = e.data;
            }
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || self.domain.screenIsViewOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption("locateCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("locateCode", "allowEditing", true);
            }

            if (self.relationDataEdited == false) {
                self.selectedRelationCopy = angular.copy(e.data);
            } else {
                e.cancel = true;
            }
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.contractToLocationRelationGridData.indexOf(e.data);
            if (self.relationDataEdited == true && e.data != self.selectedRelation) {
                e.cancel = true;
            } else {
                self.selectedRelation = e.data;
                let dataGrid = getGridInstance(self.gridListContainer);
                dataGrid.selectRows(self.selectedRelation, false);
                self.oldRecord.gcontractLocationRelPk = e.data.gcontractLocationRelPk;
                self.gridDataCopyBeforeInserting = angular.copy(self.contractToLocationRelationGridData);
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'locateCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.locateCode) {
                            container.append(`${options.data.locateCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.screenIsViewOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridLocationFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.locateCode,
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
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openGridLocationFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].ENTER_VALID_LOCATION_CODE
                        },
                    ];
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            // if (e.dataField == "locateCode") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         e.row.data.locateCode = args.value;
            //         self.relationDataEdited = true;
            //     };
            // }
        };

        return gridConfig;
    }

    //Find Form Start
    openGridLocationFindForm(index) {
        let datagrid = getGridInstance(this.gridListContainer);
        this.LocationGridkey = datagrid.getKeyByRowIndex(index);
        if (this.relationDataEdited && this.LocationGridkey != this.selectedRelation) {
            return;
        }
        this.gridDataCopyBeforeInserting = angular.copy(this.contractToLocationRelationGridData);
        this.oldRecord = this.LocationGridkey;

        let findFormParams = {};
        findFormParams.moduleType = "NC";

        this.multiSelectLocationFindForm = false;
        angular.element('#locationQuery').modal('show');
        openLocationFindForm(this, findFormParams, false);
    }

    openLocationFindForm() {
        angular.element('#locationQuery').modal('show');
        let findFormParams = {};
        findFormParams.moduleType = "NC";

        this.multiSelectLocationFindForm = true;
        openLocationFindForm(this, findFormParams, true);
    }

    locationFindFormGridClickOK(data) {
        angular.element('#locationQuery').modal('hide');
        if (this.multiSelectLocationFindForm) {
            this.saveContractToLocationRel(data);
        } else {
            this.LocationGridkey.locateCode = data[0].locateCode;
            this.LocationGridkey.locateCodeDesc = data[0].locateCodeDesc;
            this.LocationGridkey.whoModified = this.userData.loginId;
            this.LocationGridkey.dateRevised = this.getCurrentDate();
            this.LocationGridkey.businessUnit = data[0].businessUnit;
            this.LocationGridkey.origBusinessUnit = data[0].businessUnit;
            this.relationDataEdited = true;
        }
    }
    //Find Form End

    saveContractToLocationRel(data) {
        this.relationDataEdited = false;
        this.relationNewRecord = false;

        let params = {
            "gContractLocationRel": [],
            "contract":             null
        };

        let exists = false;

        for (var i = 0; i < data.length; i++) {
            if (data[i].locateCode) {
                exists = false;
                for (var j = 0; j < this.contractToLocationRelationGridData.length; j++) {
                    exists = false;

                    if (!this.multiSelectLocationFindForm && this.gridDataCopyBeforeInserting[j].locateCode && (this.gridDataCopyBeforeInserting[j].locateCode == data[i].locateCode)) {
                        exists = true;
                        break;
                    } else if (this.multiSelectLocationFindForm && this.contractToLocationRelationGridData[j].locateCode == data[i].locateCode) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    var ContractLocationRel = {
                        "gcontractLocationRelPk": 0,
                        "contract":               this.domain.selectedContract.contract,
                        "locateCode":             data[i].locateCode,
                        "whoModified":            this.userData.loginId,
                        "dateModified":           this.getCurrentDate(),
                        "businessUnit":           data[i].businessUnit,
                        "origBusinessUnit":       data[i].businessUnit,
                    };
                    params.gContractLocationRel.push(ContractLocationRel);
                    params.oldRecordKey = this.oldRecord.gcontractLocationRelPk ? this.oldRecord.gcontractLocationRelPk : 0;
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_CONTRACT_TO_LOCATION_REL_EXIST;
                    angular.element('#contractToLocationRelWarningModal').modal('show');
                    if (data[i].gcontractLocationRelPk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectLocationFindForm = false;
                    }
                }
                params.contract = this.domain.selectedContract.contract;
            } else {
                this.warningMessage = this.vari[0].ENTER_VALID_LOCATION_CODE;
                angular.element('#contractToLocationRelWarningModal').modal('show');
                exists = true;
                this.setParamOnError();
            }
        }
        if (!exists) {
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedContract.businessUnit : this.userData.businessUnit,
            params.queryLbu = this.domain.usingChildren;
            this.dataService.saveContractToLocationCode(params).then(result => {
                if (result.data.message) {
                    if (result.data.message == "ENTER_VALID_LOCATION_CODE") {
                        this.warningMessage = this.vari[0].ENTER_VALID_LOCATION_CODE;
                        angular.element('#contractToLocationRelWarningModal').modal('show');
                        if (this.oldRecord.gcontractLocationRelPk != 0) {
                            this.loadContractToLocationData();
                        }
                    } else {
                        this.warningMessage = this.getVariMessage(result.data.message);
                        angular.element('#contractToLocationRelWarningModal').modal('show');
                    }
                    if (!this.multiSelectProgramFindForm) {
                        this.setParamOnError();
                    }
                } else {
                    if (this.multiSelectLocationFindForm) {
                        this.relationDataEdited = false;
                        this.relationNewRecord = false;
                        this.multiSelectLocationFindForm = false;
                    }
                    this.contractToLocationRelationGridData = result.data.contractLocationData;
                    this.selectedRelation = this.contractToLocationRelationGridData[0] ? this.contractToLocationRelationGridData[0] : {};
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

export default contractToLocationRelationLocationCodeController;
