'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { StockRoomLocationQueryService } from './stockRoomLocationQuery.service';
import {StockRoomLocationDomain} from '../stockRoomLocation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { GtLocationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtLocationRequestDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';

@Component({
	selector: 'stock-room-location-query',
	templateUrl: './stockRoomLocationQuery.html',
    standalone: true,
    imports: [
    CommonModule,
    GenericCodeMaintenanceComponent,
    LoginIdFindFormModule,
    FormsModule,
    GenericCodeMaintenanceQueryComponent,
    LoginIdFindFormComponent,
    GenericCodeMaintenanceQueryButtonRowComponent,
    CapitalizeDirective
  ]
  })
export class StockRoomLocationQuery extends BaseComponentController implements OnInit, OnDestroy {
    stockRoomLocationQueryService: StockRoomLocationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: StockRoomLocationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent : GenericCodeMaintenanceQueryComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindForm : LoginIdFindFormComponent;
    openedFindForm: string;
    constructor(stockRoomLocationQueryService: StockRoomLocationQueryService, angularDataService: AngularDataService, 
        stockRoomLocationDomain: StockRoomLocationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("stockRoomLocationQuery", angularDataService, navigationService, stockRoomLocationDomain, tipSharedService, router);
        
        this.stockRoomLocationQueryService = stockRoomLocationQueryService;
        this.angularDataService = angularDataService;
        this.domain = stockRoomLocationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    openLoginIdFindForm(from: string) : void {
        switch(from) {
            case 'primary':
                this.openedFindForm = from;
                break;
            case 'secondary':
                this.openedFindForm = from;
                break;
            case 'alternate':
                this.openedFindForm = from;
                break;
            default:
                // TODO: Fix hlog usage - $log.info('openLoginIdFindForm invalid input from: ' + from);
                break;
        }
        this.loginIdFindForm.showFindForm();
    }

    loginIdFindFormClickOk(data) : void {
        switch(this.openedFindForm) {
            case 'primary':
                this.domain.queryData.primaryGtLocationContact = data[0].loginId;
                break;
            case 'secondary':
                this.domain.queryData.secondaryGtLocationContact = data[0].loginId;
                break;
            case 'alternate':
                this.domain.queryData.alternateGtLocationContact = data[0].loginId;
                break;
        }
    }

    queryData(){
        let params : GtLocationRequestDTO = {
            location:                     this.domain.queryData.location,
            locationDesc:                 this.domain.queryData.locationDesc,
            stockRoom:                    this.domain.queryData.stockRoom,
            gtype:                        this.domain.queryData.gtype,
            rstatus:                       this.domain.queryData.active == true ? "A" : "I",
            businessUnit:                 this.userData.businessUnit,
            primaryGtLocationContact:     this.domain.queryData.primaryGtLocationContact ? this.domain.queryData.primaryGtLocationContact : null,
            secondaryGtLocationContact:   this.domain.queryData.secondaryGtLocationContact ? this.domain.queryData.secondaryGtLocationContact : null,
            alternateGtLocationContact:   this.domain.queryData.alternateGtLocationContact ? this.domain.queryData.alternateGtLocationContact : null,
            queryLbu:                     this.domain.queryData.usingChildren,
        };
        this.stockRoomLocationQueryService.listStockRoomLocation(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('listStockRoomLocation: ', data);
                if (data?.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data?.gtLocationList || [];
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }

}
