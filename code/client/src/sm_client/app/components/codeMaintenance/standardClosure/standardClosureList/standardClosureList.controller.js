// LINT_TAG 256D20B99B6953BD8313E377C2F00C4D1B265523FD628FF506879B2F1E326294
'use strict';
import $log from 'hlog';
import StandardClosureController from '../standardClosure.controller';
import GridController from './../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring, getAllSortOptions } from './../../../grid/grid.controller';

class StandardClosureListController extends StandardClosureController {
    constructor(standardClosureListService, dataService, $state, standardclosuredomain, $stateParams, $q, $scope, $location, $timeout, standardclosureservice) {
        super(standardClosureListService, dataService, $state, standardclosuredomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.standardClosureListService = standardClosureListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.standardClosureService = standardclosureservice;
        this.domain = standardclosuredomain;

        this.standardClosureListContainer = this.enums.STANDARD_CLOSURE_LIST_GRID_CONTAINER;
        this.standardClosureListGridCanEdit = false;
        this.standardClosureListGenericName = this.enums.STANDARD_CLOSURE_LIST_GENERIC_NAME;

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
        let dataGrid = getGridInstance( this.standardClosureListContainer );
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
            let dataGrid = getGridInstance(self.standardClosureListContainer);
            if (self.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = getAllSortOptions(dataGrid);

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = e.component.getSelectedRowKeys();
                if ( keys.length == 0 && self.objectIsEmpty(lastSelectedRow)) {
                    e.component.selectRowsByIndexes( 0 );
                    self.stdClosureData = e.component.getSelectedRowsData(0)[0];
                    if (self.stdClosureData) {
                        self.domain.currentRecordIndex = 0;
                        self.domain.currentSelectedRecord = self.stdClosureData;
                    }
                } else if (lastSelectedRow) {
                    self.updateGridRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentStandardClosureGridResults = self.mapSource.store()._array;

                if (filter || sortOptions || self.isFilteredOrSorted) {
                    self.isFilteredOrSorted = filter || sortOptions;
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentStandardClosureGridResults = items;
                            if (!self.domain.firstLoad) {
                                const newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.setRecord(self.domain.currentStandardClosureGridResults[self.domain.currentRecordIndex]);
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
                    self.domain.currentRecordIndex = self.domain.currentStandardClosureGridResults.indexOf(e.data);
                    self.domain.currentSelectedRecord = e.data;
                    self.updateGridRow();
                }
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.standardClosureListContainer, self.standardClosureListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.standardClosureListContainer, self.standardClosureListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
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

export default StandardClosureListController;
