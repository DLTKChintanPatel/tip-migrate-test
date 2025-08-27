import { RouterModule } from '@angular/router';// LINT_TAG 9D13AE2E4054CB66730407AFB73BDFBB6558F63B4F46D63E9149DB345EFEC0C2
'use strict';

import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { FindingCodeDomain } from './findingCode.domain';
import {FindingCodeService} from './findingCode.service';
import { FindingCodeCommonController } from './findingCodeCommon.controller';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
	selector: 'finding-code',
    templateUrl: './findingCode.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],  })
export class FindingCode extends FindingCodeCommonController implements OnInit, OnDestroy {
    findingCodeService: FindingCodeService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: FindingCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    readOnly: boolean;
    constructor(findingCodeService: FindingCodeService, angularDataService: AngularDataService,
        findingCodeDomain: FindingCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("findingCode", findingCodeService,angularDataService,messageDialogBoxService, navigationService, findingCodeDomain, tipSharedService);
        this.findingCodeService = findingCodeService;
        this.angularDataService = angularDataService;
        this.domain = findingCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.setAccess();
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
}
