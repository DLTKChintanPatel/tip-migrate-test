import lodash from 'lodash';
import $log from 'hlog';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { AuditProcessCommonController } from "../auditProcessCommon.controller";
import { AuditListService } from "./auditList.service";
import { AuditProcessService } from "../auditProcess.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AuditProcessDomain } from "../auditProcess.domain";
import DataSource from 'devextreme/data/data_source';
import { QueryBuilderConfig, QueryBuilderQueryType, QueryParamsType, QuerySourceType } from '../../tipBasicComponents/query-builder/query-builder.types';
import { GridComponent, gridDoubleClick } from '../../tipBasicComponents/grid/grid.component';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { TipPivotGridComponent } from '../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component';
import PivotGridDataSource from 'devextreme/ui/pivot_grid/data_source';
import { TipPivotGridHelper } from '../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { TipPivotGridConfig } from '../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types';
import { AuditListResultDTO } from 'src/sm_client/app/common/dataservice/dto/auditListResultDTO.model';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.svc';

@Component({
    selector: 'audit-list',
    templateUrl: './auditList.html'
})
export class AuditListComponent extends AuditProcessCommonController implements OnInit, OnDestroy, AfterViewInit {
    gridContainer: string;
    auditListGenericName: string;
    gridConfig: TipGridConfig<AuditListResultDTO>;
    auditListGridHelper: GridHelper;
    auditListGridData: AuditListResultDTO[];
    fromState: any;
    passedQuery: any;
    internalUser: boolean;
    qyeryButton: boolean;
    parentScope: any;
    firstLoad: boolean;
    autoload: boolean;
    queryArg: QueryBuilderConfig;
    mapSource: DataSource;
    loadPivotGrid: boolean;
    pivotGridContainer: string;
    pivotGridGenericName: string;
    pivotGridConfig: TipPivotGridConfig;
    pivotDataSource: PivotGridDataSource;
    pivotGridHelper: TipPivotGridHelper;

    @ViewChild(GridComponent) auditListGridComponent: GridComponent;
    @ViewChild(TipPivotGridComponent) pivotGridComponent: TipPivotGridComponent;

    constructor(private auditListService: AuditListService, 
            public auditProcessService: AuditProcessService, 
            public domain: AuditProcessDomain,
            public notificationService: NotificationService,
            public tipSharedSevice: TipSharedService) {
        
        super('auditList', auditProcessService, domain, tipSharedSevice, notificationService);

        this.gridContainer = this.enums.AUDIT_LIST_GRID_CONTAINER;
        this.auditListGenericName = this.enums.AUDIT_LIST_GRID_GENERIC_NAME;
        this.gridConfig = null;
        this.pivotGridConfig = {};
        
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
        this.qyeryButton = false;
        this.parentScope = this;
        this.auditListGridData = [];
        this.firstLoad = true;
        this.loadPivotGrid = true;
        this.pivotGridContainer = this.enums.AM_LIST_PIVOT_CONTAINER;
        this.pivotGridGenericName = this.enums.AM_LIST_PIVOT_GENERIC_NAME;

        this.internalUser = (this.userData.restrictSupplier == null ? true : false);

        this.autoload = (this.domain.getAuditList().length > 0 || this.passedQuery) ? false : true;
        this.queryArg = {
            "queryType":    'AM',
            "accessName":   '',
            "useDefault":   true,
            "autoLoad":     this.autoload
        };

        // $scope.$on('tip:logout', (event) => {
        //     $log.info("auditList tip:logout");
        //     this.removeOrAddListeners(false);
        //     var doLogout = this.cleanup("tip:logout");
        //     if ( angular.isUndefined(doLogout) ) {
        //         doLogout = true;
        //     }
        //     if (doLogout) {
        //         this.logout(true);
        //     } else {
        //         this.springlogout();
        //     }
        // });

        this.domain.isAuditReadOnly = true;
        if (this.userData.menuAccessMap.AMfrmAMAudit384) {
            if (this.userData.menuAccessMap.AMfrmAMAudit384.accessType == "E") {
                this.domain.isAuditReadOnly = false;
            }
        }

    }
    
    ngOnInit(): void {
        super.onInit();
        this.fromState = this.tipSharedService.stateInfoService.stateInfo.previousState;
        if (this.tipSharedService.uiRouter.globals.params.data) {
            this.passedQuery = this.tipSharedService.uiRouter.globals.params.data.params;
            $log.info("passedQuery: ", this.passedQuery);
        }

        this.subscribeToEventQueueService(this.domain, 'AM_RECORD_CHANGED', () => {
            this.changeSelectedRow();
        });
        this.subscribeToEventQueueService(this.domain, 'AM_RELOAD', () => {
            this.reloadGridData();
        });

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.auditListGridHelper = new GridHelper(this.tipSharedService.dataService, this.gridContainer, this.auditListGenericName, this.auditListGridComponent.getGridInstance());
        this.setPwadmin().then(() => {
            if (this.vari) {
                this.activate();
            } else {
                this.tipSharedService.rootScope.$on( 'LANGUAGE_READY', () => {
                    this.vari = this.dataService.returnLanguage();
                    this.activate();
                });
            }
        });

        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.dataService, this.pivotGridContainer, this.pivotGridGenericName, this.pivotGridComponent.getPivotInstance());
        if (this.passedQuery) {
            this.mapSource = null;
            this.loadAuditList(this.passedQuery);
            this.passedQuery = null;
        } else if (this.domain.getAuditList().length > 0) {
            this.auditListGridData = this.domain.getAuditList();
            this.mapSource = new DataSource({
                "store":    this.auditListGridData,
                "paginate": false
            });
            setTimeout(() => {
                this.setPivotGridConfig();
            }, 100);
        } else {
            this.refreshData();
        }
    }


    // initDragging($gridElement, self) {
    //     $(".dx-treeview-node-container").find('.dx-treeview-node').draggable({
    //         "cursor": "move",
    //         "helper": 'clone',
    //         "scroll": true,
    //         "start":  function(event, ui) {
    //             var $originalRow = $(this),
    //                 $clonedRow = ui.helper;
    //             var $originalRowCells = $originalRow.children(),
    //                 $clonedRowCells = $clonedRow.children();
    //             for (var i = 0; i < $originalRowCells.length; i++) {
    //                 $($clonedRowCells.get(i)).width($($originalRowCells.get(i)).width());
    //             }
    //             $clonedRow
    //                 .width($originalRow.width())
    //                 .addClass('drag-helper');
    //         }
    //     });

    //     $(".dx-treeview-node-container").find('.dx-treeview-node').droppable({
    //         "hoverClass": 'column-chooser-drop-hover',
    //         "drop":       function(event, ui) {
    //             let columnChooserView = getGridInstance(self.gridContainer).getView("columnChooserView");
    //             let visibleColumns = columnChooserView.getColumns();
    //             let draggingRowKey = self.getColumnIndex(visibleColumns, ui.draggable.data("itemId"));
    //             let targetRowKey = self.getColumnIndex(visibleColumns, $(event.target).data("itemId"));

    //             let draggingIndex = null;
    //             let targetIndex = null;
    //             let dragginColumn = getGridInstance(self.gridContainer).columnOption(ui.draggable.data("itemId"));
    //             let targetColumn = getGridInstance(self.gridContainer).columnOption($(event.target).data("itemId"));

    //             draggingIndex = draggingRowKey;
    //             targetIndex = targetRowKey;
    //             var draggingDirection = (targetColumn.visibleIndex < dragginColumn.visibleIndex) ? 1 : -1;
    //             var moveTo = lodash.cloneDeep(visibleColumns[targetColumn.visibleIndex]);
    //             for (var dataIndex = 0; dataIndex < visibleColumns.length; dataIndex++) {
    //                 if ((visibleColumns[dataIndex].visibleIndex > Math.min(targetColumn.visibleIndex, dragginColumn.visibleIndex)) && (visibleColumns[dataIndex].visibleIndex < Math.max(targetColumn.visibleIndex, dragginColumn.visibleIndex))) {
    //                     let updatedIndex = visibleColumns[dataIndex].visibleIndex + draggingDirection;
    //                     getGridInstance(self.gridContainer).columnOption(visibleColumns[dataIndex].dataField, "visibleIndex", updatedIndex);
    //                 }
    //             }
    //             getGridInstance(self.gridContainer).columnOption(visibleColumns[targetIndex].dataField, "visibleIndex", visibleColumns[targetIndex].visibleIndex + draggingDirection);
    //             getGridInstance(self.gridContainer).columnOption(visibleColumns[draggingIndex].dataField, "visibleIndex", moveTo.visibleIndex);

    //             getGridInstance(self.gridContainer).refresh();
    //             getGridInstance(self.gridContainer).repaint();
    //             columnChooserView._updateList(true);
    //         }
    //     });
    // }

    navigateBasedOnStatus(rowData: AuditListResultDTO) {
        console.log("rowdata", rowData);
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

    navigateToIdentificationTab(rowData: AuditListResultDTO) {
        let params = { "auditDTO": rowData, "fromState": this.fromState };
        $log.info('navigateToAuditIdentification', params);
        this.setHeaderInfo(rowData);
        this.navigateToIdentification(params);
        this.domain.isFromUIConfiguration = false;
    }

    activate() {
        super.activate();
        this.gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer, true);
        this.gridConfig.columns = this.auditListService.getAuditListGridColumns(this.vari[0]);
        if (!this.domain.getAmPwadmin() || this.domain.getAmPwadmin().alwProcessGridExport == 'F') {
            this.gridConfig.export = {
                "enabled":                 false,
                "allowExportSelectedData": false
            };
        }

        this.gridConfig.columnAutoWidth = true;
        this.gridConfig.wordWrapEnabled = true;
        this.gridConfig.paging = {
            "enabled":  false,
            "pageSize": 16
        };
        this.gridConfig.height = 500;
        this.gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };
        // let superOnRowScroll = this.gridConfig.onRowScroll;
        this.gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            // superOnRowScroll(e);
            GridHelper.scrollToSelectedListRowStandard(e.component, e.selectedRowKeys);
        };
        this.gridConfig.onRowClick = (e) => {
            $log.info('onRowClick');

            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.currentAuditRecordIndex = this.domain.currentGridResults.indexOf(e.data);
                this.domain.setSelectedListRow(this.domain.currentGridResults[this.domain.currentAuditRecordIndex]);
                this.domain.setAuditIdentificationParams(this.domain.currentGridResults[this.domain.currentAuditRecordIndex]);
                this.setHeaderInfo(e.data);
                if (gridDoubleClick(e)) {
                    this.navigateBasedOnStatus(e.data);
                }
            }
        };

        let superOnContentReady = this.gridConfig.onContentReady;
        this.gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            $log.info('onContentReady');
            let dataGrid = this.auditListGridComponent.getGridInstance();
            let filter = dataGrid.getCombinedFilter();
            $log.info('filter', filter);
            let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            if (this.mapSource) {
                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);
                this.domain.setCurrentGridResults((this.mapSource.store() as any)._array.slice());
            }

            let lastSelectedRow = this.domain.getSelectedListRow();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0 && lastSelectedRow == null) {
                e.component.selectRowsByIndexes([0]);
                if (e.component.getSelectedRowsData()[0]) {
                    this.domain.currentAuditRecordIndex = 0;
                    this.domain.setAuditIdentificationParams(e.component.getSelectedRowsData()[0]);
                    this.setHeaderInfo(e.component.getSelectedRowsData()[0]);
                    this.domain.setSelectedListRow(e.component.getSelectedRowsData()[0]);
                }
            } else if (lastSelectedRow) {
                let rowIndex = e.component.getRowIndexByKey(lastSelectedRow);
                e.component.selectRowsByIndexes([rowIndex]);
                this.setHeaderInfo(lastSelectedRow);
                this.domain.currentAuditRecordIndex = this.domain.currentGridResults.indexOf(lastSelectedRow);
                this.domain.setSelectedListRow(this.domain.currentGridResults[this.domain.currentAuditRecordIndex]);
                this.domain.setAuditIdentificationParams(this.domain.currentGridResults[this.domain.currentAuditRecordIndex]);
            }
            if (this.mapSource && (filter || sortOptions)) {
                this.mapSource.load()
                    .then((items) => {
                        $log.info('My filtered datasource', items);
                        this.domain.setCurrentGridResults(items);
                        if (!this.firstLoad && this.domain.currentAuditRecordIndex > -1) {
                            this.domain.currentAuditRecordIndex = 0;
                            this.setRecord((this.domain.getCurrentGridResults()[this.domain.currentAuditRecordIndex]), this.parentScope);
                            this.changeSelectedRow();
                        } else {
                            this.firstLoad = false;
                        }
                    });
            }
        };

        this.gridConfig.onKeyDown = (e) => {
            $log.info('onKeyDown', e.event.key);
            switch ( e.event.key ) {
                case "Enter":
                    e.handled = true;

                    break;
            }
        };

        this.gridConfig.stateStoring = this.auditListGridHelper.initGridStateStoring();
        this.gridConfig.toolbar = this.auditListGridHelper.getToolBarConfig(this.gridConfig.columns);
        this.gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshData.bind(this)));
        this.gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent));
    }

    queryData(queryParams: QueryParamsType) {
        this.loadAuditList(queryParams.params, queryParams.querySource);
    }

    loadAuditList(params: QueryBuilderQueryType, qsource?: QuerySourceType) {
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        this.domain.currentAuditRecordIndex = 0;
        this.domain.lastQuery = params;
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        if (params) {
            this.auditListService.queryAuditList(params).subscribe(data => {
                $log.info('loadAuditList Received: ', data);
                if (data.message && data.messageType != "INFO") {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    this.pivotGridConfig = {};
                    this.loadPivotGrid = false;
                    this.domain.clearAndInitiate();
                    this.domain.setQuery(params);
                    this.auditListGridData = data.auditResponseDTO;
                    this.mapSource = new DataSource({
                        "store":    this.auditListGridData,
                        "paginate": false
                    });
                    if (this.auditListGridData) {
                        this.domain.setAuditList(this.auditListGridData);
                        if (this.auditListGridData.length > 0) {
                            this.domain.setSelectedListRow(null);
                            this.domain.currentAuditRecordIndex = 0;
                            this.domain.setSelectedListRow(this.auditListGridData[0]);
                        } else {
                            this.clearHeaderInfo();
                        }
                        if (this.auditListGridData.length == 1 && params.previewQuery != true) {
                            this.domain.currentAuditRecordIndex = 0;
                            let record = this.auditListGridData[0];
                            this.domain.setSelectedListRow(record);
                            this.navigateBasedOnStatus(record);
                        }
                    }
                    setTimeout(() => {
                        if (this.tipSharedService.stateInfoService.getCurrentState().includes('auditlist')) {
                            this.loadPivotGrid = true;
                            this.setPivotGridConfig();
                        }
                    }, 100);
                    $log.info('RESULTS: ', this.auditListGridData);
                }
            });
        }
    }

    refreshData() {
        if ( this.domain.lastQuery ) {
            this.queryArg.autoLoad = false;
            this.loadAuditList(this.domain.lastQuery);
        }
    }

    reloadGridData() {
        this.auditListGridData = this.domain.getCurrentGridResults();
        this.changeSelectedRow();
    }

    changeSelectedRow() {
        let dataGrid = this.auditListGridComponent.getGridInstance();
        dataGrid.selectRows([this.domain.selectedListRow], false);
    }

    setPivotGridConfig() {
        // let columns = this.buildAdditionalGridColumns();
        // this.pivotGridConfig = updatePivotGridConfig(this.auditListGridData, this.pivotGridContainer, this, this.gridConfigList, this.pivotGridGenericName, columns);
        // this.pivotGridConfig.stateStoring = initGridStateStoring(this, this.pivotGridContainer, this.pivotGridGenericName);
        // this.pivotGridConfig.pivotgridcontainer = this.pivotGridContainer;
        // this.pivotGridConfig.stategenericname = this.pivotGridGenericName;

        this.pivotGridConfig = TipPivotGridComponent.defaultPivotGridConfig();
        this.pivotGridConfig.stateStoring = this.pivotGridHelper.initGridStateStoring();
    }

    buildAdditionalGridColumns() {
        let dataGrid = this.auditListGridComponent.getGridInstance();
        let columns = this.auditListService.getAuditListGridColumns(this.vari[0]);
        let additionalColumns = GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.auditListGridData, columns, []);
        additionalColumns = additionalColumns && additionalColumns.length > 0 ? additionalColumns : columns;
        return additionalColumns;
    }

    updatePivotDataSource() {
        this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(this.auditListGridData, this.buildAdditionalGridColumns());
    }
}