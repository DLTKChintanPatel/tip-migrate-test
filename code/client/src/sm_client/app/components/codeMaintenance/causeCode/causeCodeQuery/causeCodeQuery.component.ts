// LINT_TAG 5017101002DB36B7EDFCACAE2EDEE9520B2643B5A71D03F2FB2FEA6229364455
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Component, Inject, OnInit, OnDestroy } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CauseCodeQueryService } from './causeCodeQuery.service';
import { CauseCodeDomain } from '../causeCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import { triStateCheckBoxToggled, prepareCheckboxParams } from '../../../../../../sm_client/app/utils/dxUtils/dxCheckboxUtils'; 
import { CauseCodeCommonController } from '../causeCodeCommon.controller';
import { CauseCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/causeCodeListRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
@Component({
	selector: 'cause-code-query',
	templateUrl: './causeCodeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule
    ]
})
export class CauseCodeQuery extends CauseCodeCommonController implements OnInit, OnDestroy {
    causeCodeQueryService: CauseCodeQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: CauseCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    constructor(causeCodeQueryService: CauseCodeQueryService, angularDataService: AngularDataService, 
        causeCodeDomain: CauseCodeDomain, messageDialogBoxService: MessageDialogBoxService, 
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("causeCodeQuery", angularDataService, navigationService, causeCodeDomain, tipSharedService);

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
        // TODO: Fix hlog usage - $log.info( 'clearQuery' );
        this.domain.active = true;
        this.domain.userData = {
            usingChildren: false,
            preventClosureIfUsed: ""
        };
    }

    queryData() {
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        let params: CauseCodeListRequestDTO = {
            "causeCodeQuery": {
                "causeCode":            this.domain.userData.causeCode,
                "causeLongDesc":        this.domain.userData.causeLongDesc,
                "chargeV":              prepareCheckboxParams(this.domain.userData, "chargeV"),
                "ncTrace":              prepareCheckboxParams(this.domain.userData, "ncTrace"),
                "caTrace":              prepareCheckboxParams(this.domain.userData, "caTrace"),
                "ncTraceCauseScr":      prepareCheckboxParams(this.domain.userData, "ncTraceCauseScr"),
                "resetSkipLot":         prepareCheckboxParams(this.domain.userData, "resetSkipLot"),
                "chTrace":              prepareCheckboxParams(this.domain.userData, "chTrace"),
                "appliesToSampling":    prepareCheckboxParams(this.domain.userData, "appliesToSampling"),
                "preventClosureIfUsed": this.domain.userData.preventClosureIfUsed,
                "appliesToFracas":      prepareCheckboxParams(this.domain.userData, "appliesToFracas"),
                "appliesToSpr":         null,
                "allowPortalView":      prepareCheckboxParams(this.domain.userData, "allowPortalView"),
                "updateSkipLotWca":     prepareCheckboxParams(this.domain.userData, "updateSkipLotWca"),
                "updateSkipLotWcl":     prepareCheckboxParams(this.domain.userData, "updateSkipLotWcl"),
                "updateSkipLotCls":     prepareCheckboxParams(this.domain.userData, "updateSkipLotCls"),
                "costpointDisposition": this.domain.userData.costpointDisposition,
            },
            "rStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.userData.usingChildren
        };
        this.causeCodeQueryService.getCauseCodeList( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'causeCodeList: ', data );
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
        const allFalsy = [
            this.domain.userData.costpointDispositionR,
            this.domain.userData.costpointDispositionP,
            this.domain.userData.costpointDispositionC
    ].every(value => !value);

        if(allFalsy) {
            this.domain.userData.costpointDisposition = null;
            return;
        }
        
        if (value == "C") {
            if (this.domain.userData.costpointDispositionC == true) {
                this.domain.userData.costpointDispositionR = false;
                this.domain.userData.costpointDispositionP = false;
                this.domain.userData.costpointDispositionC = true;
                this.domain.userData.costpointDisposition = "C";
            }
        } else if (value == "P") {
            if (this.domain.userData.costpointDispositionP == true) {
                this.domain.userData.costpointDispositionR = false;
                this.domain.userData.costpointDispositionP = true;
                this.domain.userData.costpointDispositionC = false;
                this.domain.userData.costpointDisposition = "P";
            }
        } else if (value == "R") {
            if (this.domain.userData.costpointDispositionR == true) {
                this.domain.userData.costpointDispositionR = true;
                this.domain.userData.costpointDispositionP = false;
                this.domain.userData.costpointDispositionC = false;
                this.domain.userData.costpointDisposition = "R";
            }
        }
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
