// LINT_TAG 5017101002DB36B7EDFCACAE2EDEE9520B2643B5A71D03F2FB2FEA6229364455
'use strict';
import $log from 'hlog';
import { Component, Inject, OnInit, OnDestroy } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { UIRouter } from '@uirouter/angular';
import { CauseCodeQueryService } from './causeCodeQuery.service';
import { CauseCodeDomain } from '../causeCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import { triStateCheckBoxToggled, prepareCheckboxParams } from '../../../../../../sm_client/app/utils/dxUtils/dxCheckboxUtils'; 
import { CauseCodeCommonController } from '../causeCodeCommon.controller';
import { CauseCodeListRequestDTO } from '../../../../common/dataservice/dto/causeCodeListRequestDTO.model';
@Component({
	selector: 'cause-code-query',
	templateUrl: './causeCodeQuery.html'
  })
export class CauseCodeQuery extends CauseCodeCommonController implements OnInit, OnDestroy {
    causeCodeQueryService: CauseCodeQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: CauseCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;

    constructor(causeCodeQueryService: CauseCodeQueryService, angularDataService: AngularDataService, 
        causeCodeDomain: CauseCodeDomain, messageDialogBoxService: MessageDialogBoxService, 
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("causeCodeQuery", angularDataService, uiRouter, causeCodeDomain, tipSharedService);

        this.causeCodeQueryService = causeCodeQueryService;
        this.domain = causeCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        this.setAccess();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.active = true;
        this.domain.queryData = {
            usingChildren: false,
            preventClosureIfUsed: ""
        };
    }

    queryData() {
        $log.info( 'queryData' );
        let params: CauseCodeListRequestDTO = {
            "causeCodeQuery": {
                "causeCode":            this.domain.queryData.causeCode,
                "causeLongDesc":        this.domain.queryData.causeLongDesc,
                "chargeV":              prepareCheckboxParams(this.domain.queryData, "chargeV"),
                "ncTrace":              prepareCheckboxParams(this.domain.queryData, "ncTrace"),
                "caTrace":              prepareCheckboxParams(this.domain.queryData, "caTrace"),
                "ncTraceCauseScr":      prepareCheckboxParams(this.domain.queryData, "ncTraceCauseScr"),
                "resetSkipLot":         prepareCheckboxParams(this.domain.queryData, "resetSkipLot"),
                "chTrace":              prepareCheckboxParams(this.domain.queryData, "chTrace"),
                "appliesToSampling":    prepareCheckboxParams(this.domain.queryData, "appliesToSampling"),
                "preventClosureIfUsed": this.domain.queryData.preventClosureIfUsed,
                "appliesToFracas":      prepareCheckboxParams(this.domain.queryData, "appliesToFracas"),
                "appliesToSpr":         null,
                "allowPortalView":      prepareCheckboxParams(this.domain.queryData, "allowPortalView"),
                "updateSkipLotWca":     prepareCheckboxParams(this.domain.queryData, "updateSkipLotWca"),
                "updateSkipLotWcl":     prepareCheckboxParams(this.domain.queryData, "updateSkipLotWcl"),
                "updateSkipLotCls":     prepareCheckboxParams(this.domain.queryData, "updateSkipLotCls"),
                "costpointDisposition": this.domain.queryData.costpointDisposition,
            },
            "rStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.causeCodeQueryService.getCauseCodeList( params )
            .subscribe( data => {
                $log.info( 'causeCodeList: ', data );
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.causeRecordList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }

    costpointChange(value: string) {
        const areValuesCleared = [
            this.domain.queryData.costpointDispositionR,
            this.domain.queryData.costpointDispositionP,
            this.domain.queryData.costpointDispositionC,
        ].every(v => v == null);

        if(areValuesCleared) {
            return;
        }

        if (value == "C") {
            if (this.domain.queryData.costpointDispositionC == true) {
                this.domain.queryData.costpointDispositionR = false;
                this.domain.queryData.costpointDispositionP = false;
                this.domain.queryData.costpointDispositionC = true;
                this.domain.queryData.costpointDisposition = "C";
            } else {
                this.domain.queryData.costpointDispositionR = false;
                this.domain.queryData.costpointDispositionP = false;
                this.domain.queryData.costpointDispositionC = false;
                this.domain.queryData.costpointDisposition = null;
            }
        }

        if (value == "P") {
            if (this.domain.queryData.costpointDispositionP == true) {
                this.domain.queryData.costpointDispositionR = false;
                this.domain.queryData.costpointDispositionP = true;
                this.domain.queryData.costpointDispositionC = false;
                this.domain.queryData.costpointDisposition = "P";
            } else {
                this.domain.queryData.costpointDispositionR = false;
                this.domain.queryData.costpointDispositionP = false;
                this.domain.queryData.costpointDispositionC = false;
                this.domain.queryData.costpointDisposition = null;
            }
        }

        if (value == "R") {
            if (this.domain.queryData.costpointDispositionR == true) {
                this.domain.queryData.costpointDispositionR = true;
                this.domain.queryData.costpointDispositionP = false;
                this.domain.queryData.costpointDispositionC = false;
                this.domain.queryData.costpointDisposition = "R";
            } else {
                this.domain.queryData.costpointDispositionR = false;
                this.domain.queryData.costpointDispositionP = false;
                this.domain.queryData.costpointDispositionC = false;
                this.domain.queryData.costpointDisposition = null;
            }
        }
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
