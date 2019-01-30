// LINT_TAG 8CE7802C60B8CA6D398C0F262FBEC40ABA519A1DA9072D095CA5690DC6276831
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
        this.gridListContainer = 'gridListContainer';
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
        this.newRec = 0;
        this.continueModel = [];

        if (!this.vari) {
            this.initLanguage($timeout);
        }


        var self = this;
        $scope.$on('CONTRACT_CHANGED', function (event, arg) {
            self.contractToLocationRelationGridData = self.domain.contractLocationData;
            if (self.contractToLocationRelationGridData && self.contractToLocationRelationGridData.length > 0) {
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.contractToLocationRelationGridData[self.selectedRelationIndex];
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
            businessUnit: this.userData.businessUnit,
            contract: this.domain.selectedContract.contract,
        }
        this.dataService.getContractLocationData(params)
            .then(data => {
                $log.info('contractLocationData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#contractToLocationRelWarningModal').modal('show');
                }
                else {
                    if (data.data.contractLocationData) {
                        this.domain.contractLocationData = data.data.contractLocationData;
                    } else {
                        this.domain.contractLocationData = [];
                    }
                    this.contractToLocationRelationGridData = this.domain.contractLocationData;
                    getGridInstance(this.gridListContainer).refresh();
                }
            });
    }

    addLocationCodeRelation() {
        var self = this;
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        let params = {
            origBusinessUnit: this.userData.businessUnit,
            businessUnit: this.userData.businessUnit,
            gcontractLocationRelPk: 0
        }
        this.contractToLocationRelationGridData.push(params);
        this.selectedRelationIndex = this.contractToLocationRelationGridData.length - 1;
        this.selectedRelation = this.contractToLocationRelationGridData[this.selectedRelationIndex];
        this.newRec = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
    }

    deleteLocationCodeRelation() {
        this.warningMessage = this.vari[0].DELETE_REC_YES_NO;
        angular.element('#yesNoPartNumberRelWarningModal').modal('show');
    }

    modelClickYes() {
        this.deleteRelation();
    }

    deleteRelation() {
        let params = {
            "gcontractLocationRelPk": this.selectedRelation.gcontractLocationRelPk,
            "contract": this.domain.selectedContract.contract
        };
        this.dataService.deleteContractToLocationCode(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#contractToLocationRelWarningModal').modal('show');
            } else {
                this.contractToLocationRelationGridData.splice(this.selectedRelationIndex, 1);
                if (this.contractToLocationRelationGridData.length > 0) {
                    if (this.selectedRelationIndex == 0) {
                        this.selectedRelation = this.contractToLocationRelationGridData[this.selectedRelationIndex];
                    } else {
                        this.selectedRelationIndex--;
                        this.newRec = this.selectedRelationIndex;
                        this.selectedRelation = this.contractToLocationRelationGridData[this.selectedRelationIndex];
                    }
                    let dataGrid = getGridInstance(this.gridListContainer);
                    dataGrid.selectRows(this.selectedRelation, false);
                }
                this.contractToLocationRelationGridData = data.data.contractLocationData;
                getGridInstance(this.gridListContainer).refresh();
            }
        });
    }

    saveLocationDataRelation() {
        let data = [];
        let param = {
            "gcontractLocationRelPk": 0,
            "locateCode": this.selectedRelation.locateCode ? this.selectedRelation.locateCode.toUpperCase() : null,
            "businessUnit": this.selectedRelation.businessUnit
        };
        data.push(param);
        if (!this.multiSelectLocationFindForm) {
            this.saveContractToLocationRel(data);
        }
    }

    rowCancelChanges() {
        if (this.relationNewRecord == true) {
            this.contractToLocationRelationGridData.splice(this.selectedRelationIndex, 1);
            if (this.contractToLocationRelationGridData.length > 0) {
                if (this.selectedRelationIndex == 0) {
                    this.selectedRelation = this.contractToLocationRelationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex--;
                    this.newRec = this.selectedRelationIndex;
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
            "mode": 'cell',
            "allowUpdating": true,
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes(0);
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.contractToLocationRelationGridData[self.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes(self.newRec);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (self.relationDataEdited == false) {
                self.selectedRelationIndex = self.contractToLocationRelationGridData.indexOf(e.selectedRowsData[0]);
                self.selectedRelation = self.contractToLocationRelationGridData[self.selectedRelationIndex];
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
                e.component.columnOption("locateCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("locateCode", "allowEditing", true);
            }
            if (self.relationDataEdited == false) {
                self.newRec = self.contractToLocationRelationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRec);
            } else {
                e.cancel = true;
            }
            self.selectedRelationCopy = angular.copy(self.selectedRelation);

        }

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = self.contractToLocationRelationGridData.indexOf(e.data);
            if (self.relationDataEdited == true && index != self.selectedRelationIndex) {
                e.cancel = true;
            }
            self.oldRecord.gcontractLocationRelPk = e.data.gcontractLocationRelPk;
            self.gridDataCopyBeforeInserting = angular.copy(self.contractToLocationRelationGridData);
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
                        if (options.data.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridLocationFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.validationRules = [
                        {
                            type: "required",
                            message: self.vari[0].ENTER_VALID_LOCATION_CODE
                        },
                    ];
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            if (e.dataField == "locateCode") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.locateCode = args.value;
                    self.relationDataEdited = true;
                };
            }
        };


        return gridConfig;
    }

    //Find Form Start
    openGridLocationFindForm(index) {

        let datagrid = getGridInstance(this.gridListContainer);
        this.LocationGridkey = datagrid.getKeyByRowIndex(index);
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
            this.relationNewRecord = true;
        }

    }
    //Find Form End

    saveContractToLocationRel(data) {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.newRec = this.selectedRelationIndex;

        let params = {
            "gContractLocationRel": [],
            "contract": null
        };
        for (var i = 0; i < data.length; i++) {
            if(data[i].locateCode){
                var exists = false;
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
                        "contract": this.domain.selectedContract.contract,
                        "locateCode": data[i].locateCode,
                        "whoModified": this.userData.loginId,
                        "dateModified": this.getCurrentDate(),
                        "businessUnit": data[i].businessUnit,
                        "origBusinessUnit": data[i].businessUnit,
                    };
                    params.gContractLocationRel.push(ContractLocationRel);
                    params.oldRecordKey = this.oldRecord.gcontractLocationRelPk ? this.oldRecord.gcontractLocationRelPk : 0;
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_CONTRACT_TO_LOCATION_REL_EXIST
                    angular.element('#contractToLocationRelWarningModal').modal('show');
                    if (data[i].gcontractLocationRelPk == 0) {
                        this.setParamOnError();    
                    } else {
                        this.multiSelectLocationFindForm = false;
                    }
    
                }
                params.contract = this.domain.selectedContract.contract;

            }else{
                this.warningMessage = this.vari[0].ENTER_VALID_LOCATION_CODE;
                angular.element('#contractToLocationRelWarningModal').modal('show');
                var exists = true;
                this.setParamOnError();
            }
        }
        if (!exists) {
            this.dataService.saveContractToLocationCode(params).then(result => {
                if (result.data.message) {
                    if (result.data.message == "ENTER_VALID_LOCATION_CODE") {
                        this.warningMessage = this.vari[0].ENTER_VALID_LOCATION_CODE;
                        angular.element('#contractToLocationRelWarningModal').modal('show');
                        if (this.oldRecord.gcontractLocationRelPk != 0) {
                            this.loadContractToLocationData();
                        }
                    } else {
                        this.warningMessage = result.data.message;
                        angular.element('#contractToLocationRelWarningModal').modal('show');
                    }

                } else {
                    if (this.multiSelectLocationFindForm) {
                        this.relationDataEdited = false;
                        this.relationNewRecord = false;
                        this.multiSelectLocationFindForm = false;
                    }
                    this.contractToLocationRelationGridData = result.data.contractLocationData;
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

export default contractToLocationRelationLocationCodeController;