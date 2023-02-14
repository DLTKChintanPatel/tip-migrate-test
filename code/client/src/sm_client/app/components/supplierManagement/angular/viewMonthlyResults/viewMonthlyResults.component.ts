import { Component, OnDestroy, OnInit } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { ViewMonthlyResultsCommonController } from "./viewMonthlyResultsCommon.controller";
import { ViewMonthlyResultsDomain } from "./viewMonthlyResults.domain";
import { ViewMonthlyResultsService } from "./viewMonthlyResults.service";
import { TabInfo } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { MessageDialogBoxAngularService } from "../../../messageDialogBoxAngular/messageDialogBoxAngular.service";

@Component({
    selector: 'view-monthly-results',
    templateUrl: './viewMonthlyResults.html',
})

export class ViewMonthlyResults extends ViewMonthlyResultsCommonController implements OnInit, OnDestroy{
    viewMonthlyResultsService: ViewMonthlyResultsService;
    dataService: DataService;
    domain: ViewMonthlyResultsDomain;
    messageDialogBoxAngularService: MessageDialogBoxAngularService;
    uiRouter: UIRouter;
    vari: any[];
    //currentShipmentIndex: number;
    userCanEdit: boolean;

    constructor(viewMonthlyResultsService: ViewMonthlyResultsService, dataService: DataService, viewMonthlyResultsDomain: ViewMonthlyResultsDomain,
                messageDialogBoxAngularService: MessageDialogBoxAngularService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("viewMonthlyResults", dataService, uiRouter, viewMonthlyResultsDomain, tipSharedService, viewMonthlyResultsService);
        
        this.viewMonthlyResultsService = viewMonthlyResultsService;
        this.dataService = dataService;
        this.domain = viewMonthlyResultsDomain;
        this.messageDialogBoxAngularService = messageDialogBoxAngularService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;

        //this.currentShipmentIndex = 0;
        //this.purchaseData = this.viewMonthlyResultsService.purchaseData;
        //this.gridViewDataGrid = this.viewMonthlyResultsService.gridViewDataGrid;

        if (!this.userData.menuAccessMap.SRfrmViewMonthly3) {
            this.userCanEdit = false;
            this.warningMessage = "You are not authorized to access View Monthly Results";
            this.uiRouter.stateService.go('error', { "data": this.warningMessage });
        } else if (this.userData.menuAccessMap.SRfrmViewMonthly3.accessType == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        $log.info("SRfrmViewMonthly3: " + this.userData.menuAccessMap.SRfrmViewMonthly3.accessType);

        if (this.userData.restrictSupplier) {
            this.userCanEdit = false;
        }
        let self = this;
        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            self.vari = self.dataService.returnLanguage();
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

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxAngularService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    trackTabBy(index: number, item: TabInfo) {
		return item.url;
	}
}