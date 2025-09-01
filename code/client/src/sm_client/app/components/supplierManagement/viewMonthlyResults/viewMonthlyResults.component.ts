import { RouterModule } from '@angular/router';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
// TODO: Fix hlog import - import $log from "hlog";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ViewMonthlyResultsCommonController } from "./viewMonthlyResultsCommon.controller";
import { ViewMonthlyResultsDomain } from "./viewMonthlyResults.domain";
import { ViewMonthlyResultsService } from "./viewMonthlyResults.service";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";

@Component({
    selector: 'view-monthly-results',
    templateUrl: './viewMonthlyResults.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],})

export class ViewMonthlyResults extends ViewMonthlyResultsCommonController implements OnInit, OnDestroy{
    viewMonthlyResultsService: ViewMonthlyResultsService;
    angularDataService: AngularDataService;
    domain: ViewMonthlyResultsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    userCanEdit: boolean;

    constructor(viewMonthlyResultsService: ViewMonthlyResultsService, angularDataService: AngularDataService, viewMonthlyResultsDomain: ViewMonthlyResultsDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super("viewMonthlyResults", angularDataService, navigationService, viewMonthlyResultsDomain, tipSharedService, viewMonthlyResultsService);
        
        this.viewMonthlyResultsService = viewMonthlyResultsService;
        this.angularDataService = angularDataService;
        this.domain = viewMonthlyResultsDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        if (!this.userData.menuAccessMap.SRfrmViewMonthly3) {
            this.userCanEdit = false;
            this.warningMessage = "You are not authorized to access View Monthly Results";
            this.router.navigate(['error'], { queryParams: { "data": this.warningMessage } });
        } else if (this.userData.menuAccessMap.SRfrmViewMonthly3.accessType == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        // TODO: Fix hlog usage - $log.info("SRfrmViewMonthly3: " + this.userData.menuAccessMap.SRfrmViewMonthly3.accessType);

        if (this.userData.restrictSupplier) {
            this.userCanEdit = false;
        }
        let self = this;
        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            self.vari = self.angularDataService.returnLanguage();
        });
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    moveToFirst() {
        this.viewMonthlyResultsService.supplierIndex = 0;
        this.viewMonthlyResultsService.currentlySelectedSupplierRow = this.viewMonthlyResultsService.sortedFilteredSupplierList[this.viewMonthlyResultsService.supplierIndex];
        this.selectPOLine(this.viewMonthlyResultsService.sortedFilteredSupplierList[this.viewMonthlyResultsService.supplierIndex]);
        this.domain.dispatchEvent('SELECTED_SUPPLIER_CHANGED');
    }
    
    movePrev() {
        if (this.viewMonthlyResultsService.supplierIndex > 0) {
            this.viewMonthlyResultsService.supplierIndex--;
            this.viewMonthlyResultsService.currentlySelectedSupplierRow = this.viewMonthlyResultsService.sortedFilteredSupplierList[this.viewMonthlyResultsService.supplierIndex];
            this.selectPOLine(this.viewMonthlyResultsService.sortedFilteredSupplierList[this.viewMonthlyResultsService.supplierIndex]);
            this.domain.dispatchEvent('SELECTED_SUPPLIER_CHANGED');
        }
    }

    moveNext() {
        if (this.viewMonthlyResultsService.supplierIndex < this.viewMonthlyResultsService.sortedFilteredSupplierList.length - 1) {
            this.viewMonthlyResultsService.supplierIndex++;
            this.viewMonthlyResultsService.currentlySelectedSupplierRow = this.viewMonthlyResultsService.sortedFilteredSupplierList[this.viewMonthlyResultsService.supplierIndex];
            this.selectPOLine(this.viewMonthlyResultsService.sortedFilteredSupplierList[this.viewMonthlyResultsService.supplierIndex]);
            this.domain.dispatchEvent('SELECTED_SUPPLIER_CHANGED');
        }
    }

    moveToLast() {
        if (this.viewMonthlyResultsService.sortedFilteredSupplierList.length - 1 > 0) {
            this.viewMonthlyResultsService.supplierIndex = this.viewMonthlyResultsService.sortedFilteredSupplierList.length - 1;
            this.viewMonthlyResultsService.currentlySelectedSupplierRow = this.viewMonthlyResultsService.sortedFilteredSupplierList[this.viewMonthlyResultsService.supplierIndex];
            this.selectPOLine(this.viewMonthlyResultsService.sortedFilteredSupplierList[this.viewMonthlyResultsService.supplierIndex]);
            this.domain.dispatchEvent('SELECTED_SUPPLIER_CHANGED');
        }
    }

    allowPrev() {
        return this.viewMonthlyResultsService.sortedFilteredSupplierList && this.viewMonthlyResultsService.sortedFilteredSupplierList.length > 1 &&  this.viewMonthlyResultsService.supplierIndex > 0;
    }

    allowNext() {
        return this.viewMonthlyResultsService.sortedFilteredSupplierList && this.viewMonthlyResultsService.sortedFilteredSupplierList.length > 1 &&  this.viewMonthlyResultsService.supplierIndex < this.viewMonthlyResultsService.sortedFilteredSupplierList.length - 1;
    }

    trackTabBy(index: number, item: TabInfo) {
		return item.url;
	}
}
