'use strict';
import { LetterDistributionCommonController } from '../letterDistributionCommon.controller';
import { Router } from '@angular/router';
import { LetterDistributionQueryService } from './letterDistributionQuery.svc';
import { LetterDistributionService } from '../letterDistribution.svc';
import { LetterDistributionDomain } from '../letterDistribution.domain';
import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { SrLetterDistributionListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/srLetterDistributionListRequestDTO.model';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
@Component({
    selector: 'letter-distribution-query',
    templateUrl: './letterDistributionQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        TipAttributeDirectivesModule,
        TipTrimSpaceModule,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        SupplierFindFormComponent
    ]
})
export class LetterDistributionQueryComponent extends LetterDistributionCommonController implements OnInit, OnDestroy {
    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
        this.supplierFindForm.componentSetter(element);
    }
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    letterDistributionQueryService: LetterDistributionQueryService;

    constructor(letterDistributionDomain: LetterDistributionDomain, letterDistributionService: LetterDistributionService, letterDistributionQueryService: LetterDistributionQueryService, tipSharedService: TipSharedService, router: Router) {
        super("letterdistributionquery", letterDistributionDomain, letterDistributionService, tipSharedService, router);
        this.letterDistributionQueryService = letterDistributionQueryService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.clearQueryData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData() {
        let params: SrLetterDistributionListRequestDTO = {
            "rStatus":              this.domain.queryData.active ? "A" : "I",
            "businessUnit":         this.userData.businessUnit,
            "distributionName":     this.domain.queryData.distributionName,
            "distributionDesc":     this.domain.queryData.description,
            "supplier":             this.domain.queryData.supplier,
            "supplierType":         this.domain.queryData.supplierType.vendorType ? this.domain.queryData.supplierType.vendorType : "",
            "srCategory":           this.domain.queryData.srCategory.srCategory ? this.domain.queryData.srCategory.srCategory : "",
            "printGroup":           this.domain.queryData.printGroup,
            "mrpStatus":            this.domain.queryData.mrpStatus,
            "automateDistribution": (this.domain.queryData.automateDistribution == true || this.domain.queryData.automateDistribution == false)
                                    ? ((this.domain.queryData.automateDistribution == true) ? "T" : "F")
                                    : undefined,
            "allowMaxRecordsLimit": true,
            "queryLbu":             this.domain.queryData.usingChildren,
        };
        this.letterDistributionQueryService.getLetterDistributionList(params)
            .subscribe(data => {
                if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.srLetterDistributionList;
                    this.domain.currentGridResults = data.srLetterDistributionList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = data.srLetterDistributionList && data.srLetterDistributionList.length > 0 ? data.srLetterDistributionList[0] : null;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }

    openSupplierFindForm() {
        this.supplierFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    supplierFindFormGridClickOK(supplierRowData: SupplierFindFormEvent) {
        this.domain.queryData.supplier = supplierRowData[0].supplierNumber;
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
