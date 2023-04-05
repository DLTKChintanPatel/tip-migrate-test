// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';


import {UIRouter} from '@uirouter/angular';
import {TmJobToSkillService} from './tmJobToSkill.service';
import {TmJobToSkillDomain} from './tmJobToSkill.domain';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';



@Component({
	selector: 'tm-job-to-skill',
    templateUrl: './tmJobToSkill.html'
  })
export class TmJobToSkill extends BaseComponentController implements OnInit, OnDestroy{
    tmJobToSkillService: TmJobToSkillService;
    vari: any[];
    domain: TmJobToSkillDomain;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(tmJobToSkillService: TmJobToSkillService,
        tmJobToSkillDomain: TmJobToSkillDomain,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("tmJobToSkill", tipSharedService.dataService, uiRouter, tmJobToSkillDomain, tipSharedService);

        this.domain = tmJobToSkillDomain;
        this.dataService = tipSharedService.angularDataService;
        this.userData = this.dataService.getUser().getUserData();
        this.tmJobToSkillService = tmJobToSkillService;
        this.vari = this.dataService.returnLanguage();
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
