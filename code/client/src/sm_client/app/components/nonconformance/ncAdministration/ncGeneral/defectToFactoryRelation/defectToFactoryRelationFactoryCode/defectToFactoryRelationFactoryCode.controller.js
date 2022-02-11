// LINT_TAG 9A401D594F9126D7B48CAF01BFC8708C471F7D58271DB4E644351E53F07CC601
'use strict';
import $log from 'hlog';
import defectToFactoryRelationController from '../defectToFactoryRelation.controller';
import { openFactoryFindForm } from '../../../../../common/factoryFindForm/factoryFindForm.controller';
import GridController from '../../../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../../../grid/grid.controller';

class defectToFactoryRelationFactoryCodeController extends defectToFactoryRelationController {
    constructor(defectToFactoryRelationFactoryCodeService, dataService, $state, defecttofactoryrelationdomain, $stateParams, $q, $scope, $compile, $timeout) {
        super('defectToFactoryRelationFactoryCode', dataService, defecttofactoryrelationdomain, defectToFactoryRelationFactoryCodeService, $state, $stateParams, $q, $scope, $timeout);

        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = defecttofactoryrelationdomain;
        this.defectToFactoryRelationFactoryCodeService = defectToFactoryRelationFactoryCodeService;
        this.userData = this.dataService.getUser().getUserData();

        this.defectToFactoryRelationGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();

        if (this.domain.defectFactoryData && this.domain.defectFactoryData.length > 0
                && this.domain.defectFactoryData[0].defectCode == this.domain.selectedDefect.defectCode) {
            this.defectToFactoryRelationGridData = this.domain.defectFactoryData;
        } else if (this.domain.selectedDefect) {
            this.loadDefectToFactoryData();
        }

        this.domain.recordEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectFactoryFindForm = false;
        this.newRec = 0;
        this.continueModel = [];

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        var self = this;
        $scope.$on('DEFECT_CODE_CHANGED', function (event, arg) {
            self.defectToFactoryRelationGridData = self.domain.defectFactoryData;
            if (self.defectToFactoryRelationGridData && self.defectToFactoryRelationGridData.length > 0) {
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.defectToFactoryRelationGridData[self.selectedRelationIndex];
                let dataGrid = getGridInstance(self.gridListContainer);
                dataGrid.selectRows(self.selectedRelation, false);
            }
            self.domain.recordEdited = false;
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.domain.recordEdited) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#defectToFactoryRelWarningModal').modal('show');
            }
        });

        $scope.$on('tip:logout', () => {
            $log.info("defectToFactoryRelationFactoryCode tip:logout");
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

    loadDefectToFactoryData() {
        let params = {
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedDefect.businessUnit : this.userData.businessUnit,
            "defectCode":   this.domain.selectedDefect.defectCode,
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getDefectFactoryData(params)
            .then(data => {
                $log.info('defectFactoryData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#defectToFactoryRelWarningModal').modal('show');
                } else {
                    if (data.data.defectFactoryData) {
                        this.domain.defectFactoryData = data.data.defectFactoryData;
                    } else {
                        this.domain.defectFactoryData = [];
                    }
                    this.defectToFactoryRelationGridData = this.domain.defectFactoryData;
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
    }

    addFactoryCodeRelation() {
        var self = this;
        this.domain.recordEdited = true;
        this.relationNewRecord = true;
        let params = {
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit,
            "gfctryDfctRelPk":  0
        };
        this.defectToFactoryRelationGridData.push(params);
        this.selectedRelationIndex = this.defectToFactoryRelationGridData.length - 1;
        this.selectedRelation = this.defectToFactoryRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
    }

    deleteFactoryCodeRelation() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#yesNoFactoryRelWarningModal').modal('show');
    }

    modelClickYes() {
        this.deleteRelation();
    }

    deleteRelation() {
        let params = {
            "gfctryDfctRelPk": this.selectedRelation.gfctryDfctRelPk,
            "defectCode":      this.domain.selectedDefect.defectCode,
            "businessUnit":    this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedDefect.businessUnit : this.userData.businessUnit,
            "queryLbu":        this.domain.usingChildren,
        };
        this.dataService.deleteDefectToFactoryCode(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#defectToFactoryRelWarningModal').modal('show');
            } else {
                this.defectToFactoryRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.defectToFactoryRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.defectToFactoryRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.defectToFactoryRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = getGridInstance(this.gridListContainer);
                    dataGrid.selectRows(this.selectedRelation, false);
                }
                this.defectToFactoryRelationGridData = data.data.defectFactoryData;
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    saveLocationDataRelation() {
        let data = [];
        let param = {
            "gfctryDfctRelPk": 0,
            "factoryCode":     this.selectedRelation.factoryCode ? this.selectedRelation.factoryCode.toUpperCase() : null,
            "businessUnit":    this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectFactoryFindForm) {
            this.saveDefectToFactoryRel(data);
        }
    }

    rowCancelChanges() {
        if (this.relationNewRecord == true) {
            this.defectToFactoryRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.defectToFactoryRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.defectToFactoryRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
                    this.selectedRelation = this.defectToFactoryRelationGridData[this.selectedRelationIndex];
                }
                let dataGrid = getGridInstance(this.gridListContainer);
                dataGrid.selectRows(this.selectedRelation, false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.defectToFactoryRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }

        this.domain.recordEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.defectToFactoryRelationFactoryCodeService.getListGridColumns(this.vari[0], this.userData);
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
            if (!this.defectToFactoryRelationGridData || this.defectToFactoryRelationGridData.length == 0) {
                self.selectedRelation = null;
            } else if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes(0);
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.defectToFactoryRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.newRec);
            }
            if ((self.selectedRelation && self.selectedRelation.businessUnit != self.userData.businessUnit) || self.domain.screenIsViewOnly || !self.selectedRelation) {
                self.disableDeleteButton = true;
                e.component.columnOption("factoryCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("factoryCode", "allowEditing", true);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.domain.recordEdited == false) {
                self.selectedRelationIndex = self.defectToFactoryRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.defectToFactoryRelationGridData[self.selectedRelationIndex];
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
            if ((e.data && e.data.businessUnit != self.userData.businessUnit) || self.domain.screenIsViewOnly) {
                self.disableDeleteButton = true;
                e.component.columnOption("factoryCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("factoryCode", "allowEditing", true);
            }
            if (self.domain.recordEdited == false) {
                self.newRec = self.defectToFactoryRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            self.selectedRelationCopy = angular.copy(self.selectedRelation);
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.defectToFactoryRelationGridData.indexOf(e.data);
            if (self.domain.recordEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
            self.oldRecord.gfctryDfctRelPk = e.data.gfctryDfctRelPk;
            self.gridDataCopyBeforeInserting = angular.copy(self.defectToFactoryRelationGridData);
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'factoryCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.factoryCode) {
                            container.append(`${options.data.factoryCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.domain.screenIsViewOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridFactoryFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.factoryCode,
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
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openGridFactoryFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            "type":    "required",
                            "message": self.vari[0].ENTER_VALID_FACTORY_CODE
                        },
                    ];
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            // if (e.dataField == "factoryCode") {
            //     e.editorOptions.onValueChanged = function (args) {
            //         $log.info('onValueChanged', args);
            //         e.row.data.factoryCode = args.value;
            //         self.domain.recordEdited = true;
            //     };
            // }
        };

        return gridConfig;
    }

    //Find Form Start
    openGridFactoryFindForm(index) {
        let datagrid = getGridInstance(this.gridListContainer);
        this.LocationGridkey = datagrid.getKeyByRowIndex(index);
        this.gridDataCopyBeforeInserting = angular.copy(this.defectToFactoryRelationGridData);
        this.oldRecord = this.LocationGridkey;

        let moduleType = "NC";

        this.multiSelectFactoryFindForm = false;
        angular.element('#factoryQuery').modal('show');
        openFactoryFindForm(this, moduleType, false);
    }

    openFactoryFindForm() {
        angular.element('#factoryQuery').modal('show');
        let moduleType = "NC";
        this.multiSelectFactoryFindForm = true;
        openFactoryFindForm(this, moduleType, true);
    }

    factoryFindFormGridClickOK(data) {
        angular.element('#factoryQuery').modal('hide');
        if (this.multiSelectFactoryFindForm) {
            this.saveDefectToFactoryRel(data);
        } else {
            this.LocationGridkey.factoryCode = data[0].factoryCode;
            this.LocationGridkey.factoryDesc = data[0].factoryDesc;
            this.LocationGridkey.whoModified = this.userData.loginId;
            this.LocationGridkey.dateModified = this.getCurrentDate();
            this.LocationGridkey.businessUnit = this.userData.businessUnit;
            this.LocationGridkey.origBusinessUnit = data[0].businessUnit;
            this.domain.recordEdited = true;
            this.relationNewRecord = true;
        }
    }
    //Find Form End

    saveDefectToFactoryRel(data) {
        this.domain.recordEdited = false;
        this.relationNewRecord = false;
        this.newRec = this.selectedRelationIndex;

        let params = {
            "gFctryDfctRel": [],
            "defectCode":    null
        };

        let exists = false;

        for (var i = 0; i < data.length; i++) {
            if (data[i].factoryCode) {
                exists = false;
                for (var j = 0; j < this.defectToFactoryRelationGridData.length; j++) {
                    exists = false;

                    if (!this.multiSelectFactoryFindForm && this.gridDataCopyBeforeInserting[j].factoryCode && (this.gridDataCopyBeforeInserting[j].factoryCode == data[i].factoryCode)) {
                        exists = true;
                        break;
                    } else if (this.multiSelectFactoryFindForm && this.defectToFactoryRelationGridData[j].factoryCode == data[i].factoryCode) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    var DefectFactoryRel = {
                        "gfctryDfctRelPk":  0,
                        "defectCode":       this.domain.selectedDefect.defectCode,
                        "factoryCode":      data[i].factoryCode,
                        "whoModified":      this.userData.loginId,
                        "dateModified":     this.getCurrentDate(),
                        "businessUnit":     this.userData.businessUnit,
                        "origBusinessUnit": data[i].businessUnit,
                    };
                    params.gFctryDfctRel.push(DefectFactoryRel);
                    params.oldRecordKey = this.oldRecord.gfctryDfctRelPk ? this.oldRecord.gfctryDfctRelPk : 0;
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_DEFECT_TO_FACTORY_REL_EXIST;
                    angular.element('#defectToFactoryRelWarningModal').modal('show');
                    if (data[i].gfctryDfctRelPk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectFactoryFindForm = false;
                    }
                }
                params.defectCode = this.domain.selectedDefect.defectCode;
            } else {
                exists = true;
                this.warningMessage = this.vari[0].ENTER_VALID_FACTORY_CODE;
                angular.element('#defectToFactoryRelWarningModal').modal('show');
                this.setParamOnError();
            }
        }
        if (!exists) {
            params.businessUnit = this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.selectedDefect.businessUnit : this.userData.businessUnit,
            params.queryLbu = this.domain.usingChildren;
            this.dataService.saveDefectToFactoryCode(params).then(result => {
                if (result.data.message) {
                    if (result.data.message == "ENTER_VALID_FACTORY_CODE") {
                        this.warningMessage = this.vari[0].ENTER_VALID_FACTORY_CODE;
                        angular.element('#defectToFactoryRelWarningModal').modal('show');
                        if (this.oldRecord.gfctryDfctRelPk != 0) {
                            this.loadDefectToFactoryData();
                        }
                    } else {
                        this.warningMessage = result.data.message;
                        angular.element('#defectToFactoryRelWarningModal').modal('show');
                    }
                    if (!this.multiSelectProgramFindForm) {
                        this.setParamOnError();
                    }
                } else {
                    if (this.multiSelectFactoryFindForm) {
                        this.domain.recordEdited = false;
                        this.relationNewRecord = false;
                        this.multiSelectFactoryFindForm = false;
                    }
                    this.defectToFactoryRelationGridData = result.data.defectFactoryData;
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

export default defectToFactoryRelationFactoryCodeController;