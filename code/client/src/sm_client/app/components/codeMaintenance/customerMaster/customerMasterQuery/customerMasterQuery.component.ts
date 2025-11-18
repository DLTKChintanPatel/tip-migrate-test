import {Component, OnDestroy, OnInit} from "@angular/core";
import {CustomerMasterDomain} from "../customerMaster.domain";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import {CustomerMasterCommonController} from "../customerMasterCommon.controller";
import { CustomerMasterQueryService } from "./customerMasterQuery.service";
import {triStateCheckBoxToggled} from "../../../../utils/dxUtils/dxCheckboxUtils";
import {CustomerMasterQueryRequestDTO} from "src/sm_client/app/common/dataservice/dto/customerMasterQueryRequestDTO.model";
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'customer-master-query',
    templateUrl: './customerMasterQuery.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceComponent,
        FormsModule,
        CommonModule,
        DxCheckBoxModule,
        TipAttributeDirectivesModule,
        TipTrimSpaceModule,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent
    ]
})
export class CustomerMasterQuery extends CustomerMasterCommonController implements OnInit, OnDestroy {
    customerMasterQueryService: CustomerMasterQueryService;
    domain: CustomerMasterDomain;
    messageDialogBoxService: MessageDialogBoxService;
    customerNumberMRUValues: string[];

    constructor(customerMasterQueryService: CustomerMasterQueryService,
                customerMasterDomain: CustomerMasterDomain, tipSharedService: TipSharedService, router: Router) {
        super("customerMasterQuery", customerMasterDomain, tipSharedService, router);

        this.customerMasterQueryService = customerMasterQueryService;
        this.domain = customerMasterDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.customerNumberMRUValues = this.angularDataService.getMRUList("customerNumberMRU");
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData() : void {
        if (this.domain.queryData.customerNumber) {
            this.angularDataService.addMRUEntry('customerNumberMRU', this.domain.queryData.customerNumber);
        }
        let params : CustomerMasterQueryRequestDTO = {
            "customerNumber":       this.domain.queryData.customerNumber,
            "customerName":         this.domain.queryData.customerName,
            "city":                 this.domain.queryData.city,
            "state":                this.domain.queryData.state,
            "country":              this.domain.queryData.country,
            "hostAddressId":        this.domain.queryData.hostAddressId,
            "appliesToFracas":      this.domain.queryData.appliesToFracas === false ? 'F' : this.domain.queryData.appliesToFracas === true ? "T" : null,
            "issuingAgencyCode":    this.domain.queryData.issuingAgencyCode,
            "enterpriseIdentifier": this.domain.queryData.enterpriseIdentifier,
            "RStatus":              this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":         this.userData.businessUnit,
            "queryLbu":             this.domain.queryData.usingChildren
        };

        this.customerMasterQueryService.getCustomerMasterQueryResult( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.originalGridData = data.customerMasterQueryList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToTab("listTab");
                }
            } );
    }

    checkBoxToggled(event : any) : void {
        triStateCheckBoxToggled(event);
    }

}