// LINT_TAG A5193A58B20FE40331DD0DBDC3996494F53303B0BD251626FD149A3DB053D0DC
'use strict';
import $log from 'hlog';
import factoryToOperationRelationController from '../factoryToOperationRelation.controller';
import { openOperationFindForm } from '../../../../../common/operationFindForm/operationFindForm.controller';
import GridController from '../../../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../../../grid/grid.controller';

class factoryToOperationRelationOperationCodeController extends factoryToOperationRelationController {
    constructor(factoryToOperationRelationOperationCodeService, dataService, $state, factorytooperationrelationdomain, $stateParams, $q, $scope, $compile, $timeout) {
        super('factoryToOperationRelationOperationCode', dataService, factorytooperationrelationdomain, factoryToOperationRelationOperationCodeService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = factorytooperationrelationdomain;
        this.factoryToOperationRelationOperationCodeService = factoryToOperationRelationOperationCodeService;
        this.userData = this.dataService.getUser().getUserData();

        this.factoryToOperationRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();

        if (this.domain.factoryOperationData && this.domain.factoryOperationData.length > 0
                && this.domain.selectedFactory.factoryCode == this.domain.factoryOperationData[0].factoryCode) {
            this.factoryToOperationRelationGridData = this.domain.factoryOperationData;
        } else if (this.domain.selectedFactory) {
            this.loadFactoryToOperationData();
        }

        this.domain.recordEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectOperationFindForm = false;
        this.newRec = 0;
        this.continueModel = [];

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        var self = this;
        $scope.$on('FACTORY_CODE_CHANGED', function (event, arg) {
            self.factoryToOperationRelationGridData = self.domain.factoryOperationData;
            if (self.factoryToOperationRelationGridData && self.factoryToOperationRelationGridData.length > 0) {
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.factoryToOperationRelationGridData[self.selectedRelationIndex];
                let dataGrid = getGridInstance(self.gridListContainer);
                dataGrid.selectRows(self.selectedRelation, false);
            }
            self.domain.recordEdited = false;
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.domain.recordEdited) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#factoryToOperationRelWarningModal').modal('show');
            }
        });

        $scope.$on('tip:logout', () => {
            $log.info("factoryToOperationRelationOperationCode tip:logout");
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

    loadFactoryToOperationData() {
        let params = {
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedFactory.businessUnit : this.userData.businessUnit,
            "factoryCode":  this.domain.selectedFactory.factoryCode,
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getFactoryOperationData(params)
            .then(data => {
                $log.info('factoryOperationData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#factoryToOperationRelWarningModal').modal('show');
                } else {
                    if (data.data.factoryOperationData.length > 0) {
                        this.domain.factoryOperationData = data.data.factoryOperationData;
                    } else {
                        this.domain.factoryOperationData = [];
                    }
                    this.factoryToOperationRelationGridData = this.domain.factoryOperationData;
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
    }

    addOperationCodeRelation() {
        var self = this;
        this.domain.recordEdited = true;
        this.relationNewRecord = true;
        let params = {
            "origBusinessUnit":       this.userData.businessUnit,
            "businessUnit":           this.userData.businessUnit,
            "gfactoryOperationRelPk": 0
        };
        this.factoryToOperationRelationGridData.push(params);
        this.selectedRelationIndex = this.factoryToOperationRelationGridData.length - 1;
        this.selectedRelation = this.factoryToOperationRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
    }

    deleteOperationCodeRelation() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#yesNoOperationRelWarningModal').modal('show');
    }

    modelClickYes() {
        this.deleteRelation();
    }

    deleteRelation() {
        let params = {
            "gfactoryOperationRelPk": this.selectedRelation.gfactoryOperationRelPk,
            "factoryCode":            this.domain.selectedFactory.factoryCode,
            "businessUnit":           this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedFactory.businessUnit : this.userData.businessUnit,
            "queryLbu":               this.domain.usingChildren,
        };
        this.dataService.deleteFactoryToOperationCode(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#factoryToOperationRelWarningModal').modal('show');
            } else {
                this.factoryToOperationRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.factoryToOperationRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.factoryToOperationRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.factoryToOperationRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = getGridInstance(this.gridListContainer);
                    dataGrid.selectRows(this.selectedRelation, false);
                }
                this.factoryToOperationRelationGridData = data.data.factoryOperationData;
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    saveOperationDataRelation() {
        let data = [];
        let param = {
            "gfactoryOperationRelPk": 0,
            "operationCode":          this.selectedRelation.operationCode ? this.selectedRelation.operationCode.toUpperCase() : null,
            "businessUnit":           this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectOperationFindForm) {
            this.saveFactoryToOperationRel(data);
        }
    }

    rowCancelChanges() {
        if (this.relationNewRecord == true) {
            this.factoryToOperationRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.factoryToOperationRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.factoryToOperationRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
                    this.selectedRelation = this.factoryToOperationRelationGridData[this.selectedRelationIndex];
                }
                let dataGrid = getGridInstance(this.gridListContainer);
                dataGrid.selectRows(this.selectedRelation, false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.factoryToOperationRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }

        this.domain.recordEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.factoryToOperationRelationOperationCodeService.getListGridColumns(this.vari[0], this.userData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (!this.factoryToOperationRelationGridData || this.factoryToOperationRelationGridData.length == 0) {
                self.selectedRelation = null;
            } else if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes(0);
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.factoryToOperationRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.newRec);
            }
            if ((self.selectedRelation && self.selectedRelation.businessUnit != self.userData.businessUnit) || self.domain.screenIsViewOnly || !self.selectedRelation) {
                self.disableDeleteButton = true;
                e.component.columnOption("operationCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("operationCode", "allowEditing", true);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.domain.recordEdited == false) {
                self.selectedRelationIndex = self.factoryToOperationRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.factoryToOperationRelationGridData[self.selectedRelationIndex];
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
            if (self.relationDataEdited == false) {
                self.selectedRelation = e.data;
            }
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || self.domain.screenIsViewOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption("operationCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("operationCode", "allowEditing", true);
            }
            if (self.domain.recordEdited == false) {
                self.newRec = self.factoryToOperationRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            self.selectedRelationCopy = angular.copy(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.factoryToOperationRelationGridData.indexOf(e.data);
            if (self.domain.recordEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
            self.oldRecord.gfactoryOperationRelPk = e.data.gfactoryOperationRelPk;
            self.gridDataCopyBeforeInserting = angular.copy(self.factoryToOperationRelationGridData);
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'operationCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.operationCode) {
                            container.append(`${options.data.operationCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.screenIsViewOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridOperationFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.operationCode,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.domain.recordEdited = true;
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.screenIsViewOnly) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openGridOperationFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].ENTER_VALID_OPERATION_CODE
                        },
                    ];
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            // if (e.dataField == "operationCode") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         e.row.data.operationCode = args.value;
            //         self.domain.recordEdited = true;
            //     };
            // }
        };

        return gridConfig;
    }

    //Find Form Start
    openGridOperationFindForm(index) {
        let datagrid = getGridInstance(this.gridListContainer);
        this.OperationGridkey = datagrid.getKeyByRowIndex(index);
        this.gridDataCopyBeforeInserting = angular.copy(this.factoryToOperationRelationGridData);
        this.oldRecord = this.OperationGridkey;

        let findFormParams = {};
        findFormParams.appliesTo = [];
        findFormParams.appliesTo.push("APPLIES_TO_NC");

        this.multiSelectOperationFindForm = false;
        angular.element('#OperationFind').modal('show');
        openOperationFindForm(this, findFormParams, false);
    }

    openOperationFindForm() {
        angular.element('#OperationFind').modal('show');
        let findFormParams = {};
        findFormParams.appliesTo = [];
        findFormParams.appliesTo.push("APPLIES_TO_NC");

        this.multiSelectOperationFindForm = true;
        openOperationFindForm(this, findFormParams, true);
    }

    selectOperationFind(data) {
        angular.element('#OperationFind').modal('hide');
        if (this.multiSelectOperationFindForm) {
            this.saveFactoryToOperationRel(data);
        } else {
            this.OperationGridkey.operationCode = data[0].operationCode;
            this.OperationGridkey.operationDesc = data[0].operationDesc;
            this.OperationGridkey.whoModified = this.userData.loginId;
            this.OperationGridkey.dateModified = this.getCurrentDate();
            this.OperationGridkey.businessUnit = this.userData.businessUnit;
            this.OperationGridkey.origBusinessUnit = data[0].businessUnit;
            this.domain.recordEdited = true;
            this.relationNewRecord = true;
        }
    }
    //Find Form End

    saveFactoryToOperationRel(data) {
        this.domain.recordEdited = false;
        this.relationNewRecord = false;
        this.newRec = this.selectedRelationIndex;

        let params = {
            "gFactoryOperationRel": [],
            "factoryCode":          null
        };

        let exists = false;

        for (var i = 0; i < data.length; i++) {
            if (data[i].operationCode) {
                exists = false;
                for (var j = 0; j < this.factoryToOperationRelationGridData.length; j++) {
                    exists = false;

                    if (!this.multiSelectOperationFindForm && this.gridDataCopyBeforeInserting[j].operationCode && (this.gridDataCopyBeforeInserting[j].operationCode == data[i].operationCode)) {
                        exists = true;
                        break;
                    } else if (this.multiSelectOperationFindForm && this.factoryToOperationRelationGridData[j].operationCode == data[i].operationCode) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    var FactoryOperationRel = {
                        "gfactoryOperationRelPk": 0,
                        "factoryCode":            this.domain.selectedFactory.factoryCode,
                        "operationCode":          data[i].operationCode,
                        "whoModified":            this.userData.loginId,
                        "dateModified":           this.getCurrentDate(),
                        "businessUnit":           this.userData.businessUnit,
                        "origBusinessUnit":       data[i].businessUnit,
                    };
                    params.gFactoryOperationRel.push(FactoryOperationRel);
                    params.oldRecordKey = this.oldRecord.gfactoryOperationRelPk ? this.oldRecord.gfactoryOperationRelPk : 0;
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_FACTORY_TO_OPERATION_REL_EXIST;
                    angular.element('#factoryToOperationRelWarningModal').modal('show');
                    if (data[i].gfactoryOperationRelPk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectOperationFindForm = false;
                    }
                }
                params.factoryCode = this.domain.selectedFactory.factoryCode;
            } else {
                exists = true;
                this.warningMessage = this.vari[0].ENTER_VALID_OPERATION_CODE;
                angular.element('#factoryToOperationRelWarningModal').modal('show');
                this.setParamOnError();
            }
        }
        if (!exists) {
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedFactory.businessUnit : this.userData.businessUnit,
            params.queryLbu = this.domain.usingChildren;
            this.dataService.saveFactoryToOperationCode(params).then(result => {
                if (result.data.message) {
                    if (result.data.message == "ENTER_VALID_OPERATION_CODE") {
                        this.warningMessage = this.vari[0].ENTER_VALID_OPERATION_CODE;
                        angular.element('#factoryToOperationRelWarningModal').modal('show');
                        if (this.oldRecord.gfactoryOperationRelPk != 0) {
                            this.loadFactoryToOperationData();
                        }
                    } else {
                        this.warningMessage = result.data.message;
                        angular.element('#factoryToOperationRelWarningModal').modal('show');
                    }
                    if (!this.multiSelectProgramFindForm) {
                        this.setParamOnError();
                    }
                } else {
                    if (this.multiSelectOperationFindForm) {
                        this.domain.recordEdited = false;
                        this.relationNewRecord = false;
                        this.multiSelectOperationFindForm = false;
                    }
                    this.factoryToOperationRelationGridData = result.data.factoryOperationData;
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
        }
    }

    setParamOnError() {
        this.domain.recordEdited = true;
        this.relationNewRecord = true;
    }
    getCurrentDate() {
        let currentDate = new Date();
        currentDate = this.dateToFrmtDate(currentDate);
        return currentDate;
    }
}

export default factoryToOperationRelationOperationCodeController;