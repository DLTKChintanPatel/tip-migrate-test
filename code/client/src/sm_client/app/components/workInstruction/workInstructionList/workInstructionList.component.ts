// LINT_TAG C1D05A045AAD425550D3F5CCEF2CC8A3188A3976EAA18B0866588DED684E33B1
'use strict';
import { WorkInstructionCommonController } from '../workInstructionCommon.controller';
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import DataSource from "devextreme/data/data_source";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GridComponent, gridDoubleClick } from "../../tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import { WorkInstructionDomain, WorkOrderQueryResultMod } from "../workInstruction.domain";
import { SfeWorkInstructionListService } from "./workInstructionList.service";
import $log from 'hlog';
import { RoutingListDTO } from "../../../common/dataservice/dto/routingListDTO.model";
import { WorkOrderQueryResult } from "../../../common/dataservice/dto/workOrderQueryResult.model"
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";
import angular from 'angular';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../common/enums-angular';
import { isObjectNullOrEmpty, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";


@Component({
    selector: 'work-instruction-list',
    templateUrl: './workInstructionList.html'
})
export class WorkInstructionListComponent extends WorkInstructionCommonController implements OnInit, AfterViewInit, OnDestroy  {

    firstLoad?: boolean;
    woListGridContainer: string;
    woListGridGenericName: string;
    woListGridHelper: GridHelper;
    woListGridConfig: TipGridConfig<WorkOrderQueryResultMod>;
    routeListGridContainer: string;
    routeListGridGenericName: string;
    routeListGridHelper: GridHelper;
    routeListGridConfig: TipGridConfig<RoutingListDTO>
    woListGridData: WorkOrderQueryResult[];
    routeListGridData: RoutingListDTO[];
    isGridFirstLoad: boolean;
    sortOptions: any;
    filter: any;
    
    @ViewChild("woListGrid") woListGridComponent: GridComponent;
    @ViewChild("routeListGrid") routeListGridComponent: GridComponent;
    
    constructor ( private workinstructionService: SfeWorkInstructionListService, public domain: WorkInstructionDomain, tipSharedService: TipSharedService ) {
        super( 'workInstructionList', domain, tipSharedService );
    }
    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
        this.subscribeToEventQueueService(this.domain,"WORK_INSTRUCTIONS_CLEARED", () => {
            this.woListGridData = [];
            this.routeListGridData = [];
        });
        this.subscribeToEventQueueService(this.domain,"UPDATE_WORK_ORDER_SELECTION", () => {
            this.changeSelectedRow();
        });
    }

    ngAfterViewInit(): void {

        this.woListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.woListGridContainer, this.woListGridGenericName,
                                 this.woListGridComponent.getGridInstance());
        
        this.routeListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.routeListGridContainer, this.routeListGridGenericName,
                                this.routeListGridComponent.getGridInstance());
        if ( this.vari ) { 
            this.woListGridConfig = this.getWoListGridConfig(this);
            this.routeListGridConfig = this.getRouteListGridConfig(this);
         } else {   
            this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', () => {
                 this.vari = this.angularDataService.returnLanguage();
                 this.woListGridConfig = this.getWoListGridConfig(this);
                 this.routeListGridConfig = this.getRouteListGridConfig(this);
             })
         }       

        if(!this.woListGridData || (this.woListGridData && this.woListGridData.length == 0) || objectIsEmpty(this.domain.workInstructions.selectedWo)) {
            this.domain.planningApprovalType = '';
        }    
     }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor(): void {

        if ( !this.vari ) {
            this.initLanguage( );
        }
        //this.clickTimer = null;
        this.routeListGridData = [];
        this.routeListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_WORK_INST_ROUTE_GRID_CONTAINER;
        this.routeListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_WORK_INST_ROUTE_GRID_GENERIC_NAME;
        if (this.domain.workInstructions.routingList) {
            this.routeListGridData = this.domain.workInstructions.routingList;
        }

        this.woListGridData = [];
        this.woListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_WORK_INST_WO_GRID_CONTAINER;
        this.woListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_WORK_INST_WO_GRID_GENERIC_NAME;
        if ( this.domain.workInstructions.workOrderList) {
            this.woListGridData = this.domain.workInstructions.workOrderList;
        }

        // $scope.$on( 'tip:logout', () => {
        //     $log.info( " tip:logout" );
        //     self.removeOrAddListeners( false );
        //     var doLogout = self.cleanup( "tip:logout" );
        //     if ( angular.isUndefined( doLogout ) ) {
        //         doLogout = true;
        //     }
        //     if ( doLogout ) {
        //         self.logout( true );
        //     } else {
        //         self.springlogout();
        //     }
        // } );

        this.isGridFirstLoad = true;
        this.activate();
    }

    activate() {
        this.firstLoad = true;
        if (!this.domain.workInstructions.workOrderList) {
            this.domain.workInstructions.workOrderList = [];
        }
        this.createMapSource();
    }

    createMapSource() {
        this.domain.mapSource = new DataSource( {
            "store":    this.domain.workInstructions.workOrderList.slice(),
            "paginate": false
        });
        this.woListGridData = this.domain.mapSource.store() ? (this.domain.mapSource.store() as any)._array : [];
        this.sortOptions = null;
        this.filter = null;
    }

    clearGridSelection() {
        this.domain.workInstructions.selectedWoIndex = -1;
        this.domain.workInstructions.selectedWo = {};
        let dataGrid = this.woListGridComponent.getGridInstance();
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.workInstructions.selectedWoIndex = this.woListGridData.indexOf(this.domain.workInstructions.selectedWo);
        if (this.domain.workInstructions.selectedWoIndex == -1) {
            if (this.woListGridData.length > 0) {
                this.domain.workInstructions.selectedWoIndex = 0;
                this.domain.workInstructions.selectedWo = this.woListGridData[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
    }

    getRouteListGridConfig (self): TipGridConfig<RoutingListDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.routeListGridContainer); //Load default config from Grid Component
        gridConfig.columns = self.getRouteListGridColumns( self.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            if (self.domain.workInstructions.routingList && self.domain.workInstructions.routingList.length > 0 && this.isGridFirstLoad) {
                var keys = e.component.getSelectedRowKeys();
                if ( keys.length == 0 && !self.domain.workInstructions.selectedRoutingIndex) {
                    e.component.selectRowsByIndexes( [0] );
                    self.domain.workInstructions.selectedRoutingIndex = 0;
                } else {
                    e.component.selectRowsByIndexes(self.domain.workInstructions.selectedRoutingIndex);
                }
                self.domain.workInstructions.selectedRouting = self.domain.workInstructions.routingList[self.domain.workInstructions.selectedRoutingIndex];
                self.setHeader();
                self.isGridFirstLoad = false;
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // var currentIndex = self.domain.workInstructions.routingList.indexOf(e.selectedRowsData[0]);
            if (self.routeListGridData.length > 0) {
                self.domain.workInstructions.selectedRoutingIndex = self.domain.workInstructions.routingList.indexOf(e.selectedRowsData[0]);
                self.domain.workInstructions.selectedRouting = self.domain.workInstructions.routingList[self.domain.workInstructions.selectedRoutingIndex];

                //wipe out step index in domain due to refreshed operation Step
                self.domain.workInstructions.selectedOperationStepIndex = null;
                self.domain.workInstructions.selectedOperationStep = null;

                // if(this.domain.workInstructions.selectedRouting){
                //     if(this.domain.workInstructions.selectedRouting.partNumber == null || this.domain.workInstructions.selectedRouting.partNumber == "N/A"){
                //         this.warningMessage = this.vari[0].NO_PART_NUMBER_ON_RECORD_FOR_SPEC_INST;
                //         angular.element('#generalWorkInstructionListWarningModal').modal('show');
                //     }
                //     // else{
                //     //     this.clickOk();
                //     // }
                // }
                self.getRoutingStepRelation(self.domain.workInstructions.selectedRouting);
                // else{
                //     this.clickOk();
                // }
                this.setHeader();
                this.domain.workInstructions.disallowApprove = !this.allowApprovalTab();
                if (this.domain.workInstructions.selectedRouting && this.domain.workInstructions.selectedRouting.routeCode) {
                    this.findPartNumbers(this.domain.workInstructions.selectedRouting.routeCode);
                }
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            // self.domain.workInstructions.selectedRouting = e.data;
            // self.getRoutingStepRelation(self.domain.workInstructions.selectedRouting);
        };
        gridConfig.stateStoring = this.routeListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.routeListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getWoListGridConfig (self): TipGridConfig<WorkOrderQueryResultMod>  {
        let gridConfig = GridComponent.getGridDefaultConfig(this.woListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.getWoListGridColumns( this.vari[0] );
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
            $log.info( 'onContentReady', e );
            if (self.domain.workInstructions.workOrderList.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (!angular.equals(self.domain.gridSettings, {})) {
                        self.domain.gridSettings.selectedRowKeys = [];
                        e.component.state(self.domain.gridSettings);
                    }
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && isObjectNullOrEmpty(self.domain.workInstructions.selectedWo)) {
                        self.domain.workInstructions.selectedWo = self.woListGridData[0];
                    }
                    self.domain.workInstructions.selectedWoIndex = self.woListGridData.indexOf(self.domain.workInstructions.selectedWo);
                    if (self.domain.workInstructions.selectedWoIndex >= 0) {
                        self.changeSelectedRow();
                    }
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;

                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.domain.mapSource.filter(self.filter ? self.filter : null);
                    self.domain.mapSource.sort(self.sortOptions ? self.sortOptions : null);

                    self.woListGridData = self.domain.mapSource.store()._array.slice();

                    if (self.filter || self.sortOptions) {
                        self.domain.mapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.woListGridData = items;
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
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.domain.workInstructions.selectedWo = e.selectedRowsData[0];
                self.domain.workInstructions.selectedWoIndex = self.woListGridData.indexOf(e.selectedRowsData[0]);
                //wipe out step index in domain due to refreshed operation Step
                self.domain.workInstructions.selectedOperationStepIndex = null;
                self.domain.workInstructions.selectedOperationStep = null;
                self.getWoStepRelation(self.domain.workInstructions.selectedWo);
                self.getWorkOrderSpecificInstructionList(self.domain.workInstructions.selectedWo);
                self.setHeader();
                this.domain.workInstructions.disallowApprove = !this.allowApprovalTab();
            } else {
                self.clearGridSelection();
            }
        };

        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navigateToSpecificInstructionTab();
                } else {
                    self.domain.workInstructions.selectedWo = e.data;
                    self.domain.workInstructions.selectedWoIndex = self.woListGridData.indexOf(e.data);
                }
            }
        };

        gridConfig.stateStoring = this.woListGridHelper.initGridStateStoring(undefined, true);
        gridConfig.toolbar = this.woListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = this.getDataGrid();
        if (this.domain.workInstructions.queryType == 'routing') {
            dataGrid.selectRows(this.domain.workInstructions.selectedRouting, false).then(() => {
                setTimeout(()=> {
                    GridHelper.scrollToSelectedListRowAndPage(this.routeListGridComponent.getGridInstance(), this.domain.workInstructions.selectedRoutingIndex, this.domain.workInstructions.selectedRouting);
                }, 300);
            });
        } else {
            dataGrid.selectRows(this.domain.workInstructions.selectedWo, false ).then(() => {
                setTimeout(()=> {
                    GridHelper.scrollToSelectedListRowAndPage(this.woListGridComponent.getGridInstance(), this.domain.workInstructions.selectedWoIndex, this.domain.workInstructions.selectedWo);
                }, 300);
            });
        }
        this.setHeader();
        // dataGrid.refresh();
        // this.scrollToSelectedListRow( dataGrid, this.domain.currentCommodityRecordIndex );
    }

    getDataGrid () {
        let dataGrid;
        if (this.domain.workInstructions.queryType == 'routing') {
            dataGrid = this.routeListGridComponent.getGridInstance();
        } else {
            dataGrid = this.woListGridComponent.getGridInstance();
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
                "dataField": 'routeRev',
                "caption":   lang.ROUTING_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'routeReleased',
                "caption":   lang.ROUTING_RELEASED
            },
            {
                "alignment": 'center',
                "dataField": 'mrpRouteRev',
                "caption":   lang.MRP_REVISION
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
                "dataField": 'ncnumber',
                "caption":   lang.NC_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'ncsn',
                "caption":   lang.NCSN
            },
            {
                "alignment": 'center',
                "dataField": 'ncLetter',
                "caption":   lang.NC_LETTER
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
            },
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
                "caption":   lang.ROUTING_TEMPLATE_USED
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
                "dataField": 'woRoutingTemplate',
                "caption":   lang.WORK_ORDER_TEMPLATE_USED
            },
            {
                "alignment": 'center',
                "dataField": 'woRoutingTemplateRev',
                "caption":   lang.WO_TEMPLATE_REV
            },
            {
                "alignment": 'center',
                "dataField": 'routeRev', // FInd value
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
                "dataField": 'mrpRouteRev',
                "caption":   lang.MRP_REVISION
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

    //navigation
    prevRecord() {
        if (this.domain.workInstructions.queryType == 'workOrder') {
            if (this.woListGridData && this.woListGridData.length > 1 && this.domain.workInstructions.selectedWoIndex > 0) {
                this.domain.workInstructions.selectedWoIndex--;
                this.domain.workInstructions.selectedWo = this.woListGridData[this.domain.workInstructions.selectedWoIndex];
                this.changeSelectedRow();
            }
        } else if (this.domain.workInstructions.queryType == 'routing') {
            if (this.routeListGridData && this.routeListGridData.length > 1 && this.domain.workInstructions.selectedRoutingIndex > 0) {
                this.domain.workInstructions.selectedRoutingIndex--;
                this.domain.workInstructions.selectedRouting = this.routeListGridData[this.domain.workInstructions.selectedRoutingIndex];
                this.changeSelectedRow();
            }
        }
    }

    nextRecord() {
        if (this.domain.workInstructions.queryType == 'workOrder') {
            if (this.woListGridData && this.woListGridData.length > 1 && this.domain.workInstructions.selectedWoIndex < this.woListGridData.length - 1) {
                this.domain.workInstructions.selectedWoIndex++;
                this.domain.workInstructions.selectedWo = this.woListGridData[this.domain.workInstructions.selectedWoIndex];
                this.changeSelectedRow();
            }
        } else if (this.domain.workInstructions.queryType == 'routing') {
            if (this.routeListGridData && this.routeListGridData.length > 1 && this.domain.workInstructions.selectedRoutingIndex < this.routeListGridData.length - 1) {
                this.domain.workInstructions.selectedRoutingIndex++;
                this.domain.workInstructions.selectedRouting = this.routeListGridData[this.domain.workInstructions.selectedRoutingIndex];
                this.changeSelectedRow();
            }
        }
    }

    firstRecord() {
        if (this.domain.workInstructions.queryType == 'workOrder') {
            if (this.woListGridData && this.woListGridData.length > 1) {
                this.domain.workInstructions.selectedWoIndex = 0;
                this.domain.workInstructions.selectedWo = this.woListGridData[this.domain.workInstructions.selectedWoIndex];
                this.changeSelectedRow();
            }
        } else if (this.domain.workInstructions.queryType == 'routing') {
            if (this.routeListGridData && this.routeListGridData.length > 1) {
                this.domain.workInstructions.selectedRoutingIndex = 0;
                this.domain.workInstructions.selectedRouting = this.routeListGridData[this.domain.workInstructions.selectedRoutingIndex];
                this.changeSelectedRow();
            }
        }
    }

    lastRecord() {
        if (this.domain.workInstructions.queryType == 'workOrder') {
            if (this.woListGridData && this.woListGridData.length > 1) {
                this.domain.workInstructions.selectedWoIndex = this.woListGridData.length - 1;
                this.domain.workInstructions.selectedWo = this.woListGridData[this.domain.workInstructions.selectedWoIndex];
                this.changeSelectedRow();
            }
        } else if (this.domain.workInstructions.queryType == 'routing') {
            if (this.routeListGridData && this.routeListGridData.length > 1) {
                this.domain.workInstructions.selectedRoutingIndex = this.routeListGridData.length - 1;
                this.domain.workInstructions.selectedRouting = this.routeListGridData[this.domain.workInstructions.selectedRoutingIndex];
                this.changeSelectedRow();
            }
        }
    }

    allowFirst() {
        let result;
        if (this.domain.workInstructions.queryType == 'workOrder') {
            result = (this.domain.workInstructions.selectedWoIndex > 0 ? true : false);
        } else if (this.domain.workInstructions.queryType == 'routing') {
            result = (this.domain.workInstructions.selectedRoutingIndex > 0 ? true : false);
        }
        return result;
    }

    allowPrev() {
        let result;
        if (this.domain.workInstructions.queryType == 'workOrder') {
            result = (this.domain.workInstructions.selectedWoIndex > 0 ? true : false);
        } else if (this.domain.workInstructions.queryType == 'routing') {
            result = (this.domain.workInstructions.selectedRoutingIndex > 0 ? true : false);
        }
        return result;
    }

    allowNext() {
        let result = false;
        if (this.domain.workInstructions.queryType == 'workOrder') {
            if ( this.woListGridData ) {
                result =  (this.domain.workInstructions.selectedWoIndex < (this.woListGridData.length - 1) ? true : false);
            }
        } else if (this.domain.workInstructions.queryType == 'routing') {
            if ( this.domain.workInstructions.routingList ) {
                result =  (this.domain.workInstructions.selectedRoutingIndex < (this.domain.workInstructions.routingList.length - 1) ? true : false);
            }
        }
        return result;
    }

    allowLast() {
        let result = false;
        if (this.domain.workInstructions.queryType == 'workOrder') {
            if ( this.woListGridData ) {
                result =  (this.domain.workInstructions.selectedWoIndex < (this.woListGridData.length - 1) ? true : false);
            }
        } else if (this.domain.workInstructions.queryType == 'routing') {
            if ( this.domain.workInstructions.routingList ) {
                result =  (this.domain.workInstructions.selectedRoutingIndex < (this.domain.workInstructions.routingList.length - 1) ? true : false);
            }
        }
        return result;
    }

    findPartNumbers (routeCode) {
        let deferred = $.Deferred();
        let params = {
            "routeCode":    routeCode ? ( routeCode ).toUpperCase() : routeCode,
            "businessUnit": this.userData.businessUnit
        };
        this.angularDataService.getPartNumberList( params ).subscribe( data =>{
            if ( data.message ) {
                this.warningMessage = data.message;
                showModal( '#generalWorkInstructionListWarningModal' );
                deferred.reject();
            } else {
                if (data.gItemMasterList && data.gItemMasterList.length > 1) {
                    this.openPartNumberFindForm( routeCode, data.gItemMasterList);
                } else if (data.gItemMasterList && data.gItemMasterList.length == 1) {
                    this.domain.workInstructions.selectedRouting.partNumber = data.gItemMasterList[0].partNumber;
                    this.domain.workInstructions.selectedRouting.partRevision = data.gItemMasterList[0].partRevision;
                    this.domain.workInstructions.header.partRevision = angular.copy(this.domain.workInstructions.selectedRouting.partRevision);
                    this.domain.workInstructions.header.partNumber = angular.copy(this.domain.workInstructions.selectedRouting.partNumber);
                } else {
                    // if(this.domain.workInstructions.selectedRouting.partNumber == null || this.domain.workInstructions.selectedRouting.partNumber == "N/A"){
                    this.warningMessage = this.vari[0].NO_PART_NUMBER_ON_RECORD_FOR_SPEC_INST;
                    showModal('#generalWorkInstructionListWarningModal');
                    // }
                }
                deferred.resolve();
            }
        } );
        return deferred.promise;
    }
}
