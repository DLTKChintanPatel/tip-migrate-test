// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import $log from 'hlog';
import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import { SampleAdjustQueryService } from './sampleAdjustQuery.service';
import {SampleAdjustDomain} from '../sampleAdjust.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';

@Component({
	selector: 'sample-adjust-query',
	templateUrl: './sampleAdjustQuery.html'
  })
export class SampleAdjustQuery extends BaseComponentController implements OnInit, OnDestroy {
    sampleAdjustQueryService: SampleAdjustQueryService;
    dataService: DataService;
    vari: any[];
    domain: SampleAdjustDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;


    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(sampleAdjustQueryService: SampleAdjustQueryService, dataService: DataService,
        sampleAdjustDomain: SampleAdjustDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("sampleAdjustQuery", dataService, uiRouter, sampleAdjustDomain, tipSharedService);

        this.sampleAdjustQueryService = sampleAdjustQueryService;
        this.dataService = dataService;
        this.domain = sampleAdjustDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        $log.info("queryData");
        this.domain.sampleType = this.domain.queryData.sampleType;
        this.domain.queryData.businessUnit = this.userData.businessUnit;

        this.sampleAdjustQueryService.queryAdjustmentLevel(this.domain.queryData).subscribe( data => {
            $log.info("queryData results: ", data);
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
