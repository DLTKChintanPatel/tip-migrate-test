// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';
import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { CapabilityCodeQueryService } from './capabilityCodeQuery.service';
import {CapabilityCodeDomain} from '../capabilityCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { CapabilityCodesListRequestDTO } from "src/sm_client/app/common/dataservice/dto/capabilityCodesListRequestDTO.model";
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
@Component({
	selector: 'capability-code-query',
	templateUrl: './capabilityCodeQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, FormsModule, GenericCodeMaintenanceQueryComponent, GenericCodeMaintenanceQueryButtonRowComponent]
})
export class CapabilityCodeQuery extends BaseComponentController implements OnInit, OnDestroy {
    capabilityCodeQueryService: CapabilityCodeQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: CapabilityCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(capabilityCodeQueryService: CapabilityCodeQueryService, angularDataService: AngularDataService, 
        capabilityCodeDomain: CapabilityCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("capabilityCodeQuery", angularDataService, navigationService, capabilityCodeDomain, tipSharedService);
        
        this.capabilityCodeQueryService = capabilityCodeQueryService;
        this.angularDataService = angularDataService;
        this.domain = capabilityCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }
}
