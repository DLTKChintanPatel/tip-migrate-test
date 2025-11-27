'use strict';
import { RouterModule, Router } from '@angular/router';

import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import $log from 'hlog';
import lodash from 'lodash';
import { CustomElementDeleteReactivateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementDeleteReactivateRequestDTO.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { DataSegmentDomain } from './dataSegment.domain';
import { DataSegmentService } from './dataSegment.service';
import { DataSegmentCommonController } from './dataSegmentCommon.controller';
import { TipNavigationBarComponent } from "../../tipBasicComponents/tip-nav-bar/tip-nav-bar.component";

@Component({
    selector: 'data-segment',
    templateUrl: './dataSegment.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})
export class DataSegment extends DataSegmentCommonController implements OnInit, OnDestroy {
    dataSegmentService: DataSegmentService;
    domain: DataSegmentDomain;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(
        domain: DataSegmentDomain,
        tipSharedService: TipSharedService,
        dataSegmentService: DataSegmentService,
        router: Router
    ) {
        super('dataSegment', tipSharedService, domain, router);
        this.domain = domain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.dataSegmentService = dataSegmentService;

        let params = tipSharedService.navigationService.getCurrentParams();
        if(params && params['accessType']){
            this.domain.accessType = params['accessType'];
            if (this.domain.accessType != "E") {
                this.domain.viewOnly = true;
            }
        }
    }
    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', ()=>{
            this.vari = this.dataSegmentService.angularDataService.returnLanguage();
        });

        this.vari = this.dataSegmentService.angularDataService.returnLanguage();
        this.domain.disableNavigation = true;
        this.domain.disableReactivate = true;
        this.domain.onBusinessUnitUpdated(this.userData);

        this.validateUnAuthorizedAccess("MDfrmDataSegments953", "NOT_AUTHORIZED");
        if( !this.vari ) {
            this.initLanguage();
        }
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && this.name != 'businessUnitAutoSamplingController') {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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

    saveData() {
        this.domain.dispatchEvent('SAVE_DATA');
    }

    cancelData() {
        this.domain.dispatchEvent('CANCEL_DATA');
    }

    createNewSegment() {
        this.domain.elementType = "";
        this.domain.label = "";
        this.domain.dispatchEvent('CREATE_SEGMENT');
    }

    triggerDelete() {
        this.deleteCustomElement(false);
    }

    deleteCustomElement(confirm: boolean) {
        let params: CustomElementDeleteReactivateRequestDTO = {
            "guiElementsPk": this.domain.currentSelectedDataSegment.guiElementsPk,
            "loginId":       this.userData.loginId,
            "businessUnit":  this.userData.businessUnit
        };
        if (confirm) {
            this.dataSegmentService.deleteCustomElement(params).subscribe(data => {
                if (data.message) {
                    let message = this.getVariMessage(data.message);
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.success) {
                        this.domain.setDeletionPerformed(true, this.domain.currentSelectedDataSegment.guiElementsPk);
                        this.deleteOrReactivatePerformed();
                    }
                }
                hideModal('#customElementDeleteConfirm');
            });
        } else {
            showModal('#customElementDeleteConfirm');
        }
    }

    reactivateSegment() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].DATA_SEGMENT);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                let params: CustomElementDeleteReactivateRequestDTO = {
                    "guiElementsPk": this.domain.currentSelectedDataSegment.guiElementsPk,
                    "loginId":       this.userData.loginId,
                    "businessUnit":  this.userData.businessUnit
                };
                this.dataSegmentService.reactivateCustomElement(params).subscribe(data => {
                    if (data.message) {
                        let message = this.getVariMessage(data.message);
                        warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.success) {
                            this.domain.setDeletionPerformed(true, this.domain.currentSelectedDataSegment.guiElementsPk);
                            this.deleteOrReactivatePerformed();
                        }
                    }
                });
            }
        });
    }

    removeFromGrid() {
        this.domain.dataSegmentGridData.splice(this.domain.getCurrentRecordIndex(), 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(item => !lodash.isEqual(item, this.domain.currentSelectedDataSegment));
        if (this.domain.dataSegmentGridData.length == 0) {
            this.domain.setCurrentRecordIndex(0);
            this.domain.currentSelectedDataSegment = null;
            this.domain.elementType = "";
            this.domain.label = "";
        } else if (this.domain.currentRecordIndex == this.domain.dataSegmentGridData.length) {
            this.domain.currentRecordIndex--;
        }
    }

    allowPrev () {
        return this.domain.saveDataDisable;
    }

    allowNext () {
        return this.domain.saveDataDisable;
    }

    hidden(): boolean {
       return  this.tipSharedService.stateInfoService.getCurrentState() == 'app.datasegment.datasegmentlist';
	}

    navigateDsRecord(data): void {
        this.selectDsGridRow(data)
    }

    selectDsGridRow(data): void {
        if (data.index > -1) {
            this.domain.setCurrentRecordIndex(data.index);
            this.domain.currentSelectedDataSegment = null;
            this.setRecord(this.domain.getListGridHeaderPageResults()[data.index]);
        }
    }

    deleteOrReactivatePerformed() {
        this.domain.dispatchEvent('DELETE_OR_REACTIVATE_SEGMENT');
        this.uiRouter.stateService.go("app.datasegment.datasegmentlist", {}, {"reload": true});
    }
}
