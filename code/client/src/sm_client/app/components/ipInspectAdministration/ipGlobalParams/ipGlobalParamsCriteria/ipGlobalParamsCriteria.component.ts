import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { ReassigneeFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { IpGlobalParamsController } from "../ipGlobalParams.controller";
import { IpGlobalParamsDomain } from "../ipGlobalParams.domain";
import { IpGlobalParamsService } from "../ipGlobalParams.service";
import { IpGlobalParamsCriteriaService } from "./ipGlobalParamsCriteria.service";

@Component({
    selector: 'ip-global-params-criteria',
    templateUrl: './ipGlobalParamsCriteria.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        ReassigneeFindFormComponent
    ],
})
export class IpGlobalParamsCriteria extends IpGlobalParamsController implements OnInit, OnDestroy {

  ipGlobalParamsCriteriaService: IpGlobalParamsCriteriaService;
  domain: IpGlobalParamsDomain;
  thisContext: any;

  reassigneeFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
  @ViewChild(ReassigneeFindFormComponent) set assetNumberFindFormInit(element: ReassigneeFindFormComponent) {
      this.reassigneeFindForm.componentSetter(element);
  }

  constructor(ipGlobalParamsCriteriaService: IpGlobalParamsCriteriaService, domain: IpGlobalParamsDomain, tipSharedService: TipSharedService, ipGlobalParamsService: IpGlobalParamsService, router: Router) {
    super("ipGlobalParamsCriteria", domain, tipSharedService, ipGlobalParamsService, router);

    this.domain = domain;
    this.ipGlobalParamsCriteriaService = ipGlobalParamsCriteriaService;
    this.thisContext = this;
  }

  ngOnInit(): void {
      super.onInit();
  }

  ngOnDestroy(): void {
      super.onDestroy();
  }

  openApprovalGroupFindForm() {
    
    this.reassigneeFindForm.loadComponent().then(element => {
        element.showPersonApprovalFindForm();
    })
  }

   approvalGroupClickOk(data) {
    if (data) {
        this.domain.selectedListRow.approvalGroup = data.apprGrp;
        this.dataChanged();
    }
}

}
