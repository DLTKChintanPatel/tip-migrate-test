// LINT_TAG 96EA02BF8DE7C10D7CB71DA5A9FC1F8D59442761C498CD4B0F3BAAD5F585B017
'use strict';
import BaseComponentController from "../baseComponent.controller";
import {AfterViewInit, Component, OnDestroy, OnInit} from "@angular/core";
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {OperationToCommonRelationDomain} from "./operationToCommonRelation.domain";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {OperationToCommonRelationService} from "./operationToCommonRelation.service";
import {TipSharedService} from "../../sharedTools/tipSharedService.service";
import { NavigationService } from '../../services/navigation.service';

@Component({
    selector: 'operation-to-common-relation',
    templateUrl: './operationToCommonRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
})
export class OperationToCommonRelation extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit{

    angularDataService: AngularDataService;
    operationToCommonRelationService: OperationToCommonRelationService;
    domain: OperationToCommonRelationDomain;
    navigationService: NavigationService;
    operationToCommmonRelationService: OperationToCommonRelationService;
    tipSharedService: TipSharedService;

    constructor ( operationToCommonRelationService:OperationToCommonRelationService, operationToCommonRelationDomain: OperationToCommonRelationDomain, tipSharedService: TipSharedService ) {
        super( 'operationToCommonRelation', tipSharedService.tipHelpModalService.angularDataService, tipSharedService.navigationService, operationToCommonRelationDomain, tipSharedService);
        this.domain = operationToCommonRelationDomain;
        this.operationToCommmonRelationService = operationToCommonRelationService;
        super.activate();

    }

    ngOnInit(): void {
        super.onInit();
        this.userData = this. tipSharedService.tipHelpModalService.angularDataService.getUser().getUserData();
        if ( !this.vari ) {
            this.initLanguage();
        }
        this.validateUnAuthorizedAccess("IPfrmIpOperationToCrit121");
        this.domain.dispatchEvent( 'OPERATION_RECORD_CHANGED');
        this.domain.currentSelectedOperationRecord.operationCode = "";
    }

    ngOnDestroy(): void {
        super.onDestroy()
    }

    ngAfterViewInit(): void {

    }

    setRecord ( record) {
        this.domain.currentSelectedOperationRecord = record;
        this.domain.dispatchEvent( 'OPERATION_RECORD_CHANGED');
    }

    // Navigation
    isPrevEnabled () {
        return this.domain.currentOperationToCommonGridResults && this.domain.currentOperationToCommonGridResults.length > 1 && this.domain.currentRecordIndex > 0;
    }

    isNextEnabled () {
        return this.domain.currentOperationToCommonGridResults && this.domain.currentOperationToCommonGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentOperationToCommonGridResults.length - 1;
    }

    prevRecord () {
        if ( this.domain.currentOperationToCommonGridResults && this.domain.currentOperationToCommonGridResults.length > 1 && this.domain.currentRecordIndex > 0 ) {
            this.domain.currentRecordIndex--;
            this.setRecord( this.domain.currentOperationToCommonGridResults[this.domain.currentRecordIndex] );
        }
    }

    nextRecord () {
        if ( this.domain.currentOperationToCommonGridResults && this.domain.currentOperationToCommonGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentOperationToCommonGridResults.length - 1 ) {
            this.domain.currentRecordIndex++;
            this.setRecord( this.domain.currentOperationToCommonGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord () {
        if ( this.domain.currentOperationToCommonGridResults && this.domain.currentOperationToCommonGridResults.length > 1 ) {
            this.domain.currentRecordIndex = 0;
            this.setRecord( this.domain.currentOperationToCommonGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord () {
        if ( this.domain.currentOperationToCommonGridResults && this.domain.currentOperationToCommonGridResults.length > 1 ) {
            this.domain.currentRecordIndex = this.domain.currentOperationToCommonGridResults.length - 1;
            this.setRecord( this.domain.currentOperationToCommonGridResults[this.domain.currentRecordIndex]);
        }
    }

    navToRelTab() {
        this.router.navigate([this.navigationService.getRouteForState('app.operationtocommonrelation.operationtocommoncriteria')]));
    }

}
