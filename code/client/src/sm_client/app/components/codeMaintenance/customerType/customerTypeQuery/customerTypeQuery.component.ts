// LINT_TAG AD71D4C785453DD6572D712D65E0624597B5B2876D78C9849029F918E6C5A368
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { Component, OnDestroy, OnInit, Inject } from '@angular/core';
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
        DxCheckBoxModule,        FormsModule
    ]
})

export class CustomerTypeQuery extends CustomerTypeCommonController implements OnInit, OnDestroy {
    customerTypeQueryService: CustomerTypeQueryService;
    angularDataService: AngularDataService;
    domain: CustomerTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    constructor(customerTypeQueryService: CustomerTypeQueryService, angularDataService: AngularDataService, customerTypeDomain: CustomerTypeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router){
        super('customerTypeQuery', angularDataService, navigationService, customerTypeDomain, tipSharedService);
        
        this.customerTypeQueryService = customerTypeQueryService;
        this.angularDataService = angularDataService;
        this.domain = customerTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        if(!tipSharedService.stateInfoService.getPreviousState().includes('app.codemaintenance.customertype')) {
            this.domain.clear();
        }
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        // TODO: Fix hlog usage - $log.info('clearQuery');
        this.domain.userData = {
            active:        true,
            usingChildren: false,
            customerType: "",
            customerTypeDesc: "",
        };
    }

    queryData() {
        // TODO: Fix hlog usage - $log.info('queryData');
        let params : CustomerTypeListRequestDTO= {
            customerType:     this.domain.userData.customerType,
            customerTypeDesc: this.domain.userData.customerTypeDesc,
            rStatus:          this.domain.userData.active == true ? "A" : "I",
            businessUnit:     this.userData.businessUnit,
            queryLbu:         this.domain.userData.usingChildren
        };
        this.customerTypeQueryService.getCustomerTypeList(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('customerTypeList: ', data);
                if ( data?.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.customerTypeList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.customertype.customertypelist')]));
                }
            } );
    }
}
