'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { FmeTypeService } from './../fmeType.service';
import { FmeTypeDomain } from './../fmeType.domain';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FmeTypeCommonController } from './../fmeTypeCommon.controller';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@Component({
    selector: 'fme-type-integration',
    templateUrl: './fmeTypeIntegration.html' ,
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class FmeTypeIntegrationComponent extends FmeTypeCommonController implements OnInit, OnDestroy {
    nmpOptions: { id: string; name: string; }[];

    constructor(public domain: FmeTypeDomain, 
        public tipSharedService: TipSharedService, public fmeTypeService: FmeTypeService, router: Router) {
        super("fmeTypeIntegration", domain, tipSharedService, fmeTypeService, router);
    }
    
    ngOnInit(): void {
        super.onInit();
        this.nmpOptions = [
            {
                "id":   'N',
                "name": this.vari[0].NMP_NO_MESSAGE
            }, 
            {
                "id":   'M',
                "name": this.vari[0].NMP_MESSAGE
            }, 
            {
                "id":   'P',
                "name": this.vari[0].NMP_PREVENT
            }
        ];
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export
