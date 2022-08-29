// LINT_TAG 216F6CB1C1B47C7C8EE59CBF80557490509B51B9FB04AAE51E0659F68CE791E5
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import {UIRouter} from '@uirouter/angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NcTypeSetupNotificationsService } from './ncTypeSetupNotifications.service';
import { NcTypeSetupService } from '../ncTypeSetup.service';
import { NcTypeSetupDomain } from '../ncTypeSetup.domain';
import { NcTypeSetupCommonController } from '../ncTypeSetupCommonController';

@Component({
	selector: 'nc-type-setup-notifications',
	templateUrl: './ncTypeSetupNotifications.html'
  })
export class NcTypeSetupNotifications extends NcTypeSetupCommonController implements OnInit, OnDestroy {
    constructor(ncTypeSetupNotificationsService: NcTypeSetupNotificationsService, 
        ncTypeSetupDomain: NcTypeSetupDomain, ncTypeSetupService: NcTypeSetupService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("ncTypeSetupNotifications", ncTypeSetupService, ncTypeSetupDomain, uiRouter, tipSharedService);
    }
    
    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.dataService.returnLanguage();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    // cleanup ( eventType, transitionInfo ) {
    //     $log.info( "cleanup eventType =" + eventType );
    //     let doLogout = true;
    //     switch ( eventType ) {
    //         case "stateChange":
    //             super.cleanup();
    //             $log.info( "goingtostate=", transitionInfo.goingToState);
    //             if ( this.domain.saveDataDisable == false && this.checkGoingIsTotallyNewState(transitionInfo)) {
    //                 this.messageDialogBoxService.show('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK);
    //                 doLogout = false;
    //             }
    //             break;
    //         case "tip:download":
    //             doLogout = false;
    //             break;
    //         case "unloadHandler":
    //             super.cleanup("unloadHandler");
    //             break;
    //         case "tip:logout":
    //             $log.info( "unloadHandler" );
    //             doLogout = false;
    //             break;
    //     }
    //     return doLogout;
    // }
}