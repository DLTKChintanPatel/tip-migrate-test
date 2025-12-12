import { Router, RouterModule } from '@angular/router';
import { Component, OnDestroy, OnInit, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { ApqVoidDomain } from './apqVoid.domain';
import {ApqVoidService} from './apqVoid.service';
import { ApqVoidCommonController } from './apqVoidCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';

@Component({
	selector: 'apq-void',
    templateUrl: './apqVoid.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ApqVoid extends ApqVoidCommonController implements OnInit, OnDestroy {
    apqVoidService: ApqVoidService;
    angularDataService: AngularDataService;
    domain: ApqVoidDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];

    // Signal-based computed properties
    canNavigatePrev = computed(() => {
        const gridResults = this.domain.currentGridResults();
        const currentIndex = this.domain.currentRecordIndex();
        return gridResults.length > 0 && currentIndex > 0;
    });
    canNavigateNext = computed(() => {
        const gridResults = this.domain.currentGridResults();
        const currentIndex = this.domain.currentRecordIndex();
        return gridResults.length > 0 && currentIndex < (gridResults.length - 1);
    });

    constructor(apqVoidService: ApqVoidService, apqVoidDomain: ApqVoidDomain, tipSharedService: TipSharedService, router: Router) {
        super("apqVoid", apqVoidDomain, tipSharedService, router);
        this.domain = apqVoidDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.angularDataService = tipSharedService.angularDataService;
        this.apqVoidService = apqVoidService;
        this.tipSharedService = tipSharedService;
        super.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
        this.vari = this.angularDataService.returnLanguage();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    firstRecord() {
        const gridResults = this.domain.currentGridResults();
        this.domain.currentRecordIndex.set(0);
        this.domain.currentSelectedRecord.set(gridResults[0]);
        this.domain.dispatchEvent('APQ_VOID_CHANGED');
    }

    prevRecord() {
        const gridResults = this.domain.currentGridResults();
        const newIndex = this.domain.currentRecordIndex() - 1;
        this.domain.currentRecordIndex.set(newIndex);
        this.domain.currentSelectedRecord.set(gridResults[newIndex]);
        this.domain.dispatchEvent('APQ_VOID_CHANGED');
    }

    nextRecord() {
        const gridResults = this.domain.currentGridResults();
        const newIndex = this.domain.currentRecordIndex() + 1;
        this.domain.currentRecordIndex.set(newIndex);
        this.domain.currentSelectedRecord.set(gridResults[newIndex]);
        this.domain.dispatchEvent('APQ_VOID_CHANGED');
    }

    lastRecord() {
        const gridResults = this.domain.currentGridResults();
        const newIndex = gridResults.length - 1;
        this.domain.currentRecordIndex.set(newIndex);
        this.domain.currentSelectedRecord.set(gridResults[newIndex]);
        this.domain.dispatchEvent('APQ_VOID_CHANGED');
    }
}
