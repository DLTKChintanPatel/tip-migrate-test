// LINT_TAG DABB9834E95C4123EF0B30E644D106CF7AECE18135D26BE43BF9742A67711757
'use strict';
import { Component, OnInit, OnDestroy, Inject} from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
// TODO: Fix hlog import - import $log from "hlog";
import  MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { DesignAuthorityDomain } from './../designAuthority.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DesignAuthorityQueryService } from './designAuthorityQuery.service';
import { DesignAuthorityCommonController } from '../designAuthorityCommon.controller';

@Component({
    selector: 'design-authority-query',
    templateUrl: './designAuthorityQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ]
})
export class DesignAuthorityQuery extends DesignAuthorityCommonController implements OnInit, OnDestroy {
    designAuthorityQueryService: DesignAuthorityQueryService;
    angularDataService: AngularDataService;
    domain: DesignAuthorityDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];

    constructor(designAuthorityQueryService: DesignAuthorityQueryService, angularDataService: AngularDataService, designAuthorityDomain: DesignAuthorityDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super('designAuthorityQuery', angularDataService, navigationService, designAuthorityDomain, tipSharedService);

        this.designAuthorityQueryService = designAuthorityQueryService;
        this.angularDataService = angularDataService;
        this.domain = designAuthorityDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", (event) => {
            // TODO: Fix hlog usage - $log.info( 'recordChanged' );
        });
    }
 
    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        // TODO: Fix hlog usage - $log.info( 'clearQuery' );
        this.domain.queryData = {
            designAuthority: null,
            description: null,
            usingChildren: false,
        };
        this.domain.active = true;
    }

    queryData() {
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        let params = {
            "designAuthority": this.domain.queryData.designAuthority,
            "description":     this.domain.queryData.description,
            "rStatus":         this.domain.active == true ? "A" : "I",
            "businessUnit":    this.userData.businessUnit,
            "queryLbu":        this.domain.queryData.usingChildren
        };
        this.designAuthorityQueryService.getDesignAuthorityList( params ).toPromise()
            .then( data => {
                // TODO: Fix hlog usage - $log.info( 'getDesignAuthorityList: ', data );
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.designAuthorityList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }
}// Missing CommonModule export
