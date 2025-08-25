// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy,  ViewChild} from '@angular/core';
import { TipCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-code-maintenance-query-button-row/tip-code-maintenance-query-button-row.component';import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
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
        TipCodeMaintenanceQueryButtonRowComponent,        GenericCodeMaintenanceQueryButtonRowComponent,    DxCheckBoxModule,
    GenericCodeMaintenanceQueryComponent,
    DateFieldComponent,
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
        this.domain.queryData.partNumber = "";
        this.domain.queryData.operationCode = "";

        this.domain.queryData.currLevel = "";
        this.domain.queryData.prevLevel = "";
        this.domain.queryData.changeDirection = "";
        this.domain.queryData.changeReason = "";
        this.domain.queryData.changeId = "";
        this.domain.queryData.changeSource = "";
        this.domain.queryData.reasonChangedSampling = "";
        this.domain.queryData.currentLevelRevision = null;
        this.domain.queryData.dateRevised = null;
        this.domain.queryData.changeDateFrom = null;
        this.domain.queryData.changeDateTo = null;
        this.domain.queryData.discontinue = undefined;
        this.domain.queryData.useAsSamp = undefined;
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
            this.domain.queryData.changeId = rowData[0].loginId;
        }
    }

    queryData(){
        if (this.domain.queryData.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.queryData.partNumber);
        }
        let params : IpMasterRelationQueryDTO = {
            "businessUnit":         this.userData.businessUnit,
            "partNumber":           this.domain.queryData.partNumber,
            "operationCode":        this.domain.queryData.operationCode,
            "currLevel":            this.domain.queryData.currLevel,
            "prevLevel":            this.domain.queryData.prevLevel,
            "changeDirection":      this.domain.queryData.changeDirection,
            "changeId":             this.domain.queryData.changeId,
            "changeSource":         this.domain.queryData.changeSource,
            "changeReason":         this.domain.queryData.changeReason,
            "currentLevelRevision": this.domain.queryData.currentLevelRevision,
            "changeDateFrom":       this.domain.queryData.changeDateFrom ? dateToFrmtDate(this.domain.queryData.changeDateFrom) : this.domain.queryData.changeDateFrom,
            "changeDateTo":         this.domain.queryData.changeDateTo ? dateToFrmtDate(this.domain.queryData.changeDateTo) : this.domain.queryData.changeDateTo,
            "discontinue":          this.domain.queryData.discontinue != undefined ? (this.domain.queryData.discontinue ? "T" : "F") : null,
            "useAsSamp":            this.domain.queryData.useAsSamp != undefined ? (this.domain.queryData.useAsSamp ? "T" : "F") : null,
            "rStatus":              this.domain.queryData.active ? "A" : "I"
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
