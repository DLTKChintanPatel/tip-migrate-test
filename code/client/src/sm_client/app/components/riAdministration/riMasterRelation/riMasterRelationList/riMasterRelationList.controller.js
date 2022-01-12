// LINT_TAG 53A4A732822858AE9A3387FF322443A6118CB9C13D3F21BD5AD64E5A0D6DEAF0
'use strict';
import $log from 'hlog';
import RiMasterRelationController from '../riMasterRelation.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick, gridGetSelectedRowsDataAll } from '../../../grid/grid.controller';

class RiCommonCriteriaListController extends RiMasterRelationController {
    constructor(riMasterRelationListService, dataService, $state, rimasterrelationdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('riMasterRelationList', dataService, rimasterrelationdomain, riMasterRelationListService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = rimasterrelationdomain;
        this.riMasterRelationListService = riMasterRelationListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;

        this.riMasterRelationListGridContainer = this.enums.RI_MASTER_RELATION_LIST_GRID_CONTAINER;
        this.riMasterRelationListGenericName = this.enums.RI_MASTER_RELATION_LIST_GENERIC_NAME;
        this.riMasterRelationList = [];
        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.firstLoad = true;
        this.multipleSelection = false;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("riMasterRelationList tip:logout");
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
            this.riMasterRelationListGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.riMasterRelationListGridConfig = self.listGetGridConfig( self );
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
        this.riMasterRelationList = this.domain.riMasterRelGridData ? this.domain.riMasterRelGridData : [];
        let self_ = this;
        this.mapSource = new DevExpress.data.DataSource( {
            "store":    self_.riMasterRelationList,
            "paginate": false
        } );
        this.domain.setCurrentGridResults(this.mapSource.store()._array.slice());
        if (this.domain.newQueryExecuted) {
            this.firstLoad = true;
            this.repaintGrid = true;
            this.domain.newQueryExecuted = false;
            this.domain.currentRecordIndex = 0;
        }
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.riMasterRelationListService.getListGridColumns( this.vari[0] );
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

            if ( this.domain.riMasterRelGridData && this.domain.riMasterRelGridData.length > 0) {
                this.firstLoad = false;
                var dataGrid = getGridInstance( self.riMasterRelationListGridContainer );
                let filter = dataGrid.getCombinedFilter();
                $log.info( 'filter', filter );
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                var lastSelectedRow = self.domain.getSelectedListRow();
                var keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && lastSelectedRow == null ) {
                    e.component.selectRowsByIndexes( 0 );
                    self.riMasterRelRowData = e.component.getSelectedRowsData( 0 )[0];
                    self.domain.setSelectedListRow( self.riMasterRelRowData );
                    this.domain.currentRiMasterRelRecordIndex = this.domain.currentGridResults.indexOf( self.riMasterRelRowData );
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
                                self_.domain.currentRiMasterRelRecordIndex = self_.domain.currentGridResults.indexOf(self.domain.selectedListRow);
                                if (self_.domain.currentRiMasterRelRecordIndex == -1 && self_.domain.currentGridResults.length > 0) {
                                    self_.domain.currentRiMasterRelRecordIndex = 0;
                                    self_.domain.setSelectedListRow(self_.domain.currentGridResults[0]);
                                }
                                self_.changeSelectedRow();
                                self_.domain.createNewDisable = true;
                            // } else {
                            //     self_.firstLoad = false;
                            }
                        } );
                // } else {
                //     self_.firstLoad = false;
                } else {
                    self.domain.currentRiMasterRelRecordIndex = self.domain.currentGridResults.indexOf(self.domain.selectedListRow);
                    if (self.domain.currentRiMasterRelRecordIndex == -1 && self.domain.currentGridResults.length > 0) {
                        self.domain.currentRiMasterRelRecordIndex = 0;
                        self.domain.setSelectedListRow(self.domain.currentGridResults[0]);
                    }
                    self.changeSelectedRow();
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
            // self.domain.clear();
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navigateToDetailPage();
                } else {
                    this.domain.currentRiMasterRelRecordIndex = this.domain.currentGridResults.indexOf( e.data );
                    this.domain.selectedListRow = this.domain.currentGridResults[this.domain.currentRiMasterRelRecordIndex];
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
        gridConfig.stateStoring = initGridStateStoring( self, self.riMasterRelationListGridContainer, self.riMasterRelationListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.riMasterRelationListGridContainer, self.riMasterRelationListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.riMasterRelationListGridContainer );
        dataGrid.selectRows( this.domain.selectedListRow, false );
        this.scrollToSelectedListRow( dataGrid, this.domain.currentRiMasterRelRecordIndex );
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

    setMassUpdateParams() {
        this.massUpdateParams = {};
        this.massUpdateParams.skipChangeReason = "";
        this.massUpdateParams.useAsSkipLot = undefined;
        this.massUpdateParams.allowSkipLotTmpl = undefined;
        this.massUpdateParams.skipFrequency = null;
        this.massUpdateParams.qualLotsReq = null;
        this.massUpdateParams.overrideDays = null;
        this.massUpdateParams.lotsSkipped = null;
        this.massUpdateParams.qualLotsCompl = null;
    }

    toggleSelection() {
        if (this.multipleSelection) {
            getGridInstance(this.riMasterRelationListGridContainer).option('selection.mode', 'multiple');
        } else {
            getGridInstance(this.riMasterRelationListGridContainer).option('selection.mode', 'single');
        }
    }

    massUpdatePopup() {
        this.setMassUpdateParams();
        let selectRows = gridGetSelectedRowsDataAll(this.riMasterRelationListGridContainer);
        if (selectRows && selectRows.length > 0) {
            angular.element("#riMasterRelationMassUpdate").modal("show");
        } else {
            this.messageDialogBoxService.show(this.getVariMessage('PLEASE_SELECT_ONE_OR_MORE_RECORDS'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.handleWarningClick(this.getVariMessage('PLEASE_SELECT_ONE_OR_MORE_RECORDS'));
            });
        }
    }

    performMassUpdate() {
        let selectedGridRows = gridGetSelectedRowsDataAll(this.riMasterRelationListGridContainer);
        if (selectedGridRows && selectedGridRows.length > 0 && this.massUpdateParams.skipFrequency && this.massUpdateParams.skipChngReason) {
            let params = {
                "massUpdateParams":   this.massUpdateParams,
                "riMasterRecordList": selectedGridRows
            };
            params.massUpdateParams.useAsSkipLot = params.massUpdateParams.useAsSkipLot ? "T" : "F";
            params.massUpdateParams.allowSkipLotTmpl = params.massUpdateParams.allowSkipLotTmpl ? "T" : "F";
            this.riMasterRelationListService.riMasterMassUpdate(params).then(data =>{
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.handleWarningClick(this.getVariMessage(data.message));
                    });
                } else {
                    for (let i = 0;i < selectedGridRows.length ;i++) {
                        let currentIndex = this.riMasterRelationList.indexOf(selectedGridRows[i]);
                        this.riMasterRelationList[currentIndex] =  data.riMasterRecordList[i];
                    }
                    angular.element("#riMasterRelationMassUpdate").modal("hide");
                }
            });
            this.multipleSelection = false;
            this.toggleSelection();
        } else {
            if (!this.massUpdateParams.skipFrequency) {
                this.messageDialogBoxService.show(this.vari[0].SKIP_LOTS_MUST_BE_GREATER_THAN_ZERO, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.handleWarningClick(this.vari[0].SKIP_LOTS_MUST_BE_GREATER_THAN_ZERO);
                });
            } else if (!this.massUpdateParams.skipChngReason) {
                this.messageDialogBoxService.show(this.vari[0].MUST_ENTER_REASON_CHANGED_BEFORE_UPDATING, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.handleWarningClick(this.vari[0].MUST_ENTER_REASON_CHANGED_BEFORE_UPDATING);
                });
            }
        }
    }

    handleWarningClick(warningMessage) {
        if (warningMessage == this.vari[0].SKIP_LOTS_MUST_BE_GREATER_THAN_ZERO) {
            // angular.element("#riMasterRelationMassUpdate").modal("show");
            setTimeout(function() {
                $("#skipLotsFld").focus();
            }, 200);
        } else if (warningMessage == this.vari[0].MUST_ENTER_REASON_CHANGED_BEFORE_UPDATING) {
            // angular.element("#riMasterRelationMassUpdate").modal("show");
            setTimeout(function() {
                $("#skipChngReasonFld").focus();skipChngReasonFld;
            }, 200);
        }
    }

    navigateToDetailPage() {
        this.$state.go( 'app.rimasterrelation.rimasterrelationsampling' );
    }
}

export default RiCommonCriteriaListController;
