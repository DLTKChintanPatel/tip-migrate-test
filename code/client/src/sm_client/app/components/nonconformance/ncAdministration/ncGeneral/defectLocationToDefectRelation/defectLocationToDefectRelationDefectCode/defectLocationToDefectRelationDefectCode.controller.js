// LINT_TAG 1A9A762F968CD1093F0EA6A45FE6B19640294AA8289E35A14B85DC245DD78E9E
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
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();

        if (this.domain.defectLocationDefectData && this.domain.defectLocationDefectData.length > 0) {
            this.defectLocationToDefectRelationGridData = this.domain.defectLocationDefectData;
        } else if (this.domain.selectedDefectLocation) {
            this.loadDefectLocationToDefectData();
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
        $scope.$on('DEFECT_LOCATION_CHANGED', function (event, arg) {
            self.defectLocationToDefectRelationGridData = self.domain.defectLocationDefectData;
            if (self.defectLocationToDefectRelationGridData && self.defectLocationToDefectRelationGridData.length > 0) {
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.defectLocationToDefectRelationGridData[self.selectedRelationIndex];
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
        })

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
            businessUnit: this.userData.businessUnit,
            defectLocation: this.domain.selectedDefectLocation.defectLocation,
        }
        this.dataService.getDefectLocationDefectData(params)
            .then(data => {
                $log.info('defectLocationDefectData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#defectLocationToDefectRelWarningModal').modal('show');
                }
                else {
                    if (data.data.defectLocationDefectData) {
                        this.domain.defectLocationDefectData = data.data.defectLocationDefectData;
                    } else {
                        this.domain.defectLocationDefectData = [];
                    }
                    this.defectLocationToDefectRelationGridData = this.domain.defectLocationDefectData;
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
            gdefectLocRelPk: 0
        }
        this.defectLocationToDefectRelationGridData.push(params);
        this.selectedRelationIndex = this.defectLocationToDefectRelationGridData.length - 1;
        this.selectedRelation = this.defectLocationToDefectRelationGridData[this.selectedRelationIndex];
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
            "gdefectLocRelPk": this.selectedRelation.gdefectLocRelPk,
            "defectLocation": this.domain.selectedDefectLocation.defectLocation
        };
        this.dataService.deleteDefectLocationToDefectCode(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#defectLocationToDefectRelWarningModal').modal('show');
            } else {
                this.defectLocationToDefectRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.defectLocationToDefectRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.defectLocationToDefectRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.defectLocationToDefectRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = getGridInstance(this.gridListContainer);
                    dataGrid.selectRows(this.selectedRelation, false);
                }
                this.defectLocationToDefectRelationGridData = data.data.defectLocationDefectData;
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    saveDefectDataRelation() {
        let data = [];
        let param = {
            "gdefectLocRelPk": 0,
            "defectCode": this.selectedRelation.defectCode ? this.selectedRelation.defectCode.toUpperCase() : null,
            "businessUnit": this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectDefectCodeFindForm) {
            this.saveDefectLocationToDefectRel(data);
        }
    }

    rowCancelChanges() {
        if (this.relationNewRecord == true) {
            this.defectLocationToDefectRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.defectLocationToDefectRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.defectLocationToDefectRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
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
            "mode": 'cell',
            "allowUpdating": true,
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes(0);
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.defectLocationToDefectRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.newRec);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.defectLocationToDefectRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.defectLocationToDefectRelationGridData[self.selectedRelationIndex];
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
                self.newRec = self.defectLocationToDefectRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            self.selectedRelationCopy = angular.copy(self.selectedRelation);

        }

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.defectLocationToDefectRelationGridData.indexOf(e.data);
            if (self.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
            self.oldRecord.gdefectLocRelPk = e.data.gdefectLocRelPk;
            self.gridDataCopyBeforeInserting = angular.copy(self.defectLocationToDefectRelationGridData);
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
        this.DefectGridkey = datagrid.getKeyByRowIndex(index);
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
            this.relationNewRecord = true;
        }

    }
    //Find Form End

    saveDefectLocationToDefectRel(data) {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.newRec = this.selectedRelationIndex;

        let params = {
            "gDefectLocationDefectRel": [],
            "defectLocation": null
        };
        for (var i = 0; i < data.length; i++) {
            if(data[i].defectCode){
                var exists = false;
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
                        "gdefectLocRelPk": 0,
                        "defectLocation": this.domain.selectedDefectLocation.defectLocation,
                        "defectCode": data[i].defectCode,
                        "whoModified": this.userData.loginId,
                        "dateModified": this.getCurrentDate(),
                        "businessUnit": data[i].businessUnit,
                        "origBusinessUnit": data[i].businessUnit,
                    };
                    params.gDefectLocationDefectRel.push(defectLocationProgramRel);
                    params.oldRecordKey = this.oldRecord.gdefectLocRelPk ? this.oldRecord.gdefectLocRelPk : 0;
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_DEFECT_LOCATION_TO_PROGRAM_REL_EXIST
                    angular.element('#defectLocationToDefectRelWarningModal').modal('show');
                    if (data[i].gdefectLocRelPk == 0) {
                        this.setParamOnError();
                    } else {
                        this.multiSelectDefectCodeFindForm = false;
                    }
    
                }
                params.defectLocation = this.domain.selectedDefectLocation.defectLocation;
            }else{
                var exists = true;
                this.warningMessage = this.vari[0].ENTER_VALID_DEFECT_CODE;
                angular.element('#defectLocationToDefectRelWarningModal').modal('show');
                this.setParamOnError();
            }

        }
        if (!exists) {
            this.dataService.saveDefectLocationToDefectCode(params).then(data_ => {
                if (data_.data.message) {
                    if (data_.data.message == "ENTER_VALID_DEFECT_CODE") {
                        this.warningMessage = this.vari[0].ENTER_VALID_DEFECT_CODE;
                        angular.element('#defectLocationToDefectRelWarningModal').modal('show');
                        if (this.oldRecord.gdefectLocRelPk != 0) {
                            this.loadDefectLocationToDefectData();
                        }
                    } else {
                        this.warningMessage = data_.data.message;
                        angular.element('#defectLocationToDefectRelWarningModal').modal('show');
                    }

                } else {
                    if (this.multiSelectDefectCodeFindForm) {
                        this.relationDataEdited = false;
                        this.relationNewRecord = false;
                        this.multiSelectDefectCodeFindForm = false;
                    }
                    this.defectLocationToDefectRelationGridData = data_.data.defectLocationDefectData;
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

export default defectLocationToDefectRelationDefectCodeController;