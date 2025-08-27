import { RouterModule } from '@angular/router';'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { FmeTypeService } from './../fmeType.service';
import { FmeTypeDomain } from './../fmeType.domain';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FmeTypeCommonController } from './../fmeTypeCommon.controller';

@Component({
    selector: 'fme-type-notifications',
    templateUrl: './fmeTypeNotifications.html' ,
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})
export class FmeTypeNotificationsComponent extends FmeTypeCommonController implements OnInit, OnDestroy {

    constructor(public domain: FmeTypeDomain, public tipSharedService: TipSharedService, public fmeTypeService: FmeTypeService) {
        super("fmeTypeNotifications", domain, tipSharedService, fmeTypeService);
    }
    
    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export
