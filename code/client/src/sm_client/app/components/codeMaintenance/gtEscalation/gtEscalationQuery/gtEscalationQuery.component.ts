'use strict';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GtEscalationQueryService } from './gtEscalationQuery.service';
import {GtEscalationDomain} from '../gtEscalation.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { dateToFrmtDate, dateToFrmtDateYyyyMmDd } from 'src/sm_client/app/utils/dateUtils';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { GtListEscalationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtListEscalationRequestDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';

@Component({
	selector: 'gt-escalation-query',
	templateUrl: './gtEscalationQuery.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    TipDateFieldModule,
    FormsModule,
    GenericCodeMaintenanceQueryComponent,
    AssetNumberFindFormComponent,
    GenericCodeMaintenanceQueryButtonRowComponent
  ]
  })
export class GtEscalationQuery extends BaseComponentController implements OnInit, OnDestroy {
    angularDataService: AngularDataService;
    vari: any[];
    domain: GtEscalationDomain;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(AssetNumberFindFormComponent) assetNumberFindFormComponent: AssetNumberFindFormComponent;

    constructor(private gtEscalationQueryService: GtEscalationQueryService, angularDataService: AngularDataService, 
        gtEscalationDomain: GtEscalationDomain, private messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("gtEscalationQuery", angularDataService, navigationService, gtEscalationDomain, tipSharedService, router);
        
        this.angularDataService = angularDataService;
        this.domain = gtEscalationDomain;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        let params: GtListEscalationRequestDTO = {
            "gtype":        this.userData.gtData.gtype,
            "stockRoom":    this.userData.gtData.stockRoom,
            "toolNum":      this.domain.queryData.toolNum ? this.domain.queryData.toolNum : null,
            "escCalibDate": this.domain.queryData.escCalibDate ? dateToFrmtDate(this.domain.queryData.escCalibDate) : null,
            "escTransDate": this.domain.queryData.escTransDate ? dateToFrmtDate(this.domain.queryData.escTransDate) : null,
            "businessUnit": this.userData.businessUnit,
        };
        this.gtEscalationQueryService.getGtEscalationResultList(params)
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'gtEscalationList: ', data );
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.gtMasterResponseList;
                    this.prepareDateFieldsForUi();
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }

    prepareDateFieldsForUi() {
        this.domain.originalGridData.forEach(record => {
            this.domain.dateFields.forEach(dateField => {
                record[dateField] = dateToFrmtDateYyyyMmDd(record[dateField]);
            });
        });
    }

    openAssetNumberFindForm() {
        let gtData = {
            "gtype":         this.userData.gtData.gtype,
            "stockRoom":     this.userData.gtData.stockRoom,
            "stockRoomList": this.userData.gtData.stockRoomList
        };
        this.assetNumberFindFormComponent.showFindForm(false, gtData);
     }
     
     findFormOkClicked(rows: AssetNumberFindFormResponseType) {
        this.domain.queryData.toolNum = rows.selectedRows[0].toolNum;
     }
}
