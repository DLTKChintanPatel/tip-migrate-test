// LINT_TAG F04377DB0E5C365CD6243CBCA7FD2D6F7C14B864CFB5E30981449A768ED3B271
'use strict';
import $log from 'hlog';
import IpTypeParamsController from '../ipTypeParams.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from '../../../grid/grid.controller';

class IpTypeParamsListController extends IpTypeParamsController {
    constructor(ipTypeParamsListService, dataService, $state, iptypeparamsdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('ipTypeParamsList', dataService, iptypeparamsdomain, ipTypeParamsListService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = iptypeparamsdomain;
        this.ipTypeParamsListService = ipTypeParamsListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;

        this.parentScope = $scope.$parent.$parent.vm;
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }

        this.ipTypeParamsListGridContainer = this.enums.IP_SETUP_TYPE_LIST_GRID_CONTAINER;
        this.ipTypeParamsListGenericName = this.enums.IP_SETUP_TYPE_LIST_GRID_GENERIC_NAME;
        this.ipTypeParamsList = [];
        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.firstLoad = true;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("ipTypeParamsList tip:logout");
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
            this.ipTypeParamsListGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.ipTypeParamsListGridConfig = self.listGetGridConfig( self );
            } );
        }

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event, arg) {
            self.changeSelectedRow();
        });

        $scope.$on('NAV_TO_ACTIVATION', function(event, arg) {
            self.navigateToActivationPage();
        });

        // this.domain.createNewDisable = true;
        // this.domain.deleteDisable = true;
        this.loadListData();
    }

    loadListData() {
        if (this.domain.ipTypeParamsGridData && this.domain.ipTypeParamsGridData.length > 0 && this.$state.previousState.name.includes("iptypeparams")) {
            this.ipTypeParamsList = this.domain.ipTypeParamsGridData ? this.domain.ipTypeParamsGridData : [];
            this.resetGridSettings();
        } else {
            this.ipTypeParamsListService.getIPTypeList().then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#ipTypeParamsListWarningModal").modal("show");
                } else {
                    for (let type of data.types) {
                        if (type.labelSn === 0) {
                            type.labelSn = '0';
                        } else if (type.labelSn === 1) {
                            type.labelSn = '1';
                        }
                    }
                    this.domain.ipTypeParamsGridData = data.types;
                    this.ipTypeParamsList = this.domain.ipTypeParamsGridData;
                    this.resetGridSettings();
                }
            });
        }
    }

    resetGridSettings() {
        this.pivotGridConfig = updatePivotGridConfig( this.ipTypeParamsList );
        let self_ = this;
        this.mapSource = new DevExpress.data.DataSource( {
            "store":    self_.ipTypeParamsList,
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
        gridConfig.columns = this.ipTypeParamsListService.getIpTypeListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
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

            if ( this.domain.ipTypeParamsGridData && this.domain.ipTypeParamsGridData.length > 0 && this.firstLoad ) {
                self.domain.setCurrentGridResults( self.mapSource.store()._array );
                this.firstLoad = false;
                var dataGrid = getGridInstance( self.ipTypeParamsListGridContainer );
                let filter = dataGrid.getCombinedFilter();
                $log.info( 'filter', filter );
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                var lastSelectedRow = self.domain.getSelectedListRow();
                if (lastSelectedRow == null ) {
                    e.component.selectRowsByIndexes( 0 );
                    self.ipGlobalRowData = e.component.getSelectedRowsData( 0 )[0];
                    self.domain.setSelectedListRow( self.ipGlobalRowData );
                    this.domain.currentIpTypeParamsRecordIndex = this.domain.currentGridResults.indexOf( self.ipGlobalRowData );
                    // self.updateHeaderInfo(self.ipGlobalRowData);
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter( filter ? filter : null );
                self.mapSource.sort( sortOptions ? sortOptions : null );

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
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (!this.domain.dataChanged) {
                if (gridDoubleClick(e)) {
                    this.navigateToActivationPage();
                } else {
                    this.domain.currentIpTypeParamsRecordIndex = this.domain.currentGridResults.indexOf( e.data );
                    this.domain.selectedListRow = this.domain.currentGridResults[this.domain.currentIpTypeParamsRecordIndex];
                    this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
                    this.changeSelectedRow();
                }
            } else {
                this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                angular.element( '#ipTypeParamsListWarningModal' ).modal( 'show' );
                e.preventDefault();
            }
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.ipTypeParamsListGridContainer, self.ipTypeParamsListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.ipTypeParamsListGridContainer, self.ipTypeParamsListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.ncListGridData );
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            superOnRowScroll(e);
        };

        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.ipTypeParamsListGridContainer );
        dataGrid.selectRows( this.domain.selectedListRow, false );
        // this.scrollToSelectedListRow( dataGrid, this.domain.currentIpTypeParamsRecordIndex );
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

    navigateToActivationPage() {
        this.$state.go( 'app.iptypeparams.iptypeparamsactivation' );
    }
}

export default IpTypeParamsListController;
