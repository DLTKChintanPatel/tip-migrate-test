'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';

// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';import {TmJobToSkillService} from './tmJobToSkill.service';
import {TmJobToSkillDomain} from './tmJobToSkill.domain';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
@Component({
	selector: 'tm-job-to-skill',
    templateUrl: './tmJobToSkill.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceHeaderButtonRowComponent,
    GenericCodeMaintenanceTabsComponent
  ],
    
  })
export class TmJobToSkill extends BaseComponentController implements OnInit, OnDestroy{
    tmJobToSkillService: TmJobToSkillService;
    vari: any[];
    domain: TmJobToSkillDomain;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(tmJobToSkillService: TmJobToSkillService,
        tmJobToSkillDomain: TmJobToSkillDomain,
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("tmJobToSkill", tipSharedService.angularDataService, navigationService, tmJobToSkillDomain, tipSharedService, router);

        this.domain = tmJobToSkillDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.tmJobToSkillService = tmJobToSkillService;
        this.vari = this.angularDataService.returnLanguage();
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.domain.screenReadOnly = true;
        if (this.userData.menuAccessMap["TMfrmTMJobToSkills598"].accessType == 'E') {
            this.domain.screenReadOnly = false;
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
