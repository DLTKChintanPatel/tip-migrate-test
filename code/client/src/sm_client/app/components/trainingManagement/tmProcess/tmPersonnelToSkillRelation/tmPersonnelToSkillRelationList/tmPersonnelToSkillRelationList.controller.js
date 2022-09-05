// LINT_TAG DA40E35E2270FF95D18261F1C98175B8B7179B5650AC52CF58B79A20A045FFA2
'use strict';
import $log from 'hlog';
import TmPersonnelToSkillRelController from '../tmPersonnelToSkillRelation.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick, gridGetSelectedRowsDataAll, getAllSortOptions } from '../../../../grid/grid.controller';
import lodash from 'lodash';

class TmPersonnelToSkillRelListController extends TmPersonnelToSkillRelController {
    constructor(tmPersonnelToSkillRelationListService, dataService, $state, tmpersonneltoskillrelationdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('tmPersonnelToSkillRelationList', dataService, tmpersonneltoskillrelationdomain, tmPersonnelToSkillRelationListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);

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
        this.firstLoad = true;
        if (this.domain.newQueryExecuted) {
            this.repaintGrid = true;
            this.domain.newQueryExecuted = false;
            this.domain.currentTmPersonalToSkillRelationRecordIndex = 0;
        }
        this.createMapSource();
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.tmPersonnelToSkillRelGridData.slice(),
            "paginate": false
        });
        this.domain.currentGridResults = this.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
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
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        // gridConfig.scrolling.columnRenderingMode = 'virtual';
        // gridConfig.scrolling.rowRenderingMode = 'virtual';
        gridConfig.height = 500;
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

            if (self.domain.tmPersonnelToSkillRelGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (!angular.equals(self.domain.gridSettings, {})) {
                        self.domain.gridSettings.selectedRowKeys = [];
                        e.component.state(self.domain.gridSettings);
                    }
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.domain.selectedListRow == null) {
                        self.domain.selectedListRow = self.domain.currentGridResults[0];
                    }
                    self.domain.currentTmPersonalToSkillRelationRecordIndex = self.domain.currentGridResults.indexOf(self.domain.selectedListRow);
                    if (self.domain.currentTmPersonalToSkillRelationRecordIndex >= 0) {
                        self.changeSelectedRow();
                    }
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);

                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.mapSource.filter(self.filter ? self.filter : null);
                    self.mapSource.sort(self.sortOptions ? self.sortOptions : null);

                    self.mapSource.load().done((items) => {
                        $log.info('My filtered datasource', items);
                        self.domain.currentGridResults = items;
                        self.setRecordAfterSortOrFilterChanged();
                    });
                }

                if (self.repaintGrid) { // grid isn't always loading showing all data
                    self.repaintGrid = false;
                    e.component.repaint();
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
            $log.info(`onContentReady end: ${new Date().getTime() - this.domain.startMs}`);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.domain.selectedListRow = e.selectedRowsData[0];
                self.domain.currentTmPersonalToSkillRelationRecordIndex = self.domain.currentGridResults.indexOf(e.selectedRowsData[0]);
            } else {
                self.clearGridSelection();
            }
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
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType, this.messageDialogBoxService)) {
                this.warningMessage = data.message;
                angular.element("#tmPersonnelToSkillRelationListWarningModal").modal("show");
            } else {
                this.domain.clear();
                // this.domain.headerFlagsReset();
                this.domain.tmPersonnelToSkillRelGridData = data.personnelToSkillRelList;
                this.domain.tmPersonnelToSkillRelGridData.forEach(element => {
                    element.deptNum = lodash.toUpper(element.deptNum);
                });
                this.domain.newQueryExecuted = true;
                this.domain.modifiedCritRecord = null;
                this.loadListData();
            }
        });
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance( this.tmPersonnelToSkillRelationListGridContainer );
        dataGrid.selectRows(this.domain.selectedListRow, false ).then(() => {
            setTimeout(()=> {
                this.scrollToSelectedListRow(dataGrid, this.domain.currentTmPersonalToSkillRelationRecordIndex);
            }, 300);
        });
    }

    clearGridSelection() {
        this.domain.currentTmPersonalToSkillRelationRecordIndex = -1;
        this.domain.selectedListRow = null;
        let dataGrid = getGridInstance(this.tmPersonnelToSkillRelationListGridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentTmPersonalToSkillRelationRecordIndex = this.domain.currentGridResults.indexOf(this.domain.selectedListRow);
        if (this.domain.currentTmPersonalToSkillRelationRecordIndex == -1) {
            if (this.domain.currentGridResults.length > 0) {
                this.domain.currentTmPersonalToSkillRelationRecordIndex = 0;
                this.domain.selectedListRow = this.domain.currentGridResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
    }

    navigateToDetailPage() {
        this.$state.go( 'app.trainingmanagement.tmpersonneltoskillrelation.tmskillrelationlist' );
    }
}

export default TmPersonnelToSkillRelListController;
