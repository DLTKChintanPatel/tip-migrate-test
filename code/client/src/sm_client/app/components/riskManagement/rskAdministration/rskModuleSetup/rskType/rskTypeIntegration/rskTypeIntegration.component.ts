import { Component, OnInit, OnDestroy, ChangeDetectionStrategy, computed } from "@angular/core";
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { RskTypeDomain } from "../rskType.domain";
import { RskTypeService } from "../rskType.svc";
import { RskTypeCommonController } from "../rskTypeCommon.controller";
import { RskTypeIntegrationService } from "./rskTypeIntegration.svc";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'rsk-type-integration',
	templateUrl: './rskTypeIntegration.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule
    ],
})
export class RskTypeIntegrationComponent extends RskTypeCommonController implements OnInit, OnDestroy {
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

    constructor(readonly rskTypeIntegrationService: RskTypeIntegrationService, domain: RskTypeDomain, rskTypeService: RskTypeService, tipSharedService: TipSharedService, router: Router) {
        super("rskTypeIntegration", domain, rskTypeService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
