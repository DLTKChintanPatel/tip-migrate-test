'use strict';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { DefectCodeQueryService } from './defectCodeQuery.service';
import { DefectCodeDomain } from '../defectCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import { triStateCheckBoxToggled, prepareCheckboxParams } from '../../../../../../sm_client/app/utils/dxUtils/dxCheckboxUtils'; 
import { DefectCodeCommonController } from '../defectCodeCommon.controller';
import { DefectCodeFindFormRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defectCodeFindFormRequestDTO.model';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
	selector: 'defect-code-query',
	templateUrl: './defectCodeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class DefectCodeQuery extends DefectCodeCommonController implements OnInit, OnDestroy {
    defectCodeQueryService: DefectCodeQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: DefectCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    constructor(defectCodeQueryService: DefectCodeQueryService, angularDataService: AngularDataService, 
        defectCodeDomain: DefectCodeDomain, messageDialogBoxService: MessageDialogBoxService, 
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("defectCodeQuery", angularDataService, navigationService, defectCodeDomain, tipSharedService, router);

        this.defectCodeQueryService = defectCodeQueryService;
        this.domain = defectCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery(): void {
        this.domain.active = true;
        this.domain.queryData = {
            "usingChildren": false
        }
    }

    queryData(): void {
        let params : DefectCodeFindFormRequestDTO = {
            "rStatus":                  this.domain.active == true ? "A" : "I",
            "defectCode":               this.domain.queryData.defectCode,
            "defLongDesc":              this.domain.queryData.defLongDesc,
            "businessUnit":             this.userData.businessUnit,
            "appliesToSpr":             null,
            "appliesToIp":              prepareCheckboxParams(this.domain.queryData, "appliesToIp"),
            "appliesToCh":              prepareCheckboxParams(this.domain.queryData, "appliesToCh"),
            "appliesToNc":              prepareCheckboxParams(this.domain.queryData, "appliesToNc"),
            "appliesToFracas":          prepareCheckboxParams(this.domain.queryData, "appliesToFracas"),
            "excludeFromDpm":           prepareCheckboxParams(this.domain.queryData, "excludeFromDpm"),
            "appliesToSn":              prepareCheckboxParams(this.domain.queryData, "appliesToSn"),
            "forceFailChain":           prepareCheckboxParams(this.domain.queryData, "forceFailChain"),
            "forceNcCreation":          prepareCheckboxParams(this.domain.queryData, "forceNcCreation"),
            "useForExcessiveDelidding": prepareCheckboxParams(this.domain.queryData, "useForExcessiveDelidding"),
            "useForExcessiveRework":    prepareCheckboxParams(this.domain.queryData, "useForExcessiveRework"),
            "forceCompDetails":         prepareCheckboxParams(this.domain.queryData, "forceCompDetails"),
            "componentDefect":          prepareCheckboxParams(this.domain.queryData, "componentDefect"),
            "assembly":                 prepareCheckboxParams(this.domain.queryData, "assembly"),
            "operErrorDefect":          prepareCheckboxParams(this.domain.queryData, "operErrorDefect"),
            "appliesToMtbfReporting":   prepareCheckboxParams(this.domain.queryData, "appliesToMtbfReporting"),
            "queryLbu":                 this.domain.queryData.usingChildren,
            "fromMDDefectCodeScreen":   true
        };
        this.defectCodeQueryService.getDefectCodesList( params )
            .subscribe(data => {
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.gDefectCodes;
                    this.domain.originalGridData.forEach(item => {
                        if (item.appliesToMtbfReporting != 'T' && item.appliesToMtbfReporting != 'F') {
                            item.appliesToMtbfReporting = 'F';
                        }
                    });
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
