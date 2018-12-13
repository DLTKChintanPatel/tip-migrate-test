// LINT_TAG 4EFD19FF3C89E8362B24F97BD35ABB42EDFFE64415F2993B0D1325EE9FB0179B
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
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();

        if (this.domain.factoryCodeDefectData && this.domain.factoryCodeDefectData.length > 0) {
            this.factoryToDefectRelationGridData = this.domain.factoryCodeDefectData;
        } else if (this.domain.selectedFactory) {
            this.loadFactoryToDefectData();
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.disableDeleteButton = false;
        this.multiSelectDefectCodeFindForm = false;
        this.newRec = 0;
        this.continueModel = [];

        if (!this.vari) {
            this.initLanguage($timeout);
        }


        var self = this;
        $scope.$on('FACTORY_CODE_CHANGED', function (event, arg) {
            self.factoryToDefectRelationGridData = self.domain.factoryCodeDefectData;
            if (self.factoryToDefectRelationGridData && self.factoryToDefectRelationGridData.length > 0) {
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.factoryToDefectRelationGridData[self.selectedRelationIndex];
                let dataGrid = getGridInstance(self.gridListContainer);
                dataGrid.selectRows(self.selectedRelation, false);
            }
            self.relationDataEdited = false;
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.relationDataEdited) {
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
            businessUnit: this.userData.businessUnit,
            factoryCode: this.domain.selectedFactory.factoryCode,
        }
        this.dataService.getFactoryDefectData(params)
            .then(data => {
                $log.info('factoryCodeDefectData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#factoryCodeToDefectRelWarningModal').modal('show');
                }
                else {
                    if (data.data.factoryDefectData) {
                        this.domain.factoryCodeDefectData = data.data.factoryDefectData;
                    } else {
                        this.domain.factoryCodeDefectData = [];
                    }
                    this.factoryToDefectRelationGridData = this.domain.factoryCodeDefectData;
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
    }

    addDefectCodeRelation() {
        var self = this;
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params = {
            origBusinessUnit: this.userData.businessUnit,
            businessUnit: this.userData.businessUnit,
            gFctryDfctRelPk: 0
        }
        this.factoryToDefectRelationGridData.push(params);
        this.selectedRelationIndex = this.factoryToDefectRelationGridData.length - 1;
        this.selectedRelation = this.factoryToDefectRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
    }

    deleteDefectCodeRelation() {
        this.warningMessage = this.vari[0].DELETE_REC_YES_NO;
        angular.element('#yesNoDefectRelWarningModal').modal('show');
    }

    modelClickYes() {
        this.deleteRelation();
    }

    deleteRelation() {
        let params = {
            "gfctryDfctRelPk": this.selectedRelation.gfctryDfctRelPk,
            "factoryCode": this.domain.selectedFactory.factoryCode
        };
        this.dataService.deleteFactoryToDefectCode(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#factoryCodeToDefectRelWarningModal').modal('show');
            } else {
                this.factoryToDefectRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.factoryToDefectRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.factoryToDefectRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.factoryToDefectRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = getGridInstance(this.gridListContainer);
                    dataGrid.selectRows(this.selectedRelation, false);
                }
                this.factoryToDefectRelationGridData = data.data.factoryDefectData;
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    saveDefectDataRelation() {
        let data = [];
        let param = {
            "gFctryDfctRelPk": 0,
            "defectCode": this.selectedRelation.defectCode ? this.selectedRelation.defectCode.toUpperCase() : null,
            "businessUnit": this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectDefectCodeFindForm) {
            this.saveFactoryToDefectRel(data);
        }
    }

    rowCancelChanges() {
        if (this.relationNewRecord == true) {
            this.factoryToDefectRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.factoryToDefectRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.factoryToDefectRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
                    this.selectedRelation = this.factoryToDefectRelationGridData[this.selectedRelationIndex];
                }
                let dataGrid = getGridInstance(this.gridListContainer);
                dataGrid.selectRows(this.selectedRelation, false);
            }
        } else {
            this.selectedRelation = this.selectedRelationCopy;
            this.factoryToDefectRelationGridData[this.selectedRelationIndex] = this.selectedRelationCopy;
        }

        this.relationDataEdited = false;
        this.relationNewRecord = false;
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.factoryToDefectRelationDefectCodeService.getListGridColumns(this.vari[0], this.userData);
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
                self.selectedRelation = self.factoryToDefectRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.newRec);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.factoryToDefectRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.factoryToDefectRelationGridData[self.selectedRelationIndex];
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
                e.component.columnOption("defectCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("defectCode", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.factoryToDefectRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            self.selectedRelationCopy = angular.copy(self.selectedRelation);

        }

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.factoryToDefectRelationGridData.indexOf(e.data);
            if (self.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
            self.oldRecord.gFctryDfctRelPk = e.data.gFctryDfctRelPk;
            self.gridDataCopyBeforeInserting = angular.copy(self.factoryToDefectRelationGridData);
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
                        if (options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridDefectCodeFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            type: "required",
                            message: self.vari[0].ENTER_VALID_DEFECT_CODE
                        },
                    ];
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            if (e.dataField == "defectCode") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.defectCode = args.value;
                    self.relationDataEdited = true;
                };
            }
        };


        return gridConfig;
    }

    //Find Form Start
    openGridDefectCodeFindForm(index) {

        let datagrid = getGridInstance(this.gridListContainer);
        this.LocationGridkey = datagrid.getKeyByRowIndex(index);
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
            this.LocationGridkey.businessUnit = data[0].businessUnit;
            this.LocationGridkey.origBusinessUnit = data[0].businessUnit;
            this.relationDataEdited = true;
            this.relationNewRecord = true;
        }

    }
    //Find Form End

    saveFactoryToDefectRel(data) {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.newRec = this.selectedRelationIndex;

        let params = {
            "gFctryDfctRel": [],
            "factoryCode": null
        };
        for (var i = 0; i < data.length; i++) {
            if(data[i].defectCode){
                var exists = false;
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
                        "gFctryDfctRelPk": 0,
                        "factoryCode": this.domain.selectedFactory.factoryCode,
                        "defectCode": data[i].defectCode,
                        "whoModified": this.userData.loginId,
                        "dateModified": this.getCurrentDate(),
                        "businessUnit": data[i].businessUnit,
                        "origBusinessUnit": data[i].businessUnit,
                    };
                    params.gFctryDfctRel.push(FactoryDefectRel);
                    params.oldRecordKey = this.oldRecord.gFctryDfctRelPk ? this.oldRecord.gFctryDfctRelPk : 0;
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_FACTORY_TO_DEFECT_REL_EXIST
                    angular.element('#factoryCodeToDefectRelWarningModal').modal('show');
                    if (data[i].gFctryDfctRelPk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectDefectCodeFindForm = false;
                    }
    
                }
                params.factoryCode = this.domain.selectedFactory.factoryCode;
            }else{
                var exists = true;
                this.warningMessage = this.vari[0].ENTER_VALID_DEFECT_CODE;
                angular.element('#factoryCodeToDefectRelWarningModal').modal('show');
                this.setParamOnError();
            }
        }
        if (!exists) {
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

                } else {
                    if (this.multiSelectDefectCodeFindForm) {
                        this.relationDataEdited = false;
                        this.relationNewRecord = false;
                        this.multiSelectDefectCodeFindForm = false;
                    }
                    this.factoryToDefectRelationGridData = result.data.factoryDefectData;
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

export default factoryToDefectRelationDefectCodeController;