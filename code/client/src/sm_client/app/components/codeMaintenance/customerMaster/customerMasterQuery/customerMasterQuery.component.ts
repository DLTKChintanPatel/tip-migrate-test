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
@Component({
    selector: 'customer-master-query',
    templateUrl: './customerMasterQuery.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceComponent,
        FormsModule,
        CommonModule,
        DxCheckBoxModule,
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
        if (this.domain.userData.customerNumber) {
            this.angularDataService.addMRUEntry('customerNumberMRU', this.domain.userData.customerNumber);
        }
        let params : CustomerMasterQueryRequestDTO = {
            "customerNumber":       this.domain.userData.customerNumber,
            "customerName":         this.domain.userData.customerName,
            "city":                 this.domain.userData.city,
            "state":                this.domain.userData.state,
            "country":              this.domain.userData.country,
            "hostAddressId":        this.domain.userData.hostAddressId,
            "appliesToFracas":      this.domain.userData.appliesToFracas === false ? 'F' : this.domain.userData.appliesToFracas === true ? "T" : null,
            "issuingAgencyCode":    this.domain.userData.issuingAgencyCode,
            "enterpriseIdentifier": this.domain.userData.enterpriseIdentifier,
            "RStatus":              this.domain.userData.active == true ? "A" : "I",
            "businessUnit":         this.userData.businessUnit,
            "queryLbu":             this.domain.userData.usingChildren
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

}// Missing CommonModule export
