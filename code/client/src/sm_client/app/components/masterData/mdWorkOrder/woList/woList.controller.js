// LINT_TAG C37F430D0D603A8458E156CBE3EBF737D94CD1E1FE639679AD81099780312635
'use strict';
import $log from 'hlog';
//import MDWorkOrderController from '../mdWorkOrder.controller';
import MasterDataController from '../../masterData.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from '../../../grid/grid.controller';

class WOListController extends MasterDataController {
    constructor(woListService, dataService, $state, mdworkorderdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('woList', dataService, mdworkorderdomain, woListService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.userData = dataService.getUser().getUserData();
        this.domain = mdworkorderdomain;
        this.woListService = woListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.woListGridContainer = this.enums.WO_LIST_GRID_CONTAINER;
        this.woListGridGenericName = this.enums.WO_LIST_GRID_GENERIC_NAME;
        this.woListgridCanEdit = this.gridCanEdit;
        this.messageDialogBoxService = messageDialogBoxService;
        this.$timeout = $timeout;

        var self = this;
        if ( this.vari ) {
            this.woListGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.woListGridConfig = self.listGetGridConfig( self );
            } );
        }

        if (this.domain.getCurrentGridResults()) {
            this.woListGridData = this.domain.getCurrentGridResults();
            this.mapSource = new DevExpress.data.DataSource( {
                "store":    this.woListGridData,
                "paginate": false
            } );
        } else {
            this.woListGridData = [];
        }

        $scope.$on( 'tip:logout', () => {
            $log.info("woList tip:logout");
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

        $scope.$on( 'WO_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        } );

        $scope.$on( 'WORK_ORDER_CHANGED', function (event, arg) {
            self.updateGridRow();
        } );

        // $scope.$on('WORK_ORDER_CREATE', function(event,arg){
        //     this.$state.go('app.masterdata.mdworkorder.workorder');
        // });
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.woListGridContainer );
        dataGrid.selectRows(this.domain.selectedListRow, false );
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.woListService.getListGridColumns( this.vari[0], self.domain.isBUOracleERPIntegrated );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "standard"
        };

        if (this.domain.fromSfeWoPriorty) {
            gridConfig.selection = {
                "mode": "multiple"
            };
        }

        gridConfig.height = 500;
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding':   'vm.gridcanedit',
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e, true);
            var dataGrid = getGridInstance( this.woListGridContainer );
            if ( this.domain.getCurrentGridResults().length > 0 ) {
                let filter = dataGrid.getCombinedFilter();
                $log.info( 'filter', filter );
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                var lastSelectedRow = this.domain.getSelectedListRow();
                var keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && lastSelectedRow == null ) {
                    e.component.selectRowsByIndexes( 0 );
                    if ( e.component.getSelectedRowsData( 0 )[0] ) {
                        self.domain.setSelectedListRow( e.component.getSelectedRowsData( 0 )[0] );
                        this.woRowData = e.component.getSelectedRowsData( 0 )[0];
                    }
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                this.mapSource.filter( filter ? filter : null );
                this.mapSource.sort( sortOptions ? sortOptions : null );

                this.domain.setCurrentGridResults( this.mapSource.store()._array );

                let self_ = this;
                if ( filter || sortOptions ) {
                    this.mapSource.load()
                        .done( function ( items ) {
                            $log.info( 'My filtered datasource', items );
                            self_.domain.setCurrentGridResults( items );
                            if ( !self_.firstLoad ) {
                                self_.domain.currentWoRecordIndex = self_.domain.getCurrentGridResults().indexOf(self_.domain.getSelectedListRow());
                                if (self_.domain.currentWoRecordIndex < 0) {
                                    self_.domain.currentWoRecordIndex = 0;
                                }
                                let record = self_.domain.getCurrentGridResults()[self_.domain.currentWoRecordIndex];
                                self_.domain.setSelectedListRow(record ? record : null);
                                self_.changeSelectedRow();
                            } else {
                                self_.firstLoad = false;
                            }
                        } );
                }
            }
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = ( e ) => {
            superOnRowScroll(e);
        };

        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.masterdata.mdworkorder.workorder');
                } else {
                    this.domain.currentWoRecordIndex = this.domain.currentGridResults.findIndex((row) => row.gworkOrdersPk == e.data.gworkOrdersPk);
                    //this.domain.currentGridResults([this.domain.currentWORecordIndex]);
                    this.domain.setSelectedListRow(e.data);
                }
            }
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.woListGridContainer, self.woListGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.woListGridContainer, self.woListGridGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.woListGridContainer );
        dataGrid.selectRows( this.domain.selectedListRow, false );
    }

    isMassUpdateDisabled() {
        let dataGrid = getGridInstance( this.woListGridContainer );
        let selectedWorkOrderList;
        if (dataGrid) {
            selectedWorkOrderList = dataGrid.getSelectedRowsData();
        }
        return (this.domain.isReadOnlyFromSfeWoPriority || this.objectIsEmpty(selectedWorkOrderList));
    }

    openMassUpdateModal() {
        this.sfeWoPriority = null;
        this.prioritySequence = null;
        this.clearExisting = false;
        this.getPriorityAndPrioritySeqMap();
        angular.element("#woPriorityMassUpdateModal").modal('show');
    }

    massUpdateClickOk() {
        let dataGrid = getGridInstance( this.woListGridContainer );
        let selectedWorkOrderList = dataGrid.getSelectedRowsData();
        if (this.clearExisting == false && this.isNullOrEmpty(this.sfeWoPriority)) {
            let warnMessage = this.vari[0].PLEASE_MAKE_A_SELECTION_BEFORE_CONTINUING;
            this.messageDialogBoxService.show(warnMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.focusId('sfeWoPriorityId');
            });
            return;
        }

        let workOrderList = selectedWorkOrderList.map(item => {
            return item.workOrder;
        });
        let params = {
            "workOrderList": workOrderList,
            "priority":      this.sfeWoPriority,
            "isDelete":      this.clearExisting == null ? false : this.clearExisting,
            "businessUnit":  this.userData.businessUnit
        };
        this.woListService.massUpdateWorkOrderSfePriority(params).then(data=> {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (this.clearExisting) {
                    this.updateViewForClearExisting(workOrderList);
                } else {
                    this.updateViewForNonClearExisting(data.sfePriorityList);
                }
            }
            angular.element("#woPriorityMassUpdateModal").modal('hide');
        });
    }

    updateViewForClearExisting(workOrderList) {
        this.domain.currentGridResults.forEach(item => {
            let found = workOrderList.find(item2 => item.workOrder == item2);
            if (found) {
                item.priority = null;
                item.prioritySn = null;
            }
        });

        this.woListGridData.forEach(item => {
            let found = workOrderList.find(item2 => item.workOrder == item2);
            if (found) {
                item.priority = null;
                item.prioritySn = null;
            }
        });
    }

    updateViewForNonClearExisting(sfePriorityList) {
        this.domain.currentGridResults.forEach(item => {
            let found = sfePriorityList.find(item2 => item.workOrder == item2.workOrder);
            if (found) {
                item.priority = found.priority;
                item.prioritySn = found.prioritySn;
            }
        });

        this.woListGridData.forEach(item => {
            let found = sfePriorityList.find(item2 => item.workOrder == item2.workOrder);
            if (found) {
                item.priority = found.priority;
                item.prioritySn = found.prioritySn;
            }
        });
    }

    clearExistingValues() {
        if (this.clearExisting) {
            this.sfeWoPriority = null;
            this.prioritySequence = null;
        }
    }

    getPriorityAndPrioritySeqMap() {
        this.priorityAndPrioritySeqMap = [];
        this.domain.sfeWoPriorities.forEach(item => {
            this.priorityAndPrioritySeqMap[item.priority] = item.prioritySequence;
        });
    }

    updatePrioritySeq() {
        this.prioritySequence = this.priorityAndPrioritySeqMap[this.sfeWoPriority];
    }

    focusId(id) {
        this.$timeout(() => {
            angular.element('#' + id).focus();
        }, 0);
    }
}

export default WOListController;
