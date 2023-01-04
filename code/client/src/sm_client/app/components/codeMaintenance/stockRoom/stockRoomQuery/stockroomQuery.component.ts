// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import $log from 'hlog';
import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import { StockroomQueryService } from './stockroomQuery.service';
import {StockroomDomain} from '../stockroom.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { GtStockRoomRequestDTO } from '../../../../common/dataservice/dto/gtStockRoomRequestDTO.model';

@Component({
	selector: 'stockroom-query',
	templateUrl: './stockroomQuery.html'
  })
export class StockroomQuery extends BaseComponentController implements OnInit, OnDestroy {
    stockroomQueryService: StockroomQueryService;
    dataService: DataService;
    vari: any[];
    domain: StockroomDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(stockroomQueryService: StockroomQueryService, dataService: DataService, 
        stockroomDomain: StockroomDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("stockroomQuery", dataService, uiRouter, stockroomDomain, tipSharedService);
        
        this.stockroomQueryService = stockroomQueryService;
        this.dataService = dataService;
        this.domain = stockroomDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        $log.info( 'queryData' );
        let params : GtStockRoomRequestDTO = {
            stockRoom:     this.domain.queryData.stockRoom,
            stockRoomDesc: this.domain.queryData.stockRoomDesc,
            rstatus:        this.domain.queryData.active == true ? "A" : "I",
            businessUnit:  this.userData.businessUnit,
            queryLbu:      this.domain.queryData.usingChildren
        };
        this.stockroomQueryService.listStockRoomCM( params )
            .subscribe( data => {
                $log.info( 'listStockRoom: ', data );
                if ( data?.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data?.gtStockRoomList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }

}
