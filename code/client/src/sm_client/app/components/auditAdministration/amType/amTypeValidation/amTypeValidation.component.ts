'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AmTypeService } from './../amType.service';
import { AmTypeDomain } from './../amType.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AmTypeCommonController } from './../amTypeCommon.controller';
import { AmTypeValidationService } from './amTypeValidation.service';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'am-type-validation',
    templateUrl: './amTypeValidation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule
    ]
})
export class AmTypeValidationComponent extends AmTypeCommonController implements OnInit, OnDestroy {
    nmpOptions: { id: string; name: any; }[];

    constructor(public domain: AmTypeDomain, 
        public tipSharedService: TipSharedService, public amTypeService: AmTypeService, public navigationService: NavigationService, public router: Router) {
        super("amTypeValidation", domain, tipSharedService, amTypeService, navigationService, router);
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
