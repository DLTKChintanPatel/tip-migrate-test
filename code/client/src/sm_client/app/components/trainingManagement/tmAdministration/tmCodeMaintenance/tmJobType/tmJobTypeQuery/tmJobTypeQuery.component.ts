// LINT_TAG 99C446E56153FC02B24F05D5BEAFD5628AFF5AA39CC8EAA54D0A1FA4CAE709A

import { TmJobTypeQueryService } from './tmJobTypeQuery.sevice';
import { TmJobTypeCommonController } from '../tmJobTypeCommon.controller';
import { Component, OnInit, OnDestroy, Inject} from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { TmJobTypeDomain } from '../tmJobType.domain';
// TODO: Fix hlog import - import $log from "hlog";

@Component({
	selector: 'tm-job-type-query',
	templateUrl: './tmJobTypeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ],    
  })
  export class TmJobTypeQuery extends TmJobTypeCommonController implements OnInit, OnDestroy {
    tmJobTypeQueryService: TmJobTypeQueryService;
    vari: any[];
    domain: TmJobTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    constructor(tmJobTypeQueryService: TmJobTypeQueryService,
        tmJobTypeDomain: TmJobTypeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("tmJobTypeQuery",tmJobTypeQueryService,messageDialogBoxService, navigationService, tmJobTypeDomain, tipSharedService);
        this.tmJobTypeQueryService = tmJobTypeQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = tmJobTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
        this.setAccess();
    }
    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            // TODO: Fix hlog usage - $log.info( 'recordChanged' );
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    clearQuery() {
        // TODO: Fix hlog usage - $log.info( 'clearQuery' );
        this.domain.queryData = {
            "jobCode": '',
            "jobCodeDesc":''
        }
        this.domain.active = true;
        this.domain.usingChildren = false;
    }

    queryData() {
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        let params = {
            "jobCode":      this.domain.queryData.jobCode,
            "jobCodeDesc":  this.domain.queryData.jobCodeDesc,
            "rStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.usingChildren
        };
        this.tmJobTypeQueryService.getTmJobTypeList( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'getTmJobTypeList: ', data );
                if ( data.message ) {
                    let message = data.message;
                    this.warningMessage = this.getVariMessage(message);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.jobCodeList;
                    this.domain.currentGridResults = data.jobCodeList;
                    for (let item of this.domain.originalGridData) {
                        item.dateRevised = new Date(item.dateRevised);
                    }
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}
