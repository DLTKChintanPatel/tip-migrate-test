// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { DetectionControlQueryService } from './detectionControlQuery.service';
import {DetectionControlDomain} from '../detectionControl.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from '../../tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from '../../tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';

@Component({
	selector: 'detection-control-query',
	templateUrl: './detectionControlQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule
    ]
  })
export class DetectionControlQuery extends BaseComponentController implements OnInit, OnDestroy {
    detectionControlQueryService: DetectionControlQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: DetectionControlDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(detectionControlQueryService: DetectionControlQueryService, angularDataService: AngularDataService, 
        detectionControlDomain: DetectionControlDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("detectionControlQuery", angularDataService, navigationService, detectionControlDomain, tipSharedService);
        
        this.detectionControlQueryService = detectionControlQueryService;
        this.angularDataService = angularDataService;
        this.domain = detectionControlDomain;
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

    queryData() {
        // Add your query logic here
        if (this.domain.queryData.detectionControl) {
            this.angularDataService.addMRUEntry('detectionControlMRU', this.domain.queryData.detectionControl);
        }
        let params = {
            "detectionControl": this.domain.queryData.detectionControl,
            "rStatus": this.domain.queryData.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu": this.domain.queryData.usingChildren
        };
        this.detectionControlQueryService.getDetectionControlList(params)
            .subscribe(data => {
                if (data?.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.queryData.activeQuery = this.domain.queryData.active;
                    this.domain.originalGridData = data?.detectionControlList;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });

    }

}
