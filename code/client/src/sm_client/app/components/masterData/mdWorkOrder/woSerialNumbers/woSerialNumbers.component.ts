import { AfterViewInit, OnInit, OnDestroy, Component, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { MdWorkOrderDomain } from "../mdWorkOrder.domain";
import { WOSerialNumbersService } from "./woSerialNumbers.service";
// TODO: Fix hlog import - import $log from "hlog";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { SnTransCurr } from "src/sm_client/app/common/dataservice/domain/snTransCurr.model";
import { WoSerialNumbersRequestDTO } from "src/sm_client/app/common/dataservice/dto/woSerialNumbersRequestDTO.model";
import { MdWorkOrderCommonController } from "../mdWorkOrderCommon.controller";

@Component({
    selector: 'work-order-serial-numbers',
    templateUrl: './woSerialNumbers.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],})
export class WOSerialNumbersComponent extends MdWorkOrderCommonController implements OnInit, AfterViewInit, OnDestroy {
    
    woSerialNumbersGridContainer: string;
    woSerialNumbersGridCanEdit: boolean;
    woSerialNumbersGridConfig: TipGridConfig<SnTransCurr>;
    woSerialNumbersGridData: SnTransCurr[];
    gridCanEdit: boolean;
    woSerialNumbersGridHelper: GridHelper;
    woSerialNumbersGridGenericName: string;

    @ViewChild(GridComponent) woSerialNumbersGridComponent: GridComponent;

    constructor(private woSerialNumbersService: WOSerialNumbersService, public domain: MdWorkOrderDomain, tipSharedService: TipSharedService, private router: Router) {
        super("woSerialNumbers", domain, tipSharedService);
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
        this.woSerialNumbersGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.woSerialNumbersGridContainer, this.woSerialNumbersGridGenericName, this.woSerialNumbersGridComponent.getGridInstance());
        if ( this.vari ) {
            this.woSerialNumbersGridConfig = this.listGetGridConfig();
        } else {
           this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.vari = this.angularDataService.returnLanguage();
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

        this.loadSerialNumbers();
    }

    loadSerialNumbers(): void {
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
                        this.router.navigate(['error'], { queryParams: { "data": data.message } });
                    } else {
                        this.woSerialNumbersGridData = data.snTransCurrList;
                    }
                });
        }
    }

} 
