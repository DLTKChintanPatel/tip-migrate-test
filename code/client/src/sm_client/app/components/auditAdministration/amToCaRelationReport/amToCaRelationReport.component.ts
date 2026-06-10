import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { AmToCaRelationReportCommonController } from "./amToCaRelationReportCommon.controller";
import { AmToCaRelationReportDomain } from "./amToCaRelationReport.domain";
import { AmToCaRelationReportService } from "./amToCaRelationReport.service";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { AmTypeToCommCritAuditListRequestDTO } from "src/sm_client/app/common/dataservice/dto/amTypeToCommCritAuditListRequestDTO.model";
import { AmType } from "src/sm_client/app/common/dataservice/domain/amType.model";
import moment from "moment";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { SupplierNameRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";
import { SupplierFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { FactoryFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component";
import { LocationFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component";
import { PartNumberFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { ProcessFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.component";
import { ProgramFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component";
import { ProjectFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component";
import { ReassigneeFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { TipDownloadFileComponent } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component";
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipTrimSpaceModule } from "src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module";

@Component({
    selector: 'am-to-ca-relation-report',
    templateUrl: './amToCaRelationReport.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FormsModule,
        TipTrimSpaceModule,
        TipDownloadFileComponent,
        SupplierFindFormComponent,
        FactoryFindFormComponent,
        LocationFindFormComponent,
        PartNumberFindFormComponent,
        ProcessFindFormComponent,
        ProgramFindFormComponent,
        ProjectFindFormComponent,
        ReassigneeFindFormComponent
    ]
})

export class AmToCaRelationReport extends AmToCaRelationReportCommonController implements OnInit, OnDestroy{
    amToCaRelationReportService: AmToCaRelationReportService;
    angularDataService: AngularDataService;
    domain: AmToCaRelationReportDomain;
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

    constructor(amToCaRelationReportService: AmToCaRelationReportService, angularDataService: AngularDataService, amToCaRelationReportDomain: AmToCaRelationReportDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("amToCaRelationReport", angularDataService, navigationService, amToCaRelationReportDomain, tipSharedService, router);
        
        this.amToCaRelationReportService = amToCaRelationReportService;
        this.angularDataService = angularDataService;
        this.domain = amToCaRelationReportDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        this.record = {};
        this.record.statusSelection = "A";
        this.record.showInactive = false;
        this.record.dateCreatedTo = new Date();
        let fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 180);
        this.record.dateCreatedFrom = fromDate;
        this.vari = this.angularDataService.returnLanguage();
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");
        this.activate();
        this.siteCodeList = [];
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        super.activate();
        this.auditTypes = [];
        let params : AmTypeToCommCritAuditListRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        this.amToCaRelationReportService.AmTypeToCommCritAuditList( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.auditTypes = data.amTypes.sort((item1, item2)=> item1.auditTypeCode.localeCompare(item2.auditTypeCode));
                    this.record.auditType = data.amTypes;
                }
            } );
    }

    isValid(record) {
        if (moment(record.dateCreatedFrom).isAfter(record.dateCreatedTo)) {
            return false;
        }
        return true;
    }

    triggerReport() {
        this.fillUpFromToDatesIfNull(this.record, "dateCreatedFrom", "dateCreatedTo");
        if (!this.isValid(this.record)) {
            this.messageDialogBoxService.show(this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE, this.enums.MESSAGE_DIALOG_BOX.OK);
            return ;
        }
        if (this.record.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.record.partNumber);
        }
        if (this.record.supplier) {
            this.angularDataService.addMRUEntry('supplierMRU', this.record.supplier);
        }
        this.downloadReport();
    }

    downloadReport () {
        this.tipDownloadFileComponent.downloadFileFromServer({method: "PUT", name: 'audit/amToCaRelationReport', fields: this.prepParamsForReport()});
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
            "statusSelection":     this.record.statusSelection,
            "showInactive":        this.record.showInactive,
            "businessUnit":        this.userData.businessUnit,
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
        this.amToCaRelationReportService.getSupplierName(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info("getSupplierName result: ", data);
            this.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
            if (this.siteCodeList && this.siteCodeList.length && this.siteCodeList.length == 1) {
                this.record.siteCode = this.siteCodeList[0];
            }
        });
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

    clearFields() {
        this.record = {};
        this.siteCodeList = [];
        this.record.statusSelection = "A";
        this.record.showInactive = false;
        this.record.dateCreatedTo = new Date();
        let fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 180);
        this.record.dateCreatedFrom = fromDate;
        this.activate();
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
    statusSelection?: string;
    excludeSupplier?: string;
    contract?: string;
    priorityRating?: number;
}// Missing CommonModule export
