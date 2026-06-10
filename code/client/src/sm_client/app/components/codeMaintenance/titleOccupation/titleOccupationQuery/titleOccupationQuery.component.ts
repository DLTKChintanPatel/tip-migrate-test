'use strict';
import { Component, Inject, OnInit, OnDestroy } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TitleOccupationQueryService } from './titleOccupationQuery.service';
import { TitleOccupationDomain } from '../titleOccupation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { TitleOccupationCommonController } from '../titleOccupationCommon.controller';
import { TitleOccupationQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/titleOccupationQueryRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';

@Component({
	selector: 'title-occupation-query',
	templateUrl: './titleOccupationQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        CapitalizeDirective
    ]
})
export class TitleOccupationQuery extends TitleOccupationCommonController implements OnInit, OnDestroy {
    titleOccupationQueryService: TitleOccupationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: TitleOccupationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    titleOccupationQuery: any;

    constructor(titleOccupationQueryService: TitleOccupationQueryService, angularDataService: AngularDataService, 
        titleOccupationDomain: TitleOccupationDomain, messageDialogBoxService: MessageDialogBoxService, 
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("titleOccupationQuery", angularDataService, navigationService, titleOccupationDomain, tipSharedService, router);

        this.titleOccupationQueryService = titleOccupationQueryService;
        this.domain = titleOccupationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        this.initializeVariables();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    initializeVariables() {
        this.titleOccupationQuery = {
            "includeChildBU": false
        };
    }

    clear() {
        this.initializeVariables();
        this.domain.active = true;
    }

    performQuery() {
        let params: TitleOccupationQueryRequestDTO = {
            "personnelTitle":     this.titleOccupationQuery.personnelTitle,
            "personnelTitleDesc": this.titleOccupationQuery.personnelTitleDesc,
            "rStatus":            this.domain.active == true
                ? "A"
                : (this.domain.active == false ? "I" : this.domain.active),
            "includeChildBU": this.titleOccupationQuery.includeChildBU
        };

        this.titleOccupationQueryService.getTitleOccupationQueryResult(params)
        .subscribe(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.personnelTitleList) {
                    this.domain.titleOccupationGridData = data.personnelTitleList;
                } else {
                    this.domain.titleOccupationGridData = [];
                }
                this.domain.gridSettings = {};
                if (this.domain.titleOccupationGridData.length == 1 && !this.domain.active) {
                    this.domain.currentSelectedTitleOccupationRecord = this.domain.titleOccupationGridData[0];
                    this.navToFormViewTab();
                } else {
                    this.domain.currentSelectedTitleOccupationRecord = {};
                    this.navToListTab();
                }
            }
        });
    }
}
