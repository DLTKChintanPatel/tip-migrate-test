import { RouterModule } from '@angular/router';// LINT_TAG 716598364DE26F2692FB500AC94E6D8FD74825BAE35A65E025D31BE2EAA38600
'use strict';

import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
// MIGRATION: UI-Router removed, using NavigationService
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { MDCategoryCodeDomain } from './mdCategoryCode.domain';
import {MDCategoryCodeService} from './mdCategoryCode.service';
import { MDCategoryCodeCommonController } from './mdCategoryCodeCommon.controller';

@Component({
	selector: 'md-category-code',
    templateUrl: './mdCategoryCode.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],  })
  export class MDCategoryCode extends MDCategoryCodeCommonController implements OnInit, OnDestroy {
    mdCategoryCodeService: MDCategoryCodeService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: MDCategoryCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    readOnly: boolean;
    constructor(mdCategoryCodeService: MDCategoryCodeService, angularDataService: AngularDataService,
        mdCategoryCodeDomain: MDCategoryCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("mdCategoryCode", mdCategoryCodeService,angularDataService,messageDialogBoxService, navigationService, mdCategoryCodeDomain, tipSharedService);
        this.domain = mdCategoryCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.mdCategoryCodeService = mdCategoryCodeService;
        this.vari = this.angularDataService.returnLanguage();
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = true;
        this.domain.saveDataDisable = true;
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });
    }

    getLoginIdRelationByModule(allRelations, module) {
        let relationForModule = allRelations.filter(relation => {
            return relation.appliesToModule == module;
        });
        return relationForModule;
    }
}
