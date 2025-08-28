import { RouterModule } from '@angular/router';// LINT_TAG 8FB0CC792D6CA54859CC6ED9E7272D75D0F8D075CC4BDAAEF2A01E17EDEC5DA
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import BaseComponentController from '../../baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {AssetInventoryService} from './assetInventory.service';
import {AssetInventoryDomain} from './assetInventory.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';

@Component({
	selector: 'asset-inventory',
    templateUrl: './assetInventory.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        AssetNumberFindFormComponent
    ]
})

export class AssetInventory extends BaseComponentController implements OnInit, OnDestroy{
    assetInventoryService: AssetInventoryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: AssetInventoryDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(AssetNumberFindFormComponent) assetNumberFindFormComponent: AssetNumberFindFormComponent;

    constructor(assetInventoryService: AssetInventoryService, angularDataService: AngularDataService, assetInventoryDomain: AssetInventoryDomain, 
        messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super('assetInventory', angularDataService, navigationService, assetInventoryDomain, tipSharedService);
        this.domain = assetInventoryDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.assetInventoryService = assetInventoryService;
        this.vari = this.angularDataService.returnLanguage();
        this.navigationService = navigationService;     
        super.activate();
    }

    ngOnInit(): void {
        super.onInit();
        this.setAccess();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getCurrentStateName(): string {
        return this.tipSharedService.stateInfoService.getCurrentState();
    }

    inputToolOption() {
        this.domain.dispatchEvent('TOOL_ENTERED');
    }

    onKeyDown(event) {
        if(event.key == "Enter" || event.key == "Tab" && this.domain.toolNum) {
            this.domain.dispatchEvent('TOOL_ENTERED');
        }
    }

    createNewSegment() {
        this.domain.newRecord = true;
        this.domain.dispatchEvent('CREATE_DATA');
    }

    deleteSegment() {
        this.domain.dispatchEvent('DELETE_DATA');
    }

    cancelData() {
        this.domain.newRecord = false;
        this.domain.dispatchEvent('CANCEL_DATA');
    }

    prevRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.currentGridResults && !this.domain.newRecord && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.currentGridResults && !this.domain.newRecord && this.domain.currentRecordIndex < ( this.domain.currentGridResults.length - 1 ) ) ? true : false;
    }

    convertCheckbox(value) {
        if (value == true) {
            return 'T';
        } else if (value == false) {
            return 'F';
        } else {
            return null;
        }
    }

    defaultAllDisabled() {
        if (this.domain.viewOnly) {
            return true;
        }
        if (this.domain.defaultAll == undefined) {
            return true;
        }
        return false;
    }

    defaultAllStatus() {
        this.domain.dispatchEvent('DEFAULT_UPDATE');
    }

    openToolNumberFindForm() {
        let gtData = {
            "readOnly":      true,
            "gtype":         this.userData.gtData.gtype,
            "stockRoom":     this.userData.gtData.stockRoom,
            "stockRoomList": this.userData.gtData.stockRoomList
        };
        this.assetNumberFindFormComponent.showFindForm(false, gtData);
    }

    assetNumberFindFormGridClickOK(rows: AssetNumberFindFormResponseType) {
        this.domain.toolNum = rows.selectedRows[0].toolNum;
    }

    setAccess() {
        this.validateUnAuthorizedAccess("GTfrmGtMassInventoryUpdate233", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.GTfrmGtMassInventoryUpdate233 && this.userData.menuAccessMap.GTfrmGtMassInventoryUpdate233.accessType == 'E') {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }
    }
}
