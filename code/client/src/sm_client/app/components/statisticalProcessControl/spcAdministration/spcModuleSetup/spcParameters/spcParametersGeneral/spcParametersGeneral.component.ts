import {Component, OnDestroy, OnInit, ChangeDetectionStrategy, signal} from '@angular/core';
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
    changeDetection: ChangeDetectionStrategy.OnPush,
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

    // Helper functions for signal-based updates
    updateFormProperty(property: string, value: any): void {
        this.domain.currentSelectedRecord[property] = value;
        this.domain.recordEdited = true;
    }

    onCheckboxChange(property: string, event: any): void {
        this.updateFormProperty(property, event);
    }

    onTextInputChange(property: string, event: any): void {
        this.updateFormProperty(property, event);
    }

    onSelectChange(property: string, event: any): void {
        this.updateFormProperty(property, event);
    }
}

type nmpOptionsType = {
    id: string,
    name: string
}
