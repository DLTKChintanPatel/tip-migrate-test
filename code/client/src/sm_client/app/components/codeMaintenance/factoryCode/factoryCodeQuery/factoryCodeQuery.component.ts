// LINT_TAG 3320467AEA9B1BF9863A3D49D2EF3D036EB0FB7D41F44A7B553273638A6E0C05
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Inject, OnInit, OnDestroy, Component } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { FactoryCodeQueryService } from './factoryCodeQuery.service';
import {FactoryCodeDomain} from '../factoryCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import { FactoryCodeCommonController } from '../factoryCodeCommon.controller';
import { FactoryCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/factoryCodeListRequestDTO.model';
import { triStateCheckBoxToggled } from '../../../../../../sm_client/app/utils/dxUtils/dxCheckboxUtils'; 
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'factory-code-query',
    templateUrl: './factoryCodeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ]
})

export class FactoryCodeQuery extends FactoryCodeCommonController implements OnInit, OnDestroy {
    factoryCodeQueryService: FactoryCodeQueryService;
    angularDataService: AngularDataService;
    domain: FactoryCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    constructor(factoryCodeQueryService: FactoryCodeQueryService, angularDataService: AngularDataService, factoryCodeDomain: FactoryCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router){
        super('factoryCodeQuery', angularDataService, navigationService, factoryCodeDomain, tipSharedService);
        
        this.factoryCodeQueryService = factoryCodeQueryService;
        this.angularDataService = angularDataService;
        this.domain = factoryCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        if(!tipSharedService.stateInfoService.getPreviousState().includes('app.codemaintenance.factorycode')) {
            this.domain.clear();
        }
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    clearQuery() {
        // TODO: Fix hlog usage - $log.info('clearQuery');
        this.domain.userData = {
            factoryCode: "",
            factoryDesc: "",
            appliesToAm: null,
            appliesToIp: null,
            appliesToRi: null,
            appliesToNc: null,
            appliesToCa: null,
            appliesToDm: null,
            usingChildren: false
        };
        this.domain.active = true;
    }

    checkBoxToggled(event: any): void { 
        triStateCheckBoxToggled(event);
    }

    queryData() {
        // TODO: Fix hlog usage - $log.info('queryData');
        let params: FactoryCodeListRequestDTO = {
            factoryCode:  this.domain.userData.factoryCode,
            factoryDesc:  this.domain.userData.factoryDesc,
            RStatus:      this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            appliesToAm:  this.convertCheckbox(this.domain.userData.appliesToAm),
            appliesToIp:  this.convertCheckbox(this.domain.userData.appliesToIp),
            appliesToRi:  this.convertCheckbox(this.domain.userData.appliesToRi),
            appliesToNc:  this.convertCheckbox(this.domain.userData.appliesToNc),
            appliesToCa:  this.convertCheckbox(this.domain.userData.appliesToCa),
            appliesToDm:  this.convertCheckbox(this.domain.userData.appliesToDm),
            queryLbu:     this.domain.userData.usingChildren
        };
        this.factoryCodeQueryService.listFactoryCodes(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('listFactoryCodes: ', data);
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.gFactoryCodesList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = {};
                    this.domain.gridSettings = {};
                    this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.factorycode.factorycodelist')]));
                }
            });
    }
}
