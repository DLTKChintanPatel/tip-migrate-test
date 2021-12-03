// LINT_TAG 32E0B20919CAD603203906E4784BA9B19F35D1477AE690AD8BC327188B2E313A
'use strict';
import $log from 'hlog';
import defectLocationToDefectRelationController from '../defectLocationToDefectRelation.controller';
import { openDefectCodeFindForm } from '../../../../../common/defectCodeFindForm/defectCodeFindForm.controller';
import GridController from '../../../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../../../grid/grid.controller';

class defectLocationToDefectRelationDefectCodeController extends defectLocationToDefectRelationController {
    constructor(defectLocationToDefectRelationDefectCodeService, dataService, $state, defectlocationtodefectrelationdomain, $stateParams, $q, $scope, $compile, $timeout) {
        super('defectLocationToDefectRelationDefectCode', dataService, defectlocationtodefectrelationdomain, defectLocationToDefectRelationDefectCodeService, $state, $stateParams, $q, $scope, $timeout);

        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = defectlocationtodefectrelationdomain;
        this.defectLocationToDefectRelationDefectCodeService = defectLocationToDefectRelationDefectCodeService;
        this.userData = this.dataService.getUser().getUserData();

        this.defectLocationToDefectRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = this.enums.MD_DEFECT_CODE_TO_DEFECT_RELATION_GRID_CONTAINER;
        this.gridListConfig = this.getListGridConfigs();

        if (this.domain.defectLocationDefectData && this.domain.defectLocationDefectData.length > 0 && this.domain.selectedDefectLocation.defectLocation == this.domain.defectLocationDefectData[0].defectLocation) {
            this.defectLocationToDefectRelationGridData = this.domain.defectLocationDefectData;
        } else if (this.domain.selectedDefectLocation) {
            this.loadDefectLocationToDefectData();
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectDefectCodeFindForm = false;
        this.continueModel = [];

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        var self = this;
        $scope.$on('DEFECT_LOCATION_CHANGED', function (event, arg) {
            self.defectLocationToDefectRelationGridData = self.domain.defectLocationDefectData;
            if (self.defectLocationToDefectRelationGridData && self.defectLocationToDefectRelationGridData.length > 0) {
                self.selectedRelation = self.defectLocationToDefectRelationGridData[0];
                let dataGrid = getGridInstance(self.gridListContainer);
                dataGrid.selectRows(self.selectedRelation, false);
            }
            self.relationDataEdited = false;
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.relationDataEdited) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#defectLocationToDefectRelWarningModal').modal('show');
            }
        });

        $scope.$on('tip:logout', () => {
            $log.info("defectLocationToDefectRelationDefectCode tip:logout");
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

    loadDefectLocationToDefectData() {
        let params = {
            "businessUnit":   this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedDefectLocation.businessUnit : this.userData.businessUnit,
            "defectLocation": this.domain.selectedDefectLocation.defectLocation,
            "queryLbu":       this.domain.usingChildren
        };
        this.dataService.getDefectLocationDefectData(params)
            .then(data => {
                $log.info('defectLocationDefectData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#defectLocationToDefectRelWarningModal').modal('show');
                } else {
                    if (data.data.defectLocationDefectData) {
                        this.domain.defectLocationDefectData = data.data.defectLocationDefectData;
                    } else {
                        this.domain.defectLocationDefectData = [];
                    }
                    this.defectLocationToDefectRelationGridData = this.domain.defectLocationDefectData;
                    this.selectedRelation = this.defectLocationToDefectRelationGridData[0] ? this.defectLocationToDefectRelationGridData[0] : {};
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
    }

    addDefectCodeRelation() {
        var self = this;
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params = {
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit,
            "gdefectLocRelPk":  0
        };
        this.defectLocationToDefectRelationGridData.push(params);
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
            "gdefectLocRelPk": this.selectedRelation.gdefectLocRelPk,
            "defectLocation":  this.domain.selectedDefectLocation.defectLocation,
            "businessUnit":    this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedDefectLocation.businessUnit : this.userData.businessUnit,
            "queryLbu":        this.domain.usingChildren,
        };
        this.dataService.deleteDefectLocationToDefectCode(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#defectLocationToDefectRelWarningModal').modal('show');
            } else {
                this.defectLocationToDefectRelationGridData = data.data.defectLocationDefectData;
                this.selectedRelation = this.defectLocationToDefectRelationGridData[0] ? this.defectLocationToDefectRelationGridData[0] : {};
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    saveDefectDataRelation() {
        let data = [];
        let param = {
            "gdefectLocRelPk": 0,
            "defectCode":      this.selectedRelation.defectCode ? this.selectedRelation.defectCode.toUpperCase() : null,
            "businessUnit":    this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectDefectCodeFindForm) {
            this.saveDefectLocationToDefectRel(data);
        }
    }

    rowCancelChanges() {
        this.selectedRelationIndex = this.defectLocationToDefectRelationGridData.indexOf(this.selectedRelation);
        if (this.relationNewRecord == true) {
            this.defectLocationToDefectRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.defectLocationToDefectRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.defectLocationToDefectRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.selectedRelation = this.defectLocationToDefectRelationGridData[this.selectedRelationIndex];
                }
                let dataGrid = getGridInstance(this.gridListContainer);
                dataGrid.selectRows(this.selectedRelation, false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.defectLocationToDefectRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.defectLocationToDefectRelationDefectCodeService.getListGridColumns(this.vari[0], this.userData);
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
            if (!this.defectLocationToDefectRelationGridData || this.defectLocationToDefectRelationGridData.length == 0) {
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
                if (self.relationDataEdited == false) {
                    self.selectedRelation = e.data;
                }
                let dataGrid = getGridInstance(self.gridListContainer);
                dataGrid.selectRows(self.selectedRelation, false);

                if (self.selectedRelation.businessUnit != self.userData.businessUnit) {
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
            if (self.relationDataEdited == false) {
                self.selectedRelationCopy = angular.copy(e.data);
            }
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.defectLocationToDefectRelationGridData.indexOf(e.data);
            if (self.relationDataEdited == true && e.data != self.selectedRelation) {
                e.cancel = true;
            } else {
                self.selectedRelation = e.data;
                let dataGrid = getGridInstance(self.gridListContainer);
                dataGrid.selectRows(self.selectedRelation, false);
                self.oldRecord.gdefectLocRelPk = e.data.gdefectLocRelPk;
                self.gridDataCopyBeforeInserting = angular.copy(self.defectLocationToDefectRelationGridData);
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
                                    self.relationDataEdited = true;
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
        this.DefectGridkey = datagrid.getKeyByRowIndex(index);
        if (this.relationDataEdited && this.DefectGridkey != this.selectedRelation) {
            return;
        }
        this.gridDataCopyBeforeInserting = angular.copy(this.defectLocationToDefectRelationGridData);
        this.oldRecord = this.DefectGridkey;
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
            this.saveDefectLocationToDefectRel(data);
        } else {
            this.DefectGridkey.defectCode = data[0].defectCode;
            this.DefectGridkey.defLongDesc = data[0].defLongDesc;
            this.DefectGridkey.whoModified = this.userData.loginId;
            this.DefectGridkey.dateModified = this.getCurrentDate();
            this.DefectGridkey.businessUnit = data[0].businessUnit;
            this.DefectGridkey.origBusinessUnit = data[0].businessUnit;
            this.relationDataEdited = true;
        }
    }
    //Find Form End

    saveDefectLocationToDefectRel(data) {
        this.relationDataEdited = false;
        this.relationNewRecord = false;

        let params = {
            "gDefectLocationDefectRel": [],
            "defectLocation":           null
        };

        let exists = false;

        for (var i = 0; i < data.length; i++) {
            if (data[i].defectCode) {
                exists = false;
                for (var j = 0; j < this.defectLocationToDefectRelationGridData.length; j++) {
                    exists = false;
                    if (!this.multiSelectDefectCodeFindForm && this.gridDataCopyBeforeInserting[j].defectCode && (this.gridDataCopyBeforeInserting[j].defectCode == data[i].defectCode)) {
                        exists = true;
                        break;
                    } else if (this.multiSelectDefectCodeFindForm && this.defectLocationToDefectRelationGridData[j].defectCode == data[i].defectCode) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    var defectLocationProgramRel = {
                        "gdefectLocRelPk":  0,
                        "defectLocation":   this.domain.selectedDefectLocation.defectLocation,
                        "defectCode":       data[i].defectCode,
                        "whoModified":      this.userData.loginId,
                        "dateModified":     this.getCurrentDate(),
                        "businessUnit":     data[i].businessUnit,
                        "origBusinessUnit": data[i].businessUnit,
                    };
                    params.gDefectLocationDefectRel.push(defectLocationProgramRel);
                    params.oldRecordKey = this.oldRecord.gdefectLocRelPk ? this.oldRecord.gdefectLocRelPk : 0;
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_DEFECT_LOCATION_TO_PROGRAM_REL_EXIST;
                    angular.element('#defectLocationToDefectRelWarningModal').modal('show');
                    if (data[i].gdefectLocRelPk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectDefectCodeFindForm = false;
                    }
                }
                params.defectLocation = this.domain.selectedDefectLocation.defectLocation;
            } else {
                exists = true;
                this.warningMessage = this.vari[0].ENTER_VALID_DEFECT_CODE;
                angular.element('#defectLocationToDefectRelWarningModal').modal('show');
                this.setParamOnError();
            }
        }
        if (!exists) {
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedDefectLocation.businessUnit : this.userData.businessUnit,
            params.queryLbu = this.domain.usingChildren;
            this.dataService.saveDefectLocationToDefectCode(params).then(data_ => {
                if (data_.data.message) {
                    if (data_.data.message == "ENTER_VALID_DEFECT_CODE") {
                        this.warningMessage = this.vari[0].ENTER_VALID_DEFECT_CODE;
                        angular.element('#defectLocationToDefectRelWarningModal').modal('show');
                        if (this.oldRecord.gdefectLocRelPk != 0) {
                            this.loadDefectLocationToDefectData();
                        }
                    } else {
                        this.warningMessage = this.getVariMessage(result.data.message);
                        angular.element('#defectLocationToDefectRelWarningModal').modal('show');
                    }
                    if (!this.multiSelectProgramFindForm) {
                        this.setParamOnError();
                    }
                } else {
                    if (this.multiSelectDefectCodeFindForm) {
                        this.relationDataEdited = false;
                        this.relationNewRecord = false;
                        this.multiSelectDefectCodeFindForm = false;
                    }
                    this.defectLocationToDefectRelationGridData = data_.data.defectLocationDefectData;
                    this.selectedRelation = this.defectLocationToDefectRelationGridData[0] ? this.defectLocationToDefectRelationGridData[0] : {};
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

export default defectLocationToDefectRelationDefectCodeController;
