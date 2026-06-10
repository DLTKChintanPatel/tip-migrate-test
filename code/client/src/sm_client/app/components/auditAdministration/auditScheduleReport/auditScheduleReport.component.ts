import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { AmType } from "src/sm_client/app/common/dataservice/domain/amType.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import { AuditScheduleReportDomain } from "./auditScheduleReport.domain";
import { AuditScheduleReportService } from "./auditScheduleReport.service";
import { AuditScheduleReportCommonController } from "./auditScheduleReportCommon.controller";

import { SupplierFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { LocationFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component";
import { ProjectFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component";
import { FactoryFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component";
import { ReassigneeFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { PartNumberFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { ProgramFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component";
import { ProcessFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.component";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { AmTypeToCommCritAuditListRequestDTO } from "src/sm_client/app/common/dataservice/dto/amTypeToCommCritAuditListRequestDTO.model";
import { SupplierNameRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";
import moment from "moment";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { TipDownloadFileComponent } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component";
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipTrimSpaceModule } from "src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module";

@Component({
    selector: 'audit-schedule-report',
    templateUrl: './auditScheduleReport.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FormsModule,
        TipTrimSpaceModule,
        TipDownloadFileComponent,
        SupplierFindFormComponent,
        LocationFindFormComponent,
        ProjectFindFormComponent,
        FactoryFindFormComponent,
        ReassigneeFindFormComponent,
        PartNumberFindFormComponent,
        ProgramFindFormComponent,
        ProcessFindFormComponent
    ]
})

export class AuditScheduleReport extends AuditScheduleReportCommonController implements OnInit, OnDestroy{
    auditScheduleReportService: AuditScheduleReportService;
    angularDataService: AngularDataService;
    domain: AuditScheduleReportDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];

    record: RecordType;
    auditTypes: AmType[];
    siteCodeList: string[];
    partNumberMRUValues: string[];
    supplierMRUValues: string[];
    fromWhich: string;

    @ViewChild(SupplierFindFormComponent) supplierFindForm: SupplierFindFormComponent;
    @ViewChild(LocationFindFormComponent) locationFindForm: LocationFindFormComponent;
    @ViewChild(ProjectFindFormComponent) projectFindForm: ProjectFindFormComponent;
    @ViewChild(FactoryFindFormComponent) factoryFindForm: FactoryFindFormComponent;
    @ViewChild(ReassigneeFindFormComponent) reassigneeFindForm: ReassigneeFindFormComponent;
    @ViewChild(PartNumberFindFormComponent) partNumberFindForm: PartNumberFindFormComponent;
    @ViewChild(ProcessFindFormComponent) processFindForm: ProcessFindFormComponent;
    @ViewChild(ProgramFindFormComponent) programFindForm: ProgramFindFormComponent;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;

    constructor(auditScheduleReportService: AuditScheduleReportService, angularDataService: AngularDataService, auditScheduleReportDomain: AuditScheduleReportDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, protected router: Router) {
        super("auditScheduleReport", angularDataService, navigationService, auditScheduleReportDomain, tipSharedService, router);
        
        this.auditScheduleReportService = auditScheduleReportService;
        this.angularDataService = angularDataService;
        this.domain = auditScheduleReportDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        this.validateUnAuthorizedAccess("AMfrmAuditScheduleReport406", "NOT_AUTHORIZED");
        this.domain.viewOnly = this.userData.menuAccessMap.AMfrmAuditScheduleReport406.accessType == 'E' ? false : true;
        this.userData = this.angularDataService.getUser().getUserData();
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");
        this.record = {};
        this.record.waitingAudit = true;
        this.record.startedAudit = false;
        this.record.completedAudit = false;
        this.record.groupBy = "A";
        this.record.showInactive = false;
        this.record.dateCreatedTo = new Date();
        let fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 180);
        this.record.dateCreatedFrom = fromDate;
        this.siteCodeList = [];
        
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
        this.activate();
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        this.auditTypes = [];
        let params : AmTypeToCommCritAuditListRequestDTO = {
            businessUnit: this.userData.businessUnit
        };
        this.auditScheduleReportService.AmTypeToCommCritAuditList( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.auditTypes = data.amTypes;
                    this.record.auditType = data.amTypes;
                }
            } );
    }

    openProcessCodeFindForm() {
        this.processFindForm.showFindForm();
    }

    processCodeClickedOk(data) {
        this.record.processCode = data[0].processCode;
    }

    openPartNumberFindForm() {
        this.partNumberFindForm.showFindForm();
    }

    partNumberClickedOk(data) {
        if (data && data[0].partNumber) {
            this.record.partNumber = data[0].partNumber;
        }
    }

    openProgramCodeFindForm() {
        this.programFindForm.showFindForm();
    }

    programCodeClickedOk(data) {
        this.record.programCode = data[0].programCode;
    }

    openToBeAuditedFindForm() {
        this.fromWhich = "TO_BE_AUDITED";
        this.reassigneeFindForm.showPersonApprovalFindForm();
    }

    openAssignedToFindForm() {
        this.fromWhich = "ASSIGNED_TO";
        this.reassigneeFindForm.showPersonApprovalFindForm();
    }

    setValueFromAssigneeFindForm (data) {
        switch(this.fromWhich) {
            case("TO_BE_AUDITED"):
            this.record.toBeAudited = data;
                break;
            case("ASSIGNED_TO"):
            this.record.assignedTo = data;
                break;
        }
    }

    openFactoryCodeFindForm() {
        this.factoryFindForm.showFindForm();
    }

    factoryCodeClickedOk(data) {
        this.record.factoryCode = data[0].factoryCode;
    }

    openProjectFindForm() {
        this.projectFindForm.showFindForm();
    }

    projectClickedOk(data) {
        this.record.project = data[0].project;
        this.record.contract = data[0].contract;
        this.record.priorityRating = data[0].priorityRating;
    }

    openLocationCodeFindForm() {
        this.locationFindForm.showFindForm({moduleType: "AM"});
    }

    locationClickedOk(data) {
        this.record.location = data[0].locateCode;
    }

    openSupplierFindForm() {
        this.supplierFindForm.showFindForm();
    }

    supplierClickedOk(data) {
        this.record.supplier = data[0].supplierNumber;
        this.updateSiteCode();
    }

    updateSiteCode() {
        this.record.siteCode = "";
        if (this.record.supplier) {
            this.getSiteCodeForSupplier();
        } else {
            this.siteCodeList = [];
        }
    }

    getSiteCodeForSupplier() {
        let params : SupplierNameRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "supplier":     this.record.supplier
        };
        this.auditScheduleReportService.getSupplierName(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info("getSupplierName result: ", data);
            this.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
        });
    }

    triggerReport() {
        this.fillUpFromToDatesIfNull(this.record, "dateCreatedFrom", "dateCreatedTo");
        if (!this.isValid(this.record)) {
            this.messageDialogBoxService.show(this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE, this.enums.MESSAGE_DIALOG_BOX.OK);
            return ;
        }
        let ok = false;
        if (this.record.waitingAudit) {
            ok = true;
        }
        if (this.record.startedAudit) {
            ok = true;
        }
        if (this.record.completedAudit) {
            ok = true;
        }
        if (this.record.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.record.partNumber);
        }
        if (this.record.supplier) {
            this.angularDataService.addMRUEntry('supplierMRU', this.record.supplier);
        }
        if (ok) {
            this.downloadReport();
        } else {
            this.warningMessage = this.vari[0].SELECT_INSPECTION_STATUS_FIRST;
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
        }
    }

    prepParamsForReport () {
        let status = [];

        let type = [];
        for (var i = 0; i < this.record.auditType.length; i++) {
            type.push(this.record.auditType[i].auditTypeCode);
        }

        let params = {
            "auditType":           type,
            "amSn":                this.record.amsn != null && this.record.amsn != undefined ? this.record.amsn : "",
            "supplier":            this.record.supplier ? this.record.supplier : "",
            "siteCode":            this.record.siteCode ? this.record.siteCode : "",
            "location":            this.record.location ? this.record.location : "",
            "project":             this.record.project ? this.record.project : "",
            "factoryCode":         this.record.factoryCode ? this.record.factoryCode : "",
            "assignedTo":          this.record.assignedTo ? this.record.assignedTo : "",
            "toBeAudited":         this.record.toBeAudited ? this.record.toBeAudited : "",
            "partNumber":          this.record.partNumber ? this.record.partNumber : "",
            "processCode":         this.record.processCode ? this.record.processCode : "",
            "programCode":         this.record.programCode ? this.record.programCode : "",
            "toDate":              this.record.dateCreatedTo ? dateToFrmtDate(this.record.dateCreatedTo) : null,
            "fromDate":            this.record.dateCreatedFrom ? dateToFrmtDate(this.record.dateCreatedFrom) : null,
            "waitingAudit":        this.record.waitingAudit,
            "startedAudit":        this.record.startedAudit,
            "completedAudit":      this.record.completedAudit,
            "showInactive":        this.record.showInactive,
            "businessUnit":        this.userData.businessUnit,
            "excludeSupplier":     this.isNullOrUndefined(this.record.excludeSupplier) ? "" : this.record.excludeSupplier,
            "groupBy":             this.record.groupBy,
            "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
        };

        return params;
    }

    downloadReport () {
        this.tipDownloadFileComponent.downloadFileFromServer({method: "PUT", name: 'audit/auditScheduleReport', fields: this.prepParamsForReport()});
    }

    isValid(record) {
        if (moment(record.dateCreatedFrom).isAfter(record.dateCreatedTo)) {
            return false;
        }
        return true;
    }

    clearFields() {
        this.record = {};
        this.siteCodeList = [];
        this.record.waitingAudit = true;
        this.record.startedAudit = false;
        this.record.completedAudit = false;
        this.record.groupBy = "A";
        this.record.showInactive = false;
        this.record.dateCreatedTo = new Date();
        let fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 180);
        this.record.dateCreatedFrom = fromDate;
        this.record.auditType = this.auditTypes;
    }
}

type RecordType = {
    auditType?: AmType;
    waitingAudit?: boolean;
    startedAudit?: boolean;
    completedAudit?: boolean; 
    groupBy?: string;
    showInactive?: boolean;
    dateCreatedTo?: Date;
    dateCreatedFrom?: Date;
    amsn?: number;
    supplier?: string;
    siteCode?: string;
    location?: string;
    project?: string;
    programCode?: string;
    processCode?: string;
    partNumber?: string;
    toBeAudited?: string;
    assignedTo?: string;
    factoryCode?: string;
    excludeSupplier?: string;
    contract?: string;
    priorityRating?: number;
}// Missing CommonModule export
