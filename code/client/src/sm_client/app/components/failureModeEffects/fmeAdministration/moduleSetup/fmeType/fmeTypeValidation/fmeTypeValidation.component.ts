'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { FmeTypeService } from './../fmeType.service';
import { FmeTypeDomain } from './../fmeType.domain';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FmeTypeCommonController } from './../fmeTypeCommon.controller';
@Component({
    selector: 'fme-type-validation',
    templateUrl: './fmeTypeValidation.html' ,
    standalone: true,
    imports: [
        CommonModule,
        FormsModule]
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
                "name": this.lang().O_TO_TURN_VALIDATIONS_OFF
            }, 
            {
                "id":   'L',
                "name": this.lang().L_TO_TURN_LOOKUPS_ON
            }, 
            {
                "id":   'V',
                "name": this.lang().V_TO_TURN_VALIDATIONS_ON
            }, 
            {
                "id":   'N',
                "name": this.lang().N_TO_TURN_VALIDATIONS_ON_THAT_ALLOW_NULL_VALUES
            } 
        ];
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export
