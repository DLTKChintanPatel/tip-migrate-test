import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import * as lodash from 'lodash';
import { GItemMaster } from "src/sm_client/app/common/dataservice/domain/gItemMaster.model";
import { GWorkOrders } from "src/sm_client/app/common/dataservice/domain/gWorkOrders.model";
import { FindFormPartCriticalityResponseDTO } from "src/sm_client/app/common/dataservice/dto/findFormPartCriticalityResponseDTO.model";
import { TcBOMUpperQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcBOMUpperQueryRequestDTO.model";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { triStateCheckBoxToggled } from "src/sm_client/app/utils/dxUtils/dxCheckboxUtils";
import { PartCriticalityFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.component";
import { PartNumberFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import { TraceableBOMCommonController } from "../traceableBOM.controller";
import { TraceableBOMDomain } from "../traceableBOM.domain";
import { TraceableBOMService } from "../traceableBOM.service";
import { TraceableBOMQueryService } from "./traceableBOMQuery.service";
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
    selector: 'traceableBOM-query',
    templateUrl: './traceableBOMQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        WorkOrderFindFormComponent,
        PartNumberFindFormComponent,
        TipDateFieldModule,
        DxCheckBoxModule,
        FormsModule,
        PartCriticalityFindFormComponent
    ],    
    
})
export  class TraceableBOMQueryComponent extends TraceableBOMCommonController implements OnInit, OnDestroy {

    traceableBOMQueryService: TraceableBOMQueryService
    domain: TraceableBOMDomain
    softwareTypes: any = {};
    itemTypes: any = {};
    screenIsViewOnly: boolean;

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(element);
    }

    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(element: WorkOrderFindFormComponent) {
        this.workOrderFindForm.componentSetter(element);
    }

    partCriticalityFindForm = new LazyLoadedChildHelper<PartCriticalityFindFormComponent>();
    @ViewChild(PartCriticalityFindFormComponent) set partCriticalityFindFormInit(element: PartCriticalityFindFormComponent) {
        this.partCriticalityFindForm.componentSetter(element);
    }

    constructor(traceableBOMQueryService: TraceableBOMQueryService, domain: TraceableBOMDomain, tipSharedService: TipSharedService, traceableBOMService: TraceableBOMService, router: Router) {
        super("traceableBOM", traceableBOMService, domain, tipSharedService, router);

        this.traceableBOMQueryService = traceableBOMQueryService;
        this.domain = domain;
        super.activate();

    }

    protected convertStateToRoute(stateName: string): string {
        // Convert UI-Router state format to Angular Router paths
        return stateName ? "/" + stateName.replace(/\./g, "/") : "";
    }

    ngOnInit(): void {
        super.onInit();

        this.setState(true, false, false);

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    performQuery() {
        if (this.domain.query.ulWorkOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', this.domain.query.ulWorkOrder);
        }
        if (this.domain.query.ulPartNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.query.ulPartNumber);
        }
        if (this.domain.query.llPartNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.query.llPartNumber);
        }
        let params: TcBOMUpperQueryRequestDTO = {
            ...this.domain.query,
            "businessUnit":         this.userData.businessUnit,
            "allowMaxRecordsLimit": true
        };

        params.ulDateRevised = dateToFrmtDate(this.domain.query.ulDateRevised);

        this.transformTraceCodeStates(params);

        return this.traceableBOMQueryService.getTraceableBOMList(params).subscribe(data => {
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                let warningMessage = this.vari[0][data.message] || data.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {})
                
            } else {
                if (lodash.size(data.snBOMUpperList) > 0) {
                    this.domain.traceableBOMUpperListGridData = data.snBOMUpperList;
                    this.domain.traceableBOMUpperListOriginalGridData = lodash.cloneDeep(data.snBOMUpperList);
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = this.domain.traceableBOMUpperListGridData[0];
                    this.domain.currentSelectedRecordOriginalData = lodash.cloneDeep(this.domain.currentSelectedRecord);
                } else {
                    this.domain.traceableBOMUpperListGridData = [];
                    this.domain.traceableBOMUpperListOriginalGridData = [];
                    this.domain.currentSelectedRecord = {};
                    this.domain.currentSelectedRecordOriginalData = {};
                }
                this.domain.ulCommentsAttachSettings.attachmentGrp = 0;
                this.domain.ulCommentsAttachSettings.isViewOnly = this.upperCommentsDisabled();
                this.domain.lowerLevelGridSettings = {};
                this.router.navigate([this.convertStateToRoute('app.traceablebom.traceablebomupperlist')]);
                this.loadTraceableConfiguration();
            }
        });
    }

    transformTraceCodeStates(params: TcBOMUpperQueryRequestDTO) {
        const traceCodeStates = [
            'llTraceBySerialNumber',
            'llTraceByTraceCode',
            'llTraceByHeatCode',
            'llTraceByReceiverNumber',
            'llTraceByDateCode',
            'llTraceByWorkOrder',
            'llTraceByLotCode',
            'llTraceByUid',
            'llExternallyManaged',
            'ulExternallyManaged'
    ];

        traceCodeStates.forEach(traceCodeState => {
            if (params.hasOwnProperty(traceCodeState)) {
                switch (params[traceCodeState]) {
                    case true:
                        params[traceCodeState] = 'T';
                        break;
                    case false:
                        params[traceCodeState] = 'F';
                        break;
                    case undefined:
                        params[traceCodeState] = null;
                }
            }
        });
    }

    updateSoftwareTypes() {
        const softwareTypeList = [ 'N', 'C', 'I' ];

        this.domain.query.llSoftwareType = softwareTypeList.filter(type => this.softwareTypes[type]);
    }

    updateItemTypes() {
        const itemTypeList = [ 'E', 'M', 'P' ];

        this.domain.query.llItemType = itemTypeList.filter(type => this.itemTypes[type]);
    }

    openPartNumberFindForm(partNumSelector: string, partCritSelector: string): void {
        this.domain.queryPartNumberSelector = partNumSelector;
        this.domain.queryPartCriticalitySelector = partCritSelector;
        this.partNumberFindForm.loadComponent().then((element) => {
            element.showFindForm();
        })
    }

    partNumberFindFormGridClickOK( row: GItemMaster[] ) {
        this.domain.query[this.domain.queryPartNumberSelector] = row[0].partNumber;
        if (this.domain.queryPartCriticalitySelector) {
            this.domain.query[this.domain.queryPartCriticalitySelector] = row[0].partCriticalityCode;
        }
    }

    openUlWorkOrderFind() {

        this.workOrderFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    workOrderFindFormGridClickOk(row: WorkOrderFindFormEvent) {
        this.domain.query.ulWorkOrder = row.workOrder;
    }

    openPartCriticalityFindForm(partCritSelector: string) {
      
        this.domain.queryPartCriticalitySelector = partCritSelector;
        this.partCriticalityFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    partCriticalityFindFormGridClickOK (row: FindFormPartCriticalityResponseDTO[]) {
        this.domain.query[this.domain.queryPartCriticalitySelector] = row[0].partCriticalityCode;
    }

    clear() {
        this.domain.query = {};
        this.domain.query.active = true;
        this.softwareTypes = [];
        this.itemTypes = [];
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}// Missing CommonModule export
