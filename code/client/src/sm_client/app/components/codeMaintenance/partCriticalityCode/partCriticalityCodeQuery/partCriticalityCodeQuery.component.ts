'use strict';

import { Component, OnDestroy, OnInit } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PartCriticalityCodeCommonController } from '../partCriticalityCodeCommon.controller';
import { PartCriticalityCodeQueryService } from './partCriticalityCodeQuery.service';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {PartCriticalityCodeDomain } from '../partCriticalityCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { PartCriticalityCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/partCriticalityCodeListRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'part-criticality-code-query',
    templateUrl: './partCriticalityCodeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class PartCriticalityCodeQuery extends PartCriticalityCodeCommonController implements OnInit, OnDestroy {
    partCriticalityCodeQueryService: PartCriticalityCodeQueryService;
    angularDataService: AngularDataService;
    domain: PartCriticalityCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];

    constructor(partCriticalityCodeQueryService: PartCriticalityCodeQueryService, angularDataService: AngularDataService, partCriticalityCodeDomain: PartCriticalityCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("partCriticalityCodeQuery", angularDataService, navigationService, partCriticalityCodeDomain, tipSharedService, router);
        
        this.partCriticalityCodeQueryService = partCriticalityCodeQueryService;
        this.angularDataService = angularDataService;
        this.domain = partCriticalityCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject

        if(!tipSharedService.stateInfoService.getPreviousState().includes('/app/codemaintenance/partcriticalitycode')) {
            this.domain.clear();
            this.setAccess();
        }
        
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    
    clearQuery() {
        this.domain.query = {
            "active":        true,
            "usingChildren": false,
            "partCriticalityCode": null,
            "partCriticalityDesc": null,
        };
    }

    query() {
        let params : PartCriticalityCodeListRequestDTO = {
            partCriticalityCode: this.domain.query.partCriticalityCode,
            partCriticalityDesc: this.domain.query.partCriticalityDesc,
            RStatus:             this.domain.query.active == true ? "A" : "I",
            businessUnit:        this.userData.businessUnit,
            queryLbu:            this.domain.query.usingChildren
        };
        this.partCriticalityCodeQueryService.listPartCriticalities( params )
            .subscribe(data => {
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.partCriticalityList != null) {
                        this.domain.originalGridData = data.partCriticalityList;
                    } else {
                        this.domain.originalGridData = [];
                    }
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.navigate(['/app/codemaintenance/partcriticalitycode/partcriticalitycodelist']);
                }
            });
    }
}
