import { AfterViewInit, OnInit, OnDestroy, Component, ViewChild } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../../baseComponent.controller";
import { GridComponent } from "../../../tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "../../../tipBasicComponents/grid/grid.types";
import { MdWorkOrderDomain } from "../mdWorkOrder.domain";
import { WOSerialNumbersService } from "./woSerialNumbers.service";
import  $log from 'hlog';
import { GridHelper } from "../../../tipBasicComponents/grid/gridHelper.util";
import { SnTransCurr } from "src/sm_client/app/common/dataservice/domain/snTransCurr.model";
import { WoSerialNumbersRequestDTO } from "src/sm_client/app/common/dataservice/dto/woSerialNumbersRequestDTO.model";

@Component({
    selector: 'work-order-serial-numbers',
    templateUrl: './woSerialNumbers.html'
})
export class WOSerialNumbersComponent extends BaseComponentController implements OnInit, AfterViewInit, OnDestroy {
    
    woSerialNumbersGridContainer: string;
    woSerialNumbersGridCanEdit: boolean;
    woSerialNumbersGridConfig: TipGridConfig<SnTransCurr>;
    woSerialNumbersGridData: SnTransCurr[];
    gridCanEdit: boolean;
    woSerialNumbersGridHelper: GridHelper;
    woSerialNumbersGridGenericName: string;

    @ViewChild(GridComponent) woSerialNumbersGridComponent: GridComponent;

    constructor(private woSerialNumbersService: WOSerialNumbersService,public domain: MdWorkOrderDomain, tipSharedService: TipSharedService) {
        super("woSerialNumbers", tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
    }
    
    ngOnInit(): void {

        super.onInit();
        this.onConstructor();

        this.subscribeToEventQueueService(this.domain, 'WO_RECORD_CHANGED',  () => {
            this.activate();
        });

        this.subscribeToEventQueueService(this.domain, 'WORK_ORDER_CHANGED',  () => {
            this.activate();
        });

        
    }

    ngAfterViewInit(): void {
        this.woSerialNumbersGridHelper = new GridHelper(this.tipSharedService.dataService, this.woSerialNumbersGridContainer, this.woSerialNumbersGridGenericName, this.woSerialNumbersGridComponent.getGridInstance());
        if ( this.vari ) {
            this.woSerialNumbersGridConfig = this.listGetGridConfig();
        } else {
           this.tipSharedService.rootScope.$on( 'LANGUAGE_READY', () => {
                this.vari = this.dataService.returnLanguage();
                this.woSerialNumbersGridConfig = this.listGetGridConfig( );
            } );
        }
    }

    ngOnDestroy(): void {

        super.onDestroy();
        
    }

    onConstructor(): void {
     
        this.woSerialNumbersGridContainer = 'woSerialNumbersGridContainer';
        this.woSerialNumbersGridCanEdit = this.gridCanEdit;

        this.activate();
    }


    activate(): void {
        super.activate();
        this.getWoSerialNumbers();
    }

    listGetGridConfig (): TipGridConfig<SnTransCurr> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.woSerialNumbersGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.woSerialNumbersService.getListGridColumns( this.vari[0] );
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

    getWoSerialNumbers(): void {
        if (this.domain.selectedListRow) {
            let request: WoSerialNumbersRequestDTO = {
                "workOrder":    this.domain.selectedListRow.workOrder,
                "businessUnit": this.userData.businessUnit
            };

            this.woSerialNumbersService.getWoSerialNumbers(request)
                .subscribe(data => {
                    $log.info('Received: ', data);
                    if (data.message && data.messageType == 'ERROR') {
                        this.tipSharedService.uiRouter.stateService.go('error', { "data": data.message });
                    } else {
                        this.woSerialNumbersGridData = data.snTransCurrList;
                    }
                });
        }
    }

} 
