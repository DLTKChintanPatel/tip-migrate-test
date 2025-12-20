'use strict';

import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { NcTypeSetupCodeUsageForceService } from './ncTypeSetupCodeUsageForce.service';
import { NcTypeSetupService } from '../../ncTypeSetup.service';
import { NcTypeSetupDomain } from '../../ncTypeSetup.domain';
import { NcTypeSetupCommonController } from '../../ncTypeSetupCommonController';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { GCauseCodes } from 'src/sm_client/app/common/dataservice/domain/gCauseCodes.model';
import { GDispCodes } from 'src/sm_client/app/common/dataservice/domain/gDispCodes.model';
import { GProcessCode } from 'src/sm_client/app/common/dataservice/domain/gProcessCode.model';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'nc-type-setup-code-usage-force',
	templateUrl: './ncTypeSetupCodeUsageForce.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule
    ],    
  })
export class NcTypeSetupCodeUsageForce extends NcTypeSetupCommonController implements OnInit, OnDestroy {
    domain: NcTypeSetupDomain;
    screenIsViewOnly: boolean;
    messageDialogBoxService: MessageDialogBoxService;
    causeCodeList: GCauseCodes[];
    dispositionCodeList: GDispCodes[];
    processCodeList: GProcessCode[];

    constructor(public ncTypeSetupCodeUsageForceService: NcTypeSetupCodeUsageForceService, ncTypeSetupDomain: NcTypeSetupDomain,
        ncTypeSetupService: NcTypeSetupService, public tipSharedService: TipSharedService, router: Router) {
        super("ncTypeSetupCodeUsageForce", ncTypeSetupService, ncTypeSetupDomain, tipSharedService, router);
        this.domain = ncTypeSetupDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.causeCodeList = [];
        this.dispositionCodeList = [];
        this.processCodeList = [];

        // Load data
        this.loadCauseCodeByNcType("T");
        this.loadDispositionCodeByNcType("T");
        this.loadProcessCodeList();
        this.manageScreenAccess();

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

    loadCauseCodeByNcType( useRelation: string ) {
        if ( this.domain.ncType && this.domain.ncType.typeCode ) {
            let req = {
                "typeCode":     this.domain.ncType.typeCode,
                "loginid":      this.userData.loginId,
                "useRelation":  useRelation,
                "businessUnit": this.userData.businessUnit
            };
            this.ncTypeSetupCodeUsageForceService.getCauseCodesFromNcType( req )
                .subscribe( data =>{
                    if ( data.message ) {
                        this.warningMessage = data.message;
                        this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.causeCodeList = data.causeRecordList;
                        if ( this.causeCodeList.length == 0 && useRelation === 'T') {
                            this.loadCauseCodeByNcType("F");
                        } else {
                            for (let i = 0; i < this.causeCodeList.length; i++) {
                                this.causeCodeList[i].causeLongDesc = this.causeCodeList[i].causeCode + " - " + this.causeCodeList[i].causeLongDesc;
                            }
                            this.causeCodeList.push({ "causeCode": "", "causeLongDesc": "" });
                        }
                    }
                } );
        }
    }

    loadDispositionCodeByNcType ( useRelation: string ) {
        if ( this.domain.ncType && this.domain.ncType.typeCode ) {
            let req = {
                "typeCode":     this.domain.ncType.typeCode,
                "loginid":      this.userData.loginId,
                "useRelation":  useRelation,
                "businessUnit": this.userData.businessUnit
            };
            this.ncTypeSetupCodeUsageForceService.findDispositionCodeList( req )
                .subscribe( data =>{
                    if ( data.message ) {
                        this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.dispositionCodeList = data.dispositionCodeList;
                        if ( this.dispositionCodeList.length == 0 && useRelation === 'T') {
                            this.loadDispositionCodeByNcType("F");
                        } else {
                            for (let i = 0; i < this.dispositionCodeList.length; i++) {
                                this.dispositionCodeList[i].disLongDesc = this.dispositionCodeList[i].disCode + " - " + this.dispositionCodeList[i].disLongDesc;
                            }
                            this.dispositionCodeList.push({ "disCode": "", "disLongDesc": "" });
                        }
                    }
                } );
        }
    }

    loadProcessCodeList ( ) {
        if ( this.domain.ncType && this.domain.ncType.typeCode ) {
            let req = {
                "businessUnit": this.userData.businessUnit
            };
            this.ncTypeSetupCodeUsageForceService.findProcessCodeList( req )
                .subscribe( data =>{
                    if ( data.message ) {
                        this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.processCodeList = data.processCodeList;
                        for (let i = 0; i < this.processCodeList.length; i++) {
                            this.processCodeList[i].processDesc = this.processCodeList[i].processCode + " - " + this.processCodeList[i].processDesc;
                        }
                        this.processCodeList.push({ "processCode": "", "processDesc": "" });
                    }
                } );
        }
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
