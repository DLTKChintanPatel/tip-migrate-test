import { Component, OnInit, AfterViewInit, OnDestroy, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import * as lodash from 'lodash';
import { TSRMonthlyResultOptions } from "src/sm_client/app/common/dataservice/domain/tSRMonthlyResultOptions.model";
import { AgentInfoDTO } from "src/sm_client/app/common/dataservice/dto/agentInfoDTO.model";
import { FindSupplierRequestDTO } from "src/sm_client/app/common/dataservice/dto/findSupplierRequestDTO.model";
import { SrCategoryDTO } from "src/sm_client/app/common/dataservice/dto/srCategoryDTO.model";
import { SrCategoryListRequestDTO } from "src/sm_client/app/common/dataservice/dto/srCategoryListRequestDTO.model";
import { UpdateAgentStatusViewRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateAgentStatusViewRequestDTO.model";
import { CommodityFindFormComponent, CommodityFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component";
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { SupplierFindFormComponent, SupplierFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { isObjectNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { BusinessUnitSetupDomain } from "../../../businessUnitSetup.domain";
import { BusinessUnitSrMonthlyResultDomain } from "../businessUnitSrMonthlyResult.domain";
import { BusinessUnitSrMonthlyResultService } from "../businessUnitSrMonthlyResult.service";
import { BusinessUnitSrMonthlyResultCommonController } from "../businessUnitSrMonthlyResultCommon.controller";
import { CalculateSrService } from "./calculateSr.service";
import { TipTrimSpaceModule } from "src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@Component({
    selector: 'calculate-sr',
    templateUrl: "./calculateSr.html",
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        PartNumberFindFormComponent,
        CommodityFindFormComponent,
        SupplierFindFormComponent
    ],    

})
export class CalculateSrComponent extends BusinessUnitSrMonthlyResultCommonController implements OnInit, AfterViewInit, OnDestroy {
   
    queryData: AgentInfoDTO;
    TSrMonthlyResultOptions: TSRMonthlyResultOptions;
    CalcTypeSet: string;
    isBySupplier: boolean;
    isByPartNumber: boolean;
    isByCommodityCode: boolean;
    startYYYY: number;
    startMM: number; 
    periodPerRun: number;
    endYYYY: number;
    endMM: number;
    srCategoryList: SrCategoryDTO[];
    interfaceDBType: string[];
    recordIsEdited: boolean;

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(element);
    }

    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    @ViewChild(SupplierFindFormComponent) set supplierNumberFindFormInit(element: SupplierFindFormComponent) {
        this.supplierFindForm.componentSetter(element);
    }

    commodityFindForm = new LazyLoadedChildHelper<CommodityFindFormComponent>();
    @ViewChild(CommodityFindFormComponent) set commodityFindFormInit(element: CommodityFindFormComponent) {
        this.commodityFindForm.componentSetter(element);
    }

    constructor(private calculateSrService: CalculateSrService, businessUnitSrMonthlyResultService: BusinessUnitSrMonthlyResultService,
        public domain: BusinessUnitSrMonthlyResultDomain, public businessSetupDomain: BusinessUnitSetupDomain, tipSharedService: TipSharedService, router: Router) {
            super("calculateSr", businessUnitSrMonthlyResultService, domain, businessSetupDomain, tipSharedService, router);
    }
    ngOnInit(): void {
        super.onInit();
        this.queryData = lodash.cloneDeep(this.domain.agentData);
        this.interfaceDBType = [ "Oracle", "MSSQL" ];
        this.recordIsEdited = false;
        this.TSrMonthlyResultOptions = {};
       
        this.subscribeToEventQueueService(this.domain, 'CANCEL_SR_MONTHLY_RESULT_CHANGES', () => {
            this.activate();
        });
        this.subscribeToEventQueueService(this.domain, 'SAVE_SR_MONTHLY_RESULT_CHANGES', () => {
            this.saveScheduleData();
        });
        this.subscribeToEventQueueService(this.domain, 'INITIALIZE_SR_MONTHLY_RESULT_CRON', () => {
            this.activate();
        });
        // this.activate();
        this.getSRCategoryList();
    }
    ngAfterViewInit(): void {
        
    }
    ngOnDestroy(): void {
         super.onDestroy();
    }

    activate() {
        this.queryData = this.domain.agentData;
        this.TSrMonthlyResultOptions = !isObjectNullOrEmpty(this.domain.agentData) ?
        lodash.get(this.domain.agentData.agentOptions, "TSRMnthRsltOptions.Data", {}) : {}; 
        this.TSrMonthlyResultOptions.SupplierNum = this.TSrMonthlyResultOptions.SupplierNum === "" || !this.TSrMonthlyResultOptions.SupplierNum ?  '<ALL>' : this.TSrMonthlyResultOptions.SupplierNum;
        this.TSrMonthlyResultOptions.PartNum = this.TSrMonthlyResultOptions.PartNum === "" || !this.TSrMonthlyResultOptions.PartNum ?  '<ALL>' : this.TSrMonthlyResultOptions.PartNum;
        this.TSrMonthlyResultOptions.CommCode = this.TSrMonthlyResultOptions.CommCode === "" || !this.TSrMonthlyResultOptions.CommCode ?  '<ALL>' : this.TSrMonthlyResultOptions.CommCode;
        this.TSrMonthlyResultOptions.SRCategory = this.TSrMonthlyResultOptions.SRCategory === "" || !this.TSrMonthlyResultOptions.SRCategory ?  '<ALL>' : this.TSrMonthlyResultOptions.SRCategory;
        this.TSrMonthlyResultOptions.SRCategory_Partnbr = this.TSrMonthlyResultOptions.SRCategory_Partnbr === "" || !this.TSrMonthlyResultOptions.SRCategory_Partnbr ?  '<ALL>' : this.TSrMonthlyResultOptions.SRCategory_Partnbr;
        this.TSrMonthlyResultOptions.SRCategory_CommRef = this.TSrMonthlyResultOptions.SRCategory_CommRef === "" || !this.TSrMonthlyResultOptions.SRCategory_CommRef ?  '<ALL>' : this.TSrMonthlyResultOptions.SRCategory_CommRef;
        this.TSrMonthlyResultOptions.SiteCode = this.TSrMonthlyResultOptions.SiteCode === "" || !this.TSrMonthlyResultOptions.SiteCode ?  '<ALL>' : this.TSrMonthlyResultOptions.SiteCode;
        this.CalcTypeSet = lodash.get(this.TSrMonthlyResultOptions, "CalcTypeSet", "");
        if (this.CalcTypeSet.includes("ctVendor")) {
            this.isBySupplier = true;
        }
        if (this.CalcTypeSet.includes("ctPartNumber")) {
            this.isByPartNumber = true;
        }
        if (this.CalcTypeSet.includes("ctCommRef")) {
            this.isByCommodityCode = true;
        }
        if (this.TSrMonthlyResultOptions.MonthBtns == "trbSpecific") {
            this.startMM = parseInt(this.TSrMonthlyResultOptions.MM);
            this.startYYYY = parseInt(this.TSrMonthlyResultOptions.YYYY);
            this.periodPerRun = this.TSrMonthlyResultOptions.PeriodPerRun;
            if (this.periodPerRun == null || this.periodPerRun == undefined) {
                this.periodPerRun = 1;
            }
        }
        if (this.TSrMonthlyResultOptions.MonthBtns == "trbRange") {
            this.endYYYY = parseInt(this.TSrMonthlyResultOptions.DateGreater.substring(0, 4));
            this.endMM = parseInt(this.TSrMonthlyResultOptions.DateGreater.substring(5, 7));
            this.startYYYY = parseInt(this.TSrMonthlyResultOptions.DateLess.substring(0, 4));
            this.startMM = parseInt(this.TSrMonthlyResultOptions.DateLess.substring(5, 7));
        }
        if (this.TSrMonthlyResultOptions.MonthBtns == "trbPrevious") {
            this.periodPerRun = this.TSrMonthlyResultOptions.PeriodPerRun;
            if (this.periodPerRun == null || this.periodPerRun == undefined) {
                this.periodPerRun = 1;
            }
        }
    }

    valueCalcChanged() {
        if (this.TSrMonthlyResultOptions.MonthBtns == "trbSpecific") {
            this.startMM = parseInt(this.TSrMonthlyResultOptions.MM);
            this.startYYYY = parseInt(this.TSrMonthlyResultOptions.YYYY);
            this.periodPerRun = this.TSrMonthlyResultOptions.PeriodPerRun;
            if (this.periodPerRun == null || this.periodPerRun == undefined) {
                this.periodPerRun = 1;
            }
        }
        if (this.TSrMonthlyResultOptions.MonthBtns == "trbRange") {
            this.endYYYY = parseInt(this.TSrMonthlyResultOptions.DateGreater.substring(0, 4));
            this.endMM = parseInt(this.TSrMonthlyResultOptions.DateGreater.substring(5, 7));
            this.startYYYY = parseInt(this.TSrMonthlyResultOptions.DateLess.substring(0, 4));
            this.startMM = parseInt(this.TSrMonthlyResultOptions.DateLess.substring(5, 7));
        }
        if (this.TSrMonthlyResultOptions.MonthBtns == "trbPrevious") {
            this.periodPerRun = this.TSrMonthlyResultOptions.PeriodPerRun;
            if (this.periodPerRun == null || this.periodPerRun == undefined) {
                this.periodPerRun = 1;
            }
        }
        this.valueChanged();
    }

    saveScheduleData() {
        //validate range
        if (this.TSrMonthlyResultOptions.MonthBtns == "trbRange" &&
             ((this.startYYYY == null || this.startYYYY == undefined || this.startYYYY < 1900) || (this.endYYYY == null || this.endYYYY == undefined || this.endYYYY < 1900) || (this.startMM == null || this.startMM == undefined || this.startMM < 1 || this.startMM > 12) || (this.endMM == null || this.endMM == undefined || this.endMM < 1 || this.endMM > 12)
             || ((this.endYYYY - this.startYYYY) * 12 + (this.endMM - this.startMM) + 1) <= 0)) {
            this.tipSharedService.messageDialogBoxService.show(this.vari[0].ENTER_VALID_DATE_RANGE, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let agentOptionsJson = {};
        agentOptionsJson["TSRMnthRsltOptions.Data"] = lodash.cloneDeep(this.TSrMonthlyResultOptions);
        agentOptionsJson["TSRMnthRsltOptions.Data"].SupplierNum = this.TSrMonthlyResultOptions.SupplierNum === '<ALL>' ?  '' : this.TSrMonthlyResultOptions.SupplierNum;
        agentOptionsJson["TSRMnthRsltOptions.Data"].PartNum = this.TSrMonthlyResultOptions.PartNum === '<ALL>' ?  '' : this.TSrMonthlyResultOptions.PartNum;
        agentOptionsJson["TSRMnthRsltOptions.Data"].CommCode = this.TSrMonthlyResultOptions.CommCode === '<ALL>' ?  '' : this.TSrMonthlyResultOptions.CommCode;
        agentOptionsJson["TSRMnthRsltOptions.Data"].SRCategory = this.TSrMonthlyResultOptions.SRCategory === '<ALL>' ?  '' : this.TSrMonthlyResultOptions.SRCategory;
        agentOptionsJson["TSRMnthRsltOptions.Data"].SiteCode = this.TSrMonthlyResultOptions.SiteCode === '<ALL>' ?  '' : this.TSrMonthlyResultOptions.SiteCode;
        agentOptionsJson["TSRMnthRsltOptions.Data"].CalcTypeSet = "[";
        if (this.isBySupplier) {
            agentOptionsJson["TSRMnthRsltOptions.Data"].CalcTypeSet += "ctVendor";
        }
        if (this.isByPartNumber) {
            agentOptionsJson["TSRMnthRsltOptions.Data"].CalcTypeSet += ",ctPartNumber";
        }
        if (this.isByCommodityCode) {
            agentOptionsJson["TSRMnthRsltOptions.Data"].CalcTypeSet += ",ctCommRef";
        }
        agentOptionsJson["TSRMnthRsltOptions.Data"].CalcTypeSet += "]";
        if (this.TSrMonthlyResultOptions.MonthBtns == "trbSpecific") {
            agentOptionsJson["TSRMnthRsltOptions.Data"].MM = this.startMM.toString();
            agentOptionsJson["TSRMnthRsltOptions.Data"].YYYY = this.startYYYY.toString();
            agentOptionsJson["TSRMnthRsltOptions.Data"].PeriodPerRun = this.periodPerRun;
        }
        if (this.TSrMonthlyResultOptions.MonthBtns == "trbPrevious") {
            agentOptionsJson["TSRMnthRsltOptions.Data"].PeriodPerRun = this.periodPerRun;
        }
        if (this.TSrMonthlyResultOptions.MonthBtns == "trbRange") {
            let startMM = ("0" + this.startMM).slice(-2);
            //this.startMM = ("0" + this.startMM).slice(-2);
            let endMM = ("0" + this.endMM).slice(-2);
            //this.endMM = ("0" + this.endMM).slice(-2);

            agentOptionsJson["TSRMnthRsltOptions.Data"].DateGreater = this.endYYYY.toString() + "-" + endMM + "-30";
            agentOptionsJson["TSRMnthRsltOptions.Data"].DateLess = this.startYYYY.toString() + "-" + startMM + "-30";
        }
        let agentOptionsString = JSON.stringify(agentOptionsJson);

        let params: UpdateAgentStatusViewRequestDTO = {
            "agentStatusPk":  this.queryData.agentStatusPk,
            "businessUnit":   this.userData.businessUnit, // this.businessSetupDomain.currentBuRecord.businessUnit,
            "agentOptions":   agentOptionsString,
            "updateSchedule": true,
            "updateOptions":  false
        };

        this.calculateSrService.saveAgentsInfo(params)
            .subscribe(data => {
                if (data.message) {
                   let warningMessage = data.message;
                   this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.recordEdited = false;
                    this.domain.agentData = data.agentInfo ? data.agentInfo : {};
                    this.TSrMonthlyResultOptions = !isObjectNullOrEmpty(this.domain.agentData) ?
                    lodash.get(this.domain.agentData.agentOptions, "TSRMnthRsltOptions.Data", {}) : {}; 
                    this.queryData = lodash.cloneDeep(this.domain.agentData);
                }
            });
    }

    lookUpSupplier() {
       
        this.supplierFindForm.loadComponent().then(element => {
            element.showFindForm(this, null, false, false);
        })
    }

    supplierFindFormGridClickOK(rows: SupplierFindFormEvent) {
        let row = rows[0];
        this.TSrMonthlyResultOptions.SupplierNum = row.supplierNumber;
        if (row && row.siteCode) {
            this.TSrMonthlyResultOptions.SiteCode = row.siteCode;
        } else {
            this.TSrMonthlyResultOptions.SiteCode = "";
        }
        this.TSrMonthlyResultOptions.SRCategory = "";
        this.valueChanged();
    }

    lookUpPartNumber() {
        
        this.partNumberFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    partNumberFindFormGridClickOK(rows: PartNumberFindFormEvent) {
        
        this.TSrMonthlyResultOptions.PartNum = rows[0].partNumber;
        this.valueChanged();
    }

    lookUpCommCode() {
        
        this.commodityFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    commodityFindFormGridClickOK(rows: CommodityFindFormEvent) {
        
        this.TSrMonthlyResultOptions.CommCode = rows[0].commRefNum;
        this.valueChanged();
    }

    getSRCategoryList() {
        let request: SrCategoryListRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId
        };
        return this.calculateSrService.getSupplierList(request).subscribe(data => {
            if (data.srCategoryList) {
                this.srCategoryList = data.srCategoryList;
                this.srCategoryList.push({srCategory: ''});
            }
        });
    }

    supplierChanged() {
        if (this.TSrMonthlyResultOptions.SupplierNum) {
            let params: FindSupplierRequestDTO = {
                "supplier":     this.TSrMonthlyResultOptions.SupplierNum,
                "businessUnit": this.userData.businessUnit
            };
            this.calculateSrService.findSupplierList(params).subscribe(data =>{
                let supplierList = data.gVendorDataList;
                if (data.message) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

                } else if (supplierList && supplierList.length > 0) {
                    this.TSrMonthlyResultOptions.SiteCode = supplierList[0].siteCode;
                } else {
                    this.TSrMonthlyResultOptions.SiteCode = "";
                }
            });
        } else {
            this.TSrMonthlyResultOptions.SiteCode = "";
        }
        this.valueChanged();
    }

}// Missing CommonModule export
