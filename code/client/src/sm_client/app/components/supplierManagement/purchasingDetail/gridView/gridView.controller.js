// LINT_TAG 88D71F2FBAEBB456D223E792421A4B7EDB8430DCAC230D1C8C1F9F380D36A1D4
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

        $log.info('gvc:poLineList-' + this.gridViewService.poLineList.length);
        if ( !this.gridViewService.listLoaded || !this.fromName.startsWith("app.suppliermanagement.purchasingdetail") ) {
            $log.info("suppliers: " + this.dataService.getUser().getUserData().suppliers.length);
            this.gridViewService.getDefaultPurchaseData(this.dataService.getUser().getUserData());
        }
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.gridViewService.poLineList,
            "paginate": false
        });

        this.gridViewService.firstLoad = true;
        this.gridViewService.shipFirst = false;
        this.gridViewService.shipPrev = false;
        this.gridViewService.shipNext = false;
        this.gridViewService.shipLast = false;
    }

    listGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.gridViewService.getGridViewGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig.scrolling = {
            "mode":          "virtual",
            "showScrollbar": "always"
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.focusedRowEnabled = true;
        gridConfig.selection.mode = this.selectMode;
        gridConfig.keyExpr = [ "poNumber", "poLine", "releaseNumber", "businessUnit", "routeCode", "inspRequired", "poLineStatus", "hostOrganization", "revision" ];
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = ( e ) => {
            $log.info('onContentReady');
            let dataGrid = e.component;
            let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            if (sortOptions && sortOptions.length > 0) {
                let opt = sortOptions[0];
                if (opt) {
                    if ((typeof opt.selector) == 'function') {
                        dataGrid.getDataSource().sort(null);
                    }
                }
            }
            superOnContentReady(e);

            if (this.gridViewService.poLineList.length > 0) {
                self.gridViewService.anyPurchaseOrders = true;
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                $log.info("sortOptions", sortOptions);

                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 ) {
                    e.component.selectRowsByIndexes(0);
                    let rowData = e.component.getSelectedRowsData(0)[0];
                    if (rowData) {
                        this.gridViewService.opLineIndex = 0;
                        dataGrid.option("focusedRowIndex", this.gridViewService.opLineIndex);
                        this.selectPOLine(rowData);
                        self.updateHeaderSection(rowData);
                    }
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.gridViewService.sortedFilteredGpoLineList = self.mapSource.store()._array;

                let self_ = this;
                if (filter || sortOptions) {
                    self_.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self_.gridViewService.sortedFilteredGpoLineList  = items;
                            if (self_.gridViewService.firstLoad) {
                                self_.gridViewService.firstLoad = false;
                                self_.gridViewService.opLineIndex = 0;
                                if (self_.gridViewService.sortedFilteredGpoLineList.length > 0) {
                                    // self.gridViewService.getPurchaseLineData(e.data);
                                    self_.selectPOLine(self.gridViewService.sortedFilteredGpoLineList[self.gridViewService.opLineIndex]);
                                    self_.updateHeaderSection(self.gridViewService.sortedFilteredGpoLineList[self.gridViewService.opLineIndex]);
                                    // self_.changeSelectedRow();
                                }
                            }
                        });
                }
            } else {
                self.gridViewService.anyPurchaseOrders = false;
            }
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
                    this.updateHeaderSection(e.data);
                    this.gridViewService.opLineIndex = self.gridViewService.sortedFilteredGpoLineList.findIndex( (rec) => {
                        return rec.riPoLineItemPk == e.data.riPoLineItemPk;
                    });
                    this.changeSelectedRow();
                }
            }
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
        this.gridViewService.opLineIndex = this.gridViewService.sortedFilteredGpoLineList.indexOf(rowData);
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
        let selectedRowData = this.gridViewService.sortedFilteredGpoLineList[this.gridViewService.opLineIndex];
        dataGrid.selectRows(selectedRowData, false);
        this.gridViewService.origPoLine = angular.copy(selectedRowData);
        dataGrid.option('focusedRowIndex', this.gridViewService.opLineIndex);

        // let element = dataGrid.getRowElement(this.gridViewService.opLineIndex);
        // dataGrid.getScrollable().scrollToElement(element);

        this.scrollToSelectedListRow(dataGrid, this.gridViewService.opLineIndex);
    }
}

export default GridViewController;
