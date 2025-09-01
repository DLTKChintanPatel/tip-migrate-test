// LINT_TAG 405C2250167D7BC74ED7731E632558ABADA66AD416D7A61F46699253DBC8D916
'use strict';
import { FindingCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findingCodeListRequestDTO.model';
import { FindingCodeQueryService } from './findingCodeQuery.service';
import {MESSAGE_DIALOG_BOX} from 'src/sm_client/app/components/common/enums-angular';
import { FindingCodeCommonController } from '../findingCodeCommon.controller';
import { Component, OnInit, OnDestroy, Inject} from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { FindingCodeDomain } from '../findingCode.domain';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
// TODO: Fix hlog import - import $log from "hlog"; 

@Component({
	selector: 'finding-code-query',
	templateUrl: './findingCodeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ],  })
export class FindingCodeQuery extends FindingCodeCommonController implements OnInit, OnDestroy {
    findingCodeQueryService: FindingCodeQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: FindingCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    constructor(findingCodeQueryService: FindingCodeQueryService, angularDataService: AngularDataService, findingCodeDomain: FindingCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, private router: Router) {
            super("findingCodeQuery",findingCodeQueryService, angularDataService,messageDialogBoxService, navigationService, findingCodeDomain, tipSharedService);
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
        // TODO: Fix hlog usage - $log.info( 'clearQuery' );
        this.domain.userData = {
            "includeChild": false,
            "active":       true
        };
    }

    queryData() {
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        let params: FindingCodeListRequestDTO = {
            "findingCode":              this.domain.userData.findingCode,
            "findingCodeDesc":          this.domain.userData.findingCodeDesc,
            "isReplacementFinding":     this.domain.userData.isReplacementFinding == null ? null : (this.domain.userData.isReplacementFinding == true ? "T" : "F"),
            "isDfltReplacementFinding": this.domain.userData.isDfltReplacementFinding == null ? null : (this.domain.userData.isDfltReplacementFinding == true ? "T" : "F"),
            "RStatus":                  this.domain.userData.active == true ? "A" : "I",
            "businessUnit":             this.userData.businessUnit,
            "queryLbu":                 this.domain.userData.includeChild
        };
        this.findingCodeQueryService.getFindingCodeList( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'findingCodeList: ', data );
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
                    this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.findingcode.findingcodelist')]));
                }
            } );
    }
    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
