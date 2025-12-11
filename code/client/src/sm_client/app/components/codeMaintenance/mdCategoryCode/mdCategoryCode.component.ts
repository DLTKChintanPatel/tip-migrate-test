import { RouterModule, Router } from '@angular/router';
'use strict';

import { Component, OnDestroy, OnInit, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { MDCategoryCodeDomain } from './mdCategoryCode.domain';
import {MDCategoryCodeService} from './mdCategoryCode.service';
import { MDCategoryCodeCommonController } from './mdCategoryCodeCommon.controller';
import { CategoryCodeContainerState } from 'src/sm_client/app/interfaces/categoryCodeContainer.interface';

@Component({
	selector: 'md-category-code',
    templateUrl: './mdCategoryCode.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MDCategoryCode extends MDCategoryCodeCommonController implements OnInit, OnDestroy {
    mdCategoryCodeService: MDCategoryCodeService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: MDCategoryCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    readOnly: boolean;

    containerState = signal<CategoryCodeContainerState>({
        allowPrev: false,
        allowNext: false,
        createNewDisabled: false,
        deleteDisabled: true,
        saveDisabled: true,
        isInactive: false,
        canReactivate: false,
        screenIsViewOnly: false,
        active: true,
        currentSelectedRecord: null,
        currentUserBusinessUnit: ''
    });

    allowPrev = computed(() => this.containerState().allowPrev);
    allowNext = computed(() => this.containerState().allowNext);

    constructor(mdCategoryCodeService: MDCategoryCodeService, angularDataService: AngularDataService,
        mdCategoryCodeDomain: MDCategoryCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("mdCategoryCode", mdCategoryCodeService,angularDataService,messageDialogBoxService, navigationService, mdCategoryCodeDomain, tipSharedService, router);
        this.domain = mdCategoryCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.mdCategoryCodeService = mdCategoryCodeService;
        this.vari = this.angularDataService.returnLanguage();
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = true;
        this.domain.saveDataDisable = true;
        this.updateContainerState();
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
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.updateContainerState();
        });
        this.updateContainerState();
    }

    private updateContainerState(): void {
        const isInactive = this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.RStatus == 'I';
        const canReactivate = isInactive &&
                              !this.domain.screenIsViewOnly &&
                              this.domain.currentSelectedRecord.businessUnit === this.userData.businessUnit;

        this.containerState.set({
            allowPrev: super.allowPrev(),
            allowNext: super.allowNext(),
            createNewDisabled: this.domain.createNewDisable,
            deleteDisabled: this.domain.deleteDisable,
            saveDisabled: this.domain.saveDataDisable,
            isInactive: isInactive,
            canReactivate: canReactivate,
            screenIsViewOnly: this.domain.screenIsViewOnly,
            active: this.domain.active,
            currentSelectedRecord: this.domain.currentSelectedRecord,
            currentUserBusinessUnit: this.userData.businessUnit
        });
    }

    getLoginIdRelationByModule(allRelations, module) {
        let relationForModule = allRelations.filter(relation => {
            return relation.appliesToModule == module;
        });
        return relationForModule;
    }
}
