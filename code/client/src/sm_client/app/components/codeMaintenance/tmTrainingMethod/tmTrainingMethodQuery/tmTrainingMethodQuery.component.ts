'use strict';
import { Component, ViewChild} from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { TmTrainingMethodQueryService } from './tmTrainingMethodQuery.service';
import {TmTrainingMethodDomain} from '../tmTrainingMethod.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { CommonModule } from '@angular/common';
import { TrainingMethodListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/trainingMethodListRequestDTO.model';
@Component({
	selector: 'tm-training-method-query',
	templateUrl: './tmTrainingMethodQuery.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceComponent, 
        FormsModule, 
        GenericCodeMaintenanceQueryComponent, 
        GenericCodeMaintenanceQueryButtonRowComponent,
        GenericCodeMaintenanceFormViewComponent,
        CommonModule
    ]
    })
export class TmTrainingMethodQuery extends BaseComponentController {
    tmTrainingMethodQueryService: TmTrainingMethodQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: TmTrainingMethodDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(tmTrainingMethodQueryService: TmTrainingMethodQueryService, angularDataService: AngularDataService, 
        tmTrainingMethodDomain: TmTrainingMethodDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("tmTrainingMethodQuery", angularDataService, navigationService, tmTrainingMethodDomain, tipSharedService, router);
        
        this.tmTrainingMethodQueryService = tmTrainingMethodQueryService;
        this.angularDataService = angularDataService;
        this.domain = tmTrainingMethodDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    queryData() {

        let params = {
            "trainingMethod":     this.domain.queryData.trainingMethod,
            "trainingMethodDesc": this.domain.queryData.trainingMethodDesc,
            "rStatus":            this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":       this.userData.businessUnit,
            "queryLbu":           this.domain.queryData.usingChildren
        };
        this.tmTrainingMethodQueryService.getTmTrainingMethodList( params )
            .subscribe( data => {
                if ( data.message ) {
                   this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                   
                    this.domain.setOriginalGridData(data.trainingMethodList);
                    this.domain.setCurrentGridResults(data.trainingMethodList);
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);

                }
            } );
    }
}
