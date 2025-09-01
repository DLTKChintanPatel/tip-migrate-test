import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { MdWorkOrderDomain } from "../mdWorkOrder.domain";
import { WOBomService } from "./woBom.service";
// TODO: Fix hlog import - import $log from "hlog";
import { WoBOMRequestDTO } from "src/sm_client/app/common/dataservice/dto/woBOMRequestDTO.model";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { SnBomLower } from "src/sm_client/app/common/dataservice/domain/snBomLower.model";
import { MdWorkOrderCommonController } from "../mdWorkOrderCommon.controller";

@Component({
    selector: 'work-order-bom',
    templateUrl: './woBom.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],})
export class WOBomComponent extends MdWorkOrderCommonController implements OnInit, AfterViewInit, OnDestroy {

    woBOMGridContainer: string;
    woBOMGridGenericName: string;
    woBOMGridCanEdit: boolean;
    gridCanEdit: boolean;
    woBOMGridConfig: TipGridConfig<SnBomLower>;
    woBOMGridData: SnBomLower[];
    woBOMGridHelper: GridHelper;

    @ViewChild(GridComponent) woBOMGridComponent: GridComponent;

    constructor(private woBOMService: WOBomService, public domain: MdWorkOrderDomain, tipSharedService: TipSharedService, private router: Router) {
        super('workOrderBom', domain, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        this.onConstructor();

        this.subscribeToEventQueueService(this.domain, 'WO_RECORD_CHANGED', () => {
            this.loadBom();
        });

        this.subscribeToEventQueueService(this.domain,'WORK_ORDER_CHANGED', () => {
            this.loadBom();
        });
    }

    ngAfterViewInit(): void {

        this.woBOMGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.woBOMGridContainer, this.woBOMGridGenericName, this.woBOMGridComponent.getGridInstance());
        this.woBOMGridConfig = this.listGetGridConfig();

    }

    ngOnDestroy(): void { 
        super.onDestroy();
    }

    onConstructor(): void {
        this.woBOMGridContainer = 'woBOMGridContainer';
        this.woBOMGridGenericName = 'woBOMGridGeneric';
        this.woBOMGridCanEdit = this.gridCanEdit;

        if ( this.vari ) {
            this.woBOMGridConfig = this.listGetGridConfig();
        } else {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.vari = this.angularDataService.returnLanguage();
                this.woBOMGridConfig = this.listGetGridConfig( );
            } );
        }
        this.loadBom();
    }

    loadBom(): void {
        super.activate();
        this.getWoBOM();
    }

    listGetGridConfig (): TipGridConfig<SnBomLower> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.woBOMGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.woBOMService.getListGridColumns( this.vari[0] );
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

    getWoBOM(): void {
        if (this.domain.selectedListRow) {
            let request: WoBOMRequestDTO = {
                "workOrder":    this.domain.selectedListRow.workOrder,
                "businessUnit": this.userData.businessUnit,
                "partNumber":   this.domain.selectedListRow.partNumber
            };

            this.woBOMService.getWoBOM(request)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('Received: ', data);
                    if (data.message && data.messageType == 'ERROR') {
                        this.router.navigate(['error'], { queryParams: { "data": data.message } });
                    } else {
                        this.woBOMGridData = data.snBomLower;
                    }
                });
        }
    }
}
