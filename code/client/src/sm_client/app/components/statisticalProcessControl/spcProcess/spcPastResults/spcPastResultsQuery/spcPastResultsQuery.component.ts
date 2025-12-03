'use strict';
import { Component, OnDestroy, OnInit, viewChild, ChangeDetectionStrategy, ChangeDetectorRef, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';import { Router } from '@angular/router';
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
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'spc-past-results-query',
    templateUrl: './spcPastResultsQuery.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        WorkOrderFindFormComponent,
        PartNumberFindFormComponent,
        LoginIdFindFormComponent,
        MachineCodeFindFormComponent,
        OperationFindFormComponent,
        ReceiverFindFormComponent,
        WorkCenterFindFormComponent,
        TipDateFieldModule,
        FormsModule,
        TipAttributeDirectivesModule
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
    workOrderFindForm = viewChild.required<WorkOrderFindFormComponent>(WorkOrderFindFormComponent);
    receiverFindForm = viewChild.required<ReceiverFindFormComponent>(ReceiverFindFormComponent);
    partNumberFindForm = viewChild.required<PartNumberFindFormComponent>(PartNumberFindFormComponent);
    operationFindForm = viewChild.required<OperationFindFormComponent>(OperationFindFormComponent);
    machineCodeFindForm = viewChild.required<MachineCodeFindFormComponent>(MachineCodeFindFormComponent);
    loginIdFindForm = viewChild.required<LoginIdFindFormComponent>(LoginIdFindFormComponent);
    workCenterFindForm = viewChild.required<WorkCenterFindFormComponent>(WorkCenterFindFormComponent);
    opFindParams: any;
    // MIGRATION: StateParams replaced with any type for Angular Router compatibility
    stateParams: any;

    // Signal properties for query data
    queryData = signal<any>({
        sessionSn: null,
        workOrder: null,
        workCenter: null,
        receiverNum: null,
        partNumber: null,
        partRevision: null,
        operationCode: null,
        machine: null,
        sessionDate: null,
        employee: null,
        active: true
    });

    constructor(spcPastResultsQueryService : SpcPastResultsQueryService, spcPastResultsDomain: SpcPastResultsDomain, navigationService: NavigationService, tipSharedService: TipSharedService, angularDataService: AngularDataService, router: Router, private cdr: ChangeDetectorRef){
        super("spcPastResultsQuery", angularDataService, navigationService, spcPastResultsDomain,  tipSharedService, router);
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

        // Initialize signal from domain
        if (this.domain.query) {
            this.queryData.set(this.domain.query);
        }

        if (this.stateParams.sessionSn != null) {
            this.query();
        }
        this.cdr.markForCheck();
    }

    clearQuery() {
        // TODO: Fix hlog usage - $log.info( 'clearQuery' );
        const defaultQuery = {
            sessionSn: null,
            workOrder: null,
            workCenter: null,
            receiverNum: null,
            partNumber: null,
            partRevision: null,
            operationCode: null,
            machine: null,
            sessionDate: null,
            employee: null,
            active: true
        };
        this.queryData.set(defaultQuery);
        this.domain.query = defaultQuery;
        this.cdr.markForCheck();
    }

    query() {
        // TODO: Fix hlog usage - $log.info( 'query' );

        // Sync signal data back to domain before submitting
        this.domain.query = this.queryData();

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
                        this.cdr.markForCheck();
                        this.navigate(['/app/statisticalprocesscontrol/spcpastresults/spcpastresultslist'], {});
                    }
                });
            }
        });
    }

    // Helper function to update query data property
    updateQueryDataProperty(property: string, value: any): void {
        this.queryData.update(q => {
            const updated = { ...q };
            updated[property] = value;
            return updated;
        });
        this.cdr.markForCheck();
    }

    // Generic update function for query data changes
    onQueryDataChange(property: string, event: any): void {
        this.updateQueryDataProperty(property, event);
    }

    // Update function for tip-date-field component
    onDateChange(property: string, event: any): void {
        this.updateQueryDataProperty(property, event);
    }

    openWorkOrderFindForm() {
        this.workOrderFindForm().showFindForm();
    }

    selectWorkOrderFind(selectedRow) {
        if (selectedRow) {
            this.updateQueryDataProperty('workOrder', selectedRow.workOrder);
        }
    }
    workOrderFindFormClickOk(data) {
        this.updateQueryDataProperty('workOrder', data.workOrder);
    }

    openReceiverFindForm () {
        // angular.element('#receiverQuery').modal('show');
        // openReceiverFindForm( this );
        this.receiverFindForm().showFindForm();
    }

    receiverFindFormGridClickOK(selectedRow) {
       // angular.element('#receiverQuery').modal('hide');
        if (selectedRow && selectedRow[0] && selectedRow[0].receiverNum) {
            this.updateQueryDataProperty('receiverNum', selectedRow[0].receiverNum);
        }
    }

    openPartNumberFindForm() {
        this.partNumberFindForm().showFindForm(false);
        //openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(selectedRows) {
       // angular.element('#partNumberQuery').modal('hide');
        if (selectedRows && selectedRows[0] && selectedRows[0].partNumber) {
            this.updateQueryDataProperty('partNumber', selectedRows[0].partNumber);
            this.updateQueryDataProperty('partRevision', selectedRows[0].partRevision);
        }
    }

    openOperationFindForm () {
         this.opFindParams = {};
        this.opFindParams.appliesTo = [ 'APPLIES_TO_SPC' ];
        this.operationFindForm().showFindForm();

    }

    selectOperationFind(selectedRow) {
        if (selectedRow && selectedRow[0] && selectedRow[0].operationCode) {
            this.updateQueryDataProperty('operationCode', selectedRow[0].operationCode);
        }
    }

    openMachineCodeFindForm() {
       this.machineCodeFindForm().showFindForm(false);
    }

    machineCodeFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows[0] && selectedRows[0].machine) {
            this.updateQueryDataProperty('machine', selectedRows[0].machine);
        }
    }

    openLoginIdFindForm() {
        this.loginIdFindForm().showFindForm(false);
    }

    loginIdFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows[0] && selectedRows[0].loginId) {
            this.updateQueryDataProperty('employee', selectedRows[0].loginId);
        }
    }

    openWorkCenterFindForm() {
        this.workCenterFindForm().showFindForm();
    }

    workCenterFindFormGridClickOK(selectedRow) {
        if (selectedRow) {
            this.updateQueryDataProperty('workCenter', selectedRow[0].workCenter);
        }
    }
}

