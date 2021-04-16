// LINT_TAG B1B2D4A0C9837FA06158F9BD2FBBEC2C28C05CC6D446782A24D4C13B13181289
'use strict';
import $log from 'hlog';
import TmPersonnelToSkillRelController from '../tmPersonnelToSkillRelation.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick, gridGetSelectedRowsDataAll } from '../../../../grid/grid.controller';

class TmPersonnelToSkillRelListController extends TmPersonnelToSkillRelController {
    constructor(tmPersonnelToSkillRelationListService, dataService, $state, tmpersonneltoskillrelationdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('tmPersonnelToSkillRelationList', dataService, tmpersonneltoskillrelationdomain, tmPersonnelToSkillRelationListService, $state, $stateParams, $q, $scope, $timeout);

        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = tmpersonneltoskillrelationdomain;
        this.tmPersonnelToSkillRelationListService = tmPersonnelToSkillRelationListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }
        this.tmPersonnelToSkillRelationListGridContainer = this.enums.TM_PERSONNEL_TO_SKILL_REL_GRID_CONTAINER;
        this.tmPersonnelToSkillRelationListGenericName = this.enums.TM_PERSONNEL_TO_SKILL_REL_LIST_GENERIC_NAME;
        this.tmPersonnelToSkillRelationList = [];
        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.firstLoad = true;
        this.multipleSelection = false;

        if (!this.domain.addCol) {
            this.domain.addCol = {};

            this.domain.addCol.active = {
                "display": 'ACTIVE',
                "val":     true
            };
        }

        this.queryArg = {
            "queryType":    'TM_PTS',
            "accessName":   '',
            "useDefault":   true,
            "loadFunction": this.performQuery,
            "autoLoad":     true,
            "ctx":          this,
            "addCol":       this.domain.addCol
        };

        var self = this;

        $scope.$on('SEND_QB_PREP', function () {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });

        $scope.$on( 'tip:logout', () => {
            $log.info("tmPersonnelToSkillRelationList tip:logout");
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
            this.tmPersonnelToSkillRelationListGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.tmPersonnelToSkillRelationListGridConfig = self.listGetGridConfig( self );
            } );
        }

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event, arg) {
            self.changeSelectedRow();
        });

        // this.domain.createNewDisable = true;
        // this.domain.deleteDisable = true;
        this.loadListData();
    }

    loadListData() {
        this.tmPersonnelToSkillRelationList = this.domain.tmPersonnelToSkillRelGridData ? this.domain.tmPersonnelToSkillRelGridData : [];
        this.pivotGridConfig = updatePivotGridConfig( this.tmPersonnelToSkillRelationList );
        let self_ = this;
        this.mapSource = new DevExpress.data.DataSource( {
            "store":    self_.tmPersonnelToSkillRelationList,
            "paginate": false
        } );
        if (this.domain.newQueryExecuted) {
            this.firstLoad = true;
            this.repaintGrid = true;
            this.domain.newQueryExecuted = false;
            this.domain.currentTmPersonalToSkillRelationRecordIndex = 0;
        }
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.tmPersonnelToSkillRelationListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.selection = { "mode": 'single' };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        // gridConfig.scrolling.columnRenderingMode = 'virtual';
        // gridConfig.scrolling.rowRenderingMode = 'virtual';
        gridConfig.height = 500;
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info(`onContentReady start: ${new Date().getTime() - this.domain.startMs}`);
            $log.info( 'onContentReady', e );
            superOnContentReady(e);

            if ( this.domain.tmPersonnelToSkillRelGridData && this.domain.tmPersonnelToSkillRelGridData.length > 0 && this.firstLoad ) {
                this.firstLoad = false;
                var dataGrid = getGridInstance( self.tmPersonnelToSkillRelationListGridContainer );
                self.filter = dataGrid.getCombinedFilter();
                $log.info( 'filter', self.filter );
                self.sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                // e.component.pageIndex(0);
                var lastSelectedRow = self.domain.getSelectedListRow();
                self.mapSource.filter( self.filter ? self.filter : null );
                self.mapSource.sort( self.sortOptions ? self.sortOptions : null );
                self.domain.setCurrentGridResults( self.mapSource.store()._array );
                var keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && lastSelectedRow == null ) {
                    e.component.selectRowsByIndexes( 0 );
                    self.pnToSkillRelRowData = e.component.getSelectedRowsData( 0 )[0];
                    self.domain.setSelectedListRow( self.pnToSkillRelRowData );
                    this.domain.currentTmPersonalToSkillRelationRecordIndex = this.domain.currentGridResults.indexOf( self.pnToSkillRelRowData );
                    // self.updateHeaderInfo(self.critRowData);
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                let self_ = this;
                if ( self.filter || self.sortOptions ) {
                    self_.mapSource.load()
                        .done( function ( items ) {
                            $log.info( 'My filtered datasource', items );
                            self_.domain.setCurrentGridResults( items );
                            if (!self_.domain.selectedListRow || self_.domain.currentGridResults.indexOf(self_.domain.selectedListRow) < 0) {
                                self_.domain.currentTmPersonalToSkillRelationRecordIndex = 0;
                                self_.setRecord( ( self.domain.getCurrentGridResults()[self_.domain.currentTmPersonalToSkillRelationRecordIndex] ), self.parentScope );
                                self_.changeSelectedRow();
                                self_.domain.createNewDisable = true;
                            // } else {
                            //     self_.firstLoad = false;
                            }
                        } );
                // } else {
                //     self_.firstLoad = false;
                }

                // if ( Object.keys( self.domain.getNcData() ).length == 0 ) {
                //     self.loadSelectedListRow( self.domain.selectedListRow );
                // }

                if ( self.repaintGrid ) { // grid isn't always loading showing all data
                    self.repaintGrid = false;
                    dataGrid.repaint();
                }
            } else if (self.domain.tmPersonnelToSkillRelGridData && self.domain.tmPersonnelToSkillRelGridData.length > 0) {
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;
                if (JSON.stringify(newFilter) !== JSON.stringify(self.filter) || JSON.stringify(newSortOptions) !== JSON.stringify(self.sortOptions)) {
                    self.sortOptions = newSortOptions;
                    self.filter = newFilter;
                    self.mapSource.filter(self.filter  ? self.filter  : null);
                    self.mapSource.sort(self.sortOptions ? self.sortOptions : null);
                    self.domain.setCurrentGridResults(self.mapSource.store() ? self.mapSource.store()._array : []);
                    let self_ = this;
                    if (newFilter || newSortOptions) {
                        self_.mapSource.load()
                            .done(function (items) {
                                $log.info('My filtered datasource', items);
                                self_.domain.setCurrentGridResults(items);
                                if (!self_.domain.selectedListRow || self_.domain.currentGridResults.indexOf(self_.domain.selectedListRow) < 0) {
                                    self_.domain.currentTmPersonalToSkillRelationRecordIndex = 0;
                                    self_.domain.selectedListRow = self_.domain.currentGridResults[0];
                                }
                                self_.changeSelectedRow();
                            });
                    }
                }
            }
            $log.info(`onContentReady end: ${new Date().getTime() - this.domain.startMs}`);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // self.domain.clear();
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navigateToDetailPage();
                } else {
                    this.domain.currentTmPersonalToSkillRelationRecordIndex = this.domain.currentGridResults.indexOf( e.data );
                    this.domain.selectedListRow = this.domain.currentGridResults[this.domain.currentTmPersonalToSkillRelationRecordIndex];
                    this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
                    this.changeSelectedRow();
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.tmPersonnelToSkillRelationListGridContainer, self.tmPersonnelToSkillRelationListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.tmPersonnelToSkillRelationListGridContainer, self.tmPersonnelToSkillRelationListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton, gridConfig.columns );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.tmPersonnelToSkillRelationList );
        };
        return gridConfig;
    }

    performQuery(params, qsource) {
        if (qsource == 'QF') {
            this.domain.qfQuery = angular.copy(params);
        }
        $log.info(`queryPersonnelToSkillRel start: ${new Date().getTime() - this.domain.startMs}`);
        this.tmPersonnelToSkillRelationListService.queryPersonnelToSkillRel(params).then(data =>{
            $log.info(`queryPersonnelToSkillRel received: ${new Date().getTime() - this.domain.startMs}`);
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#tmPersonnelToSkillRelationListWarningModal").modal("show");
            } else {
                this.domain.clear();
                // this.domain.headerFlagsReset();
                this.domain.tmPersonnelToSkillRelGridData = data.personnelToSkillRelList;
                this.domain.newQueryExecuted = true;
                this.domain.modifiedCritRecord = null;
                this.loadListData();
            }
        });
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.tmPersonnelToSkillRelationListGridContainer );
        dataGrid.selectRows( this.domain.selectedListRow, false );
        this.scrollToSelectedListRow( dataGrid, this.domain.currentTmPersonalToSkillRelationRecordIndex );
        // this.updateHeaderInfo(this.domain.selectedListRow);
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

    navigateToDetailPage() {
        this.$state.go( 'app.trainingmanagement.tmpersonneltoskillrelation.tmskillrelationlist' );
    }
}

export default TmPersonnelToSkillRelListController;
