// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { PotentialAreasOfImpactQueryService } from './potentialAreasOfImpactQuery.service';
import {PotentialAreasOfImpactDomain} from '../potentialAreasOfImpact.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { PotentialAreasOfImpactRequestDTO } from 'src/sm_client/app/common/dataservice/dto/potentialAreasOfImpactRequestDTO.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from '../../tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from '../../tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';

@Component({
	selector: 'potential-areas-of-impact-query',
	templateUrl: './potentialAreasOfImpactQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule
    ]
  })
export class PotentialAreasOfImpactQuery extends BaseComponentController implements OnInit, OnDestroy {
    potentialAreasOfImpactQueryService: PotentialAreasOfImpactQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: PotentialAreasOfImpactDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(potentialAreasOfImpactQueryService: PotentialAreasOfImpactQueryService, angularDataService: AngularDataService, 
        potentialAreasOfImpactDomain: PotentialAreasOfImpactDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("potentialAreasOfImpactQuery", angularDataService, navigationService, potentialAreasOfImpactDomain, tipSharedService);
        
        this.potentialAreasOfImpactQueryService = potentialAreasOfImpactQueryService;
        this.angularDataService = angularDataService;
        this.domain = potentialAreasOfImpactDomain;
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
        let params : PotentialAreasOfImpactRequestDTO = {
            "potAreaOfImpactName": this.domain.queryData.potentialAreasOfImpact,
            "businessUnit":        this.userData.businessUnit,
            "rStatus":             this.domain.queryData.active == true ? "A" : "I",
            "queryLbu":            this.domain.queryData.usingChildren
        };
        this.potentialAreasOfImpactQueryService.getPotentialAreasOfImpactList( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.potentialAreasOfImpactList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }

}
