// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import {GtPMScheduleService} from './gtPMSchedule.service';
import BaseComponentController from '../../baseComponent.controller';

@Component({
	selector: 'gt-pm-schedule',
    templateUrl: './gtPMSchedule.html'
  })
export class GtPMSchedule extends BaseComponentController implements OnInit, OnDestroy{
    
    constructor(private gtPMScheduleService: GtPMScheduleService, dataService: DataService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("gtPMSchedule", dataService, uiRouter, null, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
