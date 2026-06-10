'use strict';
import { FindingCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findingCodeListRequestDTO.model';
import { FindingCodeQueryService } from './findingCodeQuery.service';
import {MESSAGE_DIALOG_BOX} from 'src/sm_client/app/components/common/enums-angular';
import { FindingCodeCommonController } from '../findingCodeCommon.controller';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { FindingCodeDomain } from '../findingCode.domain';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
	selector: 'finding-code-query',
	templateUrl: './findingCodeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class FindingCodeQuery extends FindingCodeCommonController implements OnInit, OnDestroy {
    findingCodeQueryService: FindingCodeQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: FindingCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    constructor(findingCodeQueryService: FindingCodeQueryService, angularDataService: AngularDataService, findingCodeDomain: FindingCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
            super("findingCodeQuery",findingCodeQueryService, angularDataService,messageDialogBoxService, navigationService, findingCodeDomain, tipSharedService, router);
            this.findingCodeQueryService = findingCodeQueryService;
            this.angularDataService = angularDataService;
            this.domain = findingCodeDomain;
            this.messageDialogBoxService = messageDialogBoxService;
            this.navigationService = navigationService;
            this.vari = this.angularDataService.languageObject;
            this.setAccess();
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        this.domain.queryData = {
            "includeChild": false,
            "active":       true
        };
    }

    queryData() {
        let params: FindingCodeListRequestDTO = {
            "findingCode":              this.domain.queryData.findingCode,
            "findingCodeDesc":          this.domain.queryData.findingCodeDesc,
            "isReplacementFinding":     this.domain.queryData.isReplacementFinding == null ? null : (this.domain.queryData.isReplacementFinding == true ? "T" : "F"),
            "isDfltReplacementFinding": this.domain.queryData.isDfltReplacementFinding == null ? null : (this.domain.queryData.isDfltReplacementFinding == true ? "T" : "F"),
            "RStatus":                  this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":             this.userData.businessUnit,
            "queryLbu":                 this.domain.queryData.includeChild
        };
        this.findingCodeQueryService.getFindingCodeList( params )
            .subscribe( data => {
                if ( data.message ) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData = [];
                    if (data.findingCodeList != null) {
                        modifiedData = data.findingCodeList.map(row => {
                            this.convertDataForUI(row);
                            return row;
                        });
                    }
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.navigate(['/app/codemaintenance/findingcode/findingcodelist']);
                }
            } );
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
