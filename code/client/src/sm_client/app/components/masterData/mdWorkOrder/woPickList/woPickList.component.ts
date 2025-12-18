import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild, ChangeDetectionStrategy, signal, viewChild, ChangeDetectorRef, effect } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GWorkOrdersPickList } from "src/sm_client/app/common/dataservice/domain/gWorkOrdersPickList.model";
import { WoPickListRequestDTO } from "src/sm_client/app/common/dataservice/dto/woPickListRequestDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { MdWorkOrderDomain } from "../mdWorkOrder.domain";
import { MdWorkOrderCommonController } from "../mdWorkOrderCommon.controller";
import { WOPickListService } from "./woPickList.service";
import { isObjectNullOrEmpty } from "src/sm_client/app/utils/objectUtils";

@Component({
    selector: 'work-order-pick-list',
    templateUrl: './woPickList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class WOPickListComponent extends MdWorkOrderCommonController implements OnInit, AfterViewInit, OnDestroy {

    // Signal properties (template-reactive properties)
    woPickListGridConfigSignal = signal<TipGridConfig<GWorkOrdersPickList>>(null);
    woPickListGridDataSignal = signal<GWorkOrdersPickList[]>([]);
    woPickListGridHelperSignal = signal<GridHelper>(null);

    // Backward-compatible getters and setters
    get woPickListGridConfig(): TipGridConfig<GWorkOrdersPickList> { return this.woPickListGridConfigSignal(); }
    set woPickListGridConfig(value: TipGridConfig<GWorkOrdersPickList>) { this.woPickListGridConfigSignal.set(value); this.cdr.markForCheck(); }

    get woPickListGridData(): GWorkOrdersPickList[] { return this.woPickListGridDataSignal(); }
    set woPickListGridData(value: GWorkOrdersPickList[]) { this.woPickListGridDataSignal.set(value); this.cdr.markForCheck(); }

    get woPickListGridHelper(): GridHelper { return this.woPickListGridHelperSignal(); }
    set woPickListGridHelper(value: GridHelper) { this.woPickListGridHelperSignal.set(value); this.cdr.markForCheck(); }

    // Non-signal properties
    woPickListGridContainer: string;
    woPickListGridCanEdit: boolean;
    gridCanEdit: boolean;
    woPickListGridGenericName: string;

    // Signal-based ViewChild
    woPickListGridComponent = viewChild<GridComponent>(GridComponent);

    constructor(
        private readonly woPickListService: WOPickListService,
        public readonly domain: MdWorkOrderDomain,
        readonly tipSharedService: TipSharedService,
        protected readonly router: Router,
        private readonly cdr: ChangeDetectorRef
    ) {
        super('workOrderList',  domain, tipSharedService, router);
    }

    ngOnInit(): void {
       super.onInit();
       this.onConstructor();

       this.subscribeToEventQueueService(this.domain,"WO_RECORD_CHANGED", () => {
           this.loadPickList()
        })

        this.subscribeToEventQueueService(this.domain,"WORK_ORDER_CHANGED", () => {
            this.loadPickList();
        })
    }

    ngAfterViewInit(): void {

        this.woPickListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.woPickListGridContainer, this.woPickListGridGenericName,
            this.woPickListGridComponent().getGridInstance());
         this.woPickListGridConfig = this.listGetGridConfig();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor() {

        this.woPickListGridContainer = 'woPickListGridContainer';
        this.woPickListGridCanEdit = this.gridCanEdit;
        
        if (isObjectNullOrEmpty(this.lang())) {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain,  'LANGUAGE_READY', () => {
                this.woPickListGridConfig = this.listGetGridConfig();
            } );
        } else {
            this.woPickListGridConfig = this.listGetGridConfig( );
        }

        this.loadPickList();
        
    }

    loadPickList(): void{
        super.activate();
        this.getWoPickList();
    }

    getWoPickList(): void{
        if(this.domain.selectedListRow) {
            let request: WoPickListRequestDTO = {
                "workOrder": this.domain.selectedListRow.workOrder,
                "businessUnit": this.userData.businessUnit
            }

            this.woPickListService.getWoPickList(request)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('Received: ', data);
                    if (data.message && data.messageType == 'ERROR') {
                        this.navigate(['error'], { data: data.message });
                    }
                    else{
                        this.woPickListGridData = data.gWoPickList;
                    }
            });
        }
    }
    
    listGetGridConfig (): TipGridConfig<GWorkOrdersPickList> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.woPickListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.woPickListService.getListGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false,
            "pageSize": 10
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
       
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);
        };
        gridConfig.onSelectionChanged = ( e ) => {
 
        };
        gridConfig.onRowClick = ( e ) => {

        };
    
        gridConfig.onInitNewRow = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onInitNewRow', e );
        };
        return gridConfig;
    }

}
