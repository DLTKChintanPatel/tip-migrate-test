'use strict';

import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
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
    templateUrl: './dataSegment.html'
})
export class DataSegment extends DataSegmentCommonController implements OnInit, OnDestroy {
    dataSegmentService: DataSegmentService;
    domain: DataSegmentDomain;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild('dsNavBar') dmNavBar: TipNavigationBarComponent;

    constructor(
        domain: DataSegmentDomain,
        tipSharedService: TipSharedService,
        dataSegmentService: DataSegmentService
    ) {
        super('dataSegment', tipSharedService, domain);
        this.domain = domain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.dataSegmentService = dataSegmentService;
        
        // if ($stateParams && $stateParams.accessType) {
        //     this.domain.accessType = $stateParams.accessType;
        //     if (this.domain.accessType != "E") {
        //         this.domain.viewOnly = true;
        //     }
        // }
        let params = tipSharedService.uiRouter.globals.params;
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

    deleteSegment() {
        this.domain.dispatchEvent('DELETE_SEGMENT');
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
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedDataSegment);
                        let currentIndex = this.domain.dataSegmentGridData.indexOf(this.domain.currentSelectedDataSegment); 
                        if (index > -1) {
                            this.domain.originalGridData.splice(index, 1);
                        }
                        this.domain.dataSegmentGridData.splice(currentIndex, 1);
                        if (this.domain.originalGridData.length > 0) {
                            if (currentIndex == 0) {
                                this.setRecord(this.domain.dataSegmentGridData[currentIndex]);
                            } else {
                                currentIndex--;
                                this.setRecord(this.domain.dataSegmentGridData[currentIndex]);
                            }
                        } else {
                            this.domain.currentSelectedDataSegment = null;
                            this.navToQuery();
                        }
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
                            this.removeFromGrid();
                            this.setRecord(this.domain.originalGridData[this.domain.getCurrentRecordIndex()]);
                        }
                    }
                });
            }
        });
    }

    setRecord(record: any) { 
        if (record) {
            this.domain.currentSelectedDataSegment = record;
            let segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
            let segmentType = segmentTypeList.find( x => x.id === record.elementType );
            this.domain.elementType = segmentType ? segmentType.name : record.elementType;
            this.domain.label = record.label;
            this.domain.dispatchEvent('SEGMENT_RECORD_CHANGED');
        }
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

    // prevRecord() {
    //     if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex > 0) {
    //         this.domain.currentRecordIndex--;
    //         this.setRecord(this.domain.originalGridData[this.domain.getCurrentRecordIndex()]);
    //     }
    // }

    // nextRecord() {
    //     if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridData.length - 1) {
    //         this.domain.currentRecordIndex++;
    //         this.setRecord(this.domain.originalGridData[this.domain.getCurrentRecordIndex()]);
    //     }
    // }

    // firstRecord() {
    //     if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
    //         this.domain.setCurrentRecordIndex(0);
    //         this.setRecord(this.domain.originalGridData[this.domain.getCurrentRecordIndex()]);
    //     }
    // }

    // lastRecord() {
    //     if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
    //         this.domain.setCurrentRecordIndex(this.domain.originalGridData.length - 1);
    //         this.setRecord(this.domain.originalGridData[this.domain.getCurrentRecordIndex()]);
    //     }
    // }

    // allowPrev () {
    //     return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.getCurrentRecordIndex() > 0 && !this.domain.disableNavigation) ? true : false;
    // }

    // allowNext () {
    //     return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.getCurrentRecordIndex() < ( this.domain.originalGridData.length - 1 ) && !this.domain.disableNavigation) ? true : false;
    // }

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
}
