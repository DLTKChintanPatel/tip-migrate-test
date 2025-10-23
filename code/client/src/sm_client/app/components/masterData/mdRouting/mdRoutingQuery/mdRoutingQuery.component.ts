// LINT_TAG A24E02DB786D588D3FB80F409ACA2FF5DC4A0CE525BA2ADF053965F7F39DFC7A
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipSharedService } from '../../../../sharedTools/tipSharedService.service';
import { dateToFrmtDate } from '../../../../utils/dateUtils';
import { triStateCheckBoxToggled } from '../../../../utils/dxUtils/dxCheckboxUtils';
import { showModal } from '../../../../utils/htmlComponentUtils';
import BaseComponentController from '../../../baseComponent.controller';
import { AssetNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { DepartmentFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/departmentFindForm/departmentFindForm.component';
import { NonconformanceFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/nonconformanceFindForm/nonconformanceFindForm.component';
import { OperationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { ProcessFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.component';
import { SkillLevelFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component';
import { WorkCenterFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { MdRoutingComponent } from '../mdRouting.component';
import { MdRoutingDomain } from '../mdRouting.domain';
import { MdRoutingQueryService } from './mdRoutingQuery.service';
import { MdRoutingCommonController } from '../mdRoutingCommon.controller';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { NonconformanceFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/nonconformanceFindForm/nonconformanceFindForm.module';
import { OperationFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.module';
import { WorkCenterFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.module';
import { DepartmentFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/departmentFindForm/departmentFindForm.module';
import { ProcessFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.module';
import { AssetNumberFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module';
import { SkillLevelFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module';
import { ValidateNumber } from 'src/sm_client/app/common/tipAttributeDirectives/validateNumber/validateNumber.directive';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';

@Component({
    selector: 'md-routing-query',
    templateUrl: './mdRoutingQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        DxCheckBoxModule,
        FormsModule,
        NonconformanceFindFormModule,
        OperationFindFormModule,
        WorkCenterFindFormModule,
        DepartmentFindFormModule,
        ProcessFindFormModule,
        AssetNumberFindFormModule,
        SkillLevelFindFormModule,
        ValidateNumber,
        CapitalizeDirective
    ]
})
export class MdRoutingQueryComponent extends MdRoutingCommonController implements OnInit, OnDestroy  {
    domain: MdRoutingDomain;
    angularDataService: AngularDataService;
    mdRoutingQueryService: MdRoutingQueryService;
    queryData: any;
    active: boolean;
    workCenterMRUValues: any;
    queryRouteType: any;
    mdRoutingComponent: MdRoutingComponent;
    @ViewChild(NonconformanceFindFormComponent) nonconformanceFindFormComponent: NonconformanceFindFormComponent;
    @ViewChild(OperationFindFormComponent) operationFindFormComponent: OperationFindFormComponent;
    @ViewChild(WorkCenterFindFormComponent) workCenterFindFormComponent: WorkCenterFindFormComponent;
    @ViewChild(DepartmentFindFormComponent) departmentFindFormComponent: DepartmentFindFormComponent;
    @ViewChild(ProcessFindFormComponent) processFindFormComponent: ProcessFindFormComponent;
    @ViewChild(AssetNumberFindFormComponent) assetNumberFindFormComponent: AssetNumberFindFormComponent;
    @ViewChild(SkillLevelFindFormComponent) skillLevelFindFormComponent: SkillLevelFindFormComponent;
    operationFormParams: any = {};
    isBUOracleERPIntegrated: boolean;

    constructor(mdRoutingQueryService : MdRoutingQueryService, mdRoutingDomain: MdRoutingDomain, navigationService: NavigationService, tipSharedService: TipSharedService, angularDataService: AngularDataService, mdRoutingComponent: MdRoutingComponent, router: Router){
        super("mdRoutingQuery", angularDataService, navigationService, mdRoutingDomain,  tipSharedService, router);
        this.domain = mdRoutingDomain;
        // this.$stateParams = $stateParams;
           this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.mdRoutingQueryService = mdRoutingQueryService;
        this.vari = this.angularDataService.returnLanguage();
        this.queryData = {};
        this.queryRouteType = {};
        this.active = true;
        this.domain.usingChildren = false;
        this.mdRoutingComponent = mdRoutingComponent;
       // this.findFormLoaded = {};
        this.workCenterMRUValues = this.angularDataService.getMRUList("workCenterMRU");

        if ( !this.vari ) {
            this.initLanguage();
        }

        this.getBUIntegratedInterfaceInfo("ORACLE").then(data => {
            this.isBUOracleERPIntegrated = data;
        }); 
        var self = this;

        this.subscribeToEventQueueService(this.domain, 'ROUTING_CREATE', () => {
            self.mdRoutingComponent.navigateToRouteTab();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
    }

    getRoutingTypeList() {
        let routingTypeList:string[] = [];
        if (!this.queryRouteType) {
            return routingTypeList;
        }
        if (this.queryRouteType.primary) {
            routingTypeList.push("P");
        }

        if (this.queryRouteType.standard) {
            routingTypeList.push("S");
        }

        if (this.queryRouteType.rework) {
            routingTypeList.push("R");
        }

        if (this.queryRouteType.other) {
            routingTypeList.push("O");
        }
        return routingTypeList;
    }

    queryRouting() {
        this.domain.selectedRouting = null;
        if (this.queryData.workCenter) {
            this.angularDataService.addMRUEntry('workCenterMRU', this.queryData.workCenter);
        }
        let params = {
            "businessUnit":     this.userData.businessUnit,
            "routeCode":        this.queryData.routeCode ? this.queryData.routeCode.toUpperCase() : "",
            "description":      this.queryData.description,
            "routingNumber":    this.queryData.routingNumber,
            "routingReleased":  this.queryData.routingReleased,
            "routeRev":         this.queryData.routeRev,
            "mrpRevision":      this.queryData.mrpRevision,
            "alternate":        this.queryData.alternate,
            "hostOrganization": this.queryData.hostOrganization,
            "orgRouteCode":     this.queryData.orgRouteCode ?  this.queryData.orgRouteCode.toUpperCase() : "",
            "ncNumber":         this.queryData.ncNumber ? this.queryData.ncNumber.toUpperCase() : "",
            "dateRevisedFrom":  this.queryData.dateRevisedFrom ? dateToFrmtDate(this.queryData.dateRevisedFrom) : null,
            "dateRevisedTo":    this.queryData.dateRevisedTo ? dateToFrmtDate(this.queryData.dateRevisedTo) : null,
            "whoModified":      this.queryData.revisedBy,
            "routingTypeList":  this.getRoutingTypeList(),
            "operationCode":    this.queryData.operationCode ? this.queryData.operationCode.toUpperCase() : "",
            "workCenter":       this.queryData.workCenter ? this.queryData.workCenter.toUpperCase() : "",
            "workCenterDesc":   this.queryData.workCenterDesc ? this.queryData.workCenterDesc : "",
            "departmentCode":   this.queryData.departmentCode ? this.queryData.departmentCode.toUpperCase() : "",
            "processCode":      this.queryData.processCode ? this.queryData.processCode.toUpperCase() : "",
            "toolNumber":       this.queryData.toolNumber ? this.queryData.toolNumber.toUpperCase() : "",
            "skillLevel":       this.queryData.skillLevel ? this.queryData.skillLevel.toUpperCase() : "",
            "rStatus":          (this.active == true ? "A" : "I"),
            "planNumber":       this.queryData.planNumber,
            "queryLbu":         this.domain.usingChildren,
            "planRevision":     this.queryData.planRevision,
            "partNumber":       this.queryData.partNumber,
            "partRevision":     this.queryData.partRevision
        };
        this.angularDataService.getRoutingList(params).pipe(map(response => response.body ))
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('routingList: ', data);
                if (data.message) {
                    this.warningMessage = data.message;
                    showModal("#generalRoutingWarningModal");
                } else {
                    this.domain.routingList = data.routeList;
                    this.domain.active = this.active;
                    this.domain.selectedRoutingIndex = -1;
                    this.domain.selectedRouting = null;
                    this.domain.gridSettings = {};
                    this.domain.routingData = {};
                    this.domain.emptyHeader();
                    this.mdRoutingComponent.navigateToListTab();
                }
            });
    }

    clearRouting() {
        let self = this;
        self.queryData = {};
        self.queryRouteType = {};
        self.active = true;
        self.domain.usingChildren = false;
    }

    openNcNumber() {
        this.nonconformanceFindFormComponent.showFindForm();
    }

    nonconformanceFindFormGridClickOK(rowData) {
        this.queryData.ncNumber = rowData[0].ncnumber;
    }

    openOperation() {
        this.operationFormParams = {
            "appliesTo":      [ "APPLIES_TO_ROUTING" ],
            "nullPlanNumber": true
        };
        this.operationFindFormComponent.showFindForm();
    }

    selectOperationFind(rowData) {
        this.queryData.operationCode = rowData[0].operationCode;
    }

    openWorkCenter() {
        this.workCenterFindFormComponent.showFindForm();
    }

    workCenterFindFormGridClickOK(rowData) {
        this.queryData.workCenter = rowData[0].workCenter;
        this.queryData.workCenterDesc = rowData[0].wcDesc;
    }

    openDepartmentCode() {
        this.departmentFindFormComponent.showFindForm();
    }

    departmentFindFormGridClickOK(rowData) {
        this.queryData.departmentCode = rowData[0].deptCode;
    }

    openProcessCode() {
        this.processFindFormComponent.showFindForm();
    }

    processCodeFindFormGridClickOK(rowData) {
        this.queryData.processCode = rowData[0].processCode;
    }

    openAssetNumberFindForm() {
        this.assetNumberFindFormComponent.showFindForm();
    }

    assetNumberFindFormGridClickOK(data) {
        this.queryData.toolNumber = data.selectedRows[0].toolNum;
    }

    findSkillLevel() {
        this.skillLevelFindFormComponent.showFindForm();
    }

    skillLevelFindFormGridClickOK(result) {
        this.queryData.skillLevel = result[0].skillLevel;
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}

