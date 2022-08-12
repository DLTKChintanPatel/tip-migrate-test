// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import {FmeReportsService} from './fmeReports.service';
import {FmeReportsDomain} from './fmeReports.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { FmeReportsCommonController } from './fmeReportsCommon.controller';

@Component({
	selector: 'fme-reports',
    templateUrl: './fmeReports.html'
  })
export class FmeReports extends FmeReportsCommonController implements OnInit, OnDestroy{
    domain: FmeReportsDomain;
    fmeReportsService: FmeReportsService;
    
    constructor(fmeReportsService: FmeReportsService, dataService: DataService,
        fmeReportsDomain: FmeReportsDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("fmeReports", fmeReportsService, dataService, uiRouter, fmeReportsDomain, tipSharedService);

        this.domain = fmeReportsDomain;
        this.fmeReportsService = fmeReportsService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

}
