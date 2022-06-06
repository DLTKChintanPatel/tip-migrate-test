// LINT_TAG B4F528567738F48E5A0EE356B20DF5856AA42E38A3C86263FDC03A476767E967
'use strict';
import $log from 'hlog';
import { Component, Inject, OnInit, OnDestroy } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { DefectCodeQueryService } from './defectCodeQuery.service';
import { DefectCodeDomain } from '../defectCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import { triStateCheckBoxToggled } from '../../../../../../sm_client/app/utils/dxUtils/dxCheckboxUtils'; 
import { DefectCodeCommonController } from '../defectCodeCommon.controller';
import {dataServiceProvider} from '../../../../common/ajs-upgraded-providers';
import { DefectCodeFindFormRequestDTO } from '../../../../common/dataservice/dto/defectCodeFindFormRequestDTO.model';
@Component({
	selector: 'defect-code-query',
	templateUrl: './defectCodeQuery.html',
    providers: [dataServiceProvider]
  })
export class DefectCodeQuery extends DefectCodeCommonController implements OnInit, OnDestroy {
    defectCodeQueryService: DefectCodeQueryService;
    dataService: DataService;
    vari: any[];
    domain: DefectCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;

    constructor(defectCodeQueryService: DefectCodeQueryService, dataService: DataService, 
        defectCodeDomain: DefectCodeDomain, messageDialogBoxService: MessageDialogBoxService, 
        uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("defectCodeQuery", dataService, uiRouter, defectCodeDomain, rootScope);

        this.defectCodeQueryService = defectCodeQueryService;
        this.domain = defectCodeDomain;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery(): void {
        $log.info( 'clearQuery' );
        this.domain.active = true;
        this.domain.queryData = {
            "usingChildren": false
        }
    }

    queryData(): void {
        $log.info( 'queryData' );
        let params : DefectCodeFindFormRequestDTO = {
            "rStatus":                  this.domain.active == true ? "A" : "I",
            "defectCode":               this.domain.queryData.defectCode,
            "defLongDesc":              this.domain.queryData.defLongDesc,
            "businessUnit":             this.userData.businessUnit,
            "appliesToSpr":             null,
            "appliesToIp":              this.prepareCheckboxParams (this.domain.queryData, "appliesToIp"),
            "appliesToCh":              this.prepareCheckboxParams (this.domain.queryData, "appliesToCh"),
            "appliesToNc":              this.prepareCheckboxParams (this.domain.queryData, "appliesToNc"),
            "appliesToFracas":          this.prepareCheckboxParams (this.domain.queryData, "appliesToFracas"),
            "excludeFromDpm":           this.prepareCheckboxParams (this.domain.queryData, "excludeFromDpm"),
            "appliesToSn":              this.prepareCheckboxParams (this.domain.queryData, "appliesToSn"),
            "forceFailChain":           this.prepareCheckboxParams (this.domain.queryData, "forceFailChain"),
            "forceNcCreation":          this.prepareCheckboxParams (this.domain.queryData, "forceNcCreation"),
            "useForExcessiveDelidding": this.prepareCheckboxParams (this.domain.queryData, "useForExcessiveDelidding"),
            "useForExcessiveRework":    this.prepareCheckboxParams (this.domain.queryData, "useForExcessiveRework"),
            "forceCompDetails":         this.prepareCheckboxParams (this.domain.queryData, "forceCompDetails"),
            "componentDefect":          this.prepareCheckboxParams (this.domain.queryData, "componentDefect"),
            "assembly":                 this.prepareCheckboxParams (this.domain.queryData, "assembly"),
            "operErrorDefect":          this.prepareCheckboxParams (this.domain.queryData, "operErrorDefect"),
            "appliesToMtbfReporting":   this.prepareCheckboxParams (this.domain.queryData, "appliesToMtbfReporting"),
            "queryLbu":                 this.domain.queryData.usingChildren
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

    prepareCheckboxParams(dataSource: any, fieldName: string): string | null {
        return !this.isNullOrUndefined(dataSource[fieldName]) 
        ? (dataSource[fieldName] == true ? "T" : "F") 
        : null
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
