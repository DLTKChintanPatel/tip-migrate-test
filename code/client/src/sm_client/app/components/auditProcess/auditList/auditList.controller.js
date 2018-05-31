'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../grid/grid.controller';
import PivotGridController from '../../pivotGrid/pivotGrid.controller';
import { bindChart } from '../../pivotGrid/pivotGrid.controller';

class AuditListController extends AuditProcessController {
    constructor(auditListService, dataService, $state, auditprocessdomain, $stateParams, $q, $scope, $timeout) {
        super('auditList', dataService, auditprocessdomain,auditListService, $state, $stateParams, $q, $scope, $timeout);

        this.gridContainer = this.enums.AUDIT_LIST_GRID_CONTAINER;
        this.auditListGenericName = this.enums.AUDIT_LIST_GRID_GENERIC_NAME;
        this.gridInstance = null;
        this.gridConfig = null;
        this.pivotGridConfig =  null;
        this.auditListService = auditListService;
        this.fromState = $stateParams.fromState;
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
        this.qyeryButton = false;
        var self = this;
        this.parentScope = $scope.$parent.$parent.vm;
        this.parent = AuditProcessController;
        this.auditListGridData = [];
        this.firstLoad = true;

        if (this.vari) {
            this.activate(self);
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.activate(self);;
            });
        }
        this.internalUser = (this.userData.restrictSupplier==null? true:false);

        this.queryArg = {
            queryType: 'AM', 
            accessName: '', 
            useDefault: false, 
            loadFunction: this.loadAuditList, 
            autoLoad: this.domain.getAuditList().length > 0? false: true,
            ctx: this
        };

        if(this.internalUser && this.userData.suppliers.length == 0){
            this.queryArg.autoLoad = false;
        }

        if ( this.domain.lastQuery  && this.domain.getAuditList().length < 0) {
            this.queryArg.autoLoad = false;
            this.refreshData();
        }else{
            this.auditListGridData = this.domain.getAuditList();
            if(this.auditListGridData && this.auditListGridData.length > 0){
                this.pivotGridConfig = updatePivotGridConfig(this.auditListGridData);
            }
        }

        this.mapSource = new DevExpress.data.DataSource({
            store: this.auditListGridData,
            paginate: false
        });
        
        $scope.$on('tip:logout', (event) => {
            $log.info("auditList tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        var self = this;

        $scope.$on('SEND_QB_PREP', function(event, arg) {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });

        $scope.$on('AM_RECORD_CHANGED', function(event,arg){
            self.changeSelectedRow();
         });
         $scope.$on('AM_RELOAD', function(event,arg){
            self.reloadGridData();
         });

    }

    getColumnIndex(columns, dataIndex) {
        debugger;
        for(let i = 0; i < columns.length; i++){
            if(columns[i].index == dataIndex){
                return i;
            }
        }
    }

    initDragging($gridElement, self) {
        $(".dx-treeview-node-container").find('.dx-treeview-node').draggable({
            cursor: "move",
            helper: 'clone',
            scroll: true,
            start: function(event, ui) {
            var $originalRow = $(this),
                $clonedRow = ui.helper;
            var $originalRowCells = $originalRow.children(),
                $clonedRowCells = $clonedRow.children();
            for (var i = 0; i < $originalRowCells.length; i++)
                $($clonedRowCells.get(i)).width($($originalRowCells.get(i)).width());
            $clonedRow
            .width($originalRow.width())
            .addClass('drag-helper');
            }
        });

        $(".dx-treeview-node-container").find('.dx-treeview-node').droppable({
            hoverClass: 'column-chooser-drop-hover',
            drop: function(event, ui) {
                let columnChooserView = getGridInstance(self.gridContainer).getView("columnChooserView");
                let visibleColumns = columnChooserView.getColumns();
                let draggingRowKey = self.getColumnIndex(visibleColumns, ui.draggable.data("itemId"));
                let targetRowKey = self.getColumnIndex(visibleColumns, $(event.target).data("itemId"));

                let draggingIndex = null;
                let targetIndex = null;
                let dragginColumn = getGridInstance(self.gridContainer).columnOption(ui.draggable.data("itemId"));
                let targetColumn = getGridInstance(self.gridContainer).columnOption($(event.target).data("itemId"));

                draggingIndex = draggingRowKey;
                targetIndex = targetRowKey;
                var  draggingDirection = (targetColumn.visibleIndex < dragginColumn.visibleIndex) ? 1 : -1;
                var moveTo = angular.copy(visibleColumns[targetColumn.visibleIndex]);
                for (var dataIndex = 0; dataIndex < visibleColumns.length; dataIndex++) {
                    if ((visibleColumns[dataIndex].visibleIndex > Math.min(targetColumn.visibleIndex, dragginColumn.visibleIndex)) && (visibleColumns[dataIndex].visibleIndex < Math.max(targetColumn.visibleIndex, dragginColumn.visibleIndex))) {
                        let updatedIndex = visibleColumns[dataIndex].visibleIndex + draggingDirection;
                        getGridInstance(self.gridContainer).columnOption(visibleColumns[dataIndex].dataField, "visibleIndex", updatedIndex);
                    }
                }
                getGridInstance(self.gridContainer).columnOption(visibleColumns[targetIndex].dataField, "visibleIndex",  visibleColumns[targetIndex].visibleIndex + draggingDirection);
                getGridInstance(self.gridContainer).columnOption(visibleColumns[draggingIndex].dataField, "visibleIndex",  moveTo.visibleIndex);

                getGridInstance(self.gridContainer).refresh();
                columnChooserView._updateList(true);
            }
        });
    }

    navigateBasedOnStatus(rowData) {
        console.log("rowdata", rowData)
        this.domain.setSelectedListRow(rowData);
        var status = rowData.auditStatus.toLowerCase();
        switch (status) {
            case 'w':
                this.navigateToIdentificationTab(rowData);
                break;
            case 's':
                this.navigateToIdentificationTab(rowData);
                break;
            case 'c':
                this.navigateToIdentificationTab(rowData);
                break;
            default:
                $log.error("navigateBasedOnStatus: Navigation didn't occur since the status of the audit has no associated business rules for navigation");
                break;
        }
    }
    navigateToIdentificationTab(rowData) {
        var params = { auditDTO: rowData, fromState: this.fromState };
        $log.info('navigateToAuditIdentification', params);
        //self.domain.setAuditIdetificationParams(rowData);
        this.setHeaderInfo(rowData, this.parentScope);
        this.navigateToIdentification(params);
        this.domain.isFromUIConfiguration = false
        //this.$state.go('app.auditprocess.auditidentification', params);
    }


    activate(self) {
        super.activate();
        this.gridConfig = new GridController().getGridDefaultConfig();      //Load default config from Grid Component

        this.gridConfig['columns'] = this.auditListService.getAuditListGridColumns(self.vari[0]);
        // this.gridConfig['columnResizingMode'] = 'widget';
        this.gridConfig['columnAutoWidth'] = true;
        this.gridConfig['wordWrapEnabled'] = true;
        this.gridConfig['paging'] = {
            pageSize: 10
        }
        this.gridConfig['height'] = 500
        this.gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick');
            self.domain.currentAuditRecordIndex = self.domain.currentGridResults.indexOf(e.data);
            self.domain.setSelectedListRow(self.domain.currentAuditRecordIndex)
            this.navigateBasedOnStatus(e.data, this.fromState);
        }
        /*this.gridConfig['onInitialized'] = (e) =>{
            if(self.domain.getAuditListState() != ""){
                e.component.state(self.domain.getAuditListState());
            }
        }*/
        this.gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            var dataGrid = getGridInstance(this.gridContainer);

          //  let filter =  dataGrid.getCombinedFilter();
         //   $log.info('filter', filter);
         //   filter = ['auditStatus', '<>', 'C'];
          //  dataGrid.dataSource.filter(['auditStatus', '<>', 'C']);


            let filter =  dataGrid.getCombinedFilter();
            $log.info('filter', filter);
            let sortOptions =  dataGrid.getDataSource().sort();
            // if(filter){
            //     this.domain.setSelectedListRow(null);
            // }

            var lastSelectedRow = this.domain.getSelectedListRow();
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0 && lastSelectedRow == null){
                e.component.selectRowsByIndexes(0);
                if (e.component.getSelectedRowsData(0)[0]) {
                    self.domain.setAuditIdentificationParams(e.component.getSelectedRowsData(0)[0]);
                    self.setHeaderInfo(e.component.getSelectedRowsData(0)[0], this.parentScope);
                    self.domain.setSelectedListRow(e.component.getSelectedRowsData(0)[0]);
                }
            } else if (lastSelectedRow){
                e.component.selectRowsByIndexes(e.component.getRowIndexByKey(lastSelectedRow));
                self.setHeaderInfo(lastSelectedRow, this.parentScope);
            } 


            this.mapSource.filter(filter ? filter: null);
            this.mapSource.sort(sortOptions ? sortOptions:null);

            this.domain.setCurrentGridResults(this.mapSource.store()._array);

            let self_ = this
                if (filter || sortOptions){
                    this.mapSource.load()
                    .done(function (items) {
                        $log.info('My filtered datasource', items);
                        self_.domain.setCurrentGridResults(items);
                        if(!self_.firstLoad){
                            self_.domain.currentAuditRecordIndex = 0;
                            self_.setRecord((self_.domain.getCurrentGridResults()[self_.domain.currentAuditRecordIndex]), self_.parentScope);
                            self.changeSelectedRow();
                        }
                        else{
                            self_.firstLoad = false;
                        }
                    });
                } 
                var columnChooserView = e.component.getView("columnChooserView");
                if (!columnChooserView._popupContainer) {
                    columnChooserView._initializePopupContainer();
                    columnChooserView.render();
                    columnChooserView._popupContainer.on("shown", function (e) {
                        console.info('colum chooser open event');
                        self_.updateColumnChooserData(self_);
                        self_.initDragging(columnChooserView._$element, self_); 
                    });
                }else{
                    self_.updateColumnChooserData(self_);
                    self_.initDragging(columnChooserView._$element, self_); 
                }
        }   

        this.gridConfig['onKeyDown'] = (e) => {
            $log.info('onKeyDown', e.jQueryEvent.key);
            switch ( e.jQueryEvent.key ) {
                case "Enter":
                    e.handled = true;
                    
                    break;
            }
        }
        this.gridConfig['selectedRowKeys'] = [1];
        /*this.gridConfig['onDisposing'] = (e) =>{
            self.domain.setAuditListState(e.component.state());
        }*/
        this.gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.auditListGenericName);
        this.gridConfig['onToolbarPreparing'] = (e) => {
            getToolBarConfig(e, this, this.gridContainer, this.auditListGenericName, this.gridConfigList, this.vari[0], this.qyeryButton);
            //Add refresh button
            let mr = {
                location: "after",
                widget: "dxButton",
                options: {
                    hint: self.vari[0].REFRESH,
                    icon: "refresh",
                    onClick: function (e) {
                        self.refreshData();
                    }
                }
            };
            e.toolbarOptions.items.push(mr);
            //Add pivot grid button
            activatePivotGrid(e, this.vari[0], this.pivotGridConfig, this.auditListGridData);
        }

       // this.gridConfig['filter'] = ['auditStatus', '!=', 'C'];

       // var dataGrid = getGridInstance(this.gridContainer);

    }

    updateColumnChooserData(self) {
        // DevExpress.ui.dxDataGrid.registerModule("columnChooserSorting", {
        //     extenders: {
        //         controllers: {
        //             columns: {
        //                 getChooserColumns: function() {
        //                     var result = this._columns;
        //                     result.sort(function(column1, column2) {
        //                         if(column1.visibleIndex < column2.visibleIndex){
        //                             return -1;
        //                         }else if(column1.visibleIndex > column2.visibleIndex){
        //                             return 1;
        //                         }else{
        //                             return 0;
        //                         }
        //                     });
        //                     return result;
        //                 }
        //             }
        //         }
        //     } 
        //  });
        let columnChooserView = getGridInstance(self.gridContainer).getView("columnChooserView");
        columnChooserView._updateList(true);
    }

    loadAuditList(params) {
        this.domain.currentAuditRecordIndex = 0;
        this.domain.lastQuery = params;
        this.dataService.queryAuditList(params)
            .then(data => {
                $log.info('loadAuditList Received: ', data);
                if (data.data.message) {
                    this.$state.go('error', { data: data.data.message });
                }
                this.domain.clearAndInitiate();
                this.domain.setQuery(params);
                this.auditListGridData = data.data.auditResponseDTO;
                this.pivotGridConfig = updatePivotGridConfig(this.auditListGridData);
                this.mapSource = new DevExpress.data.DataSource({
                    store: this.auditListGridData,
                    paginate: false
                });  
                if (this.auditListGridData) {
                    this.domain.setAuditList(this.auditListGridData);
                    if(this.auditListGridData.length > 0){
                        this.domain.setSelectedListRow(null);
                        this.domain.currentAuditRecordIndex = 0;
                        //this.setRecord(this.auditListGridData[0], this.parentScope);
                    }
                    else{this.clearHeaderInfo(this.parentScope);}
                }
                $log.info('RESULTS: ', this.auditListGridData);
            });
    }

    refreshData() {
        if ( this.domain.lastQuery ) {
            this.loadAuditList(this.domain.lastQuery);
        }
    }

    reloadGridData(){
        this.auditListGridData = this.domain.getCurrentGridResults();
        this.changeSelectedRow();
    }

    changeSelectedRow(){
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRows(this.domain.selectedListRow, false);
    }
}

export default AuditListController;
