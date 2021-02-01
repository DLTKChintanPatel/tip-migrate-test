// LINT_TAG 1F8BD80BEE349383E40FAE1239A06DD45CADCEFDCB07BD80AFC65645F86EB6E9
'use strict';
import $log from 'hlog';
import LoggedInUsersController from '../loggedInUsers.controller';
import GridController from '../../../../../grid/grid.controller';
import { gridDoubleClick, getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../../../grid/grid.controller';

class LoggedInUsersListController extends LoggedInUsersController {
    constructor ( dataService, loggedInUsersDomain, loggedInUsersListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( 'loggedInUsersList', dataService, loggedInUsersDomain, loggedInUsersListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );

        this.loggedInUsersListService = loggedInUsersListService;
        this.userData = this.dataService.getUser().getUserData();

        this.messageDialogBoxService = messageDialogBoxService;
        this.dataService = dataService;
        this.vari = this.dataService.returnLanguage();

        this.loggedInUsersGridContainer = this.enums.LOGGED_IN_USERS_GRID_CONTAINER;
        this.loggedInUsersGenericName = this.enums.LOGGED_IN_USERS_GRID_GENERIC_NAME;

        let self = this;
        this.loggedInUsersGridConfig = this.getGridConfig(self);

        this.domain.mapSource = new DevExpress.data.DataSource( {
            "store":    this.domain.loggedInUsersListGridData,
            "paginate": false
        } );

        $scope.$on('LOGGED_IN_USERS_CHANGED', function() {
            self.changeSelectedRow();
        });

        $scope.$on('LOGGED_IN_USERS_REFRESH', function() {
            self.refreshLoggedInUsersList();
        });

        this.loadData();
    }

    loadData() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
            "showAllBu":    this.domain.showAllBu,
        };
        this.loggedInUsersListService.getLoggedInUsersList(params).then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.loggedInUsersList) {
                    this.domain.loggedInUsersListGridData = data.loggedInUsersList;
                } else {
                    this.domain.loggedInUsersListGridData = [];
                }
                this.currentAvg = data.currentAvg;
                this.currentPeak = data.currentPeak;
                this.weekAvg = data.weekAvg;
                this.weekPeak = data.weekPeak;
                this.monthAvg = data.monthAvg;
                this.monthPeak = data.monthPeak;
                this.totalUserCount = this.domain.loggedInUsersListGridData.length;
            }
        });
    }

    getGridConfig(self) {
        $log.info("getGridConfig");
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.loggedInUsersListService.getLoggedInUsersColumns( self.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        gridConfig.paginate = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            var dataGrid = getGridInstance( this.loggedInUsersGridContainer );

            let filter = dataGrid.getCombinedFilter();
            $log.info( 'filter', filter );
            let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

            var lastSelectedRow = self.domain.selectedRow;
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && lastSelectedRow == null ) {
                e.component.selectRowsByIndexes( 0 );
                if ( e.component.getSelectedRowsData( 0 )[0] ) {
                    e.component.selectRowsByIndexes( 0 );
                    self.domain.selectedRow = e.component.getSelectedRowsData( 0 )[0];
                    self.domain.currentRecordIndex = 0;
                }
            } else if ( lastSelectedRow ) {
                e.component.selectRowsByIndexes( e.component.getRowIndexByKey( lastSelectedRow ) );
            }

            this.domain.mapSource.filter( filter ? filter : null );
            this.domain.mapSource.sort( sortOptions ? sortOptions : null );

            this.domain.currentGridResults = this.domain.mapSource.store()._array;

            if ( filter || sortOptions ) {
                this.domain.mapSource.load()
                    .done( function ( items ) {
                        $log.info( 'My filtered datasource', items );
                        self.domain.currentGridResults = items;
                        if ( !self.firstLoad ) {
                            self.domain.currentRecordIndex = 0;
                            self.domain.selectedRow = self.domain.currentGridResults[self.domain.currentRecordIndex];
                            self.changeSelectedRow();
                        } else {
                            self.firstLoad = false;
                        }
                    } );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && e.key) {
                self.domain.selectedRow = e.data;
                self.domain.origRow = angular.copy(self.domain.selectedRow);
                self.domain.currentRecordIndex = e.rowIndex;
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.loggedInUsersGridContainer, this.loggedInUsersGenericName );
        gridConfig.onToolbarPreparing = ( e ) => getToolBarConfig( e, this, this.loggedInUsersGridContainer, this.loggedInUsersGenericName, this.loggedInUsersGridConfig, this.vari[0] );

        return gridConfig;
    }

    refreshLoggedInUsersList() {
        this.loadData();
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.loggedInUsersGridContainer );
        dataGrid.selectRows( [ this.domain.selectedRow ], false );
    }
}

export default LoggedInUsersListController;