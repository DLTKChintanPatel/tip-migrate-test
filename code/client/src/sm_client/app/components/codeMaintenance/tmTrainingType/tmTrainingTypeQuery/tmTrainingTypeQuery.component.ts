'use strict';
import { Component, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { TmTrainingTypeQueryService } from './tmTrainingTypeQuery.service';
import {TmTrainingTypeDomain} from '../tmTrainingType.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
@Component({
	selector: 'tm-training-type-query',
	templateUrl: './tmTrainingTypeQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, FormsModule, GenericCodeMaintenanceQueryComponent, GenericCodeMaintenanceQueryButtonRowComponent]
    })
export class TmTrainingTypeQuery extends BaseComponentController {
    tmTrainingTypeQueryService: TmTrainingTypeQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: TmTrainingTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(tmTrainingTypeQueryService: TmTrainingTypeQueryService, angularDataService: AngularDataService, 
        tmTrainingTypeDomain: TmTrainingTypeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("tmTrainingTypeQuery", angularDataService, navigationService, tmTrainingTypeDomain, tipSharedService, router);
        
        this.tmTrainingTypeQueryService = tmTrainingTypeQueryService;
        this.angularDataService = angularDataService;
        this.domain = tmTrainingTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    queryData(): void {
        let params = {
            "trainingType":     this.domain.queryData.trainingType,
            "trainingTypeDesc": this.domain.queryData.trainingTypeDesc,
            "rStatus":          this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":     this.userData.businessUnit,
            "queryLbu":         this.domain.queryData.usingChildren
        };
        this.tmTrainingTypeQueryService.getTmTrainingTypeList( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.setOriginalGridData(data.trainingTypeList);
                    this.domain.setCurrentGridResults(data.trainingTypeList);
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }
}
