import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { IpGlobalParamsController } from "../ipGlobalParams.controller";
import { IpGlobalParamsDomain } from "../ipGlobalParams.domain";
import { IpGlobalParamsValidationService } from "./ipGlobalParamsValidation.service";

@Component({
    selector: 'ip-global-params-validation',
    templateUrl: './ipGlobalParamsValidation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule
    ],
})
export class IpGlobalParamsValidation extends IpGlobalParamsController implements OnInit, OnDestroy {

    validationTypeArray: string[];
    messageValidationArray: validationType[];

    constructor(public ipGlobalParamsValidationService: IpGlobalParamsValidationService,public domain: IpGlobalParamsDomain, tipSharedService: TipSharedService, router: Router) {
        super("ipGlobalParamsValidation", domain, tipSharedService, null, router);

    }

    ngOnInit(): void {
        super.onInit();
        this.initiate();
    }

    ngOnDestroy(): void {

        super.onDestroy();
        
    }

    initiate() {

        this.validationTypeArray = [ "O", "L", "V", "N" ];
        this.messageValidationArray = [ {
            "id":   'N',
            "name": this.vari[0].NMP_NO_MESSAGE
        }, {
            "id":   'M',
            "name": this.vari[0].NMP_MESSAGE
        }, {
            "id":   'P',
            "name": this.vari[0].NMP_PREVENT
        } ];
    }

}

type validationType = {
    id?: string,
    name?: string
}// Missing CommonModule export
