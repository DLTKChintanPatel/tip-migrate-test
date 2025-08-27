// LINT_TAG 1BADAA88F27711F3C759BAB524418E4E4BF90C06ACDFE243BEC98BC13D0D09A1
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { ProductGroupCommonController } from '../productGroupCommon.controller';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {  PoductGroupQueryService } from './productGroupQuery.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ProductGroupDomain } from '../productGroup.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
	selector: 'product-group-query',
	templateUrl: './productGroupQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ]
})

export class ProductGroupQuery extends ProductGroupCommonController implements OnInit, OnDestroy {

    productGroupQueryService:  PoductGroupQueryService;
    domain: ProductGroupDomain;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(productGroupQueryService:  PoductGroupQueryService, angularDataService: AngularDataService, productGroupDomain: ProductGroupDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super('productGroupQuery', angularDataService, navigationService, productGroupDomain, tipSharedService);

        this.productGroupQueryService = productGroupQueryService;
        this.domain = productGroupDomain;
        this.messageDialogBoxService = messageDialogBoxService;

        this.subscribeToEventQueueService(tipSharedService.appDomain,  'RECORD_CHANGED', ()=> {
            // TODO: Fix hlog usage - $log.info( 'recordChanged' );
        } );
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        // TODO: Fix hlog usage - $log.info( 'clearQuery' );
        this.domain.queryData = {};
        this.domain.active = true;
        this.domain.queryData.usingChildren = false;
    }

    queryData() {
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        let params = {
            "productGroup":     this.domain.queryData.productGroup,
            "productGroupDesc": this.domain.queryData.productGroupDesc,
            "rstatus":          this.domain.active == true ? "A" : "I",
            "businessUnit":     this.userData.businessUnit,
            "queryLbu":         this.domain.queryData.usingChildren
        };
        this.productGroupQueryService.getProductGroupList( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'productGroupList: ', data );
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

