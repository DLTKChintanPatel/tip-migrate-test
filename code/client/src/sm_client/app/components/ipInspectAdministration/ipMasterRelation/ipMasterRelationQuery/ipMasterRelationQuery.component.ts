// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy,  ViewChild} from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import { IpMasterRelationQueryService } from './ipMasterRelationQuery.service';
import {IpMasterRelationDomain} from '../ipMasterRelation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import { AssigneeRecordDataDTO } from 'src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceQueryComponent } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { LoginIdFindFormComponent } from '../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { IpMasterRelationQueryDTO } from 'src/sm_client/app/common/dataservice/dto/ipMasterRelationQueryDTO.model';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { IpMasterRelationCommonController } from '../ipMasterRelationCommon.controller';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { OperationFindFormEvent } from '../../../common/findFormAngular/operationFindForm/operationFindForm.component';
import { PartNumberFindFormEvent } from '../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';


@Component({
	selector: 'ip-master-relation-query',
	templateUrl: './ipMasterRelationQuery.html'
  })
export class IpMasterRelationQuery extends IpMasterRelationCommonController implements OnInit, OnDestroy {
    ipMasterRelationQueryService: IpMasterRelationQueryService;
    dataService: DataService;
    vari: any[];
    domain: IpMasterRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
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
        this.dataService = tipSharedService.dataService;
        this.domain = ipMasterRelationDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.uiRouter = tipSharedService.uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        this.directionArray = [ '', 'T', 'R' ]; // ChangeDirection
        this.sourceArray = [ '', 'I', 'N', 'R', 'U' ];
        this.siteCodeArray = [];
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        if (!this.tipSharedService.stateInfoService.getPreviousState().includes('ipmasterrelation')) {
            this.initializeVariables();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    initializeVariables() {
        this.domain.queryData.rStatus = "T";
        this.domain.queryData.partNumber = "";
        this.domain.queryData.operationCode = "";

        this.domain.queryData.currLevel = "";
        this.domain.queryData.prevLevel = "";
        this.domain.queryData.changeDirection = "";
        this.domain.queryData.changeReason = "";
        this.domain.queryData.changeId = "";
        this.domain.queryData.changeSource = "";
        //this.domain.queryData.reasonChangedSampling = "";
        this.domain.queryData.currentLevelRevision = null;
        //this.domain.queryData.dateRevised = null;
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
            this.dataService.addMRUEntry('partNumberMRU', this.domain.queryData.partNumber);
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
            "rStatus":              this.domain.queryData.rStatus == "T" ? "A" : "I"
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
                    this.domain.currentSelectedRecord = null;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }

    openOperationFindFormForQuery() {
        this.lookupParams = {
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

    partNumberFindFormGridClickOK(rowData: PartNumberFindFormEvent) {
        if (rowData && rowData[0].partNumber) {
            this.domain.queryData.partNumber = rowData[0].partNumber;
        }
    }

    selectOperationFind(selectRow: OperationFindFormEvent) {
        if (selectRow && selectRow.length > 0) {
            this.domain.queryData.operationCode = selectRow[0].operationCode;
        }
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

}
