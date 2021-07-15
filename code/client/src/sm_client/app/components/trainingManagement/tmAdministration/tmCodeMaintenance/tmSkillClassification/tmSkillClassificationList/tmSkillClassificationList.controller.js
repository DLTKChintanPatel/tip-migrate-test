// LINT_TAG 4FC0A01EF1C98D6C22A1200824F9FA1A686FE7CA8741487318C60E31FE87CD6A
'use strict';
import $log from 'hlog';
import TmSkillClassificationController from '../tmSkillClassification.controller';
import GridController from './../../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from './../../../../../grid/grid.controller';

class TmSkillClassificationListController extends TmSkillClassificationController {
    constructor(tmSkillClassificationListService, dataService, $state, tmskillclassificationdomain, $stateParams, $q, $scope, $location, $timeout, tmskillclassificationservice, messageDialogBoxService) {
        super(tmSkillClassificationListService, dataService, $state, tmskillclassificationdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.tmSkillClassificationListService = tmSkillClassificationListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmSkillClassificationService = tmskillclassificationservice;
        this.domain = tmskillclassificationdomain;

        this.gridListContainer = this.enums.TM_SKILL_CLASSIFICATION_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.TM_SKILL_CLASSIFICATION_LIST_GRID_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        this.routingListGridData = [];
        if (this.domain.originalGridData) {
            this.routingListGridData = this.domain.originalGridData;
        }

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData,
            "paginate": false
        });

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.updateGridRow();
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
            self.updateGridRow();
        } );
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.gridListContainer );
        if (this.domain.currentSelectedRecord) {
            // let key = {
            //     'skillClass':   this.domain.currentSelectedRecord.skillClass,
            //     'businessUnit': this.domain.currentSelectedRecord.businessUnit
            // };
            dataGrid.selectRows(this.domain.currentSelectedRecord, false);
            // dataGrid.selectRows(key, false);
            // dataGrid.option('focusedRowIndex', this.domain.currentRecordIndex);
        } else {
            dataGrid.selectRows(null, false);
        }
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
            "mode": "virtual"
        };
        // gridConfig.keyExpr = [ 'skillClass', 'businessUnit' ];
        // gridConfig.focusedRowEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info('onContentReady', e);
            superOnContentReady(e, true);
            var keys = e.component.getSelectedRowKeys();
            if (self.domain.originalGridData.length > 0) {
                let filter = e.component.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;

                if ( keys.length == 0 &&  self.domain.currentSelectedRecord == null) {
                    e.component.selectRowsByIndexes( 0 );
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = e.component.getSelectedRowsData()[0];
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentGridResults = self.mapSource.store()._array.slice();

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentGridResults = items;
                            self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(self.domain.currentSelectedRecord);
                            self.updateGridRow();
                        });
                } else {
                    self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(self.domain.currentSelectedRecord);
                    self.updateGridRow();
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(e.selectedRowsData[0]);
            self.domain.currentSelectedRecord = self.domain.currentGridResults[self.domain.currentGridResults.indexOf(e.selectedRowsData[0])];
            // e.component.option('focusedRowIndex', self.domain.currentRecordIndex);
            gridConfig.onRowScroll(e);
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToFormViewTab();
                } else {
                    self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(e.data);
                    self.domain.currentSelectedRecord = e.data;
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'skillClass',
                "caption":   lang.SKILL_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'skillClassDesc',
                "caption":   lang.DESCRIPTION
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

export default TmSkillClassificationListController;
