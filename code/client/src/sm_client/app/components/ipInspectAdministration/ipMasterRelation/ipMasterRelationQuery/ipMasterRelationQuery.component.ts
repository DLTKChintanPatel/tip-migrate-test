// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy,  ViewChild} from '@angular/core';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { IpMasterRelationQueryService } from './ipMasterRelationQuery.service';
import {IpMasterRelationDomain} from '../ipMasterRelation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import { AssigneeRecordDataDTO } from 'src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { IpMasterRelationQueryDTO } from 'src/sm_client/app/common/dataservice/dto/ipMasterRelationQueryDTO.model';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { IpMasterRelationCommonController } from '../ipMasterRelationCommon.controller';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { OperationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';

@Component({
	selector: 'ip-master-relation-query',
	templateUrl: './ipMasterRelationQuery.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    LoginIdFindFormModule,
    TipDateFieldModule,
    FormsModule,
    CommonModule,
    GenericCodeMaintenanceQueryButtonRowComponent,
    DxCheckBoxModule,
    GenericCodeMaintenanceQueryComponent,
    LoginIdFindFormComponent
  ],
    
  })
export class IpMasterRelationQuery extends IpMasterRelationCommonController implements OnInit, OnDestroy {
    ipMasterRelationQueryService: IpMasterRelationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: IpMasterRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    partNumberMRUValues: string[];
    directionArray: string[];
    sourceArray: string[];
    siteCodeArray: string[];
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(e: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(e);
    }

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(ipMasterRelationQueryService: IpMasterRelationQueryService, 
            ipMasterRelationDomain: IpMasterRelationDomain, tipSharedService: TipSharedService) {
        super("ipMasterRelationQuery", ipMasterRelationQueryService, ipMasterRelationDomain, tipSharedService);
        
        this.ipMasterRelationQueryService = ipMasterRelationQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = ipMasterRelationDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        // Removed UI-Router reference - replaced with NavigationService
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        this.directionArray = [ '', 'T', 'R' ]; // ChangeDirection
        this.sourceArray = [ '', 'I', 'N', 'R', 'U' ];
        this.siteCodeArray = [];
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        if (!this.tipSharedService.stateInfoService.getPreviousState().includes('ipmasterrelation')) {
            this.initializeVariables();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    initializeVariables() {
        this.domain.userData.partNumber = "";
        this.domain.userData.operationCode = "";

        this.domain.userData.currLevel = "";
        this.domain.userData.prevLevel = "";
        this.domain.userData.changeDirection = "";
        this.domain.userData.changeReason = "";
        this.domain.userData.changeId = "";
        this.domain.userData.changeSource = "";
        this.domain.userData.reasonChangedSampling = "";
        this.domain.userData.currentLevelRevision = null;
        this.domain.userData.dateRevised = null;
        this.domain.userData.changeDateFrom = null;
        this.domain.userData.changeDateTo = null;
        this.domain.userData.discontinue = undefined;
        this.domain.userData.useAsSamp = undefined;
    }

    clearScreen() {
        this.initializeVariables();
    }

    openLoginIdFindFormForQuery() {
        this.loginIdFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    loginIdFindFormGridClickOK(rowData: AssigneeRecordDataDTO) {
        if (rowData && rowData[0].loginId) {
            this.domain.userData.changeId = rowData[0].loginId;
        }
    }

    queryData(){
        if (this.domain.userData.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.userData.partNumber);
        }
        let params : IpMasterRelationQueryDTO = {
            "businessUnit":         this.userData.businessUnit,
            "partNumber":           this.domain.userData.partNumber,
            "operationCode":        this.domain.userData.operationCode,
            "currLevel":            this.domain.userData.currLevel,
            "prevLevel":            this.domain.userData.prevLevel,
            "changeDirection":      this.domain.userData.changeDirection,
            "changeId":             this.domain.userData.changeId,
            "changeSource":         this.domain.userData.changeSource,
            "changeReason":         this.domain.userData.changeReason,
            "currentLevelRevision": this.domain.userData.currentLevelRevision,
            "changeDateFrom":       this.domain.userData.changeDateFrom ? dateToFrmtDate(this.domain.userData.changeDateFrom) : this.domain.userData.changeDateFrom,
            "changeDateTo":         this.domain.userData.changeDateTo ? dateToFrmtDate(this.domain.userData.changeDateTo) : this.domain.userData.changeDateTo,
            "discontinue":          this.domain.userData.discontinue != undefined ? (this.domain.userData.discontinue ? "T" : "F") : null,
            "useAsSamp":            this.domain.userData.useAsSamp != undefined ? (this.domain.userData.useAsSamp ? "T" : "F") : null,
            "rStatus":              this.domain.userData.active ? "A" : "I"
        };
        this.ipMasterRelationQueryService.getIPMasterRelationQueryResult(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.clear();
                    this.domain.headerFlagsReset();
                    this.domain.newQueryExecuted = true;
                    this.domain.originalGridData = data.ipMasterList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }

    openOperationFindFormForQuery() {
        this.domain.lookupParams = {
            "unsetAll": true,
        };
        this.domain.operationFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    openPartFindFormForQuery() {
        this.domain.partNumberFindFormComponent.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

}
