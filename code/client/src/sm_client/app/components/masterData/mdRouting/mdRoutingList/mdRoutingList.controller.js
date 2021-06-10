// LINT_TAG 6C13F35DAB50AD93B1156CB5C72B88B640E3F77658EC20BC5160AE9522F6F168
'use strict';
import mdRoutingController from '../mdRouting.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick, getToolBarConfig, getAllSortOptions, initGridStateStoring } from '../../../grid/grid.controller';
import $log from 'hlog';

class mdRoutingListController extends mdRoutingController {
    constructor ( dataService, mdroutingdomain, mdroutingListservice, $state, $stateParams, $q, $scope, $timeout, $compile ) {
        super( dataService, mdroutingdomain, mdroutingListservice, $state, $stateParams, $q, $scope, $timeout, $compile );
        this.domain = mdroutingdomain;
        this.Scope = $scope;
        this.$timeout = $timeout;
        $scope.name = "mdRoutingList";
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.mdRoutingListService = mdroutingListservice;
        this.vari = this.dataService.returnLanguage();

        this.routingListGridData = [];
        this.gridListContainer = 'opRoutingGridListContainer';
        this.routingListGenericName = 'opRoutingListGenericName';
        this.gridListConfig = this.getListGridConfigs(this);

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        var self = this;

        $scope.$on('ROUTING_CREATE', function(event, arg) {
            self.navigateToRouteTab();
        });

        $scope.$on('ROUTING_CHANGED', function(event, arg) {
            self.updateGridRow();
        });

        this.doubleClicked = false;

        this.activate();
    }

    activate() {
        this.firstLoad = true;
        if (!this.domain.routingList) {
            this.domain.routingList = [];
        }
        this.createMapSource();
    }

    createMapSource() {
        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.routingList.slice(),
            "paginate": false
        });
        this.domain.mapSourceGridData = this.domain.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0],  self.isBUOracleERPIntegrated);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        const defaultContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            defaultContentReady(e);
            if (self.domain.routingList.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    self.domain.gridSettings.selectedRowKeys = [];
                    e.component.state(self.domain.gridSettings);
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.domain.selectedRouting == null) {
                        self.domain.selectedRouting = self.domain.mapSourceGridData[0];
                    }
                    self.domain.selectedRoutingIndex = self.domain.mapSourceGridData.indexOf(self.domain.selectedRouting);
                    if (self.domain.selectedRoutingIndex >= 0) {
                        self.updateGridRow();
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
                    self.domain.mapSourceGridData = self.domain.mapSource.store()._array.slice();
                    if (self.filter || self.sortOptions) {
                        self.domain.mapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.domain.mapSourceGridData = items;
                            self.setRecordAfterSortOrFilterChanged();
                        });
                    } else {
                        self.setRecordAfterSortOrFilterChanged();
                    }
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            superOnRowScroll(e);
            if (e.selectedRowsData.length > 0) {
                self.domain.selectedRouting = e.selectedRowsData[0];
                self.domain.selectedRoutingIndex = self.domain.mapSourceGridData.indexOf(e.selectedRowsData[0]);
                self.domain.isRouteReadOnly = self.domain.selectedRouting.planNumber > 0;
                self.getRouteCodeDataIfNotDoubleClicked();
            } else {
                self.clearGridSelection();
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.doubleClicked = true;
                    self.getRouteCodeData(self.domain.selectedRouting, true);
                } else {
                    self.domain.selectedRouting = e.data;
                    self.domain.selectedRoutingIndex = self.domain.mapSourceGridData.indexOf(e.data);
                    self.getRouteCodeDataIfNotDoubleClicked();
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.routingListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.routingListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    getRouteCodeDataIfNotDoubleClicked() {
        this.$timeout(() => {
            if (!this.doubleClicked) {
                this.getRouteCodeData(this.domain.selectedRouting, false);
            }
        }, 310); // since double click counts if user clicks twice within 300ms
    }

    clearGridSelection() {
        this.domain.selectedRoutingIndex = -1;
        this.domain.selectedRouting = null;
        let dataGrid = getGridInstance(this.gridListContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.selectedRoutingIndex = this.domain.mapSourceGridData.indexOf(this.domain.selectedRouting);
        if (this.domain.selectedRoutingIndex == -1) {
            if (this.domain.mapSourceGridData.length > 0) {
                this.domain.selectedRoutingIndex = 0;
                this.domain.selectedRouting = this.domain.mapSourceGridData[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.updateGridRow();
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.gridListContainer );
        dataGrid.selectRows(this.domain.selectedRouting, false).then(() => {
            this.scrollToSelectedListRow(dataGrid, this.domain.selectedRoutingIndex);
        });
    }

    getListGridColumns(lang, isBUOracleERPIntegrated) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'routeCode',
                "caption":   lang.ROUTE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'routeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'routeRev',
                "caption":   lang.ROUTING_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'routeNumber',
                "caption":   lang.ROUTING_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'mrpRouteRev',
                "caption":   lang.MRP_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'routeType',
                "caption":   lang.ROUTING_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'alternate',
                "caption":   lang.ALTERNATE
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "caption":   lang.HOST_ORG
            },
            {
                "alignment": 'center',
                "dataField": 'routingSequenceId',
                "caption":   lang.ROUTE_SEQ_ID
            },
            {
                "alignment": 'center',
                "dataField": 'origRouteCode',
                "caption":   lang.ORIGINAL_ROUTE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'supersedePrev',
                "caption":   lang.SUPERSEDE_PREVIOUS_REVISIONS
            },
            {
                "alignment": 'center',
                "dataField": 'ncnumber',
                "caption":   lang.NC_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'ncsn',
                "caption":   lang.NCSN
            },
            {
                "alignment": 'center',
                "dataField": 'ncLetter',
                "caption":   lang.NC_LETTER
            },
            {
                "alignment": 'center',
                "dataField": 'lineNumber',
                "caption":   lang.LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "format":    'MM/dd/yyyy hh:mm',
                "caption":   lang.DATE_REVISED
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'workCenter',
            //     "caption":   lang.WORK_CENTER
            // },
            // {
            //     "alignment": 'center',
            //     "dataField": 'workCenterDesc',
            //     "caption":   lang.WORK_CENTER_DESCRIPTION
            // },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'planNumber',
                "caption":   lang.PLAN_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'planRevision',
                "caption":   lang.PLAN_REVISION
            }
        ];
        if (!isBUOracleERPIntegrated) {
            columns.push({
                "alignment": 'center',
                "dataField": 'routeReleased',
                "caption":   lang.ROUTING_RELEASED
            });
        }
        return columns;
    }
}

export default mdRoutingListController;
