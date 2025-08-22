// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

// TODO: Fix hlog import - import $log from "hlog";
import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { SampleAdjustQueryService } from './sampleAdjustQuery.service';
import {SampleAdjustDomain} from '../sampleAdjust.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from '../../tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from '../../tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';

@Component({
	selector: 'sample-adjust-query',
	templateUrl: './sampleAdjustQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule
    ]
  })
export class SampleAdjustQuery extends BaseComponentController implements OnInit, OnDestroy {
    sampleAdjustQueryService: SampleAdjustQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: SampleAdjustDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(sampleAdjustQueryService: SampleAdjustQueryService, angularDataService: AngularDataService,
        sampleAdjustDomain: SampleAdjustDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("sampleAdjustQuery", angularDataService, navigationService, sampleAdjustDomain, tipSharedService);

        this.sampleAdjustQueryService = sampleAdjustQueryService;
        this.angularDataService = angularDataService;
        this.domain = sampleAdjustDomain;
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
        // TODO: Fix hlog usage - $log.info("queryData");
        this.domain.sampleType = this.domain.queryData.sampleType;
        this.domain.queryData.businessUnit = this.userData.businessUnit;

        this.sampleAdjustQueryService.queryAdjustmentLevel(this.domain.queryData).subscribe( data => {
            // TODO: Fix hlog usage - $log.info("queryData results: ", data);
            if ( data.message ) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data.autoLevelList;
                if (data.autoLevelList && data.autoLevelList.length > 0) {
                    this.domain.currentSelectedRecord = this.domain.originalGridData[0];
                    this.domain.currentRecordIndex = 0;
                }
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }

}
