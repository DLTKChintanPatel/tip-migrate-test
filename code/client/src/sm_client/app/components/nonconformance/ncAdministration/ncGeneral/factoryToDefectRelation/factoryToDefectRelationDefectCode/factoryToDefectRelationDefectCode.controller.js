// LINT_TAG 7CA3EE80395DABC14D42A42FA816063BC453E75BCB1A4FA94517C7093AD16650
'use strict';
import $log from 'hlog';
import factoryToDefectRelationController from '../factoryToDefectRelation.controller';
import { openDefectCodeFindForm } from '../../../../../common/defectCodeFindForm/defectCodeFindForm.controller';
import GridController from '../../../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../../../grid/grid.controller';

class factoryToDefectRelationDefectCodeController extends factoryToDefectRelationController {
    constructor(factoryToDefectRelationDefectCodeService, dataService, $state, factorytodefectrelationdomain, $stateParams, $q, $scope, $compile, $timeout) {
        super('factoryToDefectRelationDefectCode', dataService, factorytodefectrelationdomain, factoryToDefectRelationDefectCodeService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = factorytodefectrelationdomain;
        this.factoryToDefectRelationDefectCodeService = factoryToDefectRelationDefectCodeService;
        this.userData = this.dataService.getUser().getUserData();

        this.factoryToDefectRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = this.enums.MD_FACTORY_CODE_TO_DEFECT_RELATION_GRID_CONTAINER;
        this.gridListConfig = this.getListGridConfigs();

        if (this.domain.factoryCodeDefectData && this.domain.factoryCodeDefectData.length > 0 && this.domain.selectedFactory.factoryCode == this.domain.factoryCodeDefectData[0].factoryCode) {
            this.factoryToDefectRelationGridData = this.domain.factoryCodeDefectData;
        } else if (this.domain.selectedFactory) {
            this.loadFactoryToDefectData();
        }

        this.domain.recordEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectDefectCodeFindForm = false;
        this.continueModel = [];

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        var self = this;
        $scope.$on('FACTORY_CODE_CHANGED', function (event, arg) {
            self.factoryToDefectRelationGridData = self.domain.factoryCodeDefectData;
            if (self.factoryToDefectRelationGridData && self.factoryToDefectRelationGridData.length > 0) {
                self.selectedRelation = self.factoryToDefectRelationGridData[0];
                let dataGrid = getGridInstance(self.gridListContainer);
                dataGrid.selectRows(self.selectedRelation, false);
            }
            self.domain.recordEdited = false;
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.domain.recordEdited) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#factoryCodeToDefectRelWarningModal').modal('show');
            }
        });

        $scope.$on('tip:logout', () => {
            $log.info("factoryToDefectRelationDefectCode tip:logout");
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

    loadFactoryToDefectData() {
        let params = {
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedFactory.businessUnit : this.userData.businessUnit,
            "factoryCode":  this.domain.selectedFactory.factoryCode,
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getFactoryDefectData(params)
            .then(data => {
                $log.info('factoryCodeDefectData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#factoryCodeToDefectRelWarningModal').modal('show');
                } else {
                    if (data.data.factoryDefectData) {
                        this.domain.factoryCodeDefectData = data.data.factoryDefectData;
                    } else {
                        this.domain.factoryCodeDefectData = [];
                    }
                    this.factoryToDefectRelationGridData = this.domain.factoryCodeDefectData;
                    this.selectedRelation = this.factoryToDefectRelationGridData[0] ? this.factoryToDefectRelationGridData[0] : {};
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
    }

    addDefectCodeRelation() {
        var self = this;
        this.domain.recordEdited = true;
        this.relationNewRecord = true;
        let params = {
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit,
            "gFctryDfctRelPk":  0
        };
        this.factoryToDefectRelationGridData.push(params);
        this.selectedRelation = params;
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.selectedRelation, false);
    }

    deleteDefectCodeRelation() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#yesNoDefectRelWarningModal').modal('show');
    }

    modelClickYes() {
        this.deleteRelation();
    }

    deleteRelation() {
        let params = {
            "gfctryDfctRelPk": this.selectedRelation.gfctryDfctRelPk,
            "factoryCode":     this.domain.selectedFactory.factoryCode,
            "businessUnit":    this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedFactory.businessUnit : this.userData.businessUnit,
            "queryLbu":        this.domain.usingChildren,
        };
        this.dataService.deleteFactoryToDefectCode(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#factoryCodeToDefectRelWarningModal').modal('show');
            } else {
                this.factoryToDefectRelationGridData = data.data.factoryDefectData;
                this.selectedRelation = this.factoryToDefectRelationGridData[0] ? this.factoryToDefectRelationGridData[0] : {};
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    saveDefectDataRelation() {
        let data = [];
        let param = {
            "gFctryDfctRelPk": 0,
            "defectCode":      this.selectedRelation.defectCode ? this.selectedRelation.defectCode.toUpperCase() : null,
            "businessUnit":    this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectDefectCodeFindForm) {
            this.saveFactoryToDefectRel(data);
        }
    }

    rowCancelChanges() {
        this.selectedRelationIndex = this.factoryToDefectRelationGridData.indexOf(this.selectedRelation);
        if (this.relationNewRecord == true) {
            this.factoryToDefectRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.factoryToDefectRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.factoryToDefectRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.selectedRelation = this.factoryToDefectRelationGridData[this.selectedRelationIndex];
                }
                let dataGrid = getGridInstance(this.gridListContainer);
                dataGrid.selectRows(this.selectedRelation, false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.factoryToDefectRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }

        this.domain.recordEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.factoryToDefectRelationDefectCodeService.getListGridColumns(this.vari[0], this.userData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            let dataGrid = getGridInstance(self.gridListContainer);
            var keys = e.component.getSelectedRowKeys();
            let lastSelectedRow = self.selectedRelation;
            if (!this.factoryToDefectRelationGridData || this.factoryToDefectRelationGridData.length == 0) {
                self.selectedRelation = null;
            } else if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                e.component.selectRowsByIndexes(0);
                self.selectedRelation = dataGrid.getKeyByRowIndex(0);
            } else if (lastSelectedRow) {
                dataGrid.selectRows(self.selectedRelation, false);
            }
            if ((self.selectedRelation && self.selectedRelation.businessUnit != self.userData.businessUnit) || self.domain.screenIsViewOnly || !self.selectedRelation) {
                self.disableDeleteButton = true;
                e.component.columnOption("defectCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("defectCode", "allowEditing", true);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (self.domain.recordEdited == false) {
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
            if (self.relationDataEdited == false) {
                self.selectedRelation = e.data;
            }
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || self.domain.screenIsViewOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption("defectCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("defectCode", "allowEditing", true);
            }
            if (self.domain.recordEdited == false) {
                self.selectedRelationCopy = angular.copy(e.data);
            } else {
                e.cancel = true;
            }
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.factoryToDefectRelationGridData.indexOf(e.data);
            if (self.domain.recordEdited == true && e.data != self.selectedRelation) {
                e.cancel = true;
            } else {
                self.selectedRelation = e.data;
                let dataGrid = getGridInstance(self.gridListContainer);
                dataGrid.selectRows(self.selectedRelation, false);
                self.oldRecord.gFctryDfctRelPk = e.data.gFctryDfctRelPk;
                self.gridDataCopyBeforeInserting = angular.copy(self.factoryToDefectRelationGridData);
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'defectCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.defectCode) {
                            container.append(`${options.data.defectCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.screenIsViewOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridDefectCodeFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.defectCode,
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
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openGridDefectCodeFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].ENTER_VALID_DEFECT_CODE
                        },
                    ];
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            // if (e.dataField == "defectCode") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         e.row.data.defectCode = args.value;
            //         self.domain.recordEdited = true;
            //     };
            // }
        };

        return gridConfig;
    }

    //Find Form Start
    openGridDefectCodeFindForm(index) {
        let datagrid = getGridInstance(this.gridListContainer);
        this.LocationGridkey = datagrid.getKeyByRowIndex(index);
        if (this.domain.recordEdited && this.LocationGridkey != this.selectedRelation) {
            return;
        }
        this.gridDataCopyBeforeInserting = angular.copy(this.factoryToDefectRelationGridData);
        this.oldRecord = this.LocationGridkey;

        let findFormParams = {};
        findFormParams.moduleType = "NC";

        this.multiSelectDefectCodeFindForm = false;
        angular.element('#defectCodeFindForm').modal('show');
        openDefectCodeFindForm(this, findFormParams, false);
    }

    openDefectCodeFindForm() {
        angular.element('#defectCodeFindForm').modal('show');
        let findFormParams = {};
        findFormParams.moduleType = "NC";

        this.multiSelectDefectCodeFindForm = true;
        openDefectCodeFindForm(this, findFormParams, true);
    }

    defectCodeFindFormGridClickOK(data) {
        angular.element('#defectCodeFindForm').modal('hide');
        if (this.multiSelectDefectCodeFindForm) {
            this.saveFactoryToDefectRel(data);
        } else {
            this.LocationGridkey.defectCode = data[0].defectCode;
            this.LocationGridkey.defLongDesc = data[0].defLongDesc;
            this.LocationGridkey.whoModified = this.userData.loginId;
            this.LocationGridkey.dateModified = this.getCurrentDate();
            this.LocationGridkey.businessUnit = this.userData.businessUnit;
            this.LocationGridkey.origBusinessUnit = data[0].businessUnit;
            this.domain.recordEdited = true;
        }
    }
    //Find Form End

    saveFactoryToDefectRel(data) {
        this.domain.recordEdited = false;
        this.relationNewRecord = false;

        let params = {
            "gFctryDfctRel": [],
            "factoryCode":   null
        };

        let exists = false;

        for (var i = 0; i < data.length; i++) {
            if (data[i].defectCode) {
                exists = false;
                for (var j = 0; j < this.factoryToDefectRelationGridData.length; j++) {
                    exists = false;

                    if (!this.multiSelectDefectCodeFindForm && this.gridDataCopyBeforeInserting[j].defectCode && (this.gridDataCopyBeforeInserting[j].defectCode == data[i].defectCode)) {
                        exists = true;
                        break;
                    } else if (this.multiSelectDefectCodeFindForm && this.factoryToDefectRelationGridData[j].defectCode == data[i].defectCode) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    var FactoryDefectRel = {
                        "gFctryDfctRelPk":  0,
                        "factoryCode":      this.domain.selectedFactory.factoryCode,
                        "defectCode":       data[i].defectCode,
                        "whoModified":      this.userData.loginId,
                        "dateModified":     this.getCurrentDate(),
                        "businessUnit":     this.userData.businessUnit,
                        "origBusinessUnit": data[i].businessUnit,
                    };
                    params.gFctryDfctRel.push(FactoryDefectRel);
                    params.oldRecordKey = this.oldRecord.gFctryDfctRelPk ? this.oldRecord.gFctryDfctRelPk : 0;
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_FACTORY_TO_DEFECT_REL_EXIST;
                    angular.element('#factoryCodeToDefectRelWarningModal').modal('show');
                    if (data[i].gFctryDfctRelPk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectDefectCodeFindForm = false;
                    }
                }
                params.factoryCode = this.domain.selectedFactory.factoryCode;
            } else {
                exists = true;
                this.warningMessage = this.vari[0].ENTER_VALID_DEFECT_CODE;
                angular.element('#factoryCodeToDefectRelWarningModal').modal('show');
                this.setParamOnError();
            }
        }
        if (!exists) {
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedFactory.businessUnit : this.userData.businessUnit,
            params.queryLbu = this.domain.usingChildren;
            this.dataService.saveFactoryToDefectCode(params).then(result => {
                if (result.data.message) {
                    if (result.data.message == "ENTER_VALID_DEFECT_CODE") {
                        this.warningMessage = this.vari[0].ENTER_VALID_DEFECT_CODE;
                        angular.element('#factoryCodeToDefectRelWarningModal').modal('show');
                        if (this.oldRecord.gFctryDfctRelPk != 0) {
                            this.loadFactoryToDefectData();
                        }
                    } else {
                        this.warningMessage = result.data.message;
                        angular.element('#factoryCodeToDefectRelWarningModal').modal('show');
                    }
                    if (!this.multiSelectProgramFindForm) {
                        this.setParamOnError();
                    }
                } else {
                    if (this.multiSelectDefectCodeFindForm) {
                        this.domain.recordEdited = false;
                        this.relationNewRecord = false;
                        this.multiSelectDefectCodeFindForm = false;
                    }
                    this.factoryToDefectRelationGridData = result.data.factoryDefectData;
                    this.selectedRelation = this.factoryToDefectRelationGridData[0] ? this.factoryToDefectRelationGridData[0] : {};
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

export default factoryToDefectRelationDefectCodeController;