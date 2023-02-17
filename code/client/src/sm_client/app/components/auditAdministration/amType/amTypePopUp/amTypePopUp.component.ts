'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AmTypeService } from './../amType.service';
import { AmTypeDomain } from './../amType.domain';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { AmTypeCommonController } from './../amTypeCommon.controller';
import { AmTypePopUpService } from './amTypePopUp.service';

@Component({
    selector: 'am-type-pop-up',
    templateUrl: './amTypePopUp.html' 
})
export class AmTypePopUpComponent extends AmTypeCommonController implements OnInit, OnDestroy {

    constructor(public domain: AmTypeDomain, public tipSharedService: TipSharedService, public amTypeService: AmTypeService) {
        super("amTypePopUp", domain, tipSharedService, amTypeService);
    }
    
    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}