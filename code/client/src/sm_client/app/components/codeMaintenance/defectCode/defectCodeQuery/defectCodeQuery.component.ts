// LINT_TAG B4F528567738F48E5A0EE356B20DF5856AA42E38A3C86263FDC03A476767E967
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Component, Inject, OnInit, OnDestroy } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { DefectCodeQueryService } from './defectCodeQuery.service';
import { DefectCodeDomain } from '../defectCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import { triStateCheckBoxToggled, prepareCheckboxParams } from '../../../../../../sm_client/app/utils/dxUtils/dxCheckboxUtils'; 
import { DefectCodeCommonController } from '../defectCodeCommon.controller';
import { DefectCodeFindFormRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defectCodeFindFormRequestDTO.model';
@Component({
	selector: 'defect-code-query',
	templateUrl: './defectCodeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ],  })
export class DefectCodeQuery extends DefectCodeCommonController implements OnInit, OnDestroy {
    defectCodeQueryService: DefectCodeQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: DefectCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    constructor(defectCodeQueryService: DefectCodeQueryService, angularDataService: AngularDataService, 
        defectCodeDomain: DefectCodeDomain, messageDialogBoxService: MessageDialogBoxService, 
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("defectCodeQuery", angularDataService, navigationService, defectCodeDomain, tipSharedService);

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
        // TODO: Fix hlog usage - $log.info( 'clearQuery' );
        this.domain.active = true;
        this.domain.userData = {
            "usingChildren": false
        }
    }

    queryData(): void {
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        let params : DefectCodeFindFormRequestDTO = {
            "rStatus":                  this.domain.active == true ? "A" : "I",
            "defectCode":               this.domain.userData.defectCode,
            "defLongDesc":              this.domain.userData.defLongDesc,
            "businessUnit":             this.userData.businessUnit,
            "appliesToSpr":             null,
            "appliesToIp":              prepareCheckboxParams(this.domain.userData, "appliesToIp"),
            "appliesToCh":              prepareCheckboxParams(this.domain.userData, "appliesToCh"),
            "appliesToNc":              prepareCheckboxParams(this.domain.userData, "appliesToNc"),
            "appliesToFracas":          prepareCheckboxParams(this.domain.userData, "appliesToFracas"),
            "excludeFromDpm":           prepareCheckboxParams(this.domain.userData, "excludeFromDpm"),
            "appliesToSn":              prepareCheckboxParams(this.domain.userData, "appliesToSn"),
            "forceFailChain":           prepareCheckboxParams(this.domain.userData, "forceFailChain"),
            "forceNcCreation":          prepareCheckboxParams(this.domain.userData, "forceNcCreation"),
            "useForExcessiveDelidding": prepareCheckboxParams(this.domain.userData, "useForExcessiveDelidding"),
            "useForExcessiveRework":    prepareCheckboxParams(this.domain.userData, "useForExcessiveRework"),
            "forceCompDetails":         prepareCheckboxParams(this.domain.userData, "forceCompDetails"),
            "componentDefect":          prepareCheckboxParams(this.domain.userData, "componentDefect"),
            "assembly":                 prepareCheckboxParams(this.domain.userData, "assembly"),
            "operErrorDefect":          prepareCheckboxParams(this.domain.userData, "operErrorDefect"),
            "appliesToMtbfReporting":   prepareCheckboxParams(this.domain.userData, "appliesToMtbfReporting"),
            "queryLbu":                 this.domain.userData.usingChildren,
            "fromMDDefectCodeScreen":   true
        };
        this.defectCodeQueryService.getDefectCodesList( params )
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info( 'getDefectCodeList: ', data );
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
