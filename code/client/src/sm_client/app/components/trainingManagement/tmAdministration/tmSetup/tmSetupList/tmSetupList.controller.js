// LINT_TAG 1670190D7CE75BE9D23472B501EC1A26AE4C01988158754D4DA3BE9BC3A20995
'use strict';
import $log from 'hlog';
import TmSetupController from '../tmSetup.controller';
import GridController from './../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from './../../../../grid/grid.controller';

class TmSetupListController extends TmSetupController {
    constructor(tmSetupListService, dataService, $state, tmsetupdomain, $stateParams, $q, $scope, $location, $timeout, tmsetupservice) {
        super(tmSetupListService, dataService, $state, tmsetupdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.tmSetupListService = tmSetupListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmSetupService = tmsetupservice;
        this.domain = tmsetupdomain;

        this.gridListContainer = this.enums.TM_SETUP_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.TM_SETUP_LIST_GRID_GENERIC_NAME;
        this.listGridData = [];

        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }
        if ($stateParams && $stateParams.module) {
            this.domain.module = $stateParams.module;
        }

        let self = this;

        this.listGridData = [];
        if (this.domain.originalGridData && this.domain.originalGridData.length > 0 && this.$state.previousState.name.includes("tmsetup")) {
            this.listGridData = this.domain.originalGridData;
            this.mapSource = new DevExpress.data.DataSource({
                "store":    this.domain.originalGridData,
                "paginate": false
            });
            this.gridListConfig = this.getListGridConfigs(this);
        } else {
            this.getSetupList();
        }

        $scope.$on( 'tip:logout', () => {
            $log.info("tmSetupListController tip:logout");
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

        if ( !this.vari ) {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
            } );
        }

        $scope.$on( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED', function () {
            self.updateGridRow();
        } );
    }

    getSetupList() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.getTmParametersList( params )
            .then( data => {
                $log.info( 'getTmParametersList: ', data );
                if ( data.data.message ) {
                    this.segmentScope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.listGridData = data.data.setupList;
                    this.domain.originalGridData = data.data.setupList;
                    this.mapSource = new DevExpress.data.DataSource({
                        "store":    this.domain.originalGridData,
                        "paginate": false
                    });
                    this.domain.mappedGridData = data.data.setupList;
                    this.domain.firstLoad = true;
                    this.gridListConfig = this.getListGridConfigs(this);
                }
            } );
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.gridListContainer );
        let key = { "tmsetupSn": this.domain.originalSelectedRecord.tmsetupSn, "businessUnit": this.domain.originalSelectedRecord.businessUnit };
        dataGrid.selectRows([ key ], false);
        dataGrid.option("focusedRowIndex", this.domain.currentRecordIndex);
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.keyExpr = [ 'tmsetupSn', 'businessUnit' ];
        gridConfig.focusedRowEnabled = true;
        gridConfig.editing = {
            "allowAdding":   false,
            "allowDeleting": false,
            "allowUpdating": false,
            "mode":          'row'
        };
        gridConfig.headerFilter = { "visible": true };
        gridConfig.allowColumnReordering = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = e.component;

            if (self.domain.mappedGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.mappedGridData = self.mapSource.store()._array;
                $log.info("mappedGridData: ", self.domain.mappedGridData);

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.mappedGridData = items;
                            let idx = 0;
                            if (self.domain.firstLoad) {
                                self.domain.firstLoad = false;
                            } else {
                                if (self.domain.currentSelectedRecord) {
                                    idx = self.domain.mappedGridData.findIndex( (rec => {
                                        return rec.tmsetupSn == self.domain.currentSelectedRecord.tmsetupSn;
                                    }));
                                    if (idx < 0) {
                                        idx = 0;
                                    }
                                }
                            }
                            dataGrid.selectRowsByIndexes(idx);
                            self.domain.originalSelectedRecord = self.domain.mappedGridData[idx];
                            self.domain.currentRecordIndex = idx;
                            self.domain.currentSelectedRecord = angular.copy(self.domain.originalSelectedRecord);
                            dataGrid.option("focusedRowIndex", self.domain.currentRecordIndex);
                            self.detailedRevisionDate();
                        });
                } else {
                    let idx = 0;
                    if (self.domain.currentSelectedRecord) {
                        idx = self.domain.mappedGridData.findIndex( (rec => {
                            return rec.tmsetupSn == self.domain.currentSelectedRecord.tmsetupSn;
                        }));
                        if (idx < 0) {
                            idx = 0;
                        }
                    }
                    dataGrid.selectRowsByIndexes(idx);
                    self.domain.originalSelectedRecord = self.domain.mappedGridData[idx];
                    self.domain.currentRecordIndex = idx;
                    self.domain.currentSelectedRecord = angular.copy(self.domain.originalSelectedRecord);
                    dataGrid.option("focusedRowIndex", self.domain.currentRecordIndex);
                    self.detailedRevisionDate();
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            self.domain.currentRecordIndex = self.domain.mappedGridData.indexOf(e.selectedRowsData[0]);
            self.domain.originalSelectedRecord = e.selectedRowsData[0];
            self.domain.currentSelectedRecord = angular.copy(self.domain.originalSelectedRecord);
            e.component.option("focusedRowIndex", self.domain.currentRecordIndex);
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToValidationTab();
                    self.detailedRevisionDate();
                } else {
                    self.domain.currentRecordIndex = self.domain.mappedGridData.indexOf(e.data);
                    self.domain.currentSelectedRecord = e.data;
                    if (self.domain.currentRecordIndex > -1) {
                        self.domain.originalRecord = angular.copy(self.domain.currentSelectedRecord);
                    } else {
                        self.domain.originalRecord = null;
                    }
                    self.detailedRevisionDate();
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'tmsetupSn',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'revisionDate',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.currentSelectedRecord) {
                    if (this.domain.dataChanged && !super.getGoingToState().includes("tmsetup")) {
                        event.preventDefault();
                        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                        angular.element( '#tmParamsListWarningModal' ).modal( 'show' );
                    }
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        let key = { "tmsetupSn": this.domain.originalSelectedRecord.tmsetupSn, "businessUnit": this.domain.originalSelectedRecord.businessUnit };
        dataGrid.selectRows([ key ], false);
        dataGrid.option("focusedRowIndex", this.domain.currentRecordIndex);
    }
}

export default TmSetupListController;
