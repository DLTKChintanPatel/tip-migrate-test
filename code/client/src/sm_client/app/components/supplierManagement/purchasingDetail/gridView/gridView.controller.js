// LINT_TAG 2E1A7187A9C83320AC8AA4027DABBE838E2E624E716917F75D6DCC5F2D446867
'use strict';
import $log from 'hlog';
import PurchasingDetailController from '../purchasingDetail.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class GridViewController extends PurchasingDetailController {
    constructor(gridViewService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(gridViewService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.domain = suppliermanagementdomain;
        this.dataService = dataService;
        this.gridViewService = gridViewService;
        this.vari = this.dataService.returnLanguage();
        this.fromName = $state.previousState.name;
        $log.info("previous state: " + this.fromName);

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
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.gridContainer);
            let filter =  dataGrid.getCombinedFilter();
            let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            this.mapSource.filter(filter ? filter : null);
            this.mapSource.sort(sortOptions ? sortOptions : null);
            this.gridViewService.sortedFilteredGpoLineList = this.mapSource.store()._array;
            //In some cases list is empty so update the map again on grid load
            if (this.gridViewService.sortedFilteredGpoLineList.length == 0) {
                this.mapSource = new DevExpress.data.DataSource({
                    "store":    this.gridViewService.poLineList,
                    "paginate": false
                });
                filter =  dataGrid.getCombinedFilter();
                sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);
                this.gridViewService.sortedFilteredGpoLineList = this.mapSource.store()._array;
            }
            this.gridViewService.anyPurchaseOrders =  this.gridViewService.sortedFilteredGpoLineList.length > 1;
            this.mapSource.load()
                .done(function (items) {
                    $log.info('My filtered datasource', items);
                    self.gridViewService.sortedFilteredGpoLineList = items;
                    self.gridViewService.anyPurchaseOrders =  self.gridViewService.sortedFilteredGpoLineList.length > 1;
                    //set first row selected
                    if (self.gridViewService.opLineIndex == null) {
                        self.gridViewService.opLineIndex = 0;
                    }
                    if (self.gridViewService.sortedFilteredGpoLineList.length > 0) {
                        self.updateHeaderSection(self.gridViewService.sortedFilteredGpoLineList[self.gridViewService.opLineIndex]);
                        self.changeSelectedRow();
                    }
                });
        };

        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            var dataGrid = getGridInstance(this.gridContainer);
            if (dataGrid._options.selection.mode == "single") {
                // this.gridViewService.currentRecordIndex = this.gridViewService.poLineList.indexOf(e.selectedRowsData[0]);
                this.updateHeaderSection(e.data);
                this.$state.go('app.suppliermanagement.purchasingdetail.poline', {});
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
            $('#gridViewContainer').dxDataGrid('instance').option('selection.mode', 'multiple');
        } else {
            $('#gridViewContainer').dxDataGrid('instance').option('selection.mode', 'single');
        }
    }
    updateHeaderSection(rowData) {
        this.gridViewService.opLineIndex = this.gridViewService.sortedFilteredGpoLineList.indexOf(rowData);
        this.gridViewService.purchaseData.poNumber = rowData.poNumber;
        this.gridViewService.purchaseData.releaseNumber = rowData.releaseNumber;
        this.gridViewService.purchaseData.poLine = rowData.poLine;
        //this.gridViewService.purchaseData.shipmentNumber = rowData.shipmentNumber;
        this.gridViewService.purchaseData.businessUnit = rowData.businessUnit;

        this.gridViewService.getPurchaseLineData(rowData);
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
    }
}

export default GridViewController;
