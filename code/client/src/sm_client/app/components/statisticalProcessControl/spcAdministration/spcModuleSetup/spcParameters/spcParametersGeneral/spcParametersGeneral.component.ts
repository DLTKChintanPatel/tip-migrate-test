import {Component, OnDestroy, OnInit} from '@angular/core';
import {TipSharedService} from '../../../../../../sharedTools/tipSharedService.service';
import {SpcParametersDomain} from '../spcParameters.domain';
import {SpcParametersCommonController} from "../spcParametersCommon.controller";

@Component({
    selector: 'spc-parameters-general',
    templateUrl: './spcParametersGeneral.html',
    standalone: false
})
export class SpcParametersGeneral extends SpcParametersCommonController implements OnInit, OnDestroy {

    nmpOptions: nmpOptionsType[];

    constructor(spcParametersDomain: SpcParametersDomain, tipSharedService: TipSharedService) {
        super("spcParametersGeneral", spcParametersDomain, tipSharedService);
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
