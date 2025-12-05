'use strict';
import { CriteriaClassificationCommonController } from '../criteriaClassificationCommon.controller';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {  CriteriaClassificationQueryService } from './criteriaClassificationQuery.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CriteriaClassificationDomain } from '../criteriaClassification.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
	selector: 'criteria-classification-query',
	templateUrl: './criteriaClassificationQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class CriteriaClassificationQuery extends CriteriaClassificationCommonController implements OnInit, OnDestroy {
   
    criteriaClassificationQueryService: CriteriaClassificationQueryService;
    domain: CriteriaClassificationDomain;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(criteriaClassificationQueryService: CriteriaClassificationQueryService, angularDataService: AngularDataService, criteriaClassificationDomain: CriteriaClassificationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {        
        super("criteriaClassificationQuery", angularDataService, navigationService, criteriaClassificationDomain, tipSharedService, router);
     
        this.criteriaClassificationQueryService = criteriaClassificationQueryService;
        this.domain = criteriaClassificationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        this.domain.queryData = {
            "active":        true,
            "usingChildren": false
        };
    }

    queryData() {
        let params = {
            "classification":       this.domain.queryData.classification,
            "description":          this.domain.queryData.description,
            "classCriticalityCode": this.domain.queryData.classCriticalityCode,
            "rStatus":              this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":         this.userData.businessUnit,
            "queryLbu":             this.domain.queryData.usingChildren
        };
        this.criteriaClassificationQueryService.getClassCodeList(params)
            .subscribe( data => {
                if ( data.message ) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.classCodeList != null) {
                        this.domain.originalGridData =  data.classCodeList;
                    } else {
                        this.domain.originalGridData = [];
                    }
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.navToList();
                }
            } );
    }
}

