'use strict';
import { Component, OnInit, OnDestroy } from '@angular/core';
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
import { Router } from '@angular/router';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'cause-code-query',
	templateUrl: './causeCodeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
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
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("causeCodeQuery", angularDataService, navigationService, causeCodeDomain, tipSharedService, router);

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
        this.domain.active = true;
        this.domain.queryData = {
            usingChildren: false,
            preventClosureIfUsed: ""
        };
    }

    queryData() {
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
            this.domain.queryData.costpointDispositionR,
            this.domain.queryData.costpointDispositionP,
            this.domain.queryData.costpointDispositionC
        ].every(value => !value);

        if(allFalsy) {
            this.domain.queryData.costpointDisposition = null;
            return;
        }
        
        if (value == "C") {
            if (this.domain.queryData.costpointDispositionC == true) {
                this.domain.queryData.costpointDispositionR = false;
                this.domain.queryData.costpointDispositionP = false;
                this.domain.queryData.costpointDispositionC = true;
                this.domain.queryData.costpointDisposition = "C";
            }
        } else if (value == "P") {
            if (this.domain.queryData.costpointDispositionP == true) {
                this.domain.queryData.costpointDispositionR = false;
                this.domain.queryData.costpointDispositionP = true;
                this.domain.queryData.costpointDispositionC = false;
                this.domain.queryData.costpointDisposition = "P";
            }
        } else if (value == "R") {
            if (this.domain.queryData.costpointDispositionR == true) {
                this.domain.queryData.costpointDispositionR = true;
                this.domain.queryData.costpointDispositionP = false;
                this.domain.queryData.costpointDispositionC = false;
                this.domain.queryData.costpointDisposition = "R";
            }
        }
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
