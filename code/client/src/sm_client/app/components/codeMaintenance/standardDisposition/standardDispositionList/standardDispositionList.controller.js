// LINT_TAG 4BBC77696654BA6A9757650F6313BC2BB75E7DD4161B33511F554EC0285F80FE
'use strict';
import $log from 'hlog';
import StandardDispositionController from '../standardDisposition.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick, getAllSortOptions } from './../../../grid/grid.controller';

class StandardDispositionListController extends StandardDispositionController {
    constructor(standardDispositionListService, dataService, $state, standarddispositiondomain, $stateParams, $q, $scope, $location, $timeout, standarddispositionservice) {
        super(standardDispositionListService, dataService, $state, standarddispositiondomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.standardDispositionListService = standardDispositionListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.standardDispositionService = standarddispositionservice;
        this.domain = standarddispositiondomain;

        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        this.routingListGridData = [];
        this.loadData();

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.loadData();
            self.updateGridRow();
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.loadData();
            self.updateGridRow();
        } );

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.routingListGridData = this.domain.originalGridData;
        }
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.gridListContainer );
        dataGrid.selectRows(this.domain.currentSelectedRecord, false );
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.gridListContainer);
            if (self.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = getAllSortOptions(dataGrid);

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && self.objectIsEmpty(lastSelectedRow)) {
                    e.component.selectRowsByIndexes( 0 );
                    self.stdDispositionRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.stdDispositionRowData) {
                        self.domain.currentRecordIndex = 0;
                        self.domain.currentSelectedRecord = self.stdDispositionRowData;
                    }
                } else if (lastSelectedRow) {
                    self.updateGridRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentStandardDispositionGridResults = self.mapSource.store()._array;

                if (filter || sortOptions || self.isFilteredOrSorted) {
                    self.isFilteredOrSorted = filter || sortOptions;
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentStandardDispositionGridResults = items;
                            if (!self.domain.firstLoad) {
                                const newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.setRecord(self.domain.currentStandardDispositionGridResults[self.domain.currentRecordIndex]);
                                } else {
                                    self.domain.currentRecordIndex = newCurrentRecordIndex;
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            superOnRowScroll(e);
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToFormViewTab();
                } else {
                    self.domain.currentRecordIndex = self.domain.currentStandardDispositionGridResults.indexOf(e.data);
                    self.domain.currentSelectedRecord = e.data;
                    self.updateGridRow();
                }
            }
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'shortDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'ndate',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }
}

export default StandardDispositionListController;
