// LINT_TAG 2F31F2BCED6D0E26DF390495249DE6B286683031F8C3214DB901C9A9EE47355B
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

class TraceableBOMLowerRelController extends TraceableBOMController {
	constructor ( traceableBOMLowerRelService, traceableBOMService, dataService, $state, traceablebomdomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'traceableBOMLowerRel', traceableBOMService, dataService, traceablebomdomain, $state, $stateParams, $q, $scope, $location, $timeout );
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
        this.traceableBOMLowerRelService = traceableBOMLowerRelService;
        this.traceableBOMLowerRelGridContainer = this.enums.TRACEABLE_BOM_LOWER_REL_GRID_CONTAINER;
        this.traceableBOMLowerRelGenericName = this.enums.TRACEABLE_BOM_LOWER_REL_GRID_GENERIC_NAME;
        this.traceableBOMLowerHistoryGridContainer = this.enums.TRACEABLE_BOM_LOWER_HISTORY_GRID_CONTAINER;
        this.traceableBOMLowerHistoryGenericName = this.enums.TRACEABLE_BOM_LOWER_HISTORY_GRID_GENERIC_NAME;
        this.userData = this.dataService.getUser().getUserData();

        $scope.$on( 'tip:logout', () => {
            $log.info( "traceableBOMLowerRel tip:logout" );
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

		this.loadData();
		this.initAttachmentBars();
    }

    loadData() {
        this.traceableBOMLowerRelGridConfig = this.getTraceableBOMLowerRelGridConfig(this);
    }

    getTraceableBOMLowerRelGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.traceableBOMLowerRelService.getTraceableBOMLowerRelGridColumns(this.vari[0]);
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
            let dataGrid = getGridInstance(self.traceableBOMLowerRelGridContainer);

            if (this.domain.traceableBOMLowerGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.traceableBOMLowerRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.traceableBOMLowerRowData) {
                        this.domain.currentSelectedRecord = self.traceableBOMLowerRowData
                        this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.traceableBOMLowerGridResults = self.domain.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.domain.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.traceableBOMLowerGridResults = items;
                            if (!self.domain.firstLoad) {
                                let newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                                if(newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.setRecord(self.domain.traceableBOMLowerGridResults[self.domain.currentRecordIndex]);
                                    self.changeSelectedRow();
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });  
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.traceableBOMLowerRelGridContainer, self.traceableBOMLowerRelGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.traceableBOMLowerRelGridContainer, self.traceableBOMLowerRelGenericName, self.traceableBOMLowerRelGridConfig, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
                this.$state.go('app.traceablebom.traceablebomlowerrel');
            } else {
                this.domain.currentSelectedRecord = e.data
                this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                this.domain.currentRecordIndex = this.domain.traceableBOMLowerGridResults.indexOf(e.data);
                this.changeSelectedRow();
            }
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.traceableBOMLowerRelGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

	initAttachmentBars () {
        this.commentsAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "SN",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.commentsAttachSettings );
    }
    
    /**
     * This method is used to configure and setup attachment bars
     */
    setupAttachBars(settings) {
        let user = this.getUser();
        let userData = user.getUserData();
        settings.canInsertAttachment = (userData.businessUnitObj.attachmentInsert == "T");
        settings.maxAttachmentSize = userData.setupObj.maxAttachmentSize;
        settings.allowProprietary = (userData.consolidatedSecurityGroup.allowProprietaryAttachments == "T");
        settings.canShowProprietary = (userData.businessUnitObj.proprietaryAttachments == "T");
        settings.businessUnit = userData.businessUnit;
    }
}


export default TraceableBOMLowerRelController;
