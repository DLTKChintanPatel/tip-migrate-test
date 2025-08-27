// LINT_TAG 59C662251C5D8686D8CB92877D1C48018107D4A8C4182365DA0F513539CE8DA0
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipWorkOrderFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/tipWorkOrderFindForm/tipWorkOrderFindForm.component';
import { TipPartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/tipPartNumberFindForm/tipPartNumberFindForm.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipSharedService } from '../../../../../sharedTools/tipSharedService.service';
import { dateToFrmtDate } from '../../../../../utils/dateUtils';
import { hideModal, showModal } from '../../../../../utils/htmlComponentUtils';
import BaseComponentController from '../../../../baseComponent.controller';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { MachineCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/machineCodeFindForm/machineCodeFindForm.component';
import { OperationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { ReceiverFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/receiverFindForm/receiverFindForm.component';
import { WorkCenterFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { WorkOrderFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { SpcPastResultsDomain } from '../spcPastResults.domain';
import { SpcPastResultsQueryService } from './spcPastResultsQuery.service';
import { NavigationService } from '../../../../../services/navigation.service';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
    selector: 'spc-past-results-query',
    templateUrl: './spcPastResultsQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        TipWorkOrderFindFormComponent,        TipPartNumberFindFormComponent,        TipDateFieldModule,        FormsModule
    ],    
})
export class SpcPastResultsQueryComponent extends BaseComponentController implements OnInit, OnDestroy {
    spcPastResultsQueryService: SpcPastResultsQueryService;
    angularDataService: AngularDataService;
    domain: SpcPastResultsDomain;
    partNumberMRUValues: string[];
    workOrderMRUValues: any;
    workCenterMRUValues: string[];
    messageDialogBoxService: MessageDialogBoxService;
    tipSharedService: TipSharedService;
    @ViewChild(WorkOrderFindFormComponent) workOrderFindForm: WorkOrderFindFormComponent;
    @ViewChild(ReceiverFindFormComponent) receiverFindForm: ReceiverFindFormComponent;
    @ViewChild(PartNumberFindFormComponent) partNumberFindForm: PartNumberFindFormComponent;
    @ViewChild(OperationFindFormComponent) operationFindForm: OperationFindFormComponent;
    @ViewChild(MachineCodeFindFormComponent) machineCodeFindForm: MachineCodeFindFormComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindForm: LoginIdFindFormComponent;
    @ViewChild(WorkCenterFindFormComponent) workCenterFindForm: WorkCenterFindFormComponent;
    opFindParams: any;
    // MIGRATION: StateParams replaced with any type for Angular Router compatibility
    stateParams: any;

    constructor(spcPastResultsQueryService : SpcPastResultsQueryService, spcPastResultsDomain: SpcPastResultsDomain, navigationService: NavigationService, tipSharedService: TipSharedService, angularDataService: AngularDataService){
        super("spcPastResultsQuery", angularDataService, navigationService, spcPastResultsDomain,  tipSharedService);
        this.spcPastResultsQueryService = spcPastResultsQueryService;
        this.angularDataService = angularDataService;
        this.domain = spcPastResultsDomain;
        this.angularDataService = angularDataService;
        this.tipSharedService = tipSharedService;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
        this.workCenterMRUValues = this.angularDataService.getMRUList("workCenterMRU");
        let self = this;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
        this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
        if (this.stateParams.sessionSn != null) {
            this.query();
        }
    }

    clearQuery() {
        // TODO: Fix hlog usage - $log.info( 'clearQuery' );
        this.domain.query = {
            "active": true
        };
    }

    query() {
        // TODO: Fix hlog usage - $log.info( 'query' );
        if (this.domain.query.workOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', this.domain.query.workOrder);
        }
        if (this.domain.query.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.query.partNumber);
        }
        if (this.domain.query.workCenter) {
            this.angularDataService.addMRUEntry('workCenterMRU', this.domain.query.workCenter);
        }
        let params = lodash.cloneDeep(this.domain.query);
        params.businessUnit = this.userData.businessUnit;
        params.sessionDate = params.sessionDate ? dateToFrmtDate(params.sessionDate) : null;
        if (this.stateParams.sessionSn != null) {
            params.sessionSn = this.stateParams.sessionSn;
            this.stateParams.sessionSn = null;
        }
        this.spcPastResultsQueryService.listSpcSubgroups(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info('spcPastResultList: ', data);
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.spcPastResultsQueryService.listSpcPoints(params).subscribe(pointsData => {
                    if (pointsData.message) {
                        let warningMessage = this.vari[0][pointsData.message] ? this.vari[0][pointsData.message] : pointsData.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.gridData = data.spcSubgroupList;
                        this.domain.originalData = lodash.cloneDeep(data.spcSubgroupList);
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = {};
                        this.domain.sessionAvailable = false;
                        this.domain.points = pointsData.spcPointList;
                        this.domain.createMapSource();
                        this.navigationService.goToState("app.statisticalprocesscontrol.spcpastresults.spcpastresultslist");
                    }
                });
            }
        });
    }

    openWorkOrderFindForm() {
        this.workOrderFindForm.showFindForm();
    }

    selectWorkOrderFind(selectedRow) {
        if (selectedRow) {
            this.domain.query.workOrder = selectedRow.workOrder;
        }
    }
    workOrderFindFormClickOk(data) {
        this.domain.query.workOrder = data.workOrder;
    }

    openReceiverFindForm () {
        // angular.element('#receiverQuery').modal('show');
        // openReceiverFindForm( this );
        this.receiverFindForm.showFindForm();
    }

    receiverFindFormGridClickOK(selectedRow) {
       // angular.element('#receiverQuery').modal('hide');
        if (selectedRow && selectedRow[0] && selectedRow[0].receiverNum) {
            this.domain.query.receiverNum = selectedRow[0].receiverNum;
        }
    }

    openPartNumberFindForm() {
        this.partNumberFindForm.showFindForm(false);
        //openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(selectedRows) {
       // angular.element('#partNumberQuery').modal('hide');
        if (selectedRows && selectedRows[0] && selectedRows[0].partNumber) {
            this.domain.query.partNumber = selectedRows[0].partNumber;
            this.domain.query.partRevision = selectedRows[0].partRevision;
        }
    }

    openOperationFindForm () {
         this.opFindParams = {};
        this.opFindParams.appliesTo = [ 'APPLIES_TO_SPC' ];
        this.operationFindForm.showFindForm();
        
    }

    selectOperationFind(selectedRow) {
        if (selectedRow && selectedRow[0] && selectedRow[0].operationCode) {
            this.domain.query.operationCode = selectedRow[0].operationCode;
        }
    }

    openMachineCodeFindForm() {
       this.machineCodeFindForm.showFindForm(false);
    }

    machineCodeFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows[0] && selectedRows[0].machine) {
            this.domain.query.machine = selectedRows[0].machine;
        }
    }

    openLoginIdFindForm() {
        this.loginIdFindForm.showFindForm(false);
    }

    loginIdFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows[0] && selectedRows[0].loginId) {
            this.domain.query.employee = selectedRows[0].loginId;
        }
    }

    openWorkCenterFindForm() {
        this.workCenterFindForm.showFindForm();
    }

    workCenterFindFormGridClickOK(selectedRow) {
        if (selectedRow) {
            this.domain.query.workCenter = selectedRow[0].workCenter;
        }
    }
}

