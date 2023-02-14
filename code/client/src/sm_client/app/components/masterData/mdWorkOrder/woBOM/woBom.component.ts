import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GridComponent } from "../../../tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "../../../tipBasicComponents/grid/grid.types";
import { MdWorkOrderDomain } from "../mdWorkOrder.domain";
import { WOBomService } from "./woBom.service";
import $log from 'hlog';
import { WoBOMRequestDTO } from "src/sm_client/app/common/dataservice/dto/woBOMRequestDTO.model";
import { GridHelper } from "../../../tipBasicComponents/grid/gridHelper.util";
import BaseComponentController from "../../../baseComponent.controller";
import { SnBomLower } from "src/sm_client/app/common/dataservice/domain/snBomLower.model";



@Component({
    selector: 'work-order-bom',
    templateUrl: './woBom.html'
})
export class WOBomComponent extends BaseComponentController implements OnInit, AfterViewInit, OnDestroy {

    woBOMGridContainer: string;
    woBOMGridGenericName: string;
    woBOMGridCanEdit: boolean;
    gridCanEdit: boolean;
    woBOMGridConfig: TipGridConfig<SnBomLower>;
    woBOMGridData: SnBomLower[];
    woBOMGridHelper: GridHelper;

    @ViewChild(GridComponent) woBOMGridComponent: GridComponent;

    constructor(private woBOMService: WOBomService, public domain: MdWorkOrderDomain, tipSharedService: TipSharedService) {
        super('workOrderBom', tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        this.onConstructor();

        this.subscribeToEventQueueService(this.domain, 'WO_RECORD_CHANGED', () => {
            this.activate();
        });

        this.subscribeToEventQueueService(this.domain,'WORK_ORDER_CHANGED', () => {
            this.activate();
        });
    }

    ngAfterViewInit(): void {

        this.woBOMGridHelper = new GridHelper(this.tipSharedService.dataService, this.woBOMGridContainer, this.woBOMGridGenericName, this.woBOMGridComponent.getGridInstance());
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
            this.tipSharedService.rootScope.$on( 'LANGUAGE_READY',() => {
                this.vari = this.dataService.returnLanguage();
                this.woBOMGridConfig = this.listGetGridConfig( );
            } );
        }
        this.activate();
    }

    activate(): void {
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
            $log.info( 'onInitNewRow', e );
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
                    $log.info('Received: ', data);
                    if (data.message && data.messageType == 'ERROR') {
                        this.tipSharedService.uiRouter.stateService.go('error', { "data": data.message });
                    } else {
                        this.woBOMGridData = data.snBomLower;
                    }
                });
        }
    }
}