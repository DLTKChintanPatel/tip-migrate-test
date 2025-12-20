import {Component, OnDestroy, OnInit} from '@angular/core';
import { Router } from '@angular/router';import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {SupplierCommAdminDomain} from '../supplierCommAdmin.domain';
import {SupplierCommAdminCommonController} from "../supplierCommAdminCommon.controller";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'supplier-comm-admin-chart',
    templateUrl: './chart.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        TipTrimSpaceModule
    ]
})
export class Chart extends SupplierCommAdminCommonController implements OnInit, OnDestroy {
    domain: SupplierCommAdminDomain;

    constructor(supplierCommAdminDomain: SupplierCommAdminDomain, tipSharedService: TipSharedService, protected router: Router) {
        super("commChart", supplierCommAdminDomain, tipSharedService, router);

        this.domain = supplierCommAdminDomain;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    isDeliveryChartDisabled() {
        return this.isFieldReadOnly() || this.domain.currentSelectedRecord.showDelvryChart == 'F';
    }

    isQualityChartDisabled() {
        return this.isFieldReadOnly() || this.domain.currentSelectedRecord.showQualityChart == 'F';
    }
}
