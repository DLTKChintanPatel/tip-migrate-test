// LINT_TAG 93E5EB8142F1BD5E1826AEC7954BB0A31C5C8DCB7224C5F82E77D7E4678D1224
'use strict';
import $log from 'hlog';
import SourceInspectionController from '../sourceInspection.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, getToolBarConfig, initGridStateStoring, getQueryConfig, activatePivotGrid, updatePivotGridConfig } from '../../grid/grid.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { openPoNumberFindForm } from '../../common/poNumberFindForm/poNumberFindForm.controller';

class SourceListController extends SourceInspectionController {
    constructor(sourceListService, dataService, $state, sourceinspectiondomain, $stateParams, $q, $scope, $location, $timeout) {
        super('sourceList', dataService, sourceinspectiondomain, sourceListService, $state, $stateParams, $q, $scope, $timeout, $location);

        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.sourceListService = sourceListService;
        this.sourceListGridContainer = 'sourceListGridContainer';
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
        this.currentPageNumber = 0;
        this.samePage = true;
        this.queryButton = false;
        this.pivotGridConfig = null;
        this.sourceListGenericName = this.enums.SOURCE_INSPECTION_LIST_GENERIC_NAME;
        this.parentScope = $scope.$parent.$parent.vm;
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.siListGridData,
            "paginate": false
        });
        if (this.vari) {
            //    $log.info("this.vari", this.vari );
            this.sourceListGridConfig = this.listGridConfig(this.vari);
        } else {
            let self = this;
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.sourceListGridConfig = self.listGridConfig(self.vari);
            });
        }
        this.sourceListgridCanEdit = this.gridCanEdit;
        this.poNumber = null;
        this.poLineNumber = null;
        this.siPoPartNumber = null;
        this.supplier = null;
        this.siteCode = null;
        this.results = null;
        this.siListGridData = [];
        if (this.domain.getSIAuth()) {
            this.siUserAuth = this.domain.getSIAuth();
        }

        this.queryArg = {
            "queryType":    'SI',
            "accessName":   '',
            "useDefault":   true,
            "loadFunction": this.loadSIListGrid,
            "autoLoad":     true,
            "ctx":          this
        };

        var self = this;
        //this.loadSIListGrid();
        $scope.$on('SEND_QB_PREP', function (event, arg) {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });

        $scope.$on('SI_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
    }

    listGridConfig() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.sourceListService.getListGridColumns(this.vari[0]);
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.paging = {
            "pageSize":  10,
            "pageIndex": 0
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding':   'vm.gridcanedit',
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);

            let defer = this.getSiIdentification(e.data, true);
            defer.then(data => {
                $log.info('Received Selected Row Data: ', data);
                if (!data.message || data.messageType === 'INFO') {
                    this.domain.currentSiRecordIndex = this.domain.currentGridResults.indexOf(e.data);
                    this.domain.selectedListRow = this.domain.currentGridResults[this.domain.currentSiRecordIndex];
                    this.domain.setDomainData(data);
                    this.siResultData = data;
                    this.changeSelectedRow();
                    this.domain.setResultData(this.siResultData);
                    super.setHeaderInfo(this.siResultData.riRecord, this.parentScope);
                    this.navigateBasedOnStatus(e.data, this.fromState);
                }
            });
        };
        gridConfig.onRowRemoving = (e) => {
            $log.info('onRowRemoving', e);
        };
        gridConfig.onInitNewRow = (e) => {
            $log.info('onInitNewRow', e);
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var dataGrid = getGridInstance(self.sourceListGridContainer);
            let filter = dataGrid.getCombinedFilter();
            $log.info('filter', filter);
            let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

            var lastSelectedRow = self.domain.getSelectedListRow();
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0 && lastSelectedRow == null) {
                e.component.selectRowsByIndexes(0);
                self.siRowData = e.component.getSelectedRowsData(0)[0];
                self.domain.setSelectedListRow(self.ncRowData);
                if (self.siRowData) {
                    let defer = self.getSiIdentification(self.siRowData, false);
                    defer.then(data => {
                        $log.info('Received Selected Row Data: ', data);
                        if (!data.message || data.messageType === 'INFO') {
                            self.domain.setDomainData(data);
                            self.siResultData = data;
                            self.domain.setResultData(self.siResultData);
                            super.setHeaderInfo(self.siResultData.riRecord, self.parentScope);
                        }
                    });
                }
            } else if (lastSelectedRow) {
                let idx = e.component.getRowIndexByKey(lastSelectedRow);
                e.component.selectRowsByIndexes(idx);
                self.domain.enablePurchaseDetail = lastSelectedRow.inspStatus === "W" ? false : true;  //W-waiting
                super.setHeaderInfo(lastSelectedRow, self.parentScope);
            }

            self.mapSource.filter(filter ? filter : null);
            self.mapSource.sort(sortOptions ? sortOptions : null);

            self.domain.setCurrentGridResults(self.mapSource.store()._array);

            let self_ = this;
            if (filter || sortOptions) {
                self_.mapSource.load()
                    .done(function (items) {
                        $log.info('My filtered datasource', items);
                        self_.domain.setCurrentGridResults(items);
                        if (this.samePage) {
                            self_.domain.currentSiRecordIndex = 0;
                            self_.setRecord((self.domain.getCurrentGridResults()[self_.domain.currentSiRecordIndex]), self.parentScope);
                            self_.changeSelectedRow();
                        }
                    });
            }
        };

        gridConfig.stateStoring = initGridStateStoring(this, this.sourceListGridContainer, this.sourceListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, this, this.sourceListGridContainer, this.sourceListGenericName, this.gridConfigList, this.vari[0], this.queryButton);
            let mr = {
                "location": "after",
                "widget":   "dxButton",
                "options":  {
                    "hint":    self.vari[0].REFRESH,
                    "icon":    "refresh",
                    "onClick": function () {
                        self.refreshData();
                    }
                }
            };
            e.toolbarOptions.items.push(mr);
            //Add pivot grid button
            activatePivotGrid(e, self.vari[0], self.pivotGridConfig, self.ncListGridData);
        };
        // if(this.internalUser){
        //     gridConfig['onToolbarPreparing'] = (e) => getQueryConfig(e, this, this.vari[0]);
        // }
        return gridConfig;
    }

    buildAdditionalGridColumns(self) {
        let dataGrid = getGridInstance( self.sourceListGridContainer );

        let addon;
        if (self.siListGridData && self.siListGridData[0] && self.siListGridData[0].additionalFields) {
            addon = self.siListGridData[0].additionalFields;
        }
        if (!addon) {
            addon = [];
        }
        let keepList = angular.copy(addon);
        let visCols = dataGrid.getVisibleColumns();
        $log.info("visCols: ", visCols);

        dataGrid.beginUpdate();
        // clear additional data columns not used in the current data set
        for (let i = visCols.length - 1; i >= 0; i--) {
            if (visCols[i].index < 0 || !visCols[i].dataField || !visCols[i].dataField.startsWith("additionalFields")) {
                continue;
            }
            let index = visCols[i].index;
            let dispName = "";
            if (visCols[i].name) {
                dispName = visCols[i].name.substring(3);
            }
            let idx = keepList.findIndex( item => item.displayName === dispName );
            if (idx < 0) {
                // not found, remove column
                dataGrid.deleteColumn(index);
                $log.info("delete: ", index);
            } else {
                // found, leave it and remove entry from keepList as it's been used.
                keepList.splice(idx, 1);
            }
        }
        // correctly connect or add columns as needed.
        for (let i = 0; i < addon.length; i++) {
            let name = "AD-" + addon[i].displayName;
            let field = "additionalFields[" + i + "].customValue";
            // existing field?
            let colopt = null;
            colopt = dataGrid.columnOption(name);
            if (colopt) {
                let index = colopt.index;
                dataGrid.columnOption(index, 'dataField', field);
                //dataGrid.columnOption(index, 'added.dataField', field);
                $log.info("connect columns: ", index, field);
            } else {
                let display = self.getVariMessage(addon[i].displayName);
                let type = "string";
                if (addon[i].name.includes("DATE")) {
                    type = "datetime";
                } else if (addon[i].name.includes("NUMBER")) {
                    type = "number";
                }
                let column = {
                    "name":      name,
                    "alignment": 'center',
                    "dataField": field,
                    "dataType":  type,
                    "caption":   display
                };
                dataGrid.addColumn(column);
                $log.info("addColumn: ", column);
            }
        }

        visCols = dataGrid.getVisibleColumns();
        $log.info("visCols after: ", visCols);
        dataGrid.endUpdate();
    }

    loadSIListGrid(params) {
        this.domain.currentSiRecordIndex = 0;
        this.domain.lastQuery = params;
        this.dataService.querySIList(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.data.message) {
                    this.warningMessage = this.getVariMessage(data.data.message);
                    angular.element("#warnMess").modal('show');
                    //this.$state.go('error', { data: data.data.message });
                } else {
                    this.siListGridData = data.data.siRecords;
                    this.buildAdditionalGridColumns(this);
                    this.pivotGridConfig = updatePivotGridConfig(this.siListGridData);
                    this.riPwadmin = data.data.riPwadmin;
                    this.domain.setSIAuth(this.riPwadmin);
                    this.psPwadmin = data.data.psPwadmin;
                    this.domain.setPsPwadmin(this.psPwadmin);
                    this.domain.setSiConfig(data.data.riSetup);
                    if (this.siListGridData) {
                        this.domain.setSIList(this.siListGridData);
                    }
                    this.siUserAuth = this.domain.getSIAuth();
                    this.mapSource = new DevExpress.data.DataSource({
                        "store":    this.siListGridData,
                        "paginate": false
                    });
                    this.firstLoad = true;
                    $log.info('RESULTS: ', this.siListGridData, this.riPwadmin);
                }
            });
    }

    refreshData() {
        if (this.domain.lastQuery) {
            this.loadSIListGrid(this.domain.lastQuery);
        }
    }

    //**Get all the data to Initiate SI and store into domain for use in another tabs*/
    getSiIdentification(rowData, lockRecord) {
        if (rowData) {
            return this.sourceListService.getSiIdentificationData(rowData, lockRecord);
        }
    }

    setQueryParms(data) {
        return angular.merge({}, super.getUser().getUserData(), data);
    }

    navigateBasedOnStatus(rowData) {
        var status = rowData.inspStatus.toLowerCase();
        switch (status) {
            case 'w':
                this.navigateToIdentificationTab(rowData);
                break;
            case 's':
                this.navigateToIdentificationTab(rowData);
                break;
            case 'c':
                this.navigateToIdentificationTab(rowData);
                break;
            default:
                $log.error("navigateBasedOnStatus: Navigation didn't occur since the status of the audit has no associated business rules for navigation");
                break;
        }
    }

    navigateToIdentificationTab(rowData) {
        var params = { "auditDTO": rowData, "fromState": this.fromState };
        $log.info('navigateToAuditIdentification', params);
        super.setHeaderInfo(rowData, this.parentScope);
        this.navigateToIdentification(params);
    }

    navigateToIdentification(params) {
        this.$state.go('app.sourceinspection.sourceidentification', params);
    }

    // PO Number tab

    insertPoNumber() {
        angular.element('#poNumberQuery').modal('show');
        openPoNumberFindForm(this);
    }

    poNumberFindFormGridClickOK(selectedRow) {
        angular.element('#poNumberQuery').modal('hide');
        this.poNumber = selectedRow[0].poNumber;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.sourceListGridContainer);
        dataGrid.selectRows(this.domain.selectedListRow, false);
        //dataGrid.selectRowsByIndexes(dataGrid.getRowIndexByKey(this.domain.selectedListRow));
        if (this.currentPageNumber != this.domain.currentSiRecordIndex / 10) {
            this.samePage = false;
        } else {
            this.samePage = true;
        }
        dataGrid.pageIndex(Math.floor(this.domain.currentSiRecordIndex / 10));
        this.currentPageNumber = Math.floor(this.domain.currentSiRecordIndex / 10);
    }
}

export default SourceListController;
