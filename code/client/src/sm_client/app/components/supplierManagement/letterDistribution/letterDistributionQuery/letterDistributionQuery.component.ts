// LINT_TAG F5747BCAF8F63889CDB288A11CC82E5273E649524267F583A4C5EE6B2E995D82
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { LetterDistributionCommonController } from '../letterDistributionCommon.controller';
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
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
@Component({
    selector: 'letter-distribution-query',
    templateUrl: './letterDistributionQuery.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceComponent,
        FormsModule,
        CommonModule,
        DxCheckBoxModule,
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

    constructor(letterDistributionDomain: LetterDistributionDomain, letterDistributionService: LetterDistributionService, letterDistributionQueryService: LetterDistributionQueryService, tipSharedService: TipSharedService) {
        super("letterdistributionquery", letterDistributionDomain, letterDistributionService, tipSharedService);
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
        // TODO: Fix hlog usage - $log.info('queryData');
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
                // TODO: Fix hlog usage - $log.info('letterDistributionList: ', data);
                if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.srLetterDistributionList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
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
