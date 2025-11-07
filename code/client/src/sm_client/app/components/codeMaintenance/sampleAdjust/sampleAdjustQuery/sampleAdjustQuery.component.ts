'use strict';
import { Component, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { SampleAdjustQueryService } from './sampleAdjustQuery.service';
import {SampleAdjustDomain} from '../sampleAdjust.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { CommonModule } from '@angular/common';
import { SampleAdjustRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sampleAdjustRequestDTO.model';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'sample-adjust-query',
	templateUrl: './sampleAdjustQuery.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceComponent, 
        FormsModule, 
        CommonModule, 
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class SampleAdjustQuery extends BaseComponentController {
    sampleAdjustQueryService: SampleAdjustQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: SampleAdjustDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(sampleAdjustQueryService: SampleAdjustQueryService, angularDataService: AngularDataService,
        sampleAdjustDomain: SampleAdjustDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("sampleAdjustQuery", angularDataService, navigationService, sampleAdjustDomain, tipSharedService, router);
        
        this.sampleAdjustQueryService = sampleAdjustQueryService;
        this.angularDataService = angularDataService;
        this.domain = sampleAdjustDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    queryData() {
        let params: SampleAdjustRequestDTO = {
            autoLevel: this.domain.userData.autoLevel,
            autoLevelDesc: this.domain.userData.autoLevelDesc,
            planCode: this.domain.userData.planCode,
            inspectionLevel: this.domain.userData.inspectionLevel,
            aql: this.domain.userData.aql,
            sampleType: this.domain.userData.sampleType,
            businessUnit: this.userData.businessUnit
        };

        this.sampleAdjustQueryService.queryAdjustmentLevel(params)
            .subscribe(data => {
                if (data?.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.sampleAdjustList || [];
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }
}
