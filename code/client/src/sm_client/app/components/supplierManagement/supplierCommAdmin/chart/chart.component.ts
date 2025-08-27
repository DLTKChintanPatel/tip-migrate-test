// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import {Component, OnDestroy, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {SupplierCommAdminDomain} from '../supplierCommAdmin.domain';
import {SupplierCommAdminCommonController} from "../supplierCommAdminCommon.controller";

@Component({
    selector: 'supplier-comm-admin-chart',
    templateUrl: './chart.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],})
export class Chart extends SupplierCommAdminCommonController implements OnInit, OnDestroy {
    domain: SupplierCommAdminDomain;

    constructor(supplierCommAdminDomain: SupplierCommAdminDomain, tipSharedService: TipSharedService) {
        super("commChart", supplierCommAdminDomain, tipSharedService);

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
