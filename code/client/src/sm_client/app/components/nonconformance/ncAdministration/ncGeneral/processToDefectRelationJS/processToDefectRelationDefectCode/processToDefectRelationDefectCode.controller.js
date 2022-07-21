// LINT_TAG D9AE6ABEC9F4E129E28565E4AA0C7CCC527F201ED2D613F3ADFA6339428397F4
'use strict';
import $log from 'hlog';
import processToDefectRelationController from '../processToDefectRelation.controller';
import { openDefectCodeFindForm } from '../../../../../common/defectCodeFindForm/defectCodeFindForm.controller';
import GridController from '../../../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../../../grid/grid.controller';

class processToDefectRelationDefectCodeController extends processToDefectRelationController {
    constructor(processToDefectRelationDefectCodeService, dataService, $state, peocesstodefectrelationdomain, $stateParams, $q, $scope, $compile, $timeout) {
        super('processToDefectRelationDefectCode', dataService, peocesstodefectrelationdomain, processToDefectRelationDefectCodeService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = peocesstodefectrelationdomain;
        this.processToDefectRelationDefectCodeService = processToDefectRelationDefectCodeService;
        this.userData = this.dataService.getUser().getUserData();

        this.processToDefectRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();

        if (this.domain.processDefectData && this.domain.processDefectData.length > 0) {
            this.processToDefectRelationGridData = this.domain.processDefectData;
        } else if (this.domain.selectedProcess) {
            this.loadProcessToDefectData();
        }

        this.relationDataEdited = false;
        this.domain.recordEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectDefectFindForm = false;
        this.newRec = 0;
        this.continueModel = [];

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        var self = this;
        $scope.$on('PROCESS_CODE_CHANGED', function (event, arg) {
            self.processToDefectRelationGridData = self.domain.processDefectData;
            if (self.processToDefectRelationGridData && self.processToDefectRelationGridData.length > 0) {
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.processToDefectRelationGridData[self.selectedRelationIndex];
                let dataGrid = getGridInstance(self.gridListContainer);
                dataGrid.selectRows(self.selectedRelation, false);
            }
            self.relationDataEdited = false;
            self.domain.recordEdited = false;
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.relationDataEdited) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#processToDefectRelWarningModal').modal('show');
            }
        });

        $scope.$on('tip:logout', () => {
            $log.info("processToDefectRelationDefectCode tip:logout");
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

    loadProcessToDefectData() {
        let params = {
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedProcess.businessUnit : this.userData.businessUnit,
            "processCode":  this.domain.selectedProcess.processCode,
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getProcessDefectData(params)
            .then(data => {
                $log.info('ProcessDefectData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#processToDefectRelWarningModal').modal('show');
                } else {
                    if (data.data.processDefectData) {
                        this.domain.processDefectData = data.data.processDefectData;
                    } else {
                        this.domain.processDefectData = [];
                    }

                    this.processToDefectRelationGridData = this.domain.processDefectData;
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
    }

    addDefectCodeRelation() {
        var self = this;
        this.relationDataEdited = true;
        this.domain.recordEdited = true;
        this.relationNewRecord = true;
        let params = {
            "origBusinessUnit":      this.userData.businessUnit,
            "businessUnit":          this.userData.businessUnit,
            "gprocessToDefectRelPk": 0
        };
        this.processToDefectRelationGridData.push(params);
        this.selectedRelationIndex = this.processToDefectRelationGridData.length - 1;
        this.selectedRelation = this.processToDefectRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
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
            "gprocessToDefectRelPk": this.selectedRelation.gprocessToDefectRelPk,
            "processCode":           this.domain.selectedProcess.processCode,
            "businessUnit":          this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedProcess.businessUnit : this.userData.businessUnit,
            "queryLbu":              this.domain.usingChildren,
        };
        this.dataService.deleteProcessToDefectCode(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#processToDefectRelWarningModal').modal('show');
            } else {
                this.processToDefectRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.processToDefectRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.processToDefectRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.processToDefectRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = getGridInstance(this.gridListContainer);
                    dataGrid.selectRows(this.selectedRelation, false);
                }
                this.processToDefectRelationGridData = data.data.processDefectData;
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    saveDefectDataRelation() {
        let data = [];
        let param = {
            "gprocessToDefectRelPk": 0,
            "defectCode":            this.selectedRelation.defectCode ? this.selectedRelation.defectCode.toUpperCase() : null,
            "businessUnit":          this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectDefectFindForm) {
            this.saveProcessToDefectRel(data);
        }
    }

    rowCancelChanges() {
        if (this.relationNewRecord == true) {
            this.processToDefectRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.processToDefectRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.processToDefectRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
                    this.selectedRelation = this.processToDefectRelationGridData[this.selectedRelationIndex];
                }
                let dataGrid = getGridInstance(this.gridListContainer);
                dataGrid.selectRows(this.selectedRelation, false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.processToDefectRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }

        this.relationDataEdited = false;
        this.domain.recordEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.processToDefectRelationDefectCodeService.getListGridColumns(this.vari[0], this.userData);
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
            var keys = e.component.getSelectedRowKeys();
            if (!this.processToDefectRelationGridData || this.processToDefectRelationGridData.length == 0) {
                self.selectedRelation = null;
            } else if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes(0);
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.processToDefectRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.newRec);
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
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.processToDefectRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.processToDefectRelationGridData[self.selectedRelationIndex];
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
                e.component.columnOption("defectCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("defectCode", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.processToDefectRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            self.selectedRelationCopy = angular.copy(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.processToDefectRelationGridData.indexOf(e.data);
            if (self.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
            self.oldRecord.gprocessToDefectRelPk = e.data.gprocessToDefectRelPk;
            self.gridDataCopyBeforeInserting = angular.copy(self.processToDefectRelationGridData);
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
                                    self.relationDataEdited = true;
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
            //         self.relationDataEdited = true;
            //     };
            // }
        };

        return gridConfig;
    }

    //Find Form Start
    openGridDefectCodeFindForm(index) {
        let datagrid = getGridInstance(this.gridListContainer);
        this.LocationGridkey = datagrid.getKeyByRowIndex(index);
        this.gridDataCopyBeforeInserting = angular.copy(this.processToDefectRelationGridData);
        this.oldRecord = this.LocationGridkey;

        let findFormParams = {};
        findFormParams.moduleType = "NC";

        this.multiSelectDefectFindForm = false;
        angular.element('#defectCodeFindForm').modal('show');
        openDefectCodeFindForm(this, findFormParams, false);
    }

    openDefectCodeFindForm() {
        angular.element('#defectCodeFindForm').modal('show');
        let findFormParams = {};
        findFormParams.moduleType = "NC";

        this.multiSelectDefectFindForm = true;
        openDefectCodeFindForm(this, findFormParams, true);
    }

    defectCodeFindFormGridClickOK(data) {
        angular.element('#defectCodeFindForm').modal('hide');
        if (this.multiSelectDefectFindForm) {
            this.saveProcessToDefectRel(data);
        } else {
            this.LocationGridkey.defectCode = data[0].defectCode;
            this.LocationGridkey.defLongDesc = data[0].defLongDesc;
            this.LocationGridkey.whoModified = this.userData.loginId;
            this.LocationGridkey.dateModified = this.getCurrentDate();
            this.LocationGridkey.businessUnit = this.userData.businessUnit;
            this.LocationGridkey.origBusinessUnit = data[0].businessUnit;
            this.relationDataEdited = true;
            this.domain.recordEdited = true;
            this.relationNewRecord = true;
        }
    }
    //Find Form End

    saveProcessToDefectRel(data) {
        this.relationDataEdited = false;
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.newRec = this.selectedRelationIndex;

        let params = {
            "gProcessToDefectRel": [],
            "processCode":         null
        };

        let exists = false;

        for (var i = 0; i < data.length; i++) {
            if (data[i].defectCode) {
                exists = false;
                for (var j = 0; j < this.processToDefectRelationGridData.length; j++) {
                    exists = false;

                    if (!this.multiSelectDefectFindForm && this.gridDataCopyBeforeInserting[j].defectCode && (this.gridDataCopyBeforeInserting[j].defectCode == data[i].defectCode)) {
                        exists = true;
                        break;
                    } else if (this.multiSelectDefectFindForm && this.processToDefectRelationGridData[j].defectCode == data[i].defectCode) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    var ContractLocationRel = {
                        "gprocessToDefectRelPk": 0,
                        "processCode":           this.domain.selectedProcess.processCode,
                        "defectCode":            data[i].defectCode,
                        "whoModified":           this.userData.loginId,
                        "dateModified":          this.getCurrentDate(),
                        "businessUnit":          this.userData.businessUnit,
                        "origBusinessUnit":      data[i].businessUnit,
                    };
                    params.gProcessToDefectRel.push(ContractLocationRel);
                    params.oldRecordKey = this.oldRecord.gprocessToDefectRelPk ? this.oldRecord.gprocessToDefectRelPk : 0;
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_PROCESS_TO_DEFECT_REL_EXIST;
                    angular.element('#processToDefectRelWarningModal').modal('show');
                    if (data[i].gprocessToDefectRelPk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectDefectFindForm = false;
                    }
                }
                params.processCode = this.domain.selectedProcess.processCode;
            } else {
                exists = true;
                this.warningMessage = this.vari[0].ENTER_VALID_DEFECT_CODE;
                angular.element('#processToDefectRelWarningModal').modal('show');
                this.setParamOnError();
            }
        }
        if (!exists) {
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedProcess.businessUnit : this.userData.businessUnit,
            params.queryLbu = this.domain.usingChildren;
            this.dataService.saveProcessToDefectCode(params).then(result => {
                if (result.data.message) {
                    if (result.data.message == "ENTER_VALID_DEFECT_CODE") {
                        this.warningMessage = this.vari[0].ENTER_VALID_DEFECT_CODE;
                        angular.element('#processToDefectRelWarningModal').modal('show');
                        if (this.oldRecord.gprocessToDefectRelPk != 0) {
                            this.loadProcessToDefectData();
                        }
                    } else {
                        this.warningMessage = result.data.message;
                        angular.element('#processToDefectRelWarningModal').modal('show');
                    }
                    if (!this.multiSelectProgramFindForm) {
                        this.setParamOnError();
                    }
                } else {
                    if (this.multiSelectDefectFindForm) {
                        this.relationDataEdited = false;
                        this.relationDataEdited = false;
                        this.relationNewRecord = false;
                        this.multiSelectDefectFindForm = false;
                    } else {
                        this.domain.recordEdited = false;
                    }
                    this.processToDefectRelationGridData = result.data.processDefectData;
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
        }
    }

    setParamOnError() {
        this.relationDataEdited = true;
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }
    getCurrentDate() {
        let currentDate = new Date();
        currentDate = this.dateToFrmtDate(currentDate);
        return currentDate;
    }
}

export default processToDefectRelationDefectCodeController;