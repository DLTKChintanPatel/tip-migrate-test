// LINT_TAG 216F6CB1C1B47C7C8EE59CBF80557490509B51B9FB04AAE51E0659F68CE791E5
'use strict';
import { RouterModule } from '@angular/router';
import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { CmTypeDomain } from "../cmType.domain";
import { CmTypeService } from "../cmType.svc";
import { CmTypeCommonController } from "../cmTypeCommon.controller";
import { CmTypeNotificationsService } from "./cmTypeNotifications.svc";

@Component({
    selector: 'cm-type-notifications',
	templateUrl: './cmTypeNotifications.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
})
export class CmTypeNotificationsComponent extends CmTypeCommonController implements OnInit, OnDestroy {

    constructor(public cmTypeNotificationsService: CmTypeNotificationsService, cmTypeDomain: CmTypeDomain, cmTypeService: CmTypeService, tipSharedService: TipSharedService) {
        super("cmTypeNotifications", cmTypeDomain, cmTypeService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export
