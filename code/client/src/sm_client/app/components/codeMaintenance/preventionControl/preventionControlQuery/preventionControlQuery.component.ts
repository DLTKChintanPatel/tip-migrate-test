'use strict';
import { Component, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { PreventionControlQueryService } from './preventionControlQuery.service';
import {PreventionControlDomain} from '../preventionControl.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { PreventionControlListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/preventionControlListRequestDTO.model';
@Component({
	selector: 'prevention-control-query',
	templateUrl: './preventionControlQuery.html',
    standalone: true,
    imports: [CommonModule, FormsModule, GenericCodeMaintenanceComponent, GenericCodeMaintenanceQueryComponent, GenericCodeMaintenanceQueryButtonRowComponent]
})
export class PreventionControlQuery extends BaseComponentController {
    preventionControlQueryService: PreventionControlQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: PreventionControlDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(preventionControlQueryService: PreventionControlQueryService, angularDataService: AngularDataService, 
        preventionControlDomain: PreventionControlDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("preventionControlQuery", angularDataService, navigationService, preventionControlDomain, tipSharedService, router);
        
        this.preventionControlQueryService = preventionControlQueryService;
        this.angularDataService = angularDataService;
        this.domain = preventionControlDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    
    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData() {
        if (this.domain.queryData.preventionControl) {
            this.angularDataService.addMRUEntry('preventionControlMRU', this.domain.queryData.preventionControl);
        }
        let params = {
            "preventionControl": this.domain.queryData.preventionControl,
            "rStatus": this.domain.queryData.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu": this.domain.queryData.usingChildren
        };
        this.preventionControlQueryService.getPreventionControlList(params)
            .subscribe(data => {
                if (data?.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.queryData.activeQuery = this.domain.queryData.active;
                    this.domain.originalGridData = data?.preventionControlList;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }


}
