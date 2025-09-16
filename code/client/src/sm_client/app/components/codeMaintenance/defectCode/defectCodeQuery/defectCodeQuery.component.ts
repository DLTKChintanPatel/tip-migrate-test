// LINT_TAG B4F528567738F48E5A0EE356B20DF5856AA42E38A3C86263FDC03A476767E967
'use strict';
import $log from 'hlog';
import { Component, Inject, OnInit, OnDestroy, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { UIRouter } from '@uirouter/angular';
import { DefectCodeQueryService } from './defectCodeQuery.service';
import { DefectCodeDomain } from '../defectCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import { triStateCheckBoxToggled, prepareCheckboxParams } from '../../../../../../sm_client/app/utils/dxUtils/dxCheckboxUtils'; 
import { DefectCodeCommonController } from '../defectCodeCommon.controller';
import { DefectCodeFindFormRequestDTO } from '../../../../common/dataservice/dto/defectCodeFindFormRequestDTO.model';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module'; 
import { FormsModule } from '@angular/forms';
@Component({
    selector: 'defect-code-query',
    templateUrl: './defectCodeQuery.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [DxCheckBoxModule, TipAttributeDirectivesModule, FormsModule]
})
export class DefectCodeQuery extends DefectCodeCommonController implements OnInit, OnDestroy {
    defectCodeQueryService: DefectCodeQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: DefectCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    
    queryData = signal<any>({ usingChildren: false });
    active = signal<boolean>(true);

    constructor(defectCodeQueryService: DefectCodeQueryService, angularDataService: AngularDataService, 
        defectCodeDomain: DefectCodeDomain, messageDialogBoxService: MessageDialogBoxService, 
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("defectCodeQuery", angularDataService, uiRouter, defectCodeDomain, tipSharedService);

        this.defectCodeQueryService = defectCodeQueryService;
        this.domain = defectCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.queryData.set(this.domain.queryData || { usingChildren: false });
        this.active.set(this.domain.active !== undefined ? this.domain.active : true);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery(): void {
        $log.info( 'clearQuery' );
        this.active.set(true);
        this.queryData.set({
            "usingChildren": false
        });
        this.domain.active = this.active();
        this.domain.queryData = this.queryData();
    }

    queryDataClicked(): void {
        $log.info( 'queryData' );
        this.domain.active = this.active();
        this.domain.queryData = this.queryData();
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
                $log.info( 'getDefectCodeList: ', data );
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

    updateQueryDataProperty(property: string, value: any): void {
        this.queryData.update(q => { q[property] = value });
    }

    updateActiveStatus(value: boolean): void {
        this.active.set(value);
    }

    onQueryDataChange(property: string, event: any, isCheckbox: boolean = false): void {
        if (isCheckbox) {
            this.checkBoxToggled(event);
            this.updateQueryDataProperty(property, event.value);
        } else {
            this.updateQueryDataProperty(property, event);
        }
    }
}
