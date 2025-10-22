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
    routingQueryData: any;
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
        this.routingQueryData = {};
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
        if (this.routingQueryData.workCenter) {
            this.angularDataService.addMRUEntry('workCenterMRU', this.routingQueryData.workCenter);
        }
        let params = {
            "businessUnit":     this.userData.businessUnit,
            "routeCode":        this.routingQueryData.routeCode ? this.routingQueryData.routeCode.toUpperCase() : "",
            "description":      this.routingQueryData.description,
            "routingNumber":    this.routingQueryData.routingNumber,
            "routingReleased":  this.routingQueryData.routingReleased,
            "routeRev":         this.routingQueryData.routeRev,
            "mrpRevision":      this.routingQueryData.mrpRevision,
            "alternate":        this.routingQueryData.alternate,
            "hostOrganization": this.routingQueryData.hostOrganization,
            "orgRouteCode":     this.routingQueryData.orgRouteCode ?  this.routingQueryData.orgRouteCode.toUpperCase() : "",
            "ncNumber":         this.routingQueryData.ncNumber ? this.routingQueryData.ncNumber.toUpperCase() : "",
            "dateRevisedFrom":  this.routingQueryData.dateRevisedFrom ? dateToFrmtDate(this.routingQueryData.dateRevisedFrom) : null,
            "dateRevisedTo":    this.routingQueryData.dateRevisedTo ? dateToFrmtDate(this.routingQueryData.dateRevisedTo) : null,
            "whoModified":      this.routingQueryData.revisedBy,
            "routingTypeList":  this.getRoutingTypeList(),
            "operationCode":    this.routingQueryData.operationCode ? this.routingQueryData.operationCode.toUpperCase() : "",
            "workCenter":       this.routingQueryData.workCenter ? this.routingQueryData.workCenter.toUpperCase() : "",
            "workCenterDesc":   this.routingQueryData.workCenterDesc ? this.routingQueryData.workCenterDesc : "",
            "departmentCode":   this.routingQueryData.departmentCode ? this.routingQueryData.departmentCode.toUpperCase() : "",
            "processCode":      this.routingQueryData.processCode ? this.routingQueryData.processCode.toUpperCase() : "",
            "toolNumber":       this.routingQueryData.toolNumber ? this.routingQueryData.toolNumber.toUpperCase() : "",
            "skillLevel":       this.routingQueryData.skillLevel ? this.routingQueryData.skillLevel.toUpperCase() : "",
            "rStatus":          (this.active == true ? "A" : "I"),
            "planNumber":       this.routingQueryData.planNumber,
            "queryLbu":         this.domain.usingChildren,
            "planRevision":     this.routingQueryData.planRevision,
            "partNumber":       this.routingQueryData.partNumber,
            "partRevision":     this.routingQueryData.partRevision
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
        self.routingQueryData = {};
        self.queryRouteType = {};
        self.active = true;
        self.domain.usingChildren = false;
    }

    openNcNumber() {
        this.nonconformanceFindFormComponent.showFindForm();
    }

    nonconformanceFindFormGridClickOK(rowData) {
        this.routingQueryData.ncNumber = rowData[0].ncnumber;
    }

    openOperation() {
        this.operationFormParams = {
            "appliesTo":      [ "APPLIES_TO_ROUTING" ],
            "nullPlanNumber": true
        };
        this.operationFindFormComponent.showFindForm();
    }

    selectOperationFind(rowData) {
        this.routingQueryData.operationCode = rowData[0].operationCode;
    }

    openWorkCenter() {
        this.workCenterFindFormComponent.showFindForm();
    }

    workCenterFindFormGridClickOK(rowData) {
        this.routingQueryData.workCenter = rowData[0].workCenter;
        this.routingQueryData.workCenterDesc = rowData[0].wcDesc;
    }

    openDepartmentCode() {
        this.departmentFindFormComponent.showFindForm();
    }

    departmentFindFormGridClickOK(rowData) {
        this.routingQueryData.departmentCode = rowData[0].deptCode;
    }

    openProcessCode() {
        this.processFindFormComponent.showFindForm();
    }

    processCodeFindFormGridClickOK(rowData) {
        this.routingQueryData.processCode = rowData[0].processCode;
    }

    openAssetNumberFindForm() {
        this.assetNumberFindFormComponent.showFindForm();
    }

    assetNumberFindFormGridClickOK(data) {
        this.routingQueryData.toolNumber = data.selectedRows[0].toolNum;
    }

    findSkillLevel() {
        this.skillLevelFindFormComponent.showFindForm();
    }

    skillLevelFindFormGridClickOK(result) {
        this.routingQueryData.skillLevel = result[0].skillLevel;
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}

