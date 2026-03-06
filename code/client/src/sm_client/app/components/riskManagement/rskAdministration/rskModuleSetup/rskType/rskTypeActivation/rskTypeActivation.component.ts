import { OnInit, OnDestroy, Component, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RskTypeDomain } from '../rskType.domain';
import { RskTypeService } from '../rskType.svc';
import { RskTypeCommonController } from '../rskTypeCommon.controller';
import { RskTypeActivationService } from './rskTypeActivation.svc';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'rsk-type-activation',
	templateUrl: './rskTypeActivation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class RskTypeActivationComponent extends RskTypeCommonController implements OnInit, OnDestroy {
    readonly nmpOptions = computed(() => [
        {
            "id":   'N',
            "name": this.lang().NMP_NO_MESSAGE
        }, {
            "id":   'M',
            "name": this.lang().NMP_MESSAGE
        }, {
            "id":   'P',
            "name": this.lang().NMP_PREVENT
        }
    ]);

    constructor(readonly rskTypeActivationService: RskTypeActivationService, domain: RskTypeDomain, rskTypeService: RskTypeService, tipSharedService: TipSharedService, router: Router) {
        super("rskTypeActivation", domain, rskTypeService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validateSpecifiedRatio () {
        const currentRecord = this.domain.getCurrentSelectedRecord();
        if (!currentRecord.riskPrioritySpecRatio) {
            const updatedRecord = {...currentRecord, riskPrioritySpecRatio: 0};
            this.domain.setCurrentSelectedRecord(updatedRecord);
        }
    }
}
