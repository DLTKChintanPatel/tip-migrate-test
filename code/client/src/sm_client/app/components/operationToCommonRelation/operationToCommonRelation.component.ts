// LINT_TAG 96EA02BF8DE7C10D7CB71DA5A9FC1F8D59442761C498CD4B0F3BAAD5F585B017
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../grid/grid.controller';
import { openReassignModal } from '../common/reassigneeFindForm/reassigneeFindForm.controller';
import BaseComponentController from "../baseComponent.controller";
import {AfterViewInit, Component, OnDestroy, OnInit} from "@angular/core";
import uiRouter from "@uirouter/angularjs";
import {OperationToCommonRelationDomain} from "./operationToCommonRelation.domain";
import DataService from "../../common/dataservice/dataService";
import {UIRouter} from "@uirouter/angular";
import {OperationToCommonRelationService} from "./operationToCommonRelation.service";
import {TipSharedService} from "../../sharedTools/tipSharedService.service";

@Component({
    selector: 'operation-to-common-relation',
    templateUrl: './operationToCommonRelation.html'
})
export class OperationToCommonRelation extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit{

    dataService: DataService;
    operationToCommonRelationService: OperationToCommonRelationService;
    domain: OperationToCommonRelationDomain;
    uiRouter: UIRouter;
    operationToCommmonRelationService: OperationToCommonRelationService;
    tipSharedService: TipSharedService;

    constructor ( operationToCommonRelationService:OperationToCommonRelationService, operationToCommonRelationDomain: OperationToCommonRelationDomain, tipSharedService: TipSharedService ) {
        super( 'operationToCommonRelation', tipSharedService.tipHelpModalService.dataService, tipSharedService.uiRouter, operationToCommonRelationDomain, tipSharedService);
        this.domain = operationToCommonRelationDomain;
        this.operationToCommmonRelationService = operationToCommonRelationService;
        super.activate();

    }

    ngOnInit(): void {
        super.onInit();
        this.userData = this. tipSharedService.tipHelpModalService.dataService.getUser().getUserData();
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
        this.tipSharedService.uiRouter.stateService.go('app.operationtocommonrelation.operationtocommoncriteria', {});
    }


}
