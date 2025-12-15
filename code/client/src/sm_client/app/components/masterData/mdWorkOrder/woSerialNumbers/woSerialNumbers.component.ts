import { AfterViewInit, OnInit, OnDestroy, Component, viewChild, ChangeDetectionStrategy, signal, ChangeDetectorRef } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { MdWorkOrderDomain } from "../mdWorkOrder.domain";
import { WOSerialNumbersService } from "./woSerialNumbers.service";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { SnTransCurr } from "src/sm_client/app/common/dataservice/domain/snTransCurr.model";
import { WoSerialNumbersRequestDTO } from "src/sm_client/app/common/dataservice/dto/woSerialNumbersRequestDTO.model";
import { MdWorkOrderCommonController } from "../mdWorkOrderCommon.controller";
import { isObjectNullOrEmpty } from "src/sm_client/app/utils/objectUtils";

@Component({
    selector: 'work-order-serial-numbers',
    templateUrl: './woSerialNumbers.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class WOSerialNumbersComponent extends MdWorkOrderCommonController implements OnInit, AfterViewInit, OnDestroy {

    woSerialNumbersGridContainer: string;
    woSerialNumbersGridGenericName: string;
    woSerialNumbersGridCanEditSignal = signal<boolean>(false);
    woSerialNumbersGridConfigSignal = signal<TipGridConfig<SnTransCurr>>(null);
    woSerialNumbersGridDataSignal = signal<SnTransCurr[]>([]);
    gridCanEditSignal = signal<boolean>(false);
    woSerialNumbersGridHelperSignal = signal<GridHelper>(null);

    woSerialNumbersGridComponent = viewChild(GridComponent);

    // Getters for backward compatibility
    get woSerialNumbersGridCanEdit(): boolean { return this.woSerialNumbersGridCanEditSignal(); }
    set woSerialNumbersGridCanEdit(value: boolean) { this.woSerialNumbersGridCanEditSignal.set(value); }

    get woSerialNumbersGridConfig(): TipGridConfig<SnTransCurr> { return this.woSerialNumbersGridConfigSignal(); }
    set woSerialNumbersGridConfig(value: TipGridConfig<SnTransCurr>) { this.woSerialNumbersGridConfigSignal.set(value); this.cdr.markForCheck(); }

    get woSerialNumbersGridData(): SnTransCurr[] { return this.woSerialNumbersGridDataSignal(); }
    set woSerialNumbersGridData(value: SnTransCurr[]) { this.woSerialNumbersGridDataSignal.set(value); this.cdr.markForCheck(); }

    get gridCanEdit(): boolean { return this.gridCanEditSignal(); }
    set gridCanEdit(value: boolean) { this.gridCanEditSignal.set(value); }

    get woSerialNumbersGridHelper(): GridHelper { return this.woSerialNumbersGridHelperSignal(); }
    set woSerialNumbersGridHelper(value: GridHelper) { this.woSerialNumbersGridHelperSignal.set(value); }

    constructor(
        private readonly woSerialNumbersService: WOSerialNumbersService,
        readonly domain: MdWorkOrderDomain,
        readonly tipSharedService: TipSharedService,
        readonly router: Router,
        private readonly cdr: ChangeDetectorRef
    ) {
        super("woSerialNumbers", domain, tipSharedService, router);
    }
    
    ngOnInit(): void {

        super.onInit();
        this.onConstructor();

        this.subscribeToEventQueueService(this.domain, 'WO_RECORD_CHANGED',  () => {
            this.loadSerialNumbers();
        });

        this.subscribeToEventQueueService(this.domain, 'WORK_ORDER_CHANGED',  () => {
            this.loadSerialNumbers();
        });

    }

    ngAfterViewInit(): void {
        const gridComp = this.woSerialNumbersGridComponent();
        if (gridComp) {
            this.woSerialNumbersGridHelperSignal.set(
                new GridHelper(
                    this.tipSharedService.angularDataService,
                    this.woSerialNumbersGridContainer,
                    this.woSerialNumbersGridGenericName,
                    gridComp.getGridInstance()
                )
            );
        }
        if (isObjectNullOrEmpty(this.lang())) {
           this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.woSerialNumbersGridConfigSignal.set(this.listGetGridConfig());
                this.cdr.markForCheck();
            });
        } else {
            this.woSerialNumbersGridConfigSignal.set(this.listGetGridConfig());
            this.cdr.markForCheck();
        }
    }

    ngOnDestroy(): void {

        super.onDestroy();
        
    }

    onConstructor(): void {
     
        this.woSerialNumbersGridContainer = 'woSerialNumbersGridContainer';
        this.woSerialNumbersGridCanEdit = this.gridCanEdit;

        this.loadSerialNumbers();
    }

    loadSerialNumbers(): void {
        super.activate();
        this.getWoSerialNumbers();
    }

    listGetGridConfig (): TipGridConfig<SnTransCurr> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.woSerialNumbersGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.woSerialNumbersService.getListGridColumns( this.lang() );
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
        gridConfig.onContentReady = ( e ) => {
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

    getWoSerialNumbers(): void {
        if (this.domain.selectedListRow) {
            let request: WoSerialNumbersRequestDTO = {
                "workOrder":    this.domain.selectedListRow.workOrder,
                "businessUnit": this.userData.businessUnit
            };

            this.woSerialNumbersService.getWoSerialNumbers(request)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('Received: ', data);
                    if (data.message && data.messageType == 'ERROR') {
                        this.navigate(['error'], { "data": data.message });
                    } else {
                        this.woSerialNumbersGridDataSignal.set(data.snTransCurrList);
                        this.cdr.markForCheck();
                    }
                });
        }
    }

} 
