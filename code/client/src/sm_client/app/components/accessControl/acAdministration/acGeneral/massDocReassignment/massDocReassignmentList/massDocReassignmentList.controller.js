// LINT_TAG 6A37990CEDA08340DF1E38F81203CDFC94A12FABE3EB2433CA45F169F6266AA1
'use strict';
import $log from 'hlog';
import MassDocReassignmentController from '../massDocReassignment.controller';
import GridController from '../../../../../grid/grid.controller';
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
        this.massDocReassignmentList = [];
        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.firstLoad = true;
        this.multipleSelection = false;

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

        if ( this.vari ) {
            this.massDocReassignmentListGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.massDocReassignmentListGridConfig = self.listGetGridConfig( self );
            } );
        }

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event, arg) {
            self.changeSelectedRow();
        });

        $scope.$on('UPDATE_CALL', function(event, arg) {
            self.promptUpdateCall();
        });

        this.loadListData();
    }

    loadListData() {
        this.massDocReassignmentList = this.domain.massDocReassignmentGridData ? this.domain.massDocReassignmentGridData : [];
        let self_ = this;
        this.mapSource = new DevExpress.data.DataSource( {
            "store":    self_.massDocReassignmentList,
            "paginate": false
        } );
        if (this.domain.newQueryExecuted) {
            this.firstLoad = true;
            this.repaintGrid = true;
            this.domain.newQueryExecuted = false;
            this.domain.currentRecordIndex = 0;
        }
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
            superOnContentReady(e);

            if ( this.domain.massDocReassignmentGridData && this.domain.massDocReassignmentGridData.length > 0 && this.firstLoad ) {
                this.firstLoad = false;
                var dataGrid = getGridInstance( self.massDocReassignmentListGridContainer );
                let filter = dataGrid.getCombinedFilter();
                $log.info( 'filter', filter );
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                var lastSelectedRow = self.domain.getSelectedListRow();
                var keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && lastSelectedRow == null ) {
                    e.component.selectRowsByIndexes( 0 );
                    let massDocReassignRowData = e.component.getSelectedRowsData( 0 )[0];
                    self.domain.setSelectedListRow( massDocReassignRowData );
                    this.domain.currentMassDocReassignmentRecordIndex = this.domain.currentGridResults.indexOf( massDocReassignRowData );
                    // self.updateHeaderInfo(self.critRowData);
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter( filter ? filter : null );
                self.mapSource.sort( sortOptions ? sortOptions : null );

                self.domain.setCurrentGridResults( self.mapSource.store()._array );

                let self_ = this;
                if ( filter || sortOptions ) {
                    self_.mapSource.load()
                        .done( function ( items ) {
                            $log.info( 'My filtered datasource', items );
                            self_.domain.setCurrentGridResults( items );
                            if ( !self_.firstLoad ) {
                                self_.domain.currentRecordIndex = 0;
                                self_.setRecord( ( self.domain.getCurrentGridResults()[self_.domain.currentRecordIndex] ), self.parentScope );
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
                if (gridDoubleClick(e)) {
                    this.navigateToDetailPage();
                } else {
                    this.domain.currentMassDocReassignmentRecordIndex = this.domain.currentGridResults.indexOf( e.data );
                    this.domain.selectedListRow = this.domain.currentGridResults[this.domain.currentMassDocReassignmentRecordIndex];
                    this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
                    this.changeSelectedRow();
                }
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

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.massDocReassignmentListGridContainer );
        dataGrid.selectRows( this.domain.selectedListRow, false );
        this.scrollToSelectedListRow( dataGrid, this.domain.currentMassDocReassignmentRecordIndex );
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
                        self.massDocReassignmentList[self.massDocReassignmentList.indexOf(selectedRowDataList[i])] = data.docList[i];
                    }
                }
            }
        });
    }
}

export default MassDocReassignmentListController;
