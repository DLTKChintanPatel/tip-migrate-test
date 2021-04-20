// LINT_TAG 17A2FB7D4E7152721D9C60E9C6B7D2852E7F44B25D2C6A705C52AA61BC51FEB5
'use strict';
import $log from 'hlog';
import PurchasingDetailController from '../purchasingDetail.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../../grid/grid.controller';

class GridViewController extends PurchasingDetailController {
    constructor(gridViewService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(gridViewService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.domain = suppliermanagementdomain;
        this.dataService = dataService;
        this.gridViewService = gridViewService;
        this.vari = this.dataService.returnLanguage();
        this.fromName = $state.previousState.name;
        this.timeout = $timeout;
        $log.info("previous state: " + this.fromName);
        this.selectMode = 'single';

        this.routeCode = "";
        this.inspectionRequired = null;

        this.gridContainer = 'gridViewContainer';
        this.purchaseGridGenericName = this.enums.SUPPLIER_PURCHASE_GRID_GENERIC_NAME;
        let self = this;
        if (this.vari) {
            this.gridConfig = this.listGridConfig(this.vari);
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.gridConfig = self.listGridConfig(self.vari);
            });
        }
        this.gridcanedit = false;
        this.massUpdateRecords = [];
        this.routeCodeList = this.gridViewService.routeCodeList;
        this.gridViewService.multipleSelection = false;

        $scope.$on('PO_RECORD_CHANGED', function(event, arg) {
            self.changeSelectedRow();
        });

        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('RECORD_DELETED', function (event, arg) {
            self.createMapSource();
        });

        $log.info('gvc:poLineList-' + this.gridViewService.poLineList.length);
        if ( !this.gridViewService.listLoaded || !this.fromName.startsWith("app.suppliermanagement.purchasingdetail") ) {
            $log.info("suppliers: " + this.dataService.getUser().getUserData().suppliers.length);
            this.gridViewService.getDefaultPurchaseData(this.dataService.getUser().getUserData());
        }

        this.createMapSource();

        this.gridViewService.firstLoad = true;
        this.gridViewService.shipFirst = false;
        this.gridViewService.shipPrev = false;
        this.gridViewService.shipNext = false;
        this.gridViewService.shipLast = false;
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.gridViewService.poLineList,
            "paginate": false
        });
    }

    listGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.gridViewService.getGridViewGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        gridConfig.selection.mode = this.selectMode;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = ( e ) => {
            $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e, true);

            if (self.gridViewService.poLineList && self.gridViewService.poLineList.length > 0) {
                if (self.gridViewService.firstLoad) {
                    self.gridViewService.firstLoad = false;
                    self.gridViewService.sortedFilteredGpoLineList = self.mapSource.store()._array;

                    let keys = e.component.getSelectedRowKeys();
                    if ( keys.length == 0 && (!self.gridViewService.origPoLine || angular.equals(self.gridViewService.origPoLine, {}))) {
                        self.gridViewService.opLineIndex = 0;
                        self.gridViewService.origPoLine = self.gridViewService.sortedFilteredGpoLineList[0];
                        self.selectPOLine(self.gridViewService.origPoLine);
                    } else {
                        self.gridViewService.opLineIndex = self.gridViewService.sortedFilteredGpoLineList.findIndex((row) => self.gridViewService.origPoLine && row.riPoLineItemPk == self.gridViewService.origPoLine.riPoLineItemPk);
                    }

                    self.changeSelectedRow();
                }
                self.gridViewService.anyPurchaseOrders = true;

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;

                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.mapSource.filter(self.filter ? self.filter : null);
                    self.mapSource.sort(self.sortOptions ? self.sortOptions : null);

                    self.gridViewService.sortedFilteredGpoLineList = self.mapSource.store()._array.slice();

                    if (self.filter || self.sortOptions) {
                        self.mapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.gridViewService.sortedFilteredGpoLineList = items;
                            self.setRecordAfterSortOrFilterChanged();
                        });
                    } else {
                        self.setRecordAfterSortOrFilterChanged();
                    }
                }
            } else {
                self.gridViewService.anyPurchaseOrders = false;
            }
            e.component.endUpdate();
        };

        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && self.selectMode == 'single') {
                // this.gridViewService.currentRecordIndex = this.gridViewService.poLineList.indexOf(e.selectedRowsData[0]);
                if (gridDoubleClick(e)) {
                    $log.info("onRowClick gridDoubleClick: ", e);
                    this.updateHeaderSection(e.data);
                    this.gridViewService.opLineIndex = self.gridViewService.sortedFilteredGpoLineList.findIndex( (rec) => {
                        return rec.riPoLineItemPk == e.data.riPoLineItemPk;
                    });
                    this.gridViewService.getPurchaseLineData(e.data);
                    this.$state.go('app.suppliermanagement.purchasingdetail.poline', {});
                } else {
                    this.timeout(() => {
                        this.gridViewService.getPurchaseLineData(e.data);
                    }, 350);
                    this.gridViewService.opLineIndex = self.gridViewService.sortedFilteredGpoLineList.findIndex( (rec) => {
                        return rec.riPoLineItemPk == e.data.riPoLineItemPk;
                    });
                    this.changeSelectedRow();
                }
            }
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig['onSelectionChanged'] = (e) => {
            if (e.selectedRowsData.length > 0) {
                self.gridViewService.origPoLine = e.selectedRowsData[0];
                self.gridViewService.opLineIndex = self.gridViewService.sortedFilteredGpoLineList.findIndex((row) => row.riPoLineItemPk == e.selectedRowsData[0].riPoLineItemPk);
            } else {
                self.clearGridSelection();
            }
            superOnRowScroll(e);
        };

        gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.purchaseGridGenericName);
        gridConfig['onToolbarPreparing'] = (e) => {
            getToolBarConfig(e, this, this.gridContainer, this.purchaseGridGenericName, this.gridConfigList, this.vari[0]);
            let mr = {
                "location": "after",
                "widget":   "dxButton",
                "options":  {
                    "hint":    self.vari[0].REFRESH,
                    "icon":    "refresh",
                    "onClick": function (evt) {
                        self.refreshData();
                    }
                }
            };
            e.toolbarOptions.items.push(mr);
        };
        return gridConfig;
    }

    refreshData() {
        $log.info('refresh Data');
        if ( !this.gridViewService.listLoaded || !this.fromName.startsWith("app.suppliermanagement.purchasingdetail") ) {
            $log.info("suppliers: " + this.dataService.getUser().getUserData().suppliers.length);
            this.gridViewService.getDefaultPurchaseData(this.dataService.getUser().getUserData());
        } else {
            this.gridViewService.getPurchaseData();
        }
    }

    toggleSelection() {
        if (this.gridViewService.multipleSelection) {
            this.selectMode = 'multiple';
        } else {
            this.selectMode = 'single';
        }
        $('#gridViewContainer').dxDataGrid('instance').option('selection.mode', this.selectMode);
    }
    updateHeaderSection(rowData) {
        this.gridViewService.opLineIndex = this.gridViewService.sortedFilteredGpoLineList.findIndex((row) => rowData && row.riPoLineItemPk == rowData.riPoLineItemPk);
        this.gridViewService.purchaseData.poNumber = rowData.poNumber;
        this.gridViewService.purchaseData.releaseNumber = rowData.releaseNumber;
        this.gridViewService.purchaseData.poLine = rowData.poLine;
        //this.gridViewService.purchaseData.shipmentNumber = rowData.shipmentNumber;
        this.gridViewService.purchaseData.businessUnit = rowData.businessUnit;
    }

    updatePOLines() {
        this.massUpdateRecords = [];
        if (!(this.inspectionRequired == null && this.routeCode == "")) {
            var dataGrid = getGridInstance(this.gridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                for (var dataIndex = 0; dataIndex < keys.length; dataIndex++) {
                    var massUpdateRecord =
                    {
                        "poNumber":         keys[dataIndex].poNumber,
                        "poLine":           keys[dataIndex].poLine,
                        "releaseNumber":    keys[dataIndex].releaseNumber,
                        "businessUnit":     keys[dataIndex].businessUnit,
                        "routeCode":        keys[dataIndex].routeCode,
                        "inspRequired":     keys[dataIndex].inspRequired,
                        "poLineStatus":     keys[dataIndex].poLineStatus,
                        "hostOrganization": keys[dataIndex].hostOrganization,
                        "revision":         keys[dataIndex].revision
                    };
                    this.massUpdateRecords.push(massUpdateRecord);
                }

                var inspectionRequiredString = "";
                if (!(this.inspectionRequired == null)) {
                    if (this.inspectionRequired) {
                        inspectionRequiredString = "T";
                    } else if (!this.inspectionRequired) {
                        inspectionRequiredString = "F";
                    }
                }
                var queryBuilderParams = this.gridViewService.mapToQueryFields();
                var params =
                {
                    "purchasingDetailRecords": this.massUpdateRecords,
                    "businessUnit":            this.userData.businessUnit,
                    "masterBusinessUnit":      this.userData.masterBusinessUnit,
                    "activateOutboundRouting": this.userData.businessUnitObj.activateOutboundPoRouting,
                    "newRouteCode":            this.routeCode,
                    "newPlanningStatus":       this.planningStatus,
                    "newInspRequired":         inspectionRequiredString,
                    "loginId":                 this.userData.loginId,
                    "queryBuilderRequest":     queryBuilderParams
                };
                this.gridViewService.processMassUpdate(params).then(data => {
                    dataGrid.refresh();
                });
            }
        }
        angular.element('#massUpdate').modal('hide');
    }

    massUpdatePopup() {
        this.routeCode = "";
        this.inspectionRequired = null;
        if (this.routeCodeList.length == 0) {
            var params =
            {
                "businessUnit": this.userData.businessUnit
            };
            this.gridViewService.getRouteCodeList(params).then(data => {
                this.routeCodeList = this.gridViewService.routeCodeList;
                //TODO: add auto complete text box.  The autocomplete results do not display very well in the modal window.
                //$("#routeCode").autocomplete({
                //    source: this.routeCodeList
                //})
                angular.element('#massUpdate').modal('show');
            });
        } else {
            //$("#routeCode").autocomplete({
            //    source: this.routeCodeList
            //})
            angular.element('#massUpdate').modal('show');
        }
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.gridContainer);
        this.gridViewService.origPoLine = this.gridViewService.sortedFilteredGpoLineList[this.gridViewService.opLineIndex];
        dataGrid.selectRows(this.gridViewService.origPoLine, false);
        this.updateHeaderSection(this.gridViewService.origPoLine);

        this.timeout(()=> {
            this.scrollToSelectedListRow(dataGrid, this.gridViewService.opLineIndex);
        }, 800);
    }

    clearGridSelection() {
        this.gridViewService.opLineIndex = -1;
        this.gridViewService.origPoLine = null;
        let dataGrid = getGridInstance(this.gridContainer);
        if (dataGrid) {
            let keys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(keys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.gridViewService.opLineIndex = this.gridViewService.sortedFilteredGpoLineList.findIndex((row) => this.gridViewService.origPoLine && row.riPoLineItemPk == this.gridViewService.origPoLine.riPoLineItemPk);
        if (this.gridViewService.opLineIndex == -1) {
            if (this.gridViewService.sortedFilteredGpoLineList.length > 0) {
                this.gridViewService.opLineIndex = 0;
                this.gridViewService.origPoLine = this.gridViewService.sortedFilteredGpoLineList[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
        this.selectPOLine(this.gridViewService.origPoLine);
    }
}

export default GridViewController;
