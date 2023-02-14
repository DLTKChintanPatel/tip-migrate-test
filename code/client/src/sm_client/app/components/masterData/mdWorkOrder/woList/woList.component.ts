import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import DataSource from "devextreme/data/data_source";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../../baseComponent.controller";
import { GridComponent, gridDoubleClick } from "../../../tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "../../../tipBasicComponents/grid/grid.types";
import { MdWorkOrderDomain, WorkOrderQueryResultMod } from "../mdWorkOrder.domain";
import { WOListService } from "./woList.service";
import $log from 'hlog';
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { isNullOrEmpty, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { GRID_CONTAINERS_GENERIC_NAMES } from "../../../common/enums-angular";
import { GridHelper } from "../../../tipBasicComponents/grid/gridHelper.util";
import { SfePriority } from "src/sm_client/app/common/dataservice/domain/sfePriority.model";
import lodash from "lodash";
import { MassUpdateOrSaveSfePriorityRequsetDTO } from "src/sm_client/app/common/dataservice/dto/massUpdateOrSaveSfePriorityRequsetDTO.model";
import dxDataGrid from "devextreme/ui/data_grid";



@Component({
    selector: 'work-order-list',
    templateUrl: './woList.html'
})
export class WOListComponent extends BaseComponentController implements OnInit, AfterViewInit, OnDestroy {
   
    woListGridContainer: string;
    woListGridGenericName: string;
    woListgridCanEdit: boolean;
    woListGridHelper: GridHelper;
    woListGridConfig: TipGridConfig<WorkOrderQueryResultMod>;
    gridCanEdit: boolean;
    woListGridData: WorkOrderQueryResultMod[];
    mapSource: DataSource;
    sfeWoPriority: string;
    prioritySequence: number;
    clearExisting: boolean;
    priorityAndPrioritySeqMap: Map<string,string>;
    woRowData: WorkOrderQueryResultMod;
    firstLoad: boolean;
    filterOrSortingApplied: boolean;

    @ViewChild(GridComponent) woListGridComponent: GridComponent;
   
    constructor(private woListService: WOListService,public domain: MdWorkOrderDomain, tipSharedService: TipSharedService) {
        super('workOrderList', tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
    }
    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
        this.subscribeToEventQueueService(this.domain,"WO_RECORD_CHANGED", () => {
            this.changeSelectedRow();
        })

        this.subscribeToEventQueueService(this.domain,"WORK_ORDER_CHANGED", () => {
            this.updateGridRow();
        })
    }
    ngAfterViewInit(): void {

       this.woListGridHelper = new GridHelper(this.tipSharedService.dataService, this.woListGridContainer, this.woListGridGenericName,
                                this.woListGridComponent.getGridInstance());
       if ( this.vari ) { 
        this.woListGridConfig = this.listGetGridConfig(  );
        } else {   
            this.tipSharedService.rootScope.$on('LANGUAGE_READY', () => {
                this.vari = this.dataService.returnLanguage();
                this.woListGridConfig = this.listGetGridConfig( );
            })
        }
       
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor(): void {
        this.firstLoad = true;
        this.filterOrSortingApplied = false;
        this.userData = this.dataService.getUser().getUserData();
        this.woListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.WO_LIST_GRID_CONTAINER;
        this.woListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.WO_LIST_GRID_GENERIC_NAME;
        this.woListgridCanEdit = this.gridCanEdit;


        if (this.domain.getCurrentGridResults()) {
            this.woListGridData = this.domain.getCurrentGridResults();
            this.mapSource = new DataSource( {
                "store":    this.woListGridData,
                "paginate": false
            } );
        } else {
            this.woListGridData = [];
        }
      
    }

    updateGridRow(): void {
        let dataGrid = this.woListGridComponent.getGridInstance();
        dataGrid.selectRows([this.domain.selectedListRow], false );
    }

    listGetGridConfig ( ): TipGridConfig<WorkOrderQueryResultMod> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.woListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.woListService.getListGridColumns( this.vari[0], this.domain.isBUOracleERPIntegrated );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual',
        };
        gridConfig.paging = {
            "enabled": false,
            "pageSize": 10
        };

        if (this.domain.fromSfeWoPriorty) {
            gridConfig.selection = {
                "mode": "multiple"
            };
        }

        gridConfig.height = 500;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e);
                let dataGrid = this.woListGridComponent.getGridInstance();
                // if ( this.domain.getCurrentGridResults().length > 0 && this.firstLoad ) {
                //     this.firstLoad  = false;
                //     var lastSelectedRow = this.domain.getSelectedListRow();
                //     var keys = dataGrid.getSelectedRowKeys();
                //     if ( keys.length == 0 || lodash.isEqual(lastSelectedRow, {})) {
                //         e.component.selectRowsByIndexes( [0] );
                //         if ( e.component.getSelectedRowsData()[0] ) {
                //             this.domain.setSelectedListRow( e.component.getSelectedRowsData( )[0] );
                //             this.woRowData = e.component.getSelectedRowsData()[0];
                //         }
                //     } else if ( lastSelectedRow ) {
                //         this.changeSelectedRow();
                //     }
                // }

                if(this.firstLoad) {
                    this.firstLoad = false;
                    if(lodash.size(this.domain.getCurrentGridResults()) > 0) {
                        let lastSelectedRow = this.domain.getSelectedListRow();
                        let keys = dataGrid.getSelectedRowKeys();
                        if(lodash.size(keys) === 0  && lodash.isEqual(lastSelectedRow, {})) {
                            e.component.selectRowsByIndexes([0])
                            this.domain.setSelectedListRow(this.domain.getCurrentGridResults()[0]);
                            this.domain.currentWoRecordIndex = 0;
                        } 
                        else if (!lodash.isEqual(lastSelectedRow, {})) {
                            this.changeSelectedRow();
                        }
                    }
                }

               
                let filter = dataGrid.getCombinedFilter();
                $log.info( 'filter', filter );
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                this.mapSource.filter( filter ? filter : null );
                this.mapSource.sort( sortOptions ? sortOptions : null );

                let gridData = this.mapSource.store() ? (this.mapSource.store() as any)._array : [];
                this.domain.setCurrentGridResults(gridData);
                
                if ( filter || sortOptions ) {
                    this.mapSource.load()
                        .then( ( items ) => {
                            $log.info( 'My filtered datasource', items );
                            if(lodash.size(items) > 0 ) {
                            this.domain.setCurrentGridResults( items );
                                    this.domain.currentWoRecordIndex = this.domain.getCurrentGridResults().findIndex((data) => data.gworkOrdersPk === this.domain.getSelectedListRow().gworkOrdersPk);
                                    if (this.domain.currentWoRecordIndex < 0) {
                                        this.domain.currentWoRecordIndex = 0;
                                    }
                                    let record = this.domain.getCurrentGridResults()[this.domain.currentWoRecordIndex];
                                    this.domain.setSelectedListRow(record ? record : {});
                                    this.changeSelectedRow();
                            } else {
                                this.domain.currentWoRecordIndex = -1;
                                this.domain.setSelectedListRow({});
                            }
                        
                        } );
                }
        };


        gridConfig.onSelectionChanged = ( e ) => {
        };

        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.tipSharedService.uiRouter.stateService.go('app.masterdata.mdworkorder.workorder');
                } else {
                    this.domain.currentWoRecordIndex = this.domain.currentGridResults.findIndex((row) => row.gworkOrdersPk == e.data.gworkOrdersPk);
                    this.domain.setSelectedListRow(e.data);
                }
            }
        };
   
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };

        gridConfig.stateStoring = this.woListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.woListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    changeSelectedRow (): void {
        let dataGrid = this.woListGridComponent.getGridInstance();
        dataGrid.selectRows( [this.domain.getSelectedListRow()], false ).then(() => {
            GridHelper.scrollToSelectedListRowAndPage(this.woListGridComponent.getGridInstance(), this.domain.currentWoRecordIndex, this.domain.getSelectedListRow());
        });

    }

    isMassUpdateDisabled(): boolean {
        let dataGrid = this.woListGridComponent?.getGridInstance();
        let selectedWorkOrderList;
        if (dataGrid) {
            selectedWorkOrderList = dataGrid.getSelectedRowsData();
        }
        return (this.domain.isReadOnlyFromSfeWoPriority || objectIsEmpty(selectedWorkOrderList));
    }

    openMassUpdateModal(): void {
        this.sfeWoPriority = null;
        this.prioritySequence = null;
        this.clearExisting = false;
        this.getPriorityAndPrioritySeqMap();
        showModal("#woPriorityMassUpdateModal");
    }

    massUpdateClickOk(): void {
        let dataGrid = this.woListGridComponent.getGridInstance();
        let selectedWorkOrderList = dataGrid.getSelectedRowsData();
        if (this.clearExisting == false && isNullOrEmpty(this.sfeWoPriority)) {
            let warnMessage = this.vari[0].PLEASE_MAKE_A_SELECTION_BEFORE_CONTINUING;
            this.tipSharedService.messageDialogBoxService.show(warnMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus('#sfeWoPriorityId');
            });
            return;
        }

        let workOrderList = selectedWorkOrderList.map(item => {
            return item.workOrder;
        });
        let params: MassUpdateOrSaveSfePriorityRequsetDTO = {
            "workOrderList": workOrderList,
            "priority":      this.sfeWoPriority,
            "isDelete":      this.clearExisting == null ? false : this.clearExisting,
            "businessUnit":  this.userData.businessUnit
        };
        this.woListService.massUpdateWorkOrderSfePriority(params).subscribe(data=> {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (this.clearExisting) {
                    this.updateViewForClearExisting(workOrderList);
                } else {
                    this.updateViewForNonClearExisting(data.sfePriorityList);
                }
            }
            hideModal("#woPriorityMassUpdateModal");
        });
    }

    updateViewForClearExisting(workOrderList: string[]): void {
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
        this.woListGridComponent.getGridInstance().refresh();
    }

    updateViewForNonClearExisting(sfePriorityList: SfePriority[]): void {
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

        this.woListGridComponent.getGridInstance().refresh();
    }

    clearExistingValues(): void {
        if (this.clearExisting) {
            this.sfeWoPriority = null;
            this.prioritySequence = null;
        }
    }

    getPriorityAndPrioritySeqMap(): void {
        this.priorityAndPrioritySeqMap = new Map();
        this.domain.sfeWoPriorities.forEach(item => {
            this.priorityAndPrioritySeqMap[item.priority] = item.prioritySequence;
        });
    }

    updatePrioritySeq(): void {
        this.prioritySequence = this.priorityAndPrioritySeqMap[this.sfeWoPriority];
    }

  
}