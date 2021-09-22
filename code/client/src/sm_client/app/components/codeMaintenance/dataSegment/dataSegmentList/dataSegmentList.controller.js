// LINT_TAG F800A66B96DE1549527EC8D91967FCAC77F60795F587E2F6401B3906B3766A25
'use strict';
import $log from 'hlog';
import DataSegmentController from './../dataSegment.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from './../../../grid/grid.controller';

class DataSegmentListController extends DataSegmentController {
    constructor(dataSegmentListService, dataService, $state, datasegmentdomain, $stateParams, $q, $scope, $location, $timeout, datasegmentservice, messageDialogBoxService) {
        super('dataSegmentList', dataService, datasegmentdomain, dataSegmentListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $location);
        super.activate();
        this.parentScope = $scope.$parent.$parent.vm;
        this.dataSegmentListService = dataSegmentListService;
        this.dataSegmentService = datasegmentservice;
        this.domain = datasegmentdomain;
        this.dataSegmentListGridContainer = this.enums.DATA_SEGMENT_LIST_GRID_CONTAINER;
        this.dataSegmentListGenericName = this.enums.DATA_SEGMENT_LIST_GENERIC_NAME;
        this.dataSegmentListGridCanEdit = false;
        this.dataSegmentGridData = [];
        this.warningMessage = "";
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = false;
        this.domain.saveDataDisable = true;
        this.domain.disableNavigation = false;
        this.domain.disableReactivate = false;
        this.segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
        this.loadData();
        let self1 = this;
        $scope.$on('LANGUAGE_READY', function ( event ) {
            self1.vari = self.dataService.returnLanguage();
            self1.dataSegmentListGridConfig = self1.listGetGridConfig(self1);
            self1.segmentTypeList = self1.dataSegmentService.getSegmentTypeList(self1.vari[0]);
        });
        $scope.$on('SEGMENT_RECORD_CHANGED', function( event ) {
            self1.changeSelectedRow();
        });
        $scope.$on('CREATE_SEGMENT', function (event, arg) {
            self1.$state.go("app.datasegment.datasegmentdetail", { 'initNew': true });
        });

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.dataSegmentGridData,
            "paginate": false
        });
    }

    loadData() {
        if (this.domain.dataSegmentGridData) {
            this.dataSegmentGridData = this.domain.dataSegmentGridData;
        } else {
            this.dataSegmentGridData = [];
        }
        this.dataSegmentListGridConfig = this.listGetGridConfig(this);
    }

    listGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.dataSegmentListService.getListGridColumns(this.vari[0], this.segmentTypeList, this);
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.dataSegmentListGridContainer);

            if (this.domain && this.domain.dataSegmentGridData && this.domain.dataSegmentGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedDataSegment;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {})) ) {
                    e.component.selectRowsByIndexes(0);
                    let rowData = e.component.getSelectedRowsData(0)[0];
                    if (rowData) {
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedDataSegment = rowData;
                        let segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
                        let segmentType = segmentTypeList.find( x => x.id === rowData.elementType );
                        this.domain.elementType = segmentType ? segmentType.name : rowData.elementType;
                        //this.domain.elementType = rowData.elementType;
                        this.domain.label = rowData.label;
                    }
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.originalGridData = self.mapSource.store()._array;

                let self_ = this;
                if (filter || sortOptions) {
                    self_.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self_.domain.originalGridData = items;
                            if (!self_.domain.firstLoad) {
                                self_.domain.currentRecordIndex = 0;
                                self_.setRecord(( self.domain.originalGridData[self_.domain.currentRecordIndex]), self.parentScope);
                                self_.changeSelectedRow();
                            } else {
                                self_.domain.firstLoad = false;
                            }
                        });
                }
            }
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = ( e ) => {
            superOnRowScroll(e);
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go("app.datasegment.datasegmentdetail");
                } else {
                    this.domain.currentSelectedDataSegment = e.data;
                    let segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
                    let segmentType = segmentTypeList.find( x => x.id === e.data.elementType );
                    this.domain.elementType = segmentType ? segmentType.name : e.data.elementType;
                    //this.domain.elementType = e.data.elementType;
                    this.domain.label = e.data.label;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.dataSegmentListGridContainer, self.dataSegmentListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.dataSegmentListGridContainer, self.dataSegmentListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.dataSegmentListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedDataSegment, false);
    }
}

export default DataSegmentListController;
