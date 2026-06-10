'use strict';
import { OnInit, OnDestroy, Component } from '@angular/core';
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
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'factory-code-query',
    templateUrl: './factoryCodeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class FactoryCodeQuery extends FactoryCodeCommonController implements OnInit, OnDestroy {
    factoryCodeQueryService: FactoryCodeQueryService;
    angularDataService: AngularDataService;
    domain: FactoryCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    constructor(factoryCodeQueryService: FactoryCodeQueryService, angularDataService: AngularDataService, factoryCodeDomain: FactoryCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router){
        super('factoryCodeQuery', angularDataService, navigationService, factoryCodeDomain, tipSharedService, router);
        
        this.factoryCodeQueryService = factoryCodeQueryService;
        this.angularDataService = angularDataService;
        this.domain = factoryCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        if(!tipSharedService.stateInfoService.getPreviousState().includes('/app/codemaintenance/factorycode')) {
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
        this.domain.queryData = {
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
        let params: FactoryCodeListRequestDTO = {
            factoryCode:  this.domain.queryData.factoryCode,
            factoryDesc:  this.domain.queryData.factoryDesc,
            RStatus:      this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            appliesToAm:  this.convertCheckbox(this.domain.queryData.appliesToAm),
            appliesToIp:  this.convertCheckbox(this.domain.queryData.appliesToIp),
            appliesToRi:  this.convertCheckbox(this.domain.queryData.appliesToRi),
            appliesToNc:  this.convertCheckbox(this.domain.queryData.appliesToNc),
            appliesToCa:  this.convertCheckbox(this.domain.queryData.appliesToCa),
            appliesToDm:  this.convertCheckbox(this.domain.queryData.appliesToDm),
            queryLbu:     this.domain.queryData.usingChildren
        };
        this.factoryCodeQueryService.listFactoryCodes(params)
            .subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.gFactoryCodesList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = {};
                    this.domain.gridSettings = {};
                    this.navigate(['/app/codemaintenance/factorycode/factorycodelist']);
                }
            });
    }
}
