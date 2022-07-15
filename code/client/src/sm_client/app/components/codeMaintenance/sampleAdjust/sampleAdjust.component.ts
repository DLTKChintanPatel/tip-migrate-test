// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import {Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {SampleAdjustService} from './sampleAdjust.service';
import {SampleAdjustDomain} from './sampleAdjust.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import {GenericCodeMaintenanceHeaderButtonRowComponent} from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import {CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES} from '../../common/enums-angular';
import $log from 'hlog';

@Component({
	selector: 'sample-adjust',
    templateUrl: './sampleAdjust.html'
  })
export class SampleAdjust extends BaseComponentController implements OnInit, OnDestroy{
    sampleAdjustService: SampleAdjustService;
    dataService: DataService;
    vari: any[];
    domain: SampleAdjustDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(sampleAdjustService: SampleAdjustService, dataService: DataService,
        sampleAdjustDomain: SampleAdjustDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("sampleAdjust", dataService, uiRouter, sampleAdjustDomain, tipSharedService);

        this.domain = sampleAdjustDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.sampleAdjustService = sampleAdjustService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    deleteSelectedRecord() {
        $log.info("deleteRecord");
        let params = {
            "gAutoLevelPk": this.domain.currentSelectedRecord.gAutoLevelPk,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        let self = this;
        this.sampleAdjustService.deleteAdjustmentLevel(params).subscribe( result => {
            $log.info("deleteSampleAdjustDetail: ", result);
            if (result.message) {
                self.messageDialogBoxService.show(result.message, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (result.success) {
                    this.headerButtonRowComponent.removeFromGrid();
                    //this.headerButtonRowComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                } else {
                    self.messageDialogBoxService.show("FAILED_TO_DELETE", self.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        });
    }

}

