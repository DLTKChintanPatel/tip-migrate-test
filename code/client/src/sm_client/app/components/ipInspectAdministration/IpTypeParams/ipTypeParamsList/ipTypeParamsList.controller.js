// LINT_TAG 242375204B9C8BC10E8BAAD25CCE79B43A56726F7978B9014CF8A21A16AE9230
'use strict';
import $log from 'hlog';
import IpTypeParamsController from '../ipTypeParams.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick, getAllSortOptions } from '../../../grid/grid.controller';

class IpTypeParamsListController extends IpTypeParamsController {
    constructor(ipTypeParamsListService, dataService, $state, iptypeparamsdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('ipTypeParamsList', dataService, iptypeparamsdomain, ipTypeParamsListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = iptypeparamsdomain;
        this.ipTypeParamsListService = ipTypeParamsListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;

        this.parentScope = $scope.$parent.$parent.vm;
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }

        this.ipTypeParamsListGridContainer = this.enums.IP_SETUP_TYPE_LIST_GRID_CONTAINER;
        this.ipTypeParamsListGenericName = this.enums.IP_SETUP_TYPE_LIST_GRID_GENERIC_NAME;
        this.ipTypeParamsList = [];
        this.gridCanEdit = false;
        this.qyeryButton = false;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("ipTypeParamsList tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        if ( this.vari ) {
            this.ipTypeParamsListGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.ipTypeParamsListGridConfig = self.listGetGridConfig( self );
            } );
        }

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event, arg) {
            self.changeSelectedRow();
        });

        $scope.$on('NAV_TO_ACTIVATION', function(event, arg) {
            self.navigateToActivationPage();
        });

        // this.domain.createNewDisable = true;
        // this.domain.deleteDisable = true;
        this.loadListData();
    }

    loadListData() {
        this.firstLoad = true;
        if (this.domain.ipTypeParamsGridData && this.domain.ipTypeParamsGridData.length > 0 && this.$state.previousState.name.includes("iptypeparams")) {
            this.ipTypeParamsList = this.domain.ipTypeParamsGridData ? this.domain.ipTypeParamsGridData : [];
            this.createMapSource();
        } else {
            this.ipTypeParamsListService.getIPTypeList().then(data =>{
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    for (let type of data.types) {
                        if (type.labelSn === 0) {
                            type.labelSn = '0';
                        } else if (type.labelSn === 1) {
                            type.labelSn = '1';
                        }
                    }
                    this.domain.ipTypeParamsGridData = data.types;
                    this.ipTypeParamsList = this.domain.ipTypeParamsGridData;
                    this.createMapSource();
                }
            });
        }
    }

    createMapSource() {
        let self_ = this;
        this.domain.mapSource = new DevExpress.data.DataSource( {
            "store":    self_.ipTypeParamsList.slice(),
            "paginate": false
        } );

        //unreachable block
        if (this.domain.newQueryExecuted) {
            this.firstLoad = true;
            this.domain.newQueryExecuted = false;
            this.domain.currentRecordIndex = 0;
        }
        this.domain.currentGridResults = this.domain.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.ipTypeParamsListService.getIpTypeListGridColumns( self.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        gridConfig.paging = {
            "enabled":  true,
            "pageSize": 8
        };
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            superOnContentReady(e);

            if (self.domain.ipTypeParamsGridData && self.domain.ipTypeParamsGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (!angular.equals(self.domain.gridSettings, {})) {
                        self.domain.gridSettings.selectedRowKeys = [];
                        e.component.state(self.domain.gridSettings);
                    }

                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (!self.domain.dataChanged) {
                        if (selectedKeys.length === 0 && self.domain.selectedListRow == null) {
                            self.domain.setSelectedListRow(self.domain.currentGridResults[0]);
                        }
                        self.domain.currentIpTypeParamsRecordIndex = self.domain.currentGridResults.findIndex(row => row.ipTypePk == self.domain.selectedListRow.ipTypePk);
                        self.domain.setSelectedListRow(self.domain.currentGridResults[self.domain.currentIpTypeParamsRecordIndex]);
                    }

                    if (self.domain.currentIpTypeParamsRecordIndex >= 0) {
                        self.changeSelectedRow();
                    }
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);

                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.domain.mapSource.filter(self.filter ? self.filter : null);
                    self.domain.mapSource.sort(self.sortOptions ? self.sortOptions : null);

                    self.domain.mapSource.load().done((items) => {
                        $log.info('My filtered datasource', items);
                        self.domain.currentGridResults = items;
                        if (!self.domain.dataChanged) {
                            self.setRecordAfterSortOrFilterChanged();
                        }
                    });
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!self.domain.dataChanged) {
                    if (gridDoubleClick(e)) {
                        self.navigateToActivationPage();
                    } else {
                        self.domain.currentIpTypeParamsRecordIndex = self.domain.currentGridResults.indexOf( e.data );
                        self.domain.selectedListRow = self.domain.currentGridResults[self.domain.currentIpTypeParamsRecordIndex];
                        self.domain.originalRecord = angular.copy(self.domain.selectedListRow);
                        self.changeSelectedRow();
                    }
                } else {
                    self.messageDialogBoxService.show("SAVE_DATA_WARNING", self.enums.MESSAGE_DIALOG_BOX.OK);
                    e.preventDefault();
                }
            }
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.ipTypeParamsListGridContainer, self.ipTypeParamsListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.ipTypeParamsListGridContainer, self.ipTypeParamsListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.ipTypeParamsListGridContainer );
        dataGrid.selectRows( this.domain.selectedListRow, false );
        this.scrollToSelectedListRow( dataGrid, this.domain.currentIpTypeParamsRecordIndex );
    }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    scrollToSelectedListRow ( dataGrid, rowIndex ) {
        if ( rowIndex >= 0 ) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor( rowIndex / pgSize );
            if ( pageIndex !== dataGrid.pageIndex() ) {
                dataGrid.pageIndex( pageIndex );
            }
        }
    }

    navigateToActivationPage() {
        this.$state.go( 'app.iptypeparams.iptypeparamsactivation' );
    }

    clearGridSelection() {
        this.domain.currentIpTypeParamsRecordIndex = -1;
        this.domain.setSelectedListRow(null);
        let dataGrid = getGridInstance(this.ipTypeParamsListGridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentIpTypeParamsRecordIndex = this.domain.currentGridResults.indexOf(this.domain.selectedListRow);
        if (this.domain.currentIpTypeParamsRecordIndex == -1) {
            if (this.domain.currentGridResults.length > 0) {
                this.domain.currentIpTypeParamsRecordIndex = 0;
                this.domain.setSelectedListRow(this.domain.currentGridResults[0]);
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
    }
}

export default IpTypeParamsListController;
