import {Component, OnDestroy, OnInit} from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {SpcParametersDomain} from '../spcParameters.domain';
import {SpcParametersCommonController} from "../spcParametersCommon.controller";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'spc-parameters-general',
    templateUrl: './spcParametersGeneral.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule
    ],
})
export class SpcParametersGeneral extends SpcParametersCommonController implements OnInit, OnDestroy {

    nmpOptions: nmpOptionsType[];

    constructor(spcParametersDomain: SpcParametersDomain, tipSharedService: TipSharedService, protected router: Router) {
        super("spcParametersGeneral", spcParametersDomain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.nmpOptions = [{
            "id": 'N',
            "name": this.vari[0].NMP_NO_MESSAGE
        }, {
            "id": 'M',
            "name": this.vari[0].NMP_MESSAGE
        }, {
            "id": 'P',
            "name": this.vari[0].NMP_PREVENT
        }];
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}

type nmpOptionsType = {
    id: string,
    name: string
}
