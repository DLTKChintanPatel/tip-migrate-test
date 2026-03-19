'use strict';
import { WorkInstructionCommonController } from '../workInstructionCommon.controller';
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, computed, signal, viewChild } from "@angular/core";
import { Router } from '@angular/router';
import DataSource from "devextreme/data/data_source";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GridComponent, gridDoubleClick } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { WorkInstructionDomain, WorkOrderQueryResultMod } from "../workInstruction.domain";
import { SfeWorkInstructionListService } from "./workInstructionList.service";
import { workInstructionService } from "../workInstruction.service";
import { NotificationService } from "../../../common/notification/notification.service";
import { RoutingListDTO } from "src/sm_client/app/common/dataservice/dto/routingListDTO.model";
import { WorkOrderQueryResult } from "src/sm_client/app/common/dataservice/dto/workOrderQueryResult.model"
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { isObjectNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import * as lodash from 'lodash';

@Component({
    selector: 'work-instruction-list',
    templateUrl: './workInstructionList.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        GridComponent
    ]
})
export class WorkInstructionListComponent extends WorkInstructionCommonController implements OnInit, AfterViewInit, OnDestroy  {

    // State tracking signals
    firstLoad = signal<boolean>(false);
    isGridFirstLoad = signal<boolean>(true);
    sortOptions = signal<any>(null);
    filter = signal<any>(null);

    // Grid configuration signals
    woListGridConfig = signal<TipGridConfig<WorkOrderQueryResultMod> | null>(null);
    routeListGridConfig = signal<TipGridConfig<RoutingListDTO> | null>(null);

    // Grid helper properties converted to signals
    woListGridHelper = signal<GridHelper | null>(null);
    routeListGridHelper = signal<GridHelper | null>(null);

    // Grid container names (keep as immutable properties)
    woListGridContainer: string;
    woListGridGenericName: string;
    routeListGridContainer: string;
    routeListGridGenericName: string;

    // Warning message signal for OnPush change detection
    warningMessage = signal<string>('');

    // Computed visibility signals derived from workInstructions queryType
    showRouteListGrid = computed(() => this.domain.workInstructions().queryType === 'routing');
    showWoListGrid    = computed(() => this.domain.workInstructions().queryType === 'workOrder');

    // ViewChild signals
    woListGridComponent = viewChild<GridComponent>("woListGrid");
    routeListGridComponent = viewChild<GridComponent>("routeListGrid");
    
    constructor (public workInstructionService: workInstructionService, public domain: WorkInstructionDomain, tipSharedService: TipSharedService, public notificationService: NotificationService, router: Router ) {
        super( 'workInstructionList', domain, tipSharedService , workInstructionService, notificationService, router);
    }
    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
        this.subscribeToEventQueueService(this.domain,"WORK_INSTRUCTIONS_CLEARED", () => {
            this.domain.woListGridData.set([]);
            this.domain.routeListGridData.set([]);
        });
        this.subscribeToEventQueueService(this.domain,"UPDATE_WORK_ORDER_SELECTION", () => {
            this.changeSelectedRow();
        });
    }

    ngAfterViewInit(): void {
        const woGrid = this.woListGridComponent();
        const routeGrid = this.routeListGridComponent();

        if (woGrid) {
            this.woListGridHelper.set(new GridHelper(this.tipSharedService.angularDataService, this.woListGridContainer, this.woListGridGenericName,
                                     woGrid.getGridInstance()));
        }

        if (routeGrid) {
            this.routeListGridHelper.set(new GridHelper(this.tipSharedService.angularDataService, this.routeListGridContainer, this.routeListGridGenericName,
                                    routeGrid.getGridInstance()));
        }

        if (isObjectNullOrEmpty(this.lang())) {
            this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', () => {
                 this.woListGridConfig.set(this.getWoListGridConfig(this));
                 this.routeListGridConfig.set(this.getRouteListGridConfig(this));
             })
         } else {
            this.woListGridConfig.set(this.getWoListGridConfig(this));
            this.routeListGridConfig.set(this.getRouteListGridConfig(this));
         }

        if(!this.domain.woListGridData() || (this.domain.woListGridData() && this.domain.woListGridData().length == 0) || isObjectNullOrEmpty(this.domain.workInstructions().selectedWo)) {
            this.domain.planningApprovalType.set('');
        }
     }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor(): void {
        this.domain.routeListGridData.set([]);
        this.routeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_WORK_INST_ROUTE_GRID_CONTAINER;
        this.routeListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_WORK_INST_ROUTE_GRID_GENERIC_NAME;
        if (this.domain.workInstructions().routingList) {
            this.domain.routeListGridData.set(this.domain.workInstructions().routingList);
        }

        this.domain.woListGridData.set([]);
        this.woListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_WORK_INST_WO_GRID_CONTAINER;
        this.woListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_WORK_INST_WO_GRID_GENERIC_NAME;
        if ( this.domain.workInstructions().workOrderList) {
            this.domain.woListGridData.set(this.domain.workInstructions().workOrderList);
        }

        this.isGridFirstLoad.set(true);
        this.activate();
    }

    activate() {
        this.firstLoad.set(true);
        if (!this.domain.workInstructions().workOrderList) {
            this.domain.workInstructions.update(wi => {
                wi.workOrderList = [];
                return wi;
            });
        }
        this.createMapSource();
    }

    createMapSource() {
        this.domain.mapSource = new DataSource( {
            "store":    this.domain.workInstructions().workOrderList.slice(),
            "paginate": false
        });
        this.domain.woListGridData.set(this.domain.mapSource.store() ? (this.domain.mapSource.store() as any)._array : []);
        this.sortOptions.set(null);
        this.filter.set(null);
    }

    clearGridSelection() {
        this.domain.workInstructions.update(wi => {
            wi.selectedWoIndex = -1;
            wi.selectedWo = {};
            return wi;
        });
        const woGrid = this.woListGridComponent();
        if (woGrid) {
            let dataGrid = woGrid.getGridInstance();
            if (dataGrid) {
                let selectedKeys = dataGrid.getSelectedRowKeys();
                dataGrid.deselectRows(selectedKeys);
            }
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.workInstructions.update(wi => {
            wi.selectedWoIndex = this.domain.woListGridData().indexOf(this.domain.workInstructions().selectedWo);
            return wi;
        });
        if (this.domain.workInstructions().selectedWoIndex == -1) {
            if (this.domain.woListGridData().length > 0) {
                this.domain.workInstructions.update(wi => {
                    wi.selectedWoIndex = 0;
                    wi.selectedWo = this.domain.woListGridData()[0];
                    return wi;
                });
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
    }

    getRouteListGridConfig (self): TipGridConfig<RoutingListDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.routeListGridContainer); //Load default config from Grid Component
        gridConfig.columns = self.getRouteListGridColumns( self.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onContentReady = ( e ) => {
            if (self.domain.workInstructions().routingList && self.domain.workInstructions().routingList.length > 0 && this.isGridFirstLoad()) {
                var keys = e.component.getSelectedRowKeys();
                if ( keys.length == 0 && !self.domain.workInstructions().selectedRoutingIndex) {
                    e.component.selectRowsByIndexes( [0] );
                    self.domain.workInstructions.update(wi => {
                        wi.selectedRoutingIndex = 0;
                        return wi;
                    });
                } else {
                    e.component.selectRowsByIndexes(self.domain.workInstructions().selectedRoutingIndex);
                }
                self.domain.workInstructions.update(wi => {
                    wi.selectedRouting = self.domain.workInstructions().routingList[self.domain.workInstructions().selectedRoutingIndex];
                    return wi;
                });
                self.setHeader();
                self.isGridFirstLoad.set(false);
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            if (self.domain.routeListGridData().length > 0) {
                self.domain.workInstructions.update(wi => {
                    wi.selectedRoutingIndex = self.domain.workInstructions().routingList.indexOf(e.selectedRowsData[0]);
                    wi.selectedRouting = self.domain.workInstructions().routingList[self.domain.workInstructions().selectedRoutingIndex];
                    //wipe out step index in domain due to refreshed operation Step
                    wi.selectedOperationStepIndex = null;
                    wi.selectedOperationStep = null;
                    return wi;
                });
                if (self.domain.workInstructions().selectedRouting && self.domain.workInstructions().selectedRouting.routeCode) {
                    self.getRoutingStepRelation(self.domain.workInstructions().selectedRouting);
                }
                this.setHeader();
                this.domain.workInstructions.update(wi => {
                    wi.disallowApprove = !this.allowApprovalTab();
                    return wi;
                });
                if (this.domain.workInstructions().selectedRouting && this.domain.workInstructions().selectedRouting.routeCode) {
                    this.findPartNumbers(this.domain.workInstructions().selectedRouting.routeCode);
                }
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navigateToSpecificInstructionTab();
                }
            }
        };
        const routeHelper = this.routeListGridHelper();
        if (routeHelper) {
            gridConfig.stateStoring = routeHelper.initGridStateStoring();
            gridConfig.toolbar = routeHelper.getToolBarConfig(gridConfig.columns);
        }
        return gridConfig;
    }

    getWoListGridConfig (self): TipGridConfig<WorkOrderQueryResultMod>  {
        let gridConfig = GridComponent.getGridDefaultConfig(this.woListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.getWoListGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": "virtual"
        },
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            if (self.domain.workInstructions().workOrderList.length > 0) {
                if (self.firstLoad()) {
                    self.firstLoad.set(false);
                    if (!lodash.isEqual(self.domain.gridSettings, {})) {
                        self.domain.gridSettings.selectedRowKeys = [];
                        e.component.state(self.domain.gridSettings);
                    }
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && isObjectNullOrEmpty(self.domain.workInstructions().selectedWo)) {
                        self.domain.workInstructions.update(wi => {
                            wi.selectedWo = self.domain.woListGridData()[0];
                            return wi;
                        });
                    }
                    self.domain.workInstructions.update(wi => {
                        wi.selectedWoIndex = self.domain.woListGridData().indexOf(self.domain.workInstructions().selectedWo);
                        return wi;
                    });
                    if (self.domain.workInstructions().selectedWoIndex >= 0) {
                        self.changeSelectedRow();
                    }
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;

                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter(), newFilter, self.sortOptions(), newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter.set(newFilter);
                    self.sortOptions.set(newSortOptions);
                    self.domain.mapSource.filter(self.filter() ? self.filter() : null);
                    self.domain.mapSource.sort(self.sortOptions() ? self.sortOptions() : null);

                    self.domain.woListGridData.set(self.domain.mapSource.store()._array.slice());

                    if (self.filter() || self.sortOptions()) {
                        self.domain.mapSource.load().done((items) => {
                            self.domain.woListGridData.set(items);
                            self.setRecordAfterSortOrFilterChanged();
                        });
                    } else {
                        self.setRecordAfterSortOrFilterChanged();
                    }
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };

        gridConfig.onSelectionChanged = ( e ) => {
            if (e.selectedRowsData.length > 0) {
                self.domain.workInstructions.update(wi => {
                    wi.selectedWo = e.selectedRowsData[0];
                    return { ...wi };
                });
                // Update the signal for reactivity in parent component
                self.domain.dispatchEvent('UPDATE_WORK_ORDER_SELECTION');
                self.domain.workInstructions.update(wi => {
                    wi.selectedWoIndex = self.domain.woListGridData().indexOf(e.selectedRowsData[0]);
                    //wipe out step index in domain due to refreshed operation Step
                    wi.selectedOperationStepIndex = null;
                    wi.selectedOperationStep = null;
                    return { ...wi };
                });
                self.getWoStepRelation(self.domain.workInstructions().selectedWo);
                self.getWorkOrderSpecificInstructionList(self.domain.workInstructions().selectedWo);
                self.setHeader();
                this.domain.workInstructions.update(wi => {
                    wi.disallowApprove = !this.allowApprovalTab();
                    return { ...wi };
                });
            } else {
                self.clearGridSelection();
            }
        };

        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navigateToSpecificInstructionTab();
                }
            }
        };

        const woHelper = this.woListGridHelper();
        if (woHelper) {
            gridConfig.stateStoring = woHelper.initGridStateStoring(undefined, true);
            gridConfig.toolbar = woHelper.getToolBarConfig(gridConfig.columns);
        }
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.getDataGrid();
        if (this.domain.workInstructions().queryType == 'routing') {
            const routeGrid = this.routeListGridComponent();
            if (routeGrid && dataGrid) {
                dataGrid.selectRows(this.domain.workInstructions().selectedRouting, false).then(() => {
                    setTimeout(()=> {
                        GridHelper.scrollToSelectedListRowAndPage(routeGrid.getGridInstance(), this.domain.workInstructions().selectedRoutingIndex, this.domain.workInstructions().selectedRouting);
                    }, 300);
                });
            }
        } else {
            const woGrid = this.woListGridComponent();
            if (woGrid && dataGrid) {
                dataGrid.selectRows(this.domain.workInstructions().selectedWo, false ).then(() => {
                    setTimeout(()=> {
                        GridHelper.scrollToSelectedListRowAndPage(woGrid.getGridInstance(), this.domain.workInstructions().selectedWoIndex, this.domain.workInstructions().selectedWo);
                    }, 300);
                });
            }
        }
        // dataGrid.refresh();
        // this.scrollToSelectedListRow( dataGrid, this.domain.currentCommodityRecordIndex );
    }

    getDataGrid () {
        let dataGrid;
        if (this.domain.workInstructions().queryType == 'routing') {
            const routeGrid = this.routeListGridComponent();
            dataGrid = routeGrid ? routeGrid.getGridInstance() : null;
        } else {
            const woGrid = this.woListGridComponent();
            dataGrid = woGrid ? woGrid.getGridInstance() : null;
        }
        return dataGrid;
    }

    // clickOk(){
    //     this.getRoutingStepRelation(this.domain.workInstructions.selectedRouting);
    // }

    getRouteListGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'routeCode',
                "caption":   lang.ROUTE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'routeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'routeNumber',
                "caption":   lang.ROUTE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'auditTrailRevision',
                "caption":   lang.AUDIT_TRAIL_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'routeReleased',
                "caption":   lang.ROUTING_RELEASED
            },
            {
                "alignment": 'center',
                "dataField": 'routingRevision',
                "caption":   lang.ROUTING_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'routeType',
                "caption":   lang.ROUTING_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'alternate',
                "caption":   lang.ALTERNATE
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "caption":   lang.HOST_ORG
            },
            {
                "alignment": 'center',
                "dataField": 'routingSequenceId',
                "caption":   lang.ROUTE_SEQ_ID
            },
            {
                "alignment": 'center',
                "dataField": 'origRouteCode',
                "caption":   lang.ORIGINAL_ROUTE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'supersedePrev',
                "caption":   lang.SUPERSEDE_PREVIOUS_REVISIONS
            },
            {
                "alignment": 'center',
                "dataField": 'lineNumber',
                "caption":   lang.LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
    ];
        return columns;
    }

    getWoListGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'orderQty',
                "caption":   lang.ORDER_QTY
            },
            {
                "alignment":          'center',
                "dataField":          'workOrderStatus',
                "caption":            lang.WO_STATUS,
                //This function will be reformed to a util in migration time
                "calculateCellValue": function (data) {
                    switch (data.workOrderStatus) {
                        case "REL":
                            return lang.RELEASED;
                        case "WIP":
                            return lang.STARTED;
                        case "CMP":
                            return lang.COMPLETE;
                        case "CLS":
                            return lang.CANCELLED;
                        default:
                            return "";
                    }
                },
            },
            {
                "alignment": 'center',
                "dataField": 'woPriority',
                "caption":   lang.PRIORITY
            },
            {
                "alignment": 'center',
                "dataField": 'adddate',
                "dataType":  'date',
                "caption":   lang.DATE_ADDED_TO_SYSTEM
            },
            {
                "alignment": 'center',
                "dataField": 'jobdate', // find the date
                "dataType":  'date',
                "caption":   lang.DATE_RELEASED
            },
            {
                "alignment": 'center',
                "dataField": 'schCompleteDate', // find the date
                "dataType":  'date',
                "caption":   lang.DATE_COMPLETE_SCHED,
            },
            {
                "alignment": 'center',
                "dataField": 'snPattern',
                "caption":   lang.SN_PATTERN_FORMAT
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'planner',
                "caption":   lang.PLANNER
            },
            {
                "alignment": 'center',
                "dataField": 'subjobNum',
                "caption":   lang.SUB_JOB_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'customerId',
                "caption":   lang.CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'woOffset',
                "caption":   lang.WORKORDER_OFFSET
            },
            {
                "alignment": 'center',
                "dataField": 'workOrderType',
                "caption":   lang.WORK_ORDER_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'configEffDate',
                "caption":   lang.CONF_EFFECTIVE_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'bomConfigId',
                "caption":   lang.BOM_CONF_ID
            },
            {
                "alignment": 'center',
                "dataField": 'productGroup',
                "caption":   lang.PRODUCT_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'productSubgroup',
                "caption":   lang.PRODUCT_SUB_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'fracasIdentifier',
                "caption":   lang.FRACAS_IDENTIFIER
            },
            {
                "alignment": 'center',
                "dataField": 'workSupervisor',
                "caption":   lang.WORK_SUPERVISOR
            },
            {
                "alignment": 'center',
                "dataField": 'templateRouteCodeUsed',
                "caption":   lang.TEMPLATE_ROUTE_CODE_USED
            },
            {
                "alignment": 'center',
                "dataField": 'templateRouteRevUsed',
                "caption":   lang.ROUTE_TEMPLATE_REV
            },
            {
                "alignment": 'center',
                "dataField": 'routeType',
                "caption":   lang.ROUTING_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'routeReleased',
                "caption":   lang.ROUTING_RELEASED
            },
            {
                "alignment": 'center',
                "dataField": 'templateRouteNumberUsed',
                "caption":   lang.ROUTE_TEMPLATE_NUM
            },
            {
                "alignment": 'center',
                "dataField": 'workOrderTemplateUsed',  // TFS-2506375: Renamed from woRoutingTemplate
                "caption":   lang.WORK_ORDER_TEMPLATE_USED
            },
            // TFS-2506375: Removed WO_TEMPLATE_REV column from grid per requirements. Field still exists in backend data but should not be displayed to users.
            // {
            //     "alignment": 'center',
            //     "dataField": 'woRoutingTemplateRev',
            //     "caption":   lang.WO_TEMPLATE_REV
            // },
            {
                "alignment": 'center',
                "dataField": 'auditTrailRevision', // FInd value
                "caption":   lang.ROUTING_HEADER_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'dateModifiedRouting', //Find Value
                "dataType":  'date',
                "caption":   lang.ROUTE_REV_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'whoModifiedRouting', //Find Value
                "caption":   lang.ROUTE_REV_BY
            },
            {
                "alignment": 'center',
                "dataField": 'routingRevision',
                "caption":   lang.ROUTING_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'acctClassCode',
                "caption":   lang.ACCT_CLASS_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'repairNumber',
                "caption":   lang.REPAIR_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "caption":   lang.ORGANIZATION
            },
            {
                "alignment": 'center',
                "dataField": 'routingFromHost',
                "caption":   lang.FROM_HOST
            },
            {
                "alignment": 'center',
                "dataField": 'warehouse',
                "caption":   lang.WAREHOUSE
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'changeEventParentWorkOrder',
                "caption":   lang.PARENT_WORK_ORDER
            }
        ];
        return columns;
    }

    findPartNumbers (routeCode) {
        let deferred = $.Deferred();
        let params = {
            "routeCode":    routeCode ? ( routeCode ).toUpperCase() : routeCode,
            "businessUnit": this.userData.businessUnit
        };
        this.angularDataService.getPartNumberList( params ).subscribe( data =>{
            if ( data.message ) {
                this.warningMessage.set(data.message);
                showModal( '#generalWorkInstructionListWarningModal' );
                deferred.reject();
            } else {
                if (data.gItemMasterList && data.gItemMasterList.length > 1) {
                    this.openPartNumberFindForm( routeCode, data.gItemMasterList);
                } else if (data.gItemMasterList && data.gItemMasterList.length == 1) {
                    this.domain.workInstructions.update(wi => {
                        wi.selectedRouting.partNumber = data.gItemMasterList[0].partNumber;
                        wi.selectedRouting.partRevision = data.gItemMasterList[0].partRevision;
                        wi.header.partRevision = lodash.cloneDeep(wi.selectedRouting.partRevision);
                        wi.header.partNumber = lodash.cloneDeep(wi.selectedRouting.partNumber);
                        return wi;
                    });
                } else {
                    // if(this.domain.workInstructions.selectedRouting.partNumber == null || this.domain.workInstructions.selectedRouting.partNumber == "N/A"){
                    this.warningMessage.set(this.lang().NO_PART_NUMBER_ON_RECORD_FOR_SPEC_INST);
                    showModal('#generalWorkInstructionListWarningModal');
                    // }
                }
                deferred.resolve();
            }
        } );
        return deferred.promise;
    }
}
