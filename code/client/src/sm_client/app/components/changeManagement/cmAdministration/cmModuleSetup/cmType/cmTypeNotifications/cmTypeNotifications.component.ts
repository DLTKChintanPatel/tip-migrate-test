// LINT_TAG 216F6CB1C1B47C7C8EE59CBF80557490509B51B9FB04AAE51E0659F68CE791E5
'use strict';
import { Component, OnInit, OnDestroy } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { CmTypeDomain } from "../cmType.domain";
import { CmTypeService } from "../cmType.svc";
import { CmTypeCommonController } from "../cmTypeCommon.controller";
import { CmTypeNotificationsService } from "./cmTypeNotifications.svc";

@Component({
    selector: 'cm-type-notifications',
	templateUrl: './cmTypeNotifications.html'
})
export class CmTypeNotificationsComponent extends CmTypeCommonController implements OnInit, OnDestroy {
    cmTypeNotificationsService: CmTypeNotificationsService;

    constructor(cmTypeNotificationsService: CmTypeNotificationsService, cmTypeDomain: CmTypeDomain, cmTypeService: CmTypeService, tipSharedService: TipSharedService) {
        super("cmTypeNotifications", cmTypeDomain, cmTypeService, tipSharedService);
        this.cmTypeNotificationsService = cmTypeNotificationsService;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}