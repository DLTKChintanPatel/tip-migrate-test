// LINT_TAG 7258A232662C2FFE4BA4BCF78A0FD443E0D67605BD82410A938EB798A01EB5CB
'use strict';
import $log from 'hlog';
import TraceableBOMController from '../traceableBOM.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../grid/grid.controller';

class TraceableBOMUpperListController extends TraceableBOMController {
	constructor ( traceableBOMUpperListService, traceableBOMService, dataService, $state, traceablebomdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService ) {
        super( 'traceableBOMUpperList', traceableBOMService, dataService, traceablebomdomain, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService );
        let self = this;
        this.scope = $scope;
        this.parentScope = $scope.$parent.$parent;
        this.domain = traceablebomdomain;
        this.stateName = $state.current.name;
        this.dataService = dataService
        this.state = $state;
        this.stateParams = $stateParams;
        this.location = $location;
        this.traceableBOMService = traceableBOMService;
        this.traceableBOMUpperListService = traceableBOMUpperListService;
        this.traceableBOMUpperListGridContainer = this.enums.TRACEABLE_BOM_UPPER_LIST_GRID_CONTAINER;
        this.traceableBOMUpperListGenericName = this.enums.TRACEABLE_BOM_UPPER_LIST_GRID_GENERIC_NAME;
        this.userData = this.dataService.getUser().getUserData();

        this.domain.mapSource = new DevExpress.data.DataSource({
            store: this.domain.traceableBOMUpperListGridData.slice(),
            paginate: false
        })

        $scope.$on( 'tip:logout', () => {
            $log.info( "traceableBOMUpperList tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );

        $scope.$on('TRACEABLE_BOM_RECORD_CHANGED', this.changeSelectedRow.bind(this));

        this.loadData();
    }

    loadData() {
        this.traceableBOMUpperListGridConfig = this.getTraceableBOMUpperListGridConfig(this);
    }

    getTraceableBOMUpperListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.traceableBOMUpperListService.getTraceableBOMUpperListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            enabled: true
        };
        gridConfig.scrolling = {
            mode: 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            dataSource: 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.traceableBOMUpperListGridContainer);

            if (this.domain.traceableBOMUpperListGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.traceableBOMUpperRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.traceableBOMUpperRowData) {
                        this.domain.currentSelectedRecord = self.traceableBOMUpperRowData
                        this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.traceableBOMUpperGridResults = self.domain.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.domain.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.traceableBOMUpperGridResults = items;
                            if (!self.domain.firstLoad) {
                                let newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                                if(newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.setRecord(self.domain.traceableBOMUpperGridResults[self.domain.currentRecordIndex]);
                                    self.changeSelectedRow();
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });  
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.traceableBOMUpperListGridContainer, self.traceableBOMUpperListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.traceableBOMUpperListGridContainer, self.traceableBOMUpperListGenericName, self.traceableBOMUpperListGridConfig, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
                this.$state.go('app.traceablebom.traceablebomlowerrel');
            } else {
                this.domain.currentSelectedRecord = e.data
                this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                this.domain.currentRecordIndex = this.domain.traceableBOMUpperListGridData.indexOf(e.data);
                this.changeSelectedRow();
                setTimeout(this.loadTraceableConfiguration.bind(this), 350);
            }
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.traceableBOMUpperListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    loadTraceableConfiguration () {
        const params = {
            ulsn: this.domain.currentSelectedRecord.ulsn,
            partNumber: this.domain.currentSelectedRecord.ulPartNumber,
            rev: this.domain.currentSelectedRecord.ulRev,
            businessUnit: this.userData.businessUnit
        };

        return this.traceableBOMUpperListService.getTraceableConfiguration(params).then(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] || data.message;
                angular.element('#traceableBOMUpperListWarningMessage').modal('show');
            } else {
                this.domain.currentTraceableBOMConfig = data;
                Object.assign(this.domain.currentSelectedRecord, data.upperLevel);
                this.domain.traceableBOMLowerRelGridData = data.lowerLevels;
                this.domain.traceableBOMLowerRelOriginalGridData = angular.copy(data.lowerLevels);
            }
        });
    }
}


export default TraceableBOMUpperListController;
