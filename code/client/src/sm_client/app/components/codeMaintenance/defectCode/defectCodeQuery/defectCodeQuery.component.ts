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
// import { DefectCodeQueryResponseDTO } from '../../../../common/dataservice/dto/defectCodeQueryResponseDTO.model';
// import { DefectCodeQueryRequestDTO } from '../../../../common/dataservice/dto/defectCodeQueryRequestDTO.model';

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
    rootScope: any;

    constructor(defectCodeQueryService: DefectCodeQueryService, dataService: DataService, 
        defectCodeDomain: DefectCodeDomain, messageDialogBoxService: MessageDialogBoxService, 
        uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("defectCodeQuery", dataService, uiRouter, defectCodeDomain, rootScope);

        this.defectCodeQueryService = defectCodeQueryService;
        this.domain = defectCodeDomain;
        this.rootScope = rootScope;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            // $log.info( 'recordChanged' );
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.active = true;
        this.domain.queryData = {
            "usingChildren": false
        }
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "rStatus":                  this.domain.active == true ? "A" : "I",
            "defectCode":               this.domain.queryData.defectCode,
            "defLongDesc":              this.domain.queryData.defLongDesc,
            "businessUnit":             this.userData.businessUnit,
            "appliesToSpr":             null,
            "appliesToIp":              this.prepareCheckboxParams (this.domain.queryData, "appliesToIp"),
            "appliesToCh":              this.prepareCheckboxParams (this.domain.queryData, "appliesToCh"),
            "appliesToNc":              this.prepareCheckboxParams (this.domain.queryData, "appliesToNc"),
            "appliesToFracas":          this.domain.queryData.appliesToFracas ? this.domain.queryData.appliesToFracas == true ? "T" : "F" : null,
            "excludeFromDpm":           this.domain.queryData.excludeFromDpm ? this.domain.queryData.excludeFromDpm == true ? "T" : "F" : null,
            "appliesToSn":              this.domain.queryData.appliesToSn ? this.domain.queryData.appliesToSn == true ? "T" : "F" : null,
            "forceFailChain":           this.domain.queryData.forceFailChain ? this.domain.queryData.forceFailChain == true ? "T" : "F" : null,
            "forceNcCreation":          this.domain.queryData.forceNcCreation ? this.domain.queryData.forceNcCreation == true ? "T" : "F" : null,
            "useForExcessiveRework":    this.domain.queryData.useForExcessiveRework ? this.domain.queryData.useForExcessiveRework == true ? "T" : "F" : null,
            "useForExcessiveDelidding": this.domain.queryData.useForExcessiveDelidding ? this.domain.queryData.useForExcessiveDelidding == true ? "T" : "F" : null,
            "forceCompDetails":         this.domain.queryData.forceCompDetails ? this.domain.queryData.forceCompDetails == true ? "T" : "F" : null,
            "componentDefect":          this.domain.queryData.componentDefect ? this.domain.queryData.componentDefect == true ? "T" : "F" : null,
            "assembly":                 this.domain.queryData.assembly ? this.domain.queryData.assembly == true ? "T" : "F" : null,
            "operErrorDefect":          this.domain.queryData.operErrorDefect ? this.domain.queryData.operErrorDefect == true ? "T" : "F" : null,
            "appliesToMtbfReporting":   this.domain.queryData.appliesToMtbfReporting ? this.domain.queryData.appliesToMtbfReporting == true ? "T" : "F" : null,
            "queryLbu":                 this.domain.queryData.usingChildren
        };
        this.dataService.getDefectCodesList( params )
            .then( data => {
                $log.info( 'getDefectCodeList: ', data );
                if ( data.data.message ) {
                    this.rootScope.$broadcast("SET_WARNING_MESS", data.data.message);
                    this.rootScope.angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.gDefectCodes;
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

    prepareCheckboxParams(dataSource, fieldName) {
        return !this.isNullOrUndefined(dataSource[fieldName]) 
        ? (dataSource[fieldName] == true ? "T" : "F") 
        : null
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
