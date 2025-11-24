'use strict';
import {Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {ProcessMonthlyResultsDomain} from './processMonthlyResults.domain';
import {ProcessMonthlyResultsCommonController} from "./processMonthlyResultsCommon.controller";
import { ProcessMonthlyResultsService } from './processMonthlyResults.service';
import {PartNumberFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import {SupplierFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component";
import {CommodityFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component";
import {LazyLoadedChildHelper} from "../../sharedTools/LazyLoadedChildHelper";
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipAttributeDirectivesModule } from '../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from '../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'process-monthly-results',
    templateUrl: './processMonthlyResults.html',
    standalone: true,
    imports: [
        FormsModule,
        CommonModule,
        RouterModule,
        GenericCodeMaintenanceTabsComponent,
        SupplierFindFormComponent,
        PartNumberFindFormComponent,
        CommodityFindFormComponent,
        TipAttributeDirectivesModule,
        TipTrimSpaceModule
    ]
})
export class ProcessMonthlyResults extends ProcessMonthlyResultsCommonController implements OnInit, OnDestroy{
    processMonthlyResultsService: ProcessMonthlyResultsService;
    domain: ProcessMonthlyResultsDomain;

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    commodityFindForm = new LazyLoadedChildHelper<CommodityFindFormComponent>();

    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(e);
    }
    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(e: SupplierFindFormComponent) {
        this.supplierFindForm.componentSetter(e);
    }
    @ViewChild(CommodityFindFormComponent) set commodityFindFormInit(e: CommodityFindFormComponent) {
        this.commodityFindForm.componentSetter(e);
    }
    constructor(processMonthlyResultsService: ProcessMonthlyResultsService, processMonthlyResultsDomain: ProcessMonthlyResultsDomain,
                tipSharedService: TipSharedService, public navigationService: NavigationService, protected router: Router) {
        super("processmonthlyresults", processMonthlyResultsDomain, tipSharedService, router);

        this.domain = processMonthlyResultsDomain;
        this.processMonthlyResultsService = processMonthlyResultsService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        let currDate = new Date();
        this.domain.ratingMonth = (currDate.getMonth() == 0) ? 12 : currDate.getMonth();
        this.domain.ratingYear = (currDate.getMonth() == 0) ? currDate.getFullYear() - 1 : currDate.getFullYear();
        if (!this.domain.resultType) {
            this.domain.resultType = 'bySupplier';
            this.domain.currentResultType = 'bySupplier';
        }
        this.setToFromDates();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    openAmSupplierFindForm() : void {
        this.supplierFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    supplierFindFormGridClickOK(supplierRowData) : void {
        this.domain.supplier = supplierRowData[0].supplierNumber;
        this.findSupplier(this.domain.supplier);
    }

    openPartNumberFindForm() : void {
        this.partNumberFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    partNumberFindFormGridClickOK ( rowData ) : void {
        if (rowData && rowData[0] && rowData[0].partNumber) {
            this.domain.partNumber = rowData[0].partNumber;
        }
    }

    openCommodityCodeFindForm() : void {
        this.commodityFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    commodityFindFormGridClickOK(selectedRow) :void {
        if (selectedRow && selectedRow[0].commRefNum) {
            this.domain.commodityCode = selectedRow[0].commRefNum;
        }
    }
}
