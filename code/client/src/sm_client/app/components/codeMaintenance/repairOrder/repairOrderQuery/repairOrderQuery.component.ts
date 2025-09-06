'use strict';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { Router } from '@angular/router';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { RepairOrderQueryService } from './repairOrderQuery.service';
import {RepairOrderDomain} from '../repairOrder.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { RepairOrderCommonController } from '../repairOrderCommon.controller';
import { CustomerFindFormComponent, CustomerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { RepairOrderListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/repairOrderListRequestDTO.model';
import * as lodash from 'lodash';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'repair-order-query',
	templateUrl: './repairOrderQuery.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    TipDateFieldModule,
    FormsModule,
    CommonModule,
    GenericCodeMaintenanceQueryComponent,
    PartNumberFindFormComponent,
    CustomerFindFormComponent,
    GenericCodeMaintenanceQueryButtonRowComponent,
    TipAttributeDirectivesModule
  ]
  })
export class RepairOrderQuery extends RepairOrderCommonController implements OnInit, OnDestroy {
    angularDataService: AngularDataService;
    vari: any[];
    domain: RepairOrderDomain;
    navigationService: NavigationService;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
	@ViewChild(CustomerFindFormComponent) customerFindFormComponent: CustomerFindFormComponent;
	@ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent: PartNumberFindFormComponent;
    siteCodeList: string[];

    constructor(private repairOrderQueryService: RepairOrderQueryService, repairOrderDomain: RepairOrderDomain, tipSharedService: TipSharedService, protected router: Router) {
        super("repairOrderQuery", repairOrderDomain, tipSharedService, router);
        
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain = repairOrderDomain;
        // Removed UI-Router reference - replaced with NavigationService
        this.vari = this.angularDataService.languageObject;
        this.siteCodeList = [];
        this.domain.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.domain.customerNumberMRUValues = this.angularDataService.getMRUList("customerNumberMRU");
        this.domain.viewOnly = !(this.userData.menuAccessMap.MDfrmRepairOrders953 && this.userData.menuAccessMap.MDfrmRepairOrders953.accessType == 'E');
        this.domain.userData.customerNumber = this.userData.restrictCustomer ? this.userData.restrictCustomer : "";
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        if ( this.domain.userData.partNumber ) {
            this.angularDataService.addMRUEntry( "partNumberMRU", this.domain.userData.partNumber );
        }
        if ( this.domain.userData.customerNumber ) {
            this.angularDataService.addMRUEntry( "customerNumberMRU", this.domain.userData.customerNumber );
        }
        let queryDateCopy = lodash.cloneDeep(this.domain.userData);
        this.convertDataForServer(queryDateCopy);
        let params: RepairOrderListRequestDTO = {
            "repairOrder": {
                "repairNumber":         queryDateCopy.repairNumber,
                "partNumber":           queryDateCopy.partNumber,
                "partRevision":         queryDateCopy.partRevision,
                "serialNumber":         queryDateCopy.serialNumber,
                "problemDescription":   queryDateCopy.problemDescription,
                "customerNumber":       queryDateCopy.customerNumber,
                "serviceRequestNumber": queryDateCopy.serviceRequestNumber,
                "requestType":          queryDateCopy.requestType,
                "dateCreated":          queryDateCopy.dateCreated,
                "dateClosed":           queryDateCopy.dateClosed,
                "resolveByDate":        queryDateCopy.resolveByDate,
                "promiseDate":          queryDateCopy.promiseDate,
                "unitOfMeasure":        queryDateCopy.unitOfMeasure,
                "quantity":             queryDateCopy.quantity,
                "qtyReceived":          queryDateCopy.qtyReceived,
                "qtyShipped":           queryDateCopy.qtyShipped,
                "qtyInWip":             queryDateCopy.qtyInWip,
            },
            "rStatus":              this.domain.userData.active ? "A" : "I",
            "businessUnit":         this.userData.businessUnit,
            "queryLbu":             this.domain.userData.usingChildren
        };
        this.repairOrderQueryService.getRepairOrderList(params)
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'getRepairOrderList: ', data );
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.repairOrderList;
                    this.domain.originalGridData.forEach(item => {
                        this.convertDataForUI(item);
                    });
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.record = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }

    openCustomerFindForm() {
        this.customerFindFormComponent.showFindForm();
    }
     
    customerFindFormGridClickOK(rows: CustomerFindFormEvent) {
        this.domain.userData.customerNumber = rows[0].customer;
    }

    openPartNumberFindForm() {
        this.partNumberFindFormComponent.showFindForm();
    }
     
    partNumberFindFormGridClickOK(rows: PartNumberFindFormEvent) {
        this.domain.userData.partNumber = rows[0].partNumber;
    }
}
