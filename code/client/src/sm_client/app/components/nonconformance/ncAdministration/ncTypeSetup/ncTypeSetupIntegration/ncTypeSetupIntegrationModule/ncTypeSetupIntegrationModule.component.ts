'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NcTypeSetupIntegrationModuleService } from './ncTypeSetupIntegrationModule.service';
import { NcTypeSetupService } from '../../ncTypeSetup.service';
import { NcTypeSetupDomain } from '../../ncTypeSetup.domain';
import { NcTypeSetupCommonController } from '../../ncTypeSetupCommonController';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
	selector: 'nc-type-setup-integration-module',
	templateUrl: './ncTypeSetupIntegrationModule.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrueFalseValueDirective
    ],    
  })
export class NcTypeSetupIntegrationModule extends NcTypeSetupCommonController implements OnInit, OnDestroy {
    domain: NcTypeSetupDomain;
    statusOptions: string[];
    nmpOptions: any[];
    screenIsViewOnly: boolean;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(ncTypeSetupIntegrationModuleService: NcTypeSetupIntegrationModuleService, ncTypeSetupDomain: NcTypeSetupDomain,
        ncTypeSetupService: NcTypeSetupService, public tipSharedService: TipSharedService, router: Router) {
        super("ncTypeSetupIntegrationModule", ncTypeSetupService, ncTypeSetupDomain, tipSharedService, router);
        this.domain = ncTypeSetupDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();

        this.nmpOptions = [ {
            "id":   'N',
            "name": this.vari[0].NMP_NO_MESSAGE
        }, {
            "id":   'M',
            "name": this.vari[0].NMP_MESSAGE
        }, {
            "id":   'P',
            "name": this.vari[0].NMP_PREVENT
        } ];
        this.statusOptions = [ 'NEW', 'SPR', 'WCA', 'WPD', 'WD', 'WA', 'WCL' ];
        this.manageScreenAccess();
        // this.$stateParams = $stateParams;

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.manageScreenAccess();
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.manageScreenAccess();
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            this.manageScreenAccess();
        });

        // if ($stateParams.focusId) {
        //     $timeout(() => {
        //         $(`#${$stateParams.focusId}`).focus();
        //     }, 0);
        // }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    manageScreenAccess() {
        this.screenIsViewOnly = false;
        if (this.isNcTypeModuleViewOnly()) {
            this.screenIsViewOnly = true;
        }
    }

    useSerialFromSnEdit(val) {
        this.domain.setEditedNcType('useSerialFromSn', val);
        if (val == 'F') {
            this.domain.setNcTypeAndEditedType('forceSerialUse', 'F');
        }
    }
    allowConfigUpdateRrEdit(val) {
        this.domain.setEditedNcType('allowConfigUpdateRr', this.domain.ncType.allowConfigUpdateRr);
        if (val == 'F') {
            this.domain.setNcTypeAndEditedType('allowConfigUpdateNew', 'F');
            this.domain.setNcTypeAndEditedType('allowConfigUpdateWd', 'F');
            this.domain.setNcTypeAndEditedType('allowConfigUpdateWcl', 'F');
            this.domain.setNcTypeAndEditedType('allowConfigUpdateWo', 'F');
        }
    }

    usingCaTraceEdit(val) {
        this.domain.setEditedNcType('usingCaTrace', val);
        if (val == 'F') {
            this.domain.setNcTypeAndEditedType('pventClsWOpnCa', 'F');
            this.domain.setNcTypeAndEditedType('enablePartCostEvaluation', 'F');
            this.enablePartCostEvaluationFalseExtend();
        }
    }

    enablePartCostEvaluationEdit(val) {
        this.domain.setEditedNcType('enablePartCostEvaluation', val);
        if (val == 'F') {
            this.enablePartCostEvaluationFalseExtend();
        }
    }

    enablePartCostEvaluationFalseExtend() {
        this.domain.setNcTypeAndEditedType('useTypeToCaTypeRel', 'F');
        this.domain.setNcTypeAndEditedType('partCost', null);
        this.domain.setNcTypeAndEditedType('pieceCostUsed', 'TP');
    }

    cleanup ( eventType, transitionInfo ) {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        let doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState);
                if ( this.domain.saveDataDisable == false && this.checkGoingIsTotallyNewState(transitionInfo)) {
                    this.messageDialogBoxService.show('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK);
                    doLogout = false;
                }
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                // TODO: Fix hlog usage - $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}
