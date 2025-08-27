import { RouterModule } from '@angular/router';'use strict';
import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { RskTypeDomain } from "../rskType.domain";
import { RskTypeService } from "../rskType.svc";
import { RskTypeCommonController } from "../rskTypeCommon.controller";
import { RskTypeNotificationsService } from "./rskTypeNotifications.svc";

@Component({
    selector: 'rsk-type-notifications',
	templateUrl: './rskTypeNotifications.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
})
export class RskTypeNotificationsComponent extends RskTypeCommonController implements OnInit, OnDestroy {

    constructor(public rskTypeNotificationsService: RskTypeNotificationsService, domain: RskTypeDomain, rskTypeService: RskTypeService, tipSharedService: TipSharedService) {
        super("rskTypeNotifications", domain, rskTypeService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export
