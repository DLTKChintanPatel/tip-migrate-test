'use strict';
import { Component, viewChild, ChangeDetectionStrategy, OnInit, OnDestroy } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { StockroomQueryService } from './stockroomQuery.service';
import {StockroomDomain} from '../stockroom.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { GtStockRoomRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtStockRoomRequestDTO.model';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
@Component({
	selector: 'stockroom-query',
	templateUrl: './stockroomQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        CapitalizeDirective
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class StockroomQuery extends BaseComponentController implements OnInit, OnDestroy {
    queryComponent = viewChild(GenericCodeMaintenanceQueryComponent);

    constructor(readonly stockroomQueryService: StockroomQueryService, readonly angularDataService: AngularDataService,
        readonly domain: StockroomDomain, readonly messageDialogBoxService: MessageDialogBoxService,
        readonly navigationService : NavigationService, readonly tipSharedService: TipSharedService, readonly router: Router) {
        super("stockroomQuery", angularDataService, navigationService, domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    onQueryDataChange(property: string, value: string): void {
        this.domain.queryData[property] = value;
    }

    queryData(): void {
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        let params : GtStockRoomRequestDTO = {
            stockRoom:     this.domain.queryData.stockRoom,
            stockRoomDesc: this.domain.queryData.stockRoomDesc,
            rstatus:        this.domain.queryData.active == true ? "A" : "I",
            businessUnit:  this.userData.businessUnit,
            queryLbu:      this.domain.queryData.usingChildren
        };
        this.stockroomQueryService.listStockRoomCM( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'listStockRoom: ', data );
                if ( data?.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data?.gtStockRoomList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = {};
                    const queryComp = this.queryComponent();
                    if (queryComp) {
                        queryComp.navToTab(CODE_MAINTENANCE_TABS.LIST);
                    }
                }
            } );
    }
}
