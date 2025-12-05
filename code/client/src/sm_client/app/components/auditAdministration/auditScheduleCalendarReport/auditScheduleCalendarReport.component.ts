import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { AuditScheduleCalendarReportCommonController } from "./auditScheduleCalendarReportCommon.controller";
import { AuditScheduleCalendarReportDomain } from "./auditScheduleCalendarReport.domain";
import { AuditScheduleCalendarReportService } from "./auditScheduleCalendarReport.service";
import { AmType } from "src/sm_client/app/common/dataservice/domain/amType.model";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { AmTypeToCommCritAuditListRequestDTO } from "src/sm_client/app/common/dataservice/dto/amTypeToCommCritAuditListRequestDTO.model";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { SupplierNameRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";

import { FactoryFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component";
import { LocationFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component";
import { PartNumberFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { ProcessFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.component";
import { ProgramFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component";
import { ProjectFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component";
import { ReassigneeFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { SupplierFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { TipDownloadFileComponent } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component";
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipTrimSpaceModule } from "src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module";

@Component({
    selector: 'audit-schedule-calendar-report',
    templateUrl: './auditScheduleCalendarReport.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FormsModule,
        TipTrimSpaceModule,
        TipDownloadFileComponent,
        FactoryFindFormComponent,
        LocationFindFormComponent,
        PartNumberFindFormComponent,
        ProcessFindFormComponent,
        ProgramFindFormComponent,
        ProjectFindFormComponent,
        ReassigneeFindFormComponent,
        SupplierFindFormComponent
    ]
})

export class AuditScheduleCalendarReport extends AuditScheduleCalendarReportCommonController implements OnInit, OnDestroy{
    auditScheduleCalendarReportService: AuditScheduleCalendarReportService;
    angularDataService: AngularDataService;
    domain: AuditScheduleCalendarReportDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];

    record: RecordType;
    auditTypes: any[];
    siteCodeList: any[];
    supplierMRUValues: any[];
    partNumberMRUValues: any[];
    loginIdFind: string;

    @ViewChild(SupplierFindFormComponent) supplierFindForm: SupplierFindFormComponent;
    @ViewChild(LocationFindFormComponent) locationFindForm: LocationFindFormComponent;
    @ViewChild(ProjectFindFormComponent) projectFindForm: ProjectFindFormComponent;
    @ViewChild(FactoryFindFormComponent) factoryFindForm: FactoryFindFormComponent;
    @ViewChild(ReassigneeFindFormComponent) reassigneeFindForm: ReassigneeFindFormComponent;
    @ViewChild(PartNumberFindFormComponent) partNumberFindForm: PartNumberFindFormComponent;
    @ViewChild(ProcessFindFormComponent) processFindForm: ProcessFindFormComponent;
    @ViewChild(ProgramFindFormComponent) programFindForm: ProgramFindFormComponent;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;

    constructor(auditScheduleCalendarReportService: AuditScheduleCalendarReportService, angularDataService: AngularDataService, auditScheduleCalendarReportDomain: AuditScheduleCalendarReportDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, protected router: Router) {
        super("auditScheduleCalendarReport", angularDataService, navigationService, auditScheduleCalendarReportDomain, tipSharedService, router);
        
        this.auditScheduleCalendarReportService = auditScheduleCalendarReportService;
        this.angularDataService = angularDataService;
        this.domain = auditScheduleCalendarReportDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        this.record = {};
        this.record.waitingAudit = true;
        this.record.startedAudit = false;
        this.record.completedAudit = false;
        this.record.groupBy = "A";
        this.record.showInactive = false;
        this.record.dateCreatedTo = new Date();
        let fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 365);
        this.record.dateCreatedFrom = fromDate;
        this.siteCodeList = [];
        this.userData = this.angularDataService.getUser().getUserData();
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");
        this.activate();
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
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
        this.auditScheduleCalendarReportService.AmTypeToCommCritAuditList( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.warningMessage = data?.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.auditTypes = data.amTypes;
                    this.record.auditType = data.amTypes;
                }
            } );
    }

    monthDiff(d1, d2) {
        var months;
        months = (d2.getFullYear() - d1.getFullYear()) * 12;
        months -= d1.getMonth() + 1;
        months += d2.getMonth();
        return months <= 0 ? 0 : months;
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
            "groupBy":             this.record.groupBy,
            "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
        };

        return params;
    }

    updatedSupplier() {
        this.record.siteCode = "";
        this.validateSupplierAndGetSiteCodes();
    }

    validateSupplierAndGetSiteCodes() {
        let params : SupplierNameRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "supplier":     this.record.supplier
        };
        this.auditScheduleCalendarReportService.getSupplierName(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info("getSupplierName result: ", data);
            this.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
            if (this.siteCodeList && this.siteCodeList.length && this.siteCodeList.length == 1) {
                this.record.siteCode = this.siteCodeList[0];
            }
        });
    }

    triggerReport() {
        this.fillUpFromToDatesIfNull(this.record, "dateCreatedFrom", "dateCreatedTo");
        if (this.record.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.record.partNumber);
        }
        if (this.record.supplier) {
            this.angularDataService.addMRUEntry('supplierMRU', this.record.supplier);
        }
        let month = this.monthDiff(this.record.dateCreatedFrom, this.record.dateCreatedTo);
        console.log(month);
        if (month > 0 && month <= 12) {
            this.downloadReport();
        } else {
            this.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_DATE_RANGE"), MESSAGE_DIALOG_BOX.OK);
        }
    }

    downloadReport () {
        this.tipDownloadFileComponent.downloadFileFromServer({method: "PUT", name: 'audit/auditScheduleCalendarReport', fields: this.prepParamsForReport()});
    }

    clearFields() {
        this.record = {};
        this.siteCodeList = [];
        this.record.auditType = this.auditTypes;
        this.record.waitingAudit = true;
        this.record.startedAudit = false;
        this.record.completedAudit = false;
        this.record.groupBy = "A";
        this.record.showInactive = false;
        this.record.dateCreatedTo = new Date();
        let fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 365);
        this.record.dateCreatedFrom = fromDate;
    }

    openSupplierFindForm() {
        this.supplierFindForm.showFindForm();
    }

    supplierClickedOk(data) {
        this.record.supplier = data[0].supplierNumber;
        this.siteCodeList = [];
        this.siteCodeList.push(data[0].siteCode);
        this.siteCodeList.sort();
        if (this.siteCodeList.length > 0) {
            this.record.siteCode = this.siteCodeList[0];
        }
    }

    openLocationCodeFindForm() {
        this.locationFindForm.showFindForm({ moduleType: "AM" });
    }

    locationClickedOk(data) {
        this.record.location = data[0].locateCode;
    }

    openProgramCodeFindForm() {
        this.programFindForm.showFindForm();
    }

    programCodeClickedOk(data) {
        this.record.programCode = data[0].programCode;
    }

    openFactoryCodeFindForm() {
        this.factoryFindForm.showFindForm();
    }

    factoryCodeClickedOk(data) {
        this.record.factoryCode = data[0].factoryCode;
    }

    openAssignedToFindForm() {
        this.loginIdFind = "ASSIGNED_TO";
        this.reassigneeFindForm.showPersonApprovalFindForm();
    }

    openToBeAuditedFindForm() {
        this.loginIdFind = "TO_BE_AUDITED";
        this.reassigneeFindForm.showPersonApprovalFindForm();
    }
    setValueFromAssigneeFindForm (data) {
        switch(this.loginIdFind) {
            case("ASSIGNED_TO"):
                this.record.assignedTo = data;
                break;
            case("TO_BE_AUDITED"):
                this.record.toBeAudited = data;
                break;
        }
    }

    openPartNumberFindForm() {
        this.partNumberFindForm.showFindForm();
    }
    
    partNumberClickedOk(data) {
        if (data && data[0].partNumber) {
            this.record.partNumber = data[0].partNumber;
        }
    }

    openProcessCodeFindForm() {
        this.processFindForm.showFindForm();
    }

    processCodeClickedOk(data) {
        this.record.processCode = data[0].processCode;
    }

    openProjectFindForm() {
        this.projectFindForm.showFindForm();
    }

    projectClickedOk(data) {
        this.record.project = data[0].project;
        this.record.contract = data[0].contract;
        this.record.priorityRating = data[0].priorityRating;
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
    reportOption?: string;
}// Missing CommonModule export
