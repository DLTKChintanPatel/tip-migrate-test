// LINT_TAG 8D843CF539F8FF08D9921FBF1671631C0C7F2153DEFE0E482A4AFCCD2955A644
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { CriteriaClassificationCommonController } from '../criteriaClassificationCommon.controller';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {  CriteriaClassificationQueryService } from './criteriaClassificationQuery.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CriteriaClassificationDomain } from '../criteriaClassification.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
	selector: 'criteria-classification-query',
	templateUrl: './criteriaClassificationQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ]
})
export class CriteriaClassificationQuery extends CriteriaClassificationCommonController implements OnInit, OnDestroy {
   
    criteriaClassificationQueryService: CriteriaClassificationQueryService;
    domain: CriteriaClassificationDomain;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(criteriaClassificationQueryService: CriteriaClassificationQueryService, angularDataService: AngularDataService, criteriaClassificationDomain: CriteriaClassificationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router) {        
        super("criteriaClassificationQuery", angularDataService, navigationService, criteriaClassificationDomain, tipSharedService);
     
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
        // TODO: Fix hlog usage - $log.info('clearQuery');
        this.domain.userData = {
            "active":        true,
            "usingChildren": false
        };
    }

    queryData() {
        // TODO: Fix hlog usage - $log.info('queryData');
        let params = {
            "classification":       this.domain.userData.classification,
            "description":          this.domain.userData.description,
            "classCriticalityCode": this.domain.userData.classCriticalityCode,
            "rStatus":              this.domain.userData.active == true ? "A" : "I",
            "businessUnit":         this.userData.businessUnit,
            "queryLbu":             this.domain.userData.usingChildren
        };
        this.criteriaClassificationQueryService.getClassCodeList(params)
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'criteriaClassificationList: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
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
                    this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.criteriaclassification.criteriaclassificationlist')]));
                }
            } );
    }
}

