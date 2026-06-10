'use strict';
import { ProcessCodeCommonController } from '../processCodeCommon.controller';
import { ProcessCodeQueryService } from './processCodeQuery.service';
import {ProcessCodeDomain} from '../processCode.domain';
import { OnInit, OnDestroy, Component } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { triStateCheckBoxToggled } from '../../../../../../sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { ProcessCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/processCodeListRequestDTO.model';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'process-code-query',
    templateUrl: './processCodeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class ProcessCodeQuery extends ProcessCodeCommonController implements OnInit, OnDestroy {
    processCodeQueryService: ProcessCodeQueryService;
    angularDataService: AngularDataService;
    domain: ProcessCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];

    constructor(processCodeQueryService: ProcessCodeQueryService, angularDataService: AngularDataService,
        processCodeDomain: ProcessCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router){
        super('factoryCodeQuery', angularDataService, navigationService, processCodeDomain, tipSharedService, router);
        
        this.processCodeQueryService = processCodeQueryService;
        this.angularDataService = angularDataService;
        this.domain = processCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        if(!tipSharedService.stateInfoService.getPreviousState().includes('/app/codemaintenance/processcode')) {
            this.domain.clear();
        }
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        this.onDestroy();
    }

    checkBoxToggled(event: any): void { 
        triStateCheckBoxToggled(event);
    }

    clearQuery() {
        this.domain.queryData ={
            processCode: null,
            processDesc: null,
            appliesToAm: null,
            appliesToCa: null,
            appliesToIp: null,
            appliesToNcCreate: null,
            appliesToNcIdent: null,
            appliesToSr: null,
            customerApproval: null,
            processCategory: null,
            processIntS: null,
            processIntSRev: null,
            processSRev: null,
            processSpec: null,
            specialProcess: null,
            usingChildren: false,
        };
        this.domain.active = true;
    }

    queryData() {
        let params : ProcessCodeListRequestDTO= {
            processCode:       this.domain.queryData.processCode,
            processDesc:       this.domain.queryData.processDesc,
            appliesToAm:       this.domain.queryData.appliesToAm == true ? "T" : this.domain.queryData.appliesToAm == false ? "F" : null,
            appliesToCa:       this.domain.queryData.appliesToCa == true ? "T" : this.domain.queryData.appliesToCa == false ? "F" : null,
            appliesToIp:       this.domain.queryData.appliesToIp == true ? "T" : this.domain.queryData.appliesToIp == false ? "F" : null,
            appliesToNcCreate: this.domain.queryData.appliesToNcCreate == true ? "T" : this.domain.queryData.appliesToNcCreate == false ? "F" : null,
            appliesToNcIdent:  this.domain.queryData.appliesToNcIdent == true ? "T" : this.domain.queryData.appliesToNcIdent == false ? "F" : null,
            appliesToSr:       this.domain.queryData.appliesToSr == true ? "T" : this.domain.queryData.appliesToSr == false ? "F" : null,
            customerApproval:  this.domain.queryData.customerApproval,
            processCategory:   this.domain.queryData.processCategory,
            processIntS:       this.domain.queryData.processIntS,
            processIntSRev:    this.domain.queryData.processIntSRev,
            processSRev:       this.domain.queryData.processSRev,
            processSpec:       this.domain.queryData.processSpec,
            specialProcess:    this.domain.queryData.specialProcess,
            rStatus:           this.domain.active == true ? "A" : "I",
            businessUnit:      this.userData.businessUnit,
            queryLbu:          this.domain.queryData.usingChildren
        };
        this.processCodeQueryService.getProcessCodeList(params)
            .subscribe(data => {
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.processCodeList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }
}
