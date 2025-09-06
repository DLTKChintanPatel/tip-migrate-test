import { Router, RouterModule } from '@angular/router';
'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { FmeTypeService } from './../fmeType.service';
import { FmeTypeDomain } from './../fmeType.domain';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FmeTypeCommonController } from './../fmeTypeCommon.controller';

@Component({
    selector: 'fme-type-relations',
    templateUrl: './fmeTypeRelations.html' ,
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})
export class FmeTypeRelationsComponent extends FmeTypeCommonController implements OnInit, OnDestroy {

    constructor(public domain: FmeTypeDomain, public tipSharedService: TipSharedService, public fmeTypeService: FmeTypeService, router: Router) {
        super("fmeTypeRelations", domain, tipSharedService, fmeTypeService, router);
    }
    
    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export
