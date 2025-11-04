'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { FmeTypeService } from './../fmeType.service';
import { FmeTypeDomain } from './../fmeType.domain';
import { FmeTypeCommonController } from './../fmeTypeCommon.controller';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@Component({
    selector: 'fme-type-activation',
    templateUrl: './fmeTypeActivation.html' ,
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class FmeTypeActivationComponent extends FmeTypeCommonController implements OnInit, OnDestroy {
    frequencyTypeList: string[];
    templateFindFormDataField: string;
    moduleType: string;
    nmpOptions: { id: string; name: string; }[];

    constructor(public domain: FmeTypeDomain, public tipSharedService: TipSharedService, public fmeTypeService: FmeTypeService, router: Router) {
        super("fmeTypeActivation", domain, tipSharedService, fmeTypeService, router);
    }
    
    ngOnInit(): void {
        super.onInit();
        this.moduleType = "FME";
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

    validateSpecifiedRpn () {
        if (!this.domain.currentSelectedRecord.specifiedRpn) {
            this.domain.currentSelectedRecord.specifiedRpn = 0;
        }
    }
}// Missing CommonModule export
