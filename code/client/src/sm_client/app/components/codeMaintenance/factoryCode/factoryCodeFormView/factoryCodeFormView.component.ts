'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { FactoryCodeFormViewService } from './factoryCodeFormView.service';
import {FactoryCodeDomain} from '../factoryCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import * as lodash from 'lodash';
import { FactoryCodeCommonController } from '../factoryCodeCommon.controller';
import { FactoryCodeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/factoryCodeUpdateRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'factory-code-form-view',
    templateUrl: './factoryCodeFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class FactoryCodeFormView extends FactoryCodeCommonController implements OnInit, OnDestroy {
    factoryCodeFormViewService: FactoryCodeFormViewService;
    angularDataService: AngularDataService;
    domain: FactoryCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    record: any;
    warningMessOkClickAction: any;

    constructor(factoryCodeFormViewService: FactoryCodeFormViewService, angularDataService: AngularDataService,
        factoryCodeDomain: FactoryCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router){
        super("factoryCodeFormViewService", angularDataService, navigationService, factoryCodeDomain, tipSharedService, router);
    
        this.factoryCodeFormViewService = factoryCodeFormViewService;
        this.angularDataService = angularDataService;
        this.domain = factoryCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
        
        this.warningMessOkClickAction = null;
        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record = {
                businessUnit: this.userData.businessUnit,
                appliesToAm:  'F',
                appliesToIp:  'F',
                appliesToRi:  'F',
                appliesToNc:  'F',
                appliesToCa:  'F',
                appliesToDm:  'F'
            };
        }
    }
    
    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'FACTORY_CODE_RECORD_CHANGED', () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        })

        this.subscribeToEventQueueService(this.domain, 'SAVE_FACTORY_CODE_CHANGES', () => {
            if (this.record.factoryCode && this.record.factoryCode != "") {
                this.saveData(this.record);
            } else {
                this.warningMessage = this.vari[0].ENTER_FACTORY_CODE;
                this.warningMessOkClickAction = () => {
                    setTimeout(() => {
                        $('#factoryCode').focus();
                    }, 500);
                };
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            }
        })

        this.subscribeToEventQueueService(this.domain, 'CANCEL_FACTORY_CODE_CHANGES', () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        })

        this.subscribeToEventQueueService(this.domain, 'CREATE_FACTORY_CODE_RECORD', () => {
            this.record = [];
            this.record = {
                businessUnit: this.userData.businessUnit,
                appliesToAm:  'T',
                appliesToIp:  'T',
                appliesToRi:  'T',
                appliesToNc:  'T',
                appliesToCa:  'T',
                appliesToDm:  'T'
            };
        })
        
        this.subscribeToEventQueueService(this.domain, 'DELETE_FACTORY_CODE_RECORD', () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        })
    }

    saveData(record) {
        let params: FactoryCodeUpdateRequestDTO = {
            isNew:          this.domain.newRecord,
            factoryRecord:  record,
            businessUnit:   this.userData.businessUnit,
            isReactivating: false
        };

        this.factoryCodeFormViewService.saveUpdateFactoryCode( params )
            .subscribe( data => {
                if ( data.message ) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    warningMessage = warningMessage.replace("%1%", this.vari[0].FACTORY_CODE);
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK)
                } else {
                    let factoryRecord = data.factoryRecord;
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(factoryRecord);
                        this.domain.gridDataResults.push(factoryRecord);
                        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, factoryRecord);
                        }
                        this.domain.gridDataResults[this.domain.currentRecordIndex] = factoryRecord;
                    }
                    this.domain.currentSelectedRecord = factoryRecord;
                    this.domain.saveCancel();
                    this.domain.dispatchEvent('FACTORY_CODE_RECORD_CHANGED');
                }
            } );
    }
    
    ngOnDestroy(): void {
        super.onDestroy();
    }

    warningMessOkClick() {
        let action = this.warningMessOkClickAction;
        this.warningMessOkClickAction = null;
        if (action) {
            action();
        }
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}
