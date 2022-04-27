// LINT_TAG 164C209C71E3EC6D238DB5F2CD2FF83C31C52689CE7EB937083BB9027F3C159C
'use strict';
import $log from 'hlog';
import MassDocReassignmentController from '../massDocReassignment.controller';
import GridController, { getAllSortOptions } from '../../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick, gridGetSelectedRowsDataAll } from '../../../../../grid/grid.controller';

class MassDocReassignmentListController extends MassDocReassignmentController {
    constructor(massDocReassignmentListService, dataService, $state, massdocreassignmentdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('massDocReassignmentList', dataService, massdocreassignmentdomain, massDocReassignmentListService, $state, $stateParams, $q, $scope, $timeout);

        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = massdocreassignmentdomain;
        this.massDocReassignmentListService = massDocReassignmentListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;

        this.massDocReassignmentListGridContainer = this.enums.MASS_DOC_REASSIGNMENT_LIST_GRID_CONTAINER;
        this.massDocReassignmentListGenericName = this.enums.MASS_DOC_REASSIGNMENT_LIST_GENERIC_NAME;
        this.domain.currentGridResults = [];
        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.multipleSelection = false;
        this.massDocReassignmentListGridConfig = this.listGetGridConfig( this );

        var self = this;
        $scope.$on( 'tip:logout', () => {
            $log.info("massDocReassignmentList tip:logout");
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
        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
            self.massDocReassignmentListGridConfig = self.listGetGridConfig( self );
        } );

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event, arg) {
            self.updateGridRow();
        });

        $scope.$on('UPDATE_CALL', function(event, arg) {
            self.promptUpdateCall();
        });

        this.loadListData();
    }

    loadListData() {
        this.firstLoad = true;
        if (!this.domain.massDocReassignmentGridData) {
            this.domain.massDocReassignmentGridData = [];
        }
        //this.domain.currentGridResults = this.domain.massDocReassignmentGridData ? this.domain.massDocReassignmentGridData : [];
        //let self_ = this;
        // this.domain.mapSource = new DevExpress.data.DataSource( {
        //     "store":    self_.domain.currentGridResults,
        //     "paginate": false
        // } );
        // if (this.domain.newQueryExecuted) {
        //     this.firstLoad = true;
        //     this.repaintGrid = true;
        //     this.domain.newQueryExecuted = false;
        //     this.domain.currentRecordIndex = 0;
        // }
        this.createMapSource();
    }

    createMapSource() {
        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.massDocReassignmentGridData.slice(),
            "paginate": false
        });
        this.domain.currentGridResults = this.domain.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.massDocReassignmentListGridContainer );
        dataGrid.selectRows(this.domain.currentSelectedRecord, false).then(() => {
            this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
        });
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.massDocReassignmentListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.selection = { "mode": 'multiple' };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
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
            $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            superOnContentReady(e);

            if ( self.domain.massDocReassignmentGridData && this.domain.massDocReassignmentGridData.length > 0  ) {
                //var dataGrid = getGridInstance( self.massDocReassignmentListGridContainer );
                if (self.firstLoad) {
                    self.firstLoad = false;
                    self.domain.gridSettings.selectedRowKeys = [];
                    e.component.state(self.domain.gridSettings);
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.domain.currentSelectedRecord == null) {
                        self.domain.currentSelectedRecord = self.domain.currentGridResults[0];
                    }
                    self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(self.domain.currentSelectedRecord);
                    if (self.domain.currentRecordIndex >= 0) {
                        self.updateGridRow();
                    }
                    // var lastSelectedRow = self.domain.getSelectedListRow();
                    // var keys = dataGrid.getSelectedRowKeys();
                    //
                    // if ( keys.length == 0 && lastSelectedRow == null ) {
                    //     e.component.selectRowsByIndexes( 0 );
                    //     let massDocReassignRowData = e.component.getSelectedRowsData( 0 )[0];
                    //     self.domain.setSelectedListRow( massDocReassignRowData );
                    //     this.domain.currentMassDocReassignmentRecordIndex = this.domain.currentGridResults.indexOf( massDocReassignRowData );
                    //     // self.updateHeaderInfo(self.critRowData);
                    // } else if ( lastSelectedRow ) {
                    //     this.changeSelectedRow();
                    // }
                }
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);
                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);
                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.domain.mapSource.filter(self.filter ? self.filter : null);
                    self.domain.mapSource.sort(self.sortOptions ? self.sortOptions : null);
                    self.domain.mapSource.load().done((items) => {
                        $log.info('My filtered datasource', items);
                        self.domain.currentGridResults = items;
                        self.setRecordAfterSortOrFilterChanged();
                    });
                }
                self.domain.gridSettings = e.component.state();
                e.component.endUpdate();
                // let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                // let filter = dataGrid.getCombinedFilter();
                //
                // self.domain.mapSource.filter( filter ? filter : null );
                // self.domain.mapSource.sort( sortOptions ? sortOptions : null );
                //
                // self.domain.setCurrentGridResults( self.domain.mapSource.store()._array );
                //
                // let self_ = this;
                // if ( filter || sortOptions ) {
                //     self_.domain.mapSource.load()
                //         .done( function ( items ) {
                //             $log.info( 'My filtered datasource', items );
                //             self_.domain.setCurrentGridResults( items );
                //             if ( !self_.firstLoad ) {
                //                 self_.domain.currentRecordIndex = 0;
                //                 self_.setRecord( ( self.domain.getCurrentGridResults()[self_.domain.currentRecordIndex] ), self.parentScope );
                //                 self_.changeSelectedRow();
                //                 self_.domain.createNewDisable = true;
                //             // } else {
                //             //     self_.firstLoad = false;
                //             }
                //         } );
                // // } else {
                // //     self_.firstLoad = false;
                // }
                //
                // // if ( Object.keys( self.domain.getNcData() ).length == 0 ) {
                // //     self.loadSelectedListRow( self.domain.selectedListRow );
                // // }
                //
                // if ( self.repaintGrid ) { // grid isn't always loading showing all data
                //     self.repaintGrid = false;
                //     dataGrid.repaint();
                // }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData && e.selectedRowsData.length > 0) {
                let buList = e.selectedRowsData.filter(data => data.businessUnit != this.userData.businessUnit);
                if (buList && buList.length > 0) {
                    this.domain.selectionValidationFail = true;
                } else {
                    this.domain.selectionValidationFail = false;
                }
            } else {
                this.domain.selectionValidationFail = false;
            }
            // self.domain.clear();
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf( e.data );
                this.domain.currentSelectedRecord = e.data;
                this.domain.originalRecord = angular.copy(this.domain.currentSelectedRecord);
                this.updateGridRow();
            }
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.massDocReassignmentListGridContainer, self.massDocReassignmentListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.massDocReassignmentListGridContainer, self.massDocReassignmentListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    // changeSelectedRow () {
    //     let dataGrid = getGridInstance( this.massDocReassignmentListGridContainer );
    //     dataGrid.selectRows( this.domain.currentSelectedRecord, false );
    //     this.scrollToSelectedListRow( dataGrid, this.domain.currentMassDocReassignmentRecordIndex );
    //     // this.updateHeaderInfo(this.domain.selectedListRow);
    // }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    scrollToSelectedListRow ( dataGrid, rowIndex ) {
        if ( rowIndex >= 0 ) {
            dataGrid.beginUpdate();
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor( rowIndex / pgSize );
            dataGrid.pageIndex( pageIndex );
            dataGrid.endUpdate();
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf(this.domain.currentSelectedRecord);
        if (this.domain.currentRecordIndex == -1) {
            if (this.domain.currentGridResults.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = this.domain.currentGridResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.updateGridRow();
    }

    clearGridSelection() {
        this.domain.currentRecordIndex = -1;
        this.domain.currentSelectedRecord = null;
        let dataGrid = getGridInstance(this.massDocReassignmentListGridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    promptUpdateCall() {
        let selectedRowDataList = gridGetSelectedRowsDataAll( this.massDocReassignmentListGridContainer );
        if ((selectedRowDataList && selectedRowDataList.length > 0) && (this.domain.newAssignedTo || this.domain.newAuthor)) {
            this.warningMessageYesNo = this.vari[0].REASSIGN_WANING_MESSAGE;
            this.listWarningMessageClickYes = this.performMassRecReassignment;
            angular.element("#massDocReassignmentListWarningYesNoModal").modal("show");
        } else {
            if (!selectedRowDataList || selectedRowDataList.length == 0) {
                this.warningMessage = this.vari[0].PLEASE_SELECT_ONE_OR_MORE_RECORDS_TO_PERFORM_AN_UPDATE;
                angular.element("#massDocReassignmentListWarningModal").modal("show");
            } else if (!this.domain.newAssignedTo && !this.domain.newAuthor) {
                this.warningMessage = this.vari[0].CANNOT_REASSIGN_TO_A_BLANK_LOGINID_APPROVAL_GRP;
                angular.element("#massDocReassignmentListWarningModal").modal("show");
            }
        }
    }

    performMassRecReassignment() {
        let selectedRowDataList = gridGetSelectedRowsDataAll( this.massDocReassignmentListGridContainer );
        let params = {
            "docList":       selectedRowDataList,
            "newAssignedTo": this.domain.newAssignedTo,
            "newAuthor":     this.domain.newAuthor,
            "businessUnit":  this.userData.businessUnit
        };
        let self = this;
        this.massDocReassignmentListService.updateMassRecReassignment(params).then(data =>{
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element("#massDocReassignmentListWarningModal").modal("show");
            } else {
                if (data.docList) {
                    for (let i = 0;i < selectedRowDataList.length;i++) {
                        self.domain.currentGridResults[self.domain.currentGridResults.indexOf(selectedRowDataList[i])] = data.docList[i];
                    }
                }
            }
        });
    }
}

export default MassDocReassignmentListController;
