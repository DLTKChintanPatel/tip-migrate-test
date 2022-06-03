// LINT_TAG DABB9834E95C4123EF0B30E644D106CF7AECE18135D26BE43BF9742A67711757
'use strict';
import { Component, OnInit, OnDestroy, Inject} from '@angular/core';
import { UIRouter } from "@uirouter/angular";
import $log from 'hlog';
import  MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { DesignAuthorityDomain } from './../designAuthority.domain';
import DataService from '../../../../common/dataservice/dataService';
import { DesignAuthorityQueryService } from './designAuthorityQuery.service';
import { DesignAuthorityCommonController } from '../designAuthorityCommon.controller';

@Component({
    selector: 'design-authority-query',
    templateUrl: './designAuthorityQuery.html'
})
export class DesignAuthorityQuery extends DesignAuthorityCommonController implements OnInit, OnDestroy {
    designAuthorityQueryService: DesignAuthorityQueryService;
    dataService: DataService;
    domain: DesignAuthorityDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    rootScope: any;
    vari: any[];

    constructor(designAuthorityQueryService: DesignAuthorityQueryService, dataService: DataService, designAuthorityDomain: DesignAuthorityDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, @Inject('$rootScope') rootScope: any) {
        super('designAuthorityQuery', dataService, uiRouter, designAuthorityDomain, rootScope);

        this.designAuthorityQueryService = designAuthorityQueryService;
        this.dataService = dataService;
        this.domain = designAuthorityDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.rootScope = rootScope;
        this.vari = this.dataService.returnLanguage();

        // this.rootScope.$on( 'RECORD_CHANGED', function ( event, arg ) {
        //     $log.info( 'recordChanged' );
        // } );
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
            designAuthority: null,
            description: null,
            usingChildren: false,
        };
        this.domain.active = true;
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "designAuthority": this.domain.queryData.designAuthority,
            "description":     this.domain.queryData.description,
            "rStatus":         this.domain.active == true ? "A" : "I",
            "businessUnit":    this.userData.businessUnit,
            "queryLbu":        this.domain.queryData.usingChildren
        };
        this.designAuthorityQueryService.getDesignAuthorityList( params ).toPromise()
            .then( data => {
                $log.info( 'getDesignAuthorityList: ', data );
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
}