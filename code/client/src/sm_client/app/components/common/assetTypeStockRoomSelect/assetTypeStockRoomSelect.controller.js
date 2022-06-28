// LINT_TAG 1DE33BC5525946AA1FDDA04C33FA4B253DBF6375E84D559FEBB15313C2CDFAF4
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../grid/grid.controller';
import Enums from '../enums';

var parentScope = {};
var childScope = {};

class AssetTypeStockRoomSelectController {
    constructor($stateParams, $state, $q, $scope, $compile, $timeout, dataService) {
        this.name = 'assetTypeStockRoomSelect';
        this.dataService = dataService;
        this.timeout = $timeout;
        this.scope = $scope;
        this.enums = new Enums();
        this.assetTypeStockRoomListGridContainer = this.enums.ASSET_TYPE_STOCK_ROOM_LIST_GRID_CONTAINER;
        this.assetTypeStockRoomListGenericName = this.enums.ASSET_TYPE_STOCK_ROOM_LIST_GENERIC_NAME;
        this.$scope = $scope;
        this.$compile = $compile;
        // this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        childScope = this;
        this.initialize();
    }

    initialize() {
        $('#assetTypeStockRoomSelect').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
        $('#assetTypeStockRoomSelect').find('.modal-dialog').draggable({ "handle": '.modal-header' });
        $('#assetTypeStockRoomSelect').on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $('#assetTypeStockRoomSelect').on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.assetTypeStockRoomListGridConfig = null;
        this.assetTypeStockRoomListGridData = [];
        this.isOKDisabled = false;
    }

    isNullOrEmpty(field) {
        if (field == '' || field == null || field == 0) {
            return true;
        }
        return false;
    }

    loadAssetTypeStockRooms(noSelect) {
        this.userData = this.dataService.getUser().getUserData();
        if (!this.vari) {
            this.vari = this.dataService.returnLanguage();
        }
        if (!this.assetTypeStockRoomListGridConfig && !noSelect) {
            this.assetTypeStockRoomListGridConfig = this.getAssetTypeStockRoomListGridConfig();
        }
        this.gtStockRoomListWithDups = [];
        let gtStockRoomList = [];
        let request = {
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.getToolTypeToStockRoom(request).then(result => result.data).then(data => {
            if (data.message) {
                this.$state.go('error', { "data": data.message });
            } else {
                this.gtStockRoomListWithDups = data.gtAccess; // list of AcGtAccess records
                this.stockRoomMap = {};
                for (let i = 0; i < this.gtStockRoomListWithDups.length; i++) {
                    let key = this.gtStockRoomListWithDups[i].gtype + this.gtStockRoomListWithDups[i].stockRoom;
                    if (!this.stockRoomMap[key]) {
                        this.stockRoomMap[key] = [];
                        gtStockRoomList.push(this.gtStockRoomListWithDups[i]);
                        this.stockRoomMap[key].push(this.gtStockRoomListWithDups[i].acGtsn);
                    } else {
                        this.stockRoomMap[key].push(this.gtStockRoomListWithDups[i].acGtsn);
                    }
                }
                for (let i = 0; i < gtStockRoomList.length; i++) {
                    let groupKey = gtStockRoomList[i].gtype + gtStockRoomList[i].stockRoom;
                    gtStockRoomList[i].gtsnGroup = this.stockRoomMap[groupKey];
                }
                this.gtStockRoomList = gtStockRoomList;
                if (this.gtStockRoomList.length == 0) {
                    angular.element('#assetTypeStockRoomSelect').modal('hide');
                    parentScope.assetTypeStockRoomSelectGridClickOK(null, this.gtStockRoomList);
                } else if (this.gtStockRoomList.length == 1) {
                    angular.element('#assetTypeStockRoomSelect').modal('hide');
                    parentScope.assetTypeStockRoomSelectGridClickOK(this.gtStockRoomList[0], this.gtStockRoomList);
                } else if (!noSelect) {
                    this.timeout(() => {
                        let dataGrid = getGridInstance(this.assetTypeStockRoomListGridContainer);
                        dataGrid.refresh();
                        this.selectedRow = null;
                        for (let gtStockRoom of this.gtStockRoomList) {
                            if (gtStockRoom.gtype == this.userData.gtData.gtype && gtStockRoom.stockRoom == this.userData.gtData.stockRoom) {
                                this.timeout(() => {
                                    this.selectedRow = gtStockRoom;
                                }, 0);
                                break;
                            }
                        }
                        if (this.selectedRow == null) {
                            this.selectedRow = this.gtStockRoomList[0];
                            parentScope.assetTypeStockRoomSelectGridClickOK(this.selectedRow, this.gtStockRoomList);
                        }
                        dataGrid.selectRows(this.selectedRow, false);
                        this.isOKDisabled = false;
                    }, 0);
                } else {
                    if (this.userData.gtData) {
                        for (let gtStockRoom of this.gtStockRoomList) {
                            if (gtStockRoom.gtype == this.userData.gtData.gtype && gtStockRoom.stockRoom == this.userData.gtData.stockRoom) {
                                parentScope.assetTypeStockRoomSelectGridClickOK(gtStockRoom, this.gtStockRoomList);
                                return;
                            }
                        }
                    }
                    parentScope.assetTypeStockRoomSelectGridClickOK(null, this.gtStockRoomList);
                }
            }
        });
    }

    getAssetTypeStockRoomListGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig.columns = this.getAssetTypeStockRoomListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.height = 320;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            $log.info('onContentReady');
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                self.selectedRow = e.component.getSelectedRowsData()[0];
                self.isOKDisabled = self.selectedRow ? false : true;
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (gridDoubleClick(e)) {
                self.timeout(() => {
                    self.clickAssetTypeStockRoomOkFunction();
                }, 0);
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            self.selectedRow = e.component.getSelectedRowsData()[0];
            self.isOKDisabled = self.selectedRow ? false : true;
        };
        return gridConfig;
    }

    getAssetTypeStockRoomListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'gtype',
                "caption":   lang.GT_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'gtTypeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'stockRoom',
                "caption":   lang.STOCK_ROOM
            },
            {
                "alignment": 'center',
                "dataField": 'stockRoomDesc',
                "caption":   lang.DESCRIPTION
            },
        ];
        return columns;
    }

    clickAssetTypeStockRoomOkFunction() {
        angular.element('#assetTypeStockRoomSelect').modal('hide');
        let dataGrid = getGridInstance(this.assetTypeStockRoomListGridContainer);
        let selectedRow = dataGrid.getSelectedRowsData() ? dataGrid.getSelectedRowsData()[0] : null;
        parentScope.assetTypeStockRoomSelectGridClickOK(selectedRow, this.gtStockRoomList);
    }

    assetTypeStockRoomGridClickCancel() {
    }
}

export function openAssetTypeStockRoomSelect(pageScope, noSelect) {
    parentScope = pageScope;
    childScope.loadAssetTypeStockRooms(noSelect);
}

export default AssetTypeStockRoomSelectController;
