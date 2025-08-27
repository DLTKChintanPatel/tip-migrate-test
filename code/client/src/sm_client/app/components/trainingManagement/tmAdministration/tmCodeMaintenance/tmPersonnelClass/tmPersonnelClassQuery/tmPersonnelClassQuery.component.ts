// LINT_TAG 605CF3051D172D1AA351E4C8D090330032BEEB6D4C363CA2AB8FF7F2A489A31F
'use strict';
import { TmPersonnelClassQueryService } from './tmPersonnelClassQuery.service';
import { TmPersonnelClassCommonController } from '../tmPersonnelClassCommon.controller';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { TmPersonnelClassDomain } from '../tmPersonnelClass.domain';
// TODO: Fix hlog import - import $log from "hlog";

@Component({
	selector: 'tm-personnel-class-query',
	templateUrl: './tmPersonnelClassQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ],    
  })

  export class TmPersonnelClassQuery extends TmPersonnelClassCommonController implements OnInit, OnDestroy {
    tmPersonnelClassQueryService: TmPersonnelClassQueryService;
    vari: any[];
    domain: TmPersonnelClassDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    constructor(tmPersonnelClassQueryService: TmPersonnelClassQueryService, 
        tmPersonnelClassDomain: TmPersonnelClassDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("tmPersonnelClassQuery",tmPersonnelClassQueryService,messageDialogBoxService, navigationService, tmPersonnelClassDomain, tipSharedService);
        this.tmPersonnelClassQueryService = tmPersonnelClassQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = tmPersonnelClassDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        // TODO: Fix hlog usage - $log.info( 'clearQuery' );
        this.domain.queryData = {
            "personnelClass": '',
            "personnelClassDesc":''
        }
        this.domain.active = true;
        this.domain.usingChildren = false;
    }

    queryData() {
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        let params = {
            "personnelClass":     this.domain.queryData.personnelClass,
            "personnelClassDesc": this.domain.queryData.personnelClassDesc,
            "rStatus":            this.domain.active == true ? "A" : "I",
            "businessUnit":       this.userData.businessUnit,
            "queryLbu":           this.domain.usingChildren
        };
        this.tmPersonnelClassQueryService.getTmPersonnelClassList( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'getTmPersonnelClassList: ', data );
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
