'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { Component, OnDestroy, OnInit, signal, ChangeDetectionStrategy } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CustomerTypeCommonController } from '../customerTypeCommon.controller';
import { CustomerTypeQueryService } from './customerTypeQuery.service';
import { CustomerTypeDomain } from '../customerType.domain';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import { CustomerTypeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customerTypeListRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'customer-type-query',
    templateUrl: './customerTypeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class CustomerTypeQuery extends CustomerTypeCommonController implements OnInit, OnDestroy {
    customerTypeQueryService: CustomerTypeQueryService;
    angularDataService: AngularDataService;
    domain: CustomerTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    queryData = signal<any>({
        customerType: '',
        customerTypeDesc: '',
        usingChildren: false
    });
    active = signal<boolean>(true);

    constructor(customerTypeQueryService: CustomerTypeQueryService, angularDataService: AngularDataService, customerTypeDomain: CustomerTypeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router){
        super('customerTypeQuery', angularDataService, navigationService, customerTypeDomain, tipSharedService, router);

        this.customerTypeQueryService = customerTypeQueryService;
        this.angularDataService = angularDataService;
        this.domain = customerTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;

        if(!tipSharedService.stateInfoService.getPreviousState().includes('/app/codemaintenance/customertype')) {
            this.domain.clear();
        }
    }

    ngOnInit(): void {
        super.onInit();
        this.queryData.set(this.domain.queryData || {
            customerType: '',
            customerTypeDesc: '',
            usingChildren: false
        });
        this.active.set(this.domain.queryData?.active !== undefined ? this.domain.queryData.active : true);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    updateQueryDataProperty(property: string, value: any): void {
        this.queryData.update(q => {
            q[property] = value;
            return q;
        });
    }

    updateActiveStatus(value: boolean): void {
        this.active.set(value);
    }

    onQueryDataChange(property: string, event: any, isCheckbox: boolean = false): void {
        if (isCheckbox) {
            this.updateQueryDataProperty(property, event.value);
        } else {
            this.updateQueryDataProperty(property, event);
        }
    }

    clearQuery() {
        this.queryData.set({
            customerType: '',
            customerTypeDesc: '',
            usingChildren: false
        });
        this.active.set(true);
        this.domain.queryData = { ...this.queryData(), active: true };
    }

    runQuery() {
        this.domain.queryData = { ...this.queryData(), active: this.active() };

        let params: CustomerTypeListRequestDTO = {
            customerType:     this.queryData().customerType,
            customerTypeDesc: this.queryData().customerTypeDesc,
            rStatus:          this.active() ? "A" : "I",
            businessUnit:     this.userData.businessUnit,
            queryLbu:         this.queryData().usingChildren
        };
        this.customerTypeQueryService.getCustomerTypeList(params)
            .subscribe(data => {
                if (data?.message) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.customerTypeList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.navigate(['/app/codemaintenance/customertype/customertypelist']);
                }
            });
    }
}
