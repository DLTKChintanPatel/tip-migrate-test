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
