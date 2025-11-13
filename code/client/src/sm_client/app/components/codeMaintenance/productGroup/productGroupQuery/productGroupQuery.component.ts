'use strict';
import { ProductGroupCommonController } from '../productGroupCommon.controller';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {  PoductGroupQueryService } from './productGroupQuery.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ProductGroupDomain } from '../productGroup.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
	selector: 'product-group-query',
	templateUrl: './productGroupQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class ProductGroupQuery extends ProductGroupCommonController implements OnInit, OnDestroy {
    productGroupQueryService:  PoductGroupQueryService;
    domain: ProductGroupDomain;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(productGroupQueryService:  PoductGroupQueryService, angularDataService: AngularDataService, productGroupDomain: ProductGroupDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super('productGroupQuery', angularDataService, navigationService, productGroupDomain, tipSharedService, router);

        this.productGroupQueryService = productGroupQueryService;
        this.domain = productGroupDomain;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        this.domain.queryData = {};
        this.domain.active = true;
        this.domain.queryData.usingChildren = false;
    }

    queryData() {
        let params = {
            "productGroup":     this.domain.queryData.productGroup,
            "productGroupDesc": this.domain.queryData.productGroupDesc,
            "rstatus":          this.domain.active == true ? "A" : "I",
            "businessUnit":     this.userData.businessUnit,
            "queryLbu":         this.domain.queryData.usingChildren
        };
        this.productGroupQueryService.getProductGroupList( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.productGroupList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = {};
                    this.navToListTab();
                }
            } );
    }
}

