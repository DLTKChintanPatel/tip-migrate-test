// LINT_TAG EEDDEF7EBFA2C3F750A2CB5627278A84B4D6708B8B766FB3C1868E3F17B8D5FF
'use strict';
import { Component, Inject, OnInit, OnDestroy } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { UIRouter } from '@uirouter/angular';
import { TitleOccupationQueryService } from './titleOccupationQuery.service';
import { TitleOccupationDomain } from '../titleOccupation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { TitleOccupationCommonController } from '../titleOccupationCommon.controller';
import {dataServiceProvider} from '../../../../common/ajs-upgraded-providers';
import { TitleOccupationQueryRequestDTO } from '../../../../common/dataservice/dto/titleOccupationQueryRequestDTO.model';
@Component({
	selector: 'title-occupation-query',
	templateUrl: './titleOccupationQuery.html',
    providers: [dataServiceProvider]
  })
export class TitleOccupationQuery extends TitleOccupationCommonController implements OnInit, OnDestroy {
    titleOccupationQueryService: TitleOccupationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: TitleOccupationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    titleOccupationQuery: any;

    constructor(titleOccupationQueryService: TitleOccupationQueryService, angularDataService: AngularDataService, 
        titleOccupationDomain: TitleOccupationDomain, messageDialogBoxService: MessageDialogBoxService, 
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("titleOccupationQuery", angularDataService, uiRouter, titleOccupationDomain, tipSharedService);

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
