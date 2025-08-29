// LINT_TAG 2AA6D71108BCCBE3CAC7C4D20532F929E38BF303EC94D42827EEB390D7A9BF78
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { ProcessCodeCommonController } from '../processCodeCommon.controller';
import { ProcessCodeQueryService } from './processCodeQuery.service';
import {ProcessCodeDomain} from '../processCode.domain';
import { Inject, OnInit, OnDestroy, Component } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
// MIGRATION: Replaced NavigationService with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { triStateCheckBoxToggled } from '../../../../../../sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { ProcessCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/processCodeListRequestDTO.model';

@Component({
    selector: 'process-code-query',
    templateUrl: './processCodeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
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
        navigationService: NavigationService, tipSharedService: TipSharedService){
        super('factoryCodeQuery', angularDataService, navigationService, processCodeDomain, tipSharedService);
        
        this.processCodeQueryService = processCodeQueryService;
        this.angularDataService = angularDataService;
        this.domain = processCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        if(!tipSharedService.stateInfoService.getPreviousState().includes('app.codemaintenance.processcode')) {
            this.domain.clear();
        }
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            // TODO: Fix hlog usage - $log.info('recordChanged');
        });
    }

    ngOnDestroy(): void {
        this.onDestroy();
    }

    checkBoxToggled(event: any): void { 
        triStateCheckBoxToggled(event);
    }

    clearQuery() {
        // TODO: Fix hlog usage - $log.info( 'clearQuery' );
        this.domain.userData ={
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
        // TODO: Fix hlog usage - $log.info('queryData');
        let params : ProcessCodeListRequestDTO= {
            processCode:       this.domain.userData.processCode,
            processDesc:       this.domain.userData.processDesc,
            appliesToAm:       this.domain.userData.appliesToAm == true ? "T" : this.domain.userData.appliesToAm == false ? "F" : null,
            appliesToCa:       this.domain.userData.appliesToCa == true ? "T" : this.domain.userData.appliesToCa == false ? "F" : null,
            appliesToIp:       this.domain.userData.appliesToIp == true ? "T" : this.domain.userData.appliesToIp == false ? "F" : null,
            appliesToNcCreate: this.domain.userData.appliesToNcCreate == true ? "T" : this.domain.userData.appliesToNcCreate == false ? "F" : null,
            appliesToNcIdent:  this.domain.userData.appliesToNcIdent == true ? "T" : this.domain.userData.appliesToNcIdent == false ? "F" : null,
            appliesToSr:       this.domain.userData.appliesToSr == true ? "T" : this.domain.userData.appliesToSr == false ? "F" : null,
            customerApproval:  this.domain.userData.customerApproval,
            processCategory:   this.domain.userData.processCategory,
            processIntS:       this.domain.userData.processIntS,
            processIntSRev:    this.domain.userData.processIntSRev,
            processSRev:       this.domain.userData.processSRev,
            processSpec:       this.domain.userData.processSpec,
            specialProcess:    this.domain.userData.specialProcess,
            rStatus:           this.domain.active == true ? "A" : "I",
            businessUnit:      this.userData.businessUnit,
            queryLbu:          this.domain.userData.usingChildren
        };
        this.processCodeQueryService.getProcessCodeList(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info( 'getProcessCodeList: ', data );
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
