// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-code-maintenance-query-button-row/tip-code-maintenance-query-button-row.component';import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TmTrainingTypeQueryService } from './tmTrainingTypeQuery.service';
import {TmTrainingTypeDomain} from '../tmTrainingType.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
// TODO: Fix hlog import - import $log from "hlog";

@Component({
	selector: 'tm-training-type-query',
	templateUrl: './tmTrainingTypeQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, FormsModule, GenericCodeMaintenanceQueryComponent]
        TipCodeMaintenanceQueryButtonRowComponent,  })
export class TmTrainingTypeQuery extends BaseComponentController implements OnInit, OnDestroy {
    tmTrainingTypeQueryService: TmTrainingTypeQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: TmTrainingTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(tmTrainingTypeQueryService: TmTrainingTypeQueryService, angularDataService: AngularDataService, 
        tmTrainingTypeDomain: TmTrainingTypeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("tmTrainingTypeQuery", angularDataService, navigationService, tmTrainingTypeDomain, tipSharedService);
        
        this.tmTrainingTypeQueryService = tmTrainingTypeQueryService;
        this.angularDataService = angularDataService;
        this.domain = tmTrainingTypeDomain;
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

    queryData(){
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        let params = {
            "trainingType":     this.domain.queryData.trainingType,
            "trainingTypeDesc": this.domain.queryData.trainingTypeDesc,
            "rStatus":          this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":     this.userData.businessUnit,
            "queryLbu":         this.domain.queryData.usingChildren
        };
        this.tmTrainingTypeQueryService.getTmTrainingTypeList( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'getTmTrainingTypeList: ', data );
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
