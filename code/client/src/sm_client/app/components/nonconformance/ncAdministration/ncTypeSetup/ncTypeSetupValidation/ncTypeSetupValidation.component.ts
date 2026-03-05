'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NcTypeSetupValidationService } from './ncTypeSetupValidation.service';
import { NcTypeSetupService } from '../ncTypeSetup.service';
import { NcTypeSetupDomain } from '../ncTypeSetup.domain';
import { NcTypeSetupCommonController } from '../ncTypeSetupCommonController';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
	selector: 'nc-type-validation',
	templateUrl: './ncTypeSetupValidation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrueFalseValueDirective
    ],
  })
export class NcTypeSetupValidation extends NcTypeSetupCommonController implements OnInit, OnDestroy {
    domain: NcTypeSetupDomain;
    screenIsViewOnly: boolean;
    messageDialogBoxService: MessageDialogBoxService;
    validationTypes: NcTypeSetupValidationDropDownType[];
    snRefDesigValidationTypes: NcTypeSetupValidationDropDownType[];
    nmpOptions: NcTypeSetupValidationDropDownType[];
    cdbOptions: NcTypeSetupValidationDropDownType[];

    constructor(public ncTypeSetupValidationService: NcTypeSetupValidationService, ncTypeSetupDomain: NcTypeSetupDomain,
        ncTypeSetupService: NcTypeSetupService, public tipSharedService: TipSharedService, protected router: Router) {
        super("ncTypeSetupValidation", ncTypeSetupService, ncTypeSetupDomain, tipSharedService, router);
        this.domain = ncTypeSetupDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.manageScreenAccess();
        this.prepareDropDownData();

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

    prepareDropDownData() {
        this.validationTypes = [ {
            "id":   'O',
            "name": this.vari[0].O_TO_TURN_VALIDATIONS_OFF
        }, {
            "id":   'L',
            "name": this.vari[0].L_TO_TURN_LOOKUPS_ON
        }, {
            "id":   'V',
            "name": this.vari[0].V_TO_TURN_VALIDATIONS_ON
        }, {
            "id":   'N',
            "name": this.vari[0].N_TO_TURN_VALIDATIONS_ON_THAT_ALLOW_NULL_VALUES
        }, {
            "id":   'D',
            "name": "D to (D)isable use of the field"
        } ];
        this.snRefDesigValidationTypes = [ {
            "id":   'O',
            "name": this.vari[0].O_TO_TURN_VALIDATIONS_OFF
        }, {
            "id":   'D',
            "name": "D to (D)isable use of the field"
        } ];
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
        this.cdbOptions = [ {
            "id":   'C',
            "name": "Create"
        }, {
            "id":   'D',
            "name": "Disposition"
        }, {
            "id":   'B',
            "name": "Both"
        } ];
    }

    toggleLock(field: 'lockDispPnFld' | 'lockDispSnFld') {
        const newValue = this.domain.ncType[field] === 'T' ? 'F' : 'T';
        this.domain.ncType[field] = newValue;
        this.domain.setEditedNcType(field, newValue);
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

export type NcTypeSetupValidationDropDownType = {
    "name": string,
    "id": string;
}// Missing CommonModule export
