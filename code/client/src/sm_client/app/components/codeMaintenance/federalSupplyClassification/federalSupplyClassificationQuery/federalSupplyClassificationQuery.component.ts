// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';
import { Component, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { FederalSupplyClassificationQueryService } from './federalSupplyClassificationQuery.service';
import {FederalSupplyClassificationDomain} from '../federalSupplyClassification.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import {GtFedSupplyClassRequestDTO} from "src/sm_client/app/common/dataservice/dto/gtFedSupplyClassRequestDTO.model";
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import $log from 'hlog'
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { CommonModule } from '@angular/common';
@Component({
	selector: 'federal-supply-classification-query',
	templateUrl: './federalSupplyClassificationQuery.html',
    standalone: true,
    imports: [CommonModule, GenericCodeMaintenanceComponent, FormsModule, GenericCodeMaintenanceQueryComponent, GenericCodeMaintenanceQueryButtonRowComponent, TipInfoDrilldownComponent]
})
export class FederalSupplyClassificationQuery extends BaseComponentController {
    federalSupplyClassificationQueryService: FederalSupplyClassificationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: FederalSupplyClassificationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(federalSupplyClassificationQueryService: FederalSupplyClassificationQueryService, angularDataService: AngularDataService, 
        federalSupplyClassificationDomain: FederalSupplyClassificationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService,  tipSharedService: TipSharedService) {
        super("federalSupplyClassificationQuery", angularDataService, navigationService, federalSupplyClassificationDomain, tipSharedService);
        
        this.federalSupplyClassificationQueryService = federalSupplyClassificationQueryService;
        this.angularDataService = angularDataService;
        this.domain = federalSupplyClassificationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    queryData() {
        let params: GtFedSupplyClassRequestDTO = {
            fedSupplyClass: this.domain.userData.fedSupplyClass,
            fedSupplyClassDesc: this.domain.userData.fedSupplyClassDesc,
            businessUnit: this.userData.businessUnit
        };

        this.federalSupplyClassificationQueryService.listFederalSupplyClassification(params)
            .subscribe(data => {
                if (data?.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.gtFedSupplyClassList || [];
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }
}
