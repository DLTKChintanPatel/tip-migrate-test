// LINT_TAG 496187ACBF2ACF6B0E23378C524EE5C22542B2C9D4BC4F959A0BF02E21074FFF
'use strict';
import $log from 'hlog';
import { Component, OnInit, OnDestroy, Inject} from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import { ComplaintCodeQueryService } from './complaintCodeQuery.service';
import {ComplaintCodeDomain} from '../complaintCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import { ComplaintCodeCommonController } from '../complaintCodeCommon.controller';
import {ComplaintCodeListRequestDTO} from "../../../../common/dataservice/dto/complaintCodeListRequestDTO.model";
import {ComplaintCodeService} from "../complaintCode.service";

@Component({
    selector: 'complaint-code-query',
    templateUrl: './complaintCodeQuery.html',
})
export class ComplaintCodeQuery extends ComplaintCodeCommonController implements OnInit, OnDestroy {
    complaintCodeQueryService: ComplaintCodeQueryService;
    dataService: DataService;
    domain: ComplaintCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    constructor(complaintCodeService: ComplaintCodeService, complaintCodeQueryService: ComplaintCodeQueryService, dataService: DataService, complaintCodeDomain: ComplaintCodeDomain,
                uiRouter : UIRouter, @Inject('$rootScope') rootScope: any, messageDialogBoxService: MessageDialogBoxService) {
        super(complaintCodeService, dataService, uiRouter, complaintCodeDomain, rootScope, messageDialogBoxService);
        this.complaintCodeQueryService = complaintCodeQueryService;
        this.dataService = dataService;
        this.domain = complaintCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject



    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", (event) => {
            $log.info( 'recordChanged' );
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = {
            "usingChildren": false,
            "complaintCode": "",
            "complaintDesc": "",
        }
        this.domain.active = true;
    }

    queryData() {
        $log.info( 'queryData' );
        let params : ComplaintCodeListRequestDTO = {
            complaintCode : this.domain.queryData.complaintCode,
            complaintDesc : this.domain.queryData.complaintDesc,
            rStatus :       this.domain.active == true ? "A" : "I",
            businessUnit:  this.userData.businessUnit,
            queryLbu:      this.domain.queryData.usingChildren
        };
        this.complaintCodeQueryService.getComplaintCodeList( params )
            .subscribe( data => {
                $log.info( 'getComplaintCodeList: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.complaintRecordList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    //this.domain.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }
}

