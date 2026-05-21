import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ChReportsDomain } from "../chReports.domain";
import { ChParetoService } from "./chPareto.service";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { ChReportsCommonController } from "../chReportsCommon.controller";
import { TipDownloadFileComponent } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component";
import * as lodash from 'lodash';
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { CustomerFindFormComponent, CustomerFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component";
import { DepartmentFindFormComponent, DepartmentFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/departmentFindForm/departmentFindForm.component";
import { ChType } from "src/sm_client/app/common/dataservice/domain/ChType.model";
import { ChReportsService } from "../chReports.service";
import { ChListingReportRequestDTO } from "src/sm_client/app/common/dataservice/dto/chListingReportRequestDTO.model";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { PartNumberFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module';
import { CustomerFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.module';
import { DepartmentFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/departmentFindForm/departmentFindForm.module';

@Component({
    selector: 'ch-pareto',
    templateUrl: './chPareto.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDownloadFileComponent,
        TipDateFieldModule,
        FormsModule,
        LoginIdFindFormModule,
        PartNumberFindFormModule,
        CustomerFindFormModule,
        DepartmentFindFormModule
    ],    
})
export class ChPareto extends ChReportsCommonController implements OnInit, OnDestroy {

    chParetoService: ChParetoService;
    statusList: statusType[];
    openStati: string[];
    chTypeListAll: ChType[];
    chTypeListActive: ChType[];
    chType: string[];
    chTypes: ChType[];
    status: string[];
    chNumberMRUValues: string[];
    partNumberMRUValues: string[];
    customerMRUValues: string[];
    includeInactive: boolean;
    toDate: Date;
    fromDate: Date;
    groupBy: string;
    partNumber: string;
    customer: string;
    assignedTo: string;
    department: string;
    showSql: boolean;
    showChNumberRead: boolean;
    reportOption: string;
    domain: ChReportsDomain;
    loginIdFindFormComponent: LoginIdFindFormComponent;
    customerFindFormComponent: CustomerFindFormComponent;
    partNumberFindFormComponent: PartNumberFindFormComponent;
    departmentFindFormComponent: DepartmentFindFormComponent;
    findFormLoaded: { 
        loginId: boolean,
        partNumber: boolean,
        customer: boolean,
        department: boolean,
    } = {
        loginId: false,
        partNumber: false,
        customer: false,
        department: false,
    }

    @ViewChild(TipDownloadFileComponent) downloadFile: TipDownloadFileComponent;

    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        if(element && this.findFormLoaded.loginId) {
            this.loginIdFindFormComponent = element;
            this.findLogin();
        }
    }

    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        if(element && this.findFormLoaded.partNumber) {
            this.partNumberFindFormComponent = element;
            this.findPart();
        }
    }

    @ViewChild(CustomerFindFormComponent) set customerFindFormInit(element: CustomerFindFormComponent) {
        if(element && this.findFormLoaded.customer) {
            this.customerFindFormComponent = element;
            this.findCustomer();
        }
    }

    @ViewChild(DepartmentFindFormComponent) set departmentFindFormInit(element: DepartmentFindFormComponent) {
        if(element && this.findFormLoaded.department) {
            this.departmentFindFormComponent = element;
            this.findDept();
        }
    }

    constructor(chParetoService: ChParetoService, angularDataService: AngularDataService, navigationService: NavigationService, chReportsDomain: ChReportsDomain,chReportsService: ChReportsService, tipSharedService: TipSharedService, router: Router) {
        super('chPareto', angularDataService, chReportsService, navigationService, chReportsDomain, tipSharedService, router);

        this.chParetoService = chParetoService;
        this.domain = chReportsDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.statusList = this.getStatusList();
        this.openStati = [ "NEW", "WE", "WCA", "WA", "WCL" ];
        this.chTypeListAll = [];
        this.chTypeListActive = [];
        this.chType = [];
        this.chTypes = [];

        this.setup();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getStatusList() {
       return [
            {
                "id":      "NEW",
                "display": "NEW New,Add Detail"
            },
            {
                "id":      "WE",
                "display": "WE  Waiting Evaluation"
            },
            {
                "id":      "WCA",
                "display": "WCA Waiting Corrective Acton"
            },
            {
                "id":      "WA",
                "display": "WA  Waiting Approval"
            },
            {
                "id":      "WCL",
                "display": "WCL Waiting Close"
            },
            {
                "id":      "CLS",
                "display": "CLS Closed"
            },
            {
                "id":      "VD",
                "display": "VD  Void"
            }
        ];
    }

    selectOpenStati() {
        this.status = lodash.cloneDeep(this.openStati);
    }

    clearStati() {
        this.status = [];
    }

    setup() {
        this.getChTypes();

        this.chNumberMRUValues = this.getMRUList('chNumberMRU');
        this.partNumberMRUValues = this.getMRUList('partNumberMRU');
        this.customerMRUValues = this.getMRUList('customerNumberMRU');
    }

    getChTypes() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "allowQueryLbu": this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint
        };
      
        this.chParetoService.getAllChTypes(params).subscribe( data => {
            // TODO: Fix hlog usage - $log.info("getChTypes result: ", data);
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.chTypeListAll = data.chTypeList;
                this.chTypeListActive = [];
                this.chTypeListAll.forEach( item => {
                    if (item.rstatus == 'A') {
                        this.chTypeListActive.push(item);
                    }
                });
                this.setupReport();
            }
        });
    }

    inactiveChange() {
        if (this.includeInactive) {
            this.chTypes = lodash.cloneDeep(this.chTypeListAll);
        } else {
            this.chTypes = lodash.cloneDeep(this.chTypeListActive);
        }
        for (let i = (this.chType.length - 1); i >= 0; i--) {
            let idx = this.chTypes.findIndex( item => {
                return item.chType == this.chType[i];
            } );
            if (idx < 0) {
                this.chType.splice(idx, 1);
            }
        }

        this.setupCHList();
    }

    setupCHList() {
        this.chType = [];
        this.chTypes.forEach(item =>{
            this.chType.push(item.chType);
        });
    }

    setupReport() {
        this.toDate = new Date();
        let millis = this.toDate.getTime() - 15768000000;
        this.fromDate = new Date(millis);
        this.includeInactive = false;
        this.inactiveChange();
        this.groupBy = "partNumber";
        this.domain.chNumber = "";
        this.partNumber = "";
        this.customer = "";
        this.assignedTo = "";
        this.department = "";
        this.showSql = false;
        this.status = [];
        this.reportOption = 'report';
    }

    triggerReport() {
        let res = this.validate();
        if (res.success) {
            if(!isNullOrEmpty(this.domain.chNumber)) {
                this.validateChNumber()
                    .then(pass => {
                        if (pass) {
                            this.showChNumberRead = false;
                            this.updateMRUs();
                            this.doReportDownload();
                        }
                    });
                } else {
                    this.updateMRUs();
                    this.doReportDownload();
                }
        } else {
            let warningMessage = res.messages.join("\n");
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    validate() {
        let result = {
            success: true,
            messages: []
        };
        if (!this.chType || this.chType.length < 1) {
            result.success = false;
            let warn = this.lang().PLEASE_SELECT_AT_LEAST_ONE_REP;
            let rep = this.lang().CH_TYPE;
            warn = warn.replace("%1%", rep);
            result.messages.push(warn);
        }
        if (!this.domain.chNumber && !this.status.length) {
            result.success = false;
            let warn = this.lang().PLEASE_ENTER_STATUS_OR_CHNUMBER;
            result.messages.push(warn);
        }
        if (this.fromDate && this.toDate && this.fromDate > this.toDate) {
            result.success = false;
            let warn = this.lang().FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE;
            result.messages.push(warn);
        }

        return result;
    }

    doReportDownload() {
        this.populateDateFromAndTo();
        let params : ChListingReportRequestDTO = {
            "chTypeList": this.chType,
            "groupBy": this.groupBy,
            "chnumber": this.domain.chNumber,
            "partNumber": this.partNumber,
            "customer": this.customer,
            "assignedTo": this.assignedTo,
            "department": this.department,
            "dateFrom":  this.fromDate ? dateToFrmtDate(this.fromDate) : null,
            "dateTo": this.toDate ? dateToFrmtDate(this.toDate.getTime()) : null ,
            "businessUnit": this.userData.businessUnit,
            "statusList": this.status,
            "showSql": this.showSql,
            "reportOption": this.reportOption

        };
     
        this.downloadFile.downloadFileFromServer({name: 'ch/getParetoReport', method: 'PUT', fields: params});
    }

    populateDateFromAndTo() {
        this.fromDate = this.fromDate ? this.fromDate : this.toDate;
        this.toDate = this.toDate ? this.toDate : this.fromDate;
    }

    updateMRUs () {
        if (this.domain.chNumber) {
            this.addMRUEntry('chNumberMRU', this.domain.chNumber);
        }
        if (this.partNumber) {
            this.addMRUEntry('partNumberMRU', this.partNumber);
        }
        if (this.customer) {
            this.addMRUEntry('customerNumberMRU', this.customer);
        }
    }

    findPart() {
        if(this.findFormLoaded.partNumber) {
            this.partNumberFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.partNumber = true;
        }
    }

    partNumberFindFormGridClickOK(rows: PartNumberFindFormEvent) {
        this.partNumber = rows[0].partNumber;
    }

    findCustomer() {
        if(this.findFormLoaded.customer) {
            this.customerFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.customer = true;
        }
    }

    customerFindFormGridClickOK(rows: CustomerFindFormEvent) {
        this.customer = rows[0].customer;
    }

    findLogin() {
        if(this.findFormLoaded.loginId) {
            this.loginIdFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.loginId = true;
        }
    }

    loginIdFindFormGridClickOK(rows: LoginIdFindFormEvent) {
        this.assignedTo = rows[0].loginId;
    }

    findDept() {
        if(this.findFormLoaded.department) {
            this.departmentFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.department = true;
        }
    }

    departmentFindFormGridClickOK(rows: DepartmentFindFormEvent) {
        this.department = rows[0].deptNumber;
    }
}

type statusType = {
    id: string,
    display: string
}

