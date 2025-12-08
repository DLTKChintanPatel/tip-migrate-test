'use strict';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import  MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { DesignAuthorityDomain } from './../designAuthority.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DesignAuthorityQueryService } from './designAuthorityQuery.service';
import { DesignAuthorityCommonController } from '../designAuthorityCommon.controller';
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'design-authority-query',
    templateUrl: './designAuthorityQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class DesignAuthorityQuery extends DesignAuthorityCommonController implements OnInit, OnDestroy {
    designAuthorityQueryService: DesignAuthorityQueryService;
    angularDataService: AngularDataService;
    domain: DesignAuthorityDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];

    constructor(designAuthorityQueryService: DesignAuthorityQueryService, angularDataService: AngularDataService, designAuthorityDomain: DesignAuthorityDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super('designAuthorityQuery', angularDataService, navigationService, designAuthorityDomain, tipSharedService, router);

        this.designAuthorityQueryService = designAuthorityQueryService;
        this.angularDataService = angularDataService;
        this.domain = designAuthorityDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }
 
    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        this.domain.queryData = {
            designAuthority: null,
            description: null,
            usingChildren: false,
        };
        this.domain.active = true;
    }

    queryData() {
        let params = {
            "designAuthority": this.domain.queryData.designAuthority,
            "description":     this.domain.queryData.description,
            "rStatus":         this.domain.active == true ? "A" : "I",
            "businessUnit":    this.userData.businessUnit,
            "queryLbu":        this.domain.queryData.usingChildren
        };
        this.designAuthorityQueryService.getDesignAuthorityList( params ).toPromise()
            .then( data => {
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.designAuthorityList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }
}