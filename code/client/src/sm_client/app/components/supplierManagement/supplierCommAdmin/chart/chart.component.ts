// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { ChartService } from './chart.service';
import { SupplierCommAdminDomain } from '../supplierCommAdmin.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {SupplierCommAdminCommonController} from "../supplierCommAdminCommon.controller";

@Component({
    selector: 'supplier-comm-admin-chart',
    templateUrl: './chart.html'
})
export class Chart extends SupplierCommAdminCommonController implements OnInit, OnDestroy {
    domain: SupplierCommAdminDomain;

    constructor(supplierCommAdminFormViewService: ChartService, dataService: DataService,
                supplierCommAdminDomain: SupplierCommAdminDomain, messageDialogBoxService: MessageDialogBoxService,
                uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("supplierCommAdminFormView", dataService, uiRouter, supplierCommAdminDomain, tipSharedService);

        this.domain = supplierCommAdminDomain;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    isDeliveryChartDisabled() {
        return this.isFieldReadOnly() || this.domain.commAdminData.showDelvryChart == 'F';
    }

    isQualityChartDisabled() {
        return this.isFieldReadOnly() || this.domain.commAdminData.showQualityChart == 'F';
    }
}
