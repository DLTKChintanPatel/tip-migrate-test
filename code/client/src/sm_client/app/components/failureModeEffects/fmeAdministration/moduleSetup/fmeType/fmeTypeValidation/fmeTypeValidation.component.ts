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
    selector: 'fme-type-validation',
    templateUrl: './fmeTypeValidation.html' ,
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class FmeTypeValidationComponent extends FmeTypeCommonController implements OnInit, OnDestroy {
    validationTypes: { id: string; name: string; }[];
    constructor(public domain: FmeTypeDomain, 
        public tipSharedService: TipSharedService, public fmeTypeService: FmeTypeService, router: Router) {
        super("fmeTypeValidation", domain, tipSharedService, fmeTypeService, router);
    }
    
    ngOnInit(): void {
        super.onInit();

        this.validationTypes = [ 
            {
                "id":   'O',
                "name": this.vari[0].O_TO_TURN_VALIDATIONS_OFF
            }, 
            {
                "id":   'L',
                "name": this.vari[0].L_TO_TURN_LOOKUPS_ON
            }, 
            {
                "id":   'V',
                "name": this.vari[0].V_TO_TURN_VALIDATIONS_ON
            }, 
            {
                "id":   'N',
                "name": this.vari[0].N_TO_TURN_VALIDATIONS_ON_THAT_ALLOW_NULL_VALUES
            } 
        ];
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export
