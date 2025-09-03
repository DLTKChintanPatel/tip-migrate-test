// LINT_TAG 9D13AE2E4054CB66730407AFB73BDFBB6558F63B4F46D63E9149DB345EFEC0C2
'use strict';


import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { FindingCodeDomain } from './findingCode.domain';
import {FindingCodeService} from './findingCode.service';
import { FindingCodeCommonController } from './findingCodeCommon.controller';

@Component({
    selector: 'finding-code',
    templateUrl: './findingCode.html',
    standalone: false
})
export class FindingCode extends FindingCodeCommonController implements OnInit, OnDestroy {
    findingCodeService: FindingCodeService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: FindingCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    readOnly: boolean;
    constructor(findingCodeService: FindingCodeService, angularDataService: AngularDataService,
        findingCodeDomain: FindingCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("findingCode", findingCodeService,angularDataService,messageDialogBoxService, uiRouter, findingCodeDomain, tipSharedService);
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
