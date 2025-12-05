'use strict';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ViewTransactionsDomain } from './viewTransactions.domain';
import { ViewTransactionsService } from './viewTransactions.service';
import { ViewTransactionsCommonController } from './viewTransactionsCommon.controller';

@Component({
    selector: 'view-transactions',
    templateUrl: './viewTransactions.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
})
export class ViewTransactionsComponent extends ViewTransactionsCommonController implements OnInit, OnDestroy {
    screenIsViewOnly: boolean;
    
    constructor(public domain: ViewTransactionsDomain,
        public navigationService: NavigationService, public tipSharedService: TipSharedService,
        public viewTransactionsService: ViewTransactionsService, router: Router) {
        super("viewTransactions", navigationService, domain, tipSharedService, viewTransactionsService, router);

        this.screenIsViewOnly = true;
        if (this.userData.menuAccessMap.TCMfrmViewTransactions998 && this.userData.menuAccessMap.TCMfrmViewTransactions998.accessType == 'E') {
            this.screenIsViewOnly = false;
        }
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    printMaterialLabel() {
        if (this.objectIsEmpty(this.domain.currentSelectedRecord)) {
            return;
        }
        if (this.domain.currentSelectedRecord.statusType == "OUT") {
            this.domain.dispatchEvent('PRINT_LABEL');
            return;
        }
        this.domain.dispatchEvent('PRINT_LABEL');
        return;
    }

    allowViewOverride() {
        return this.domain.viewTransactionsListGridData && this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.tcmTransactionPk;
    }

    showViewOverrideList() {
        this.domain.dispatchEvent('VIEW_OVERRIDE');
    }
}

export default ViewTransactionsComponent;
