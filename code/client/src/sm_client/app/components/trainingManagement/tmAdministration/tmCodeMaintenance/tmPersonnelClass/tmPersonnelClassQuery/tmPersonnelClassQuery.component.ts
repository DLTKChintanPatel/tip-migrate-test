// LINT_TAG 605CF3051D172D1AA351E4C8D090330032BEEB6D4C363CA2AB8FF7F2A489A31F
'use strict';
import { TmPersonnelClassQueryService } from './tmPersonnelClassQuery.service';
import { TmPersonnelClassCommonController } from '../tmPersonnelClassCommon.controller';
import { Component, OnInit, OnDestroy, Inject} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
import {UIRouter} from '@uirouter/angular';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { TmPersonnelClassDomain } from '../tmPersonnelClass.domain';
import $log from 'hlog';


@Component({
	selector: 'tm-personnel-class-query',
	templateUrl: './tmPersonnelClassQuery.html'
  })

  export class TmPersonnelClassQuery extends TmPersonnelClassCommonController implements OnInit, OnDestroy {
    tmPersonnelClassQueryService: TmPersonnelClassQueryService;
    vari: any[];
    domain: TmPersonnelClassDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    constructor(tmPersonnelClassQueryService: TmPersonnelClassQueryService, 
        tmPersonnelClassDomain: TmPersonnelClassDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("tmPersonnelClassQuery",tmPersonnelClassQueryService,messageDialogBoxService, uiRouter, tmPersonnelClassDomain, tipSharedService);
        this.tmPersonnelClassQueryService = tmPersonnelClassQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = tmPersonnelClassDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.angularDataService.languageObject;
        this.setAccess();
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            $log.info( 'recordChanged' );
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = {
            "personnelClass": '',
            "personnelClassDesc":''
        }
        this.domain.active = true;
        this.domain.usingChildren = false;
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "personnelClass":     this.domain.queryData.personnelClass,
            "personnelClassDesc": this.domain.queryData.personnelClassDesc,
            "rStatus":            this.domain.active == true ? "A" : "I",
            "businessUnit":       this.userData.businessUnit,
            "queryLbu":           this.domain.usingChildren
        };
        this.tmPersonnelClassQueryService.getTmPersonnelClassList( params )
            .subscribe( data => {
                $log.info( 'getTmPersonnelClassList: ', data );
                if ( data.message ) {
                    let message = data.message;
                    this.warningMessage = this.getVariMessage(message);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.personnelClassList;
                    this.domain.currentGridResults = data.personnelClassList;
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
