// LINT_TAG 48C6FE2B2AF2B3DBC56532A8E89437404F50489A0113FAD538CAF92DE2ED4EAD
'use strict';
import $log from 'hlog';
import IpMasterRelationController from '../ipMasterRelation.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick, gridGetSelectedRowsDataAll } from '../../../grid/grid.controller';

class IpMasterRelationListController extends IpMasterRelationController {
    constructor(ipMasterRelationListService, dataService, $state, ipmasterrelationdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('ipMasterRelationList', dataService, ipmasterrelationdomain, ipMasterRelationListService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = ipmasterrelationdomain;
        this.ipMasterRelationListService = ipMasterRelationListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;

        this.ipMasterRelationListGridContainer = this.enums.IP_MASTER_RELATION_LIST_GRID_CONTAINER;
        this.domain.ipMasterRelationListGridContainer = this.ipMasterRelationListGridContainer;
        this.ipMasterRelationListGenericName = this.enums.IP_MASTER_RELATION_LIST_GENERIC_NAME;
        this.ipMasterRelationList = [];
        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.firstLoad = true;
        this.multipleSelection = false;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("ipMasterRelationList tip:logout");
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
            this.ipMasterRelationListGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.ipMasterRelationListGridConfig = self.listGetGridConfig( self );
            } );
        }

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event, arg) {
            self.changeSelectedRow();
        });
        this.loadListData();
    }

    loadListData() {
        this.ipMasterRelationList = this.domain.ipMasterRelGridData ? this.domain.ipMasterRelGridData : [];
        this.pivotGridConfig = updatePivotGridConfig( this.ipMasterRelationList );
        let self_ = this;
        this.mapSource = new DevExpress.data.DataSource( {
            "store":    self_.ipMasterRelationList,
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
        gridConfig.columns = this.ipMasterRelationListService.getListGridColumns( this.vari[0] );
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
            "mode": "standard"
        };
        gridConfig.height = 500;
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

            if ( this.domain.ipMasterRelGridData && this.domain.ipMasterRelGridData.length > 0 && this.firstLoad) {
                this.firstLoad = false;
                let dataGrid = getGridInstance( self.ipMasterRelationListGridContainer );
                var lastSelectedRow = self.domain.getSelectedListRow();
                var keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && lastSelectedRow == null ) {
                    e.component.selectRowsByIndexes( 0 );
                    self.ipMasterRelRowData = e.component.getSelectedRowsData( 0 )[0];
                    self.domain.setSelectedListRow( self.ipMasterRelRowData );
                    this.domain.currentIpMasterRelRecordIndex = this.domain.currentGridResults.indexOf( self.ipMasterRelRowData );
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                if ( self.repaintGrid ) {
                    self.repaintGrid = false;
                    dataGrid.repaint();
                }
            }
            let dataGrid = getGridInstance( self.ipMasterRelationListGridContainer );
            let filter = dataGrid.getCombinedFilter();
            $log.info( 'filter', filter );
            let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

            self.mapSource.filter( filter ? filter : null );
            self.mapSource.sort( sortOptions ? sortOptions : null );

            self.domain.setCurrentGridResults( self.mapSource.store()._array );

            let self_ = this;
            if ( filter || sortOptions ) {
                self_.mapSource.load()
                    .done( function ( items ) {
                        $log.info( 'My filtered datasource', items );
                        self_.domain.setCurrentGridResults( items );
                        if (self_.domain.currentGridResults && self_.domain.currentGridResults.length > 0) {
                            self_.domain.currentIpMasterRelRecordIndex  = self_.domain.currentGridResults.findIndex(rec => (rec.partNumber === self_.domain.originalRecord.partNumber && rec.operationCode === self_.domain.originalRecord.operationCode));
                        }
                    } );
            }
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            superOnRowScroll(e);
        };
        gridConfig.onRowClick = ( e ) => {
            if (gridDoubleClick(e)) {
                this.navigateToDetailPage();
            } else {
                this.domain.currentIpMasterRelRecordIndex = this.domain.currentGridResults.indexOf( e.data );
                this.domain.selectedIpMasterRec = this.domain.currentGridResults[this.domain.currentIpMasterRelRecordIndex];
                this.domain.originalRecord = angular.copy(this.domain.selectedIpMasterRec);
                this.changeSelectedRow();
            }
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.ipMasterRelationListGridContainer, self.ipMasterRelationListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.ipMasterRelationListGridContainer, self.ipMasterRelationListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.ipMasterRelationList );
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.ipMasterRelationListGridContainer );
        dataGrid.selectRows( this.domain.selectedIpMasterRec, false );
        this.scrollToSelectedListRow( dataGrid, this.domain.currentIpMasterRelRecordIndex );
    }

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
        this.$state.go( 'app.ipmasterrelation.ipmasterrelationsampling' );
    }
}

export default IpMasterRelationListController;
