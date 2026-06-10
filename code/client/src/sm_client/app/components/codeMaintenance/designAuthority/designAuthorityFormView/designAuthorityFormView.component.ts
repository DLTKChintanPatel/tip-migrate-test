'use strict';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { DesignAuthorityFormViewService } from './designAuthorityFormView.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DesignAuthorityDomain } from '../designAuthority.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { DesignAuthorityCommonController } from '../designAuthorityCommon.controller';
import * as lodash from 'lodash';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GDesignAuthority } from 'src/sm_client/app/common/dataservice/domain/gDesignAuthority.model';
import { dateToFrmtDateDetailed } from '../../../../utils/dateUtils';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'design-authority-form-view',
    templateUrl: './designAuthorityFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class DesignAuthorityFormView extends DesignAuthorityCommonController implements OnInit, OnDestroy {
    designAuthorityFormViewService: DesignAuthorityFormViewService;
    angularDataService: AngularDataService;
    domain: DesignAuthorityDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    record: GDesignAuthority;
    newRecord: GDesignAuthority;
    readOnly: boolean;

    constructor(designAuthorityFormViewService: DesignAuthorityFormViewService, angularDataService: AngularDataService, designAuthorityDomain: DesignAuthorityDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super('designAuthorityFormView', angularDataService, navigationService, designAuthorityDomain, tipSharedService, router);

        this.designAuthorityFormViewService = designAuthorityFormViewService;
        this.angularDataService = angularDataService;
        this.domain = designAuthorityDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        this.setCurrentRecord();
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", (event) => {
            this.setRecord(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", (event) => {
            if (this.record.designAuthority && this.record.designAuthority != "") {
                this.saveData(this.record);
            } else {
                let warningMessage = this.getVariMessage(this.vari[0].ENTER_DESIGN_AUTHORITY);
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            }
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", (event) => {
            this.setRecord(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, "CREATE_DATA", (event) => {
            this.setCurrentRecord();
        });

        this.subscribeToEventQueueService(this.domain, "DELETE_DATA", (event) => {
            this.setRecord(this.domain.currentSelectedRecord);
        });
    }
 
    ngOnDestroy(): void {
        super.onDestroy();
    }

    setCurrentRecord() {
        this.newRecord = {
            designAuthority: null,
            description: null,
            businessUnit: this.userData.businessUnit,
        };
        if (this.domain.newRecord) {
            this.setRecord(this.newRecord);
        } else {
            this.setRecord(this.domain.currentSelectedRecord);
        }
    }

    saveData(record) {
        let params = {
            "isNew":         this.domain.newRecord,
            "designRecord":  record,
            "businessUnit":  this.userData.businessUnit,
            "isReacivating": false
        };

        this.designAuthorityFormViewService.saveUpdateDesignAuthority( params ).toPromise()
            .then( data => {
                if ( data.message ) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    let warningMessage = this.vari[0][data.message];
                    warningMessage = warningMessage.replace("%1%", this.vari[0].DESIGN_AUTHORITY);
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    let designRecord = data.designRecord;
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(designRecord);
                        this.domain.gridDataResults.push(designRecord);
                        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, designRecord);
                        }
                        this.domain.gridDataResults[this.domain.currentRecordIndex] = designRecord;
                    }
                    this.domain.currentSelectedRecord = designRecord;
                    this.domain.saveCancel();
                    this.domain.dispatchEvent('RECORD_CHANGED');
                }
            } );
    }

    setRecord(record) {
        this.record = record ? lodash.cloneDeep(record) : {};
        this.record.dateRevised = dateToFrmtDateDetailed(this.record.dateRevised);
        this.readOnly = objectIsEmpty(record) && !this.domain.newRecord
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