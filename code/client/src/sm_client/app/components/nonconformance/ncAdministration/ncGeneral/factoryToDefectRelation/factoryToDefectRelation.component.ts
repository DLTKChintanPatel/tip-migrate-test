'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from '../../../../../services/navigation.service';
import {FactoryToDefectRelationService} from './factoryToDefectRelation.service';
import {FactoryToDefectRelationDomain} from './factoryToDefectRelation.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { FactoryToDefectRelationCommonController } from './factoryToDefectRelationCommon.controller';
import { DOMAIN_EVENT_TYPES } from 'src/sm_client/app/components/common/enums-angular';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
@Component({
	selector: 'factory-to-defect-relation',
    templateUrl: './factoryToDefectRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        CodeMaintenanceComponent,
        CodeMaintenanceHeaderButtonRowComponent,
        CodeMaintenanceTabsComponent
    ],
    
  })
export class FactoryToDefectRelation extends FactoryToDefectRelationCommonController implements OnInit, OnDestroy{
    angularDataService: AngularDataService;
    vari: any[];
    domain: FactoryToDefectRelationDomain;

    constructor(factoryToDefectRelationService: FactoryToDefectRelationService, angularDataService: AngularDataService,
        factoryToDefectRelationDomain: FactoryToDefectRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("factoryToDefectRelation", factoryToDefectRelationService, angularDataService, messageDialogBoxService, navigationService, factoryToDefectRelationDomain, tipSharedService);

        this.domain = factoryToDefectRelationDomain;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.getFactoryCodeRelData(this.domain.currentSelectedRecord);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
