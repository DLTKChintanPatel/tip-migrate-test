// LINT_TAG 8134FA83215EDD3DC219E772EEB9CFD574000BE3DE2855751E0AF7B200E69C62
'use strict';
import $log from 'hlog';
import PreventionControlController from '../preventionControl.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from './../../../grid/grid.controller';

class PreventionControlListController extends PreventionControlController {
    constructor(preventionControlListService, dataService, $state, preventioncontroldomain, $stateParams, $q, $scope, $location, $timeout, preventioncontrolservice, messageDialogBoxService) {
        super(preventionControlListService, dataService, $state, preventioncontroldomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.preventionControlListService = preventionControlListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.preventionControlService = preventioncontrolservice;
        this.domain = preventioncontroldomain;

        this.isFilteredOrSorted = false;

        this.gridListContainer = this.enums.PREVENTION_CONTROL_LIST_GRID_CONTAINER;
        this.genericName = this.enums.PREVENTION_CONTROL_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.changeSelectedRow();
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
            self.changeSelectedRow();
        } );
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'row',
            "allowUpdating": false,
            "allowDeleting": false,
            "allowAdding":   false
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            'dataSource': 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (self.domain.originalGridData.length > 0) {
                let filter = e.component.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;

                if (self.domain.currentRecordIndex < 0) {
                    e.component.selectRowsByIndexes([ 0 ]);
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRows([ self.domain.currentSelectedRecord ], false);
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);
                self.domain.currentGridResults = self.domain.mapSource.store()._array.slice();

                if (filter || sortOptions || self.isFilteredOrSorted) {
                    self.isFilteredOrSorted = filter || sortOptions;
                    self.domain.mapSource.load().done(items => {
                        self.domain.currentGridResults = items;
                        let oldCurrentRecordIndex = self.domain.currentRecordIndex;
                        let oldCurrentSelectedRecord = self.domain.currentSelectedRecord;
                        self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(self.domain.currentSelectedRecord);
                        if (self.domain.currentRecordIndex < 0) {
                            self.domain.currentRecordIndex = 0;
                            self.domain.currentSelectedRecord = null;
                        } else {
                            self.domain.currentSelectedRecord = self.domain.currentGridResults[self.domain.currentRecordIndex];
                            if (self.domain.currentRecordIndex != oldCurrentRecordIndex
                                    || self.domain.currentSelectedRecord != oldCurrentSelectedRecord) {
                                self.changeSelectedRow();
                            }
                        }
                    });
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToFormViewTab(e);
                } else {
                    self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(e.data);
                    self.domain.currentSelectedRecord = self.domain.currentGridResults[self.domain.currentRecordIndex];
                }
            }
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            superOnRowScroll(e);
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.genericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.genericName, self.gridConfigList, self.vari[0], false);
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.fmeVoidGridContainer);
        dataGrid.selectRows([ this.domain.currentSelectedRecord ]);
        this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
    }

    scrollToSelectedListRow ( dataGrid, rowIndex ) {
        if ( rowIndex >= 0 ) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor( rowIndex / pgSize );
            if ( pageIndex !== dataGrid.pageIndex() ) {
                dataGrid.pageIndex( pageIndex );
            }
        }
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'preventionControl',
                "caption":   lang.PREVENTION_CONTROL
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang.DATE_REVISED
            }
        ];
        return columns;
    }
}

export default PreventionControlListController;
