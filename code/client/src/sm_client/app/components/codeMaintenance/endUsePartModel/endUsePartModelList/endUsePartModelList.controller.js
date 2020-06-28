// LINT_TAG 2740140538F40176B75945CF84733692273CFA56A80D2E35AB44720E686FC76A
'use strict';
import $log from 'hlog';
import EndUsePartModelController from '../endUsePartModel.controller';
import GridController from './../../../grid/grid.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
    activatePivotGrid,
    updatePivotGridConfig
} from './../../../grid/grid.controller';

class EndUsePartModelListController extends EndUsePartModelController {
    constructor(endUsePartModelListService, dataService, $state, endUsePartModelDomain, $stateParams, $q, $scope, $location, $timeout, endUsePartModelService, messageDialogBoxService) {
        super("endUsePartModelList", endUsePartModelService, dataService, $state, endUsePartModelDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.endUsePartModelListService = endUsePartModelListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.endUsePartModelService = endUsePartModelService;
        this.messageDialogBoxService = messageDialogBoxService;

        this.endUsePartModelGridContainer = this.enums.END_USE_PART_MODEL_LIST_GRID_CONTAINER;
        this.endUsePartModelGenericName = this.enums.END_USE_PART_MODEL_LIST_GENERIC_NAME;

        let self = this;

        this.endUsePartModelListData = [];

        $scope.$on('END_USE_PART_MODEL_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        $scope.$on('DELETE_END_USE_PART_MODEL_RECORD', function (event, arg) {
            self.endUsePartModelListData = self.domain.originalGridData;
            self.loadData();
        });
        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.endUsePartModelListData = this.domain.originalGridData;
        } else {
            this.endUsePartModelListData = [];
        }
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.endUsePartModelListData.slice(),
            "paginate": false
        });
        this.endUsePartModelGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.endUsePartModelGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.endUsePartModelListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.endUsePartModelGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.endUsePartModelRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.endUsePartModelRowData) {
                        this.domain.currentSelectedRecord = self.endUsePartModelRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentEndUsePartModelGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentEndUsePartModelGridResults = items;
                            if (!self.domain.firstLoad) {
                                self.domain.currentRecordIndex = 0;
                                self.setRecord(self.domain.currentEndUsePartModelGridResults[self.domain.currentRecordIndex]);
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.endUsePartModelGridContainer, self.endUsePartModelGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.endUsePartModelGridContainer, self.endUsePartModelGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
                this.$state.go('app.codemaintenance.endusepartmodel.endusepartmodelformview');
            }
            this.domain.currentSelectedRecord = e.data;
            this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
            this.changeSelectedRow();
        };

        return gridConfig;
    }

    openLoginIdFindForm(massUpdateField) {
        this.massUpdateLoginIdFind = massUpdateField;
        angular.element("#loginIdQuery").modal("show");
        openLoginIdFindForm(this);
    }

    loginIdFindFormGridClickOK(selectedRow) {
        angular.element('#loginIdQuery').modal('hide');
        if (selectedRow && selectedRow[0].loginId) {
            if (this.massUpdateLoginIdFind == "loginIdFrom") {
                this.massUpLoginIdFrm = selectedRow[0].loginId;
            } else {
                this.massUpLoginIdTo = selectedRow[0].loginId;
            }
        }
    }

    massUpdateClickOk() {
        let message = this.vari[0].YOU_ARE_ABOUT_TO_UPDATE_RECORDS_DO_YOU_WISH_TO_CONTINUE;
        message = message.replace("%1%", "1");
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                let params = {
                    "modelNumber":  this.domain.currentSelectedRecord.modelNumber,
                    "loginIdFrm":   this.massUpLoginIdFrm,
                    "loginIdTo":    this.massUpLoginIdTo,
                    "businessUnit": this.domain.currentSelectedRecord.businessUnit
                };
                this.dataService.massUpdateEndUsePartModelLoginIdRel(params).then(data => {
                    if (data.data.message) {
                        let message = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    angular.element('#endUsePartModelMassUpdateModal').modal('hide');
                });
            }
        });
    }

    openMassUpdate() {
        this.massUpLoginIdFrm = "";
        this.massUpLoginIdTo = "";
        angular.element('#endUsePartModelMassUpdateModal').modal('show');
    }
}

export default EndUsePartModelListController;
