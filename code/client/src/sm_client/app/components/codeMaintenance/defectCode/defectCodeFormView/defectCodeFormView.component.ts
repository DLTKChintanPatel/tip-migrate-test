// LINT_TAG E1F051AB6A63756B85329B346DDD881362690210E8E0D9F6B4941D24199990EE
'use strict';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { DefectCodeFormViewService } from './defectCodeFormView.service';
import { DefectCodeDomain } from '../defectCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import lodash from 'lodash';
import { DefectCodeCommonController } from '../defectCodeCommon.controller';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../utils/dateUtils';
import { DefectCodeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defectCodeUpdateRequestDTO.model';
import $log from 'hlog';

@Component({
    selector: 'defect-code-form-view',
    templateUrl: './defectCodeFormView.html'
})
export class DefectCodeFormView extends DefectCodeCommonController implements OnInit, OnDestroy {
    defectCodeFormViewService: DefectCodeFormViewService;
    dataService: DataService;
    domain: DefectCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newDefectCodeRecord: any;
    record: any;
    vari: any[];
    dateToFrmtDateDetailedWithoutAmPm: any;

    constructor(defectCodeFormViewService: DefectCodeFormViewService, dataService: DataService,
        defectCodeDomain: DefectCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, @Inject('$rootScope') rootScope: any) {

        super("defectCodeFormView", dataService, uiRouter, defectCodeDomain, rootScope)
        
        this.defectCodeFormViewService = defectCodeFormViewService;
        this.domain = defectCodeDomain;
        this.dateToFrmtDateDetailedWithoutAmPm = dateToFrmtDateDetailedWithoutAmPm;
        this.messageDialogBoxService = messageDialogBoxService;

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record = {
                "businessUnit":             this.userData.businessUnit,
                "appliesToSpr":             "F",
                "appliesToIp":              "F",
                "appliesToCh":              "F",
                "appliesToNc":              "F",
                "appliesToFracas":          "F",
                "excludeFromDpm":           "F",
                "appliesToSn":              "F",
                "forceFailChain":           "F",
                "forceNcCreation":          "F",
                "useForExcessiveRework":    "F",
                "useForExcessiveDelidding": "F",
                "forceCompDetails":         "F",
                "componentDefect":          "F",
                "assembly":                 "F",
                "operErrorDefect":          "F",
                "appliesToMtbfReporting":   "F"
            };
        }
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });
        this.subscribeToEventQueueService(this.domain, "DELETE_DATA", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            if (this.record.defectCode && this.record.defectCode != "") {
                this.saveData(this.record);
            } else {
                this.messageDialogBoxService.show(
                    this.getVariMessage(this.vari[0].ENTER_DEFECT_CODE), MESSAGE_DIALOG_BOX.OK);
            }
        });
        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });
        this.subscribeToEventQueueService(this.domain, "CREATE_DATA", () => {
            this.record = {
                "businessUnit":             this.userData.businessUnit,
                "appliesToSpr":             "F",
                "appliesToIp":              "F",
                "appliesToCh":              "F",
                "appliesToNc":              "F",
                "appliesToFracas":          "F",
                "excludeFromDpm":           "F",
                "appliesToSn":              "F",
                "forceFailChain":           "F",
                "forceNcCreation":          "F",
                "useForExcessiveRework":    "F",
                "useForExcessiveDelidding": "F",
                "forceCompDetails":         "F",
                "componentDefect":          "F",
                "assembly":                 "F",
                "operErrorDefect":          "F",
                "appliesToMtbfReporting":   "F"
            };
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    changeRecordTo(record) {
        this.record = record ? lodash.cloneDeep(record) : {};
    }

    saveData(record) {
        let params : DefectCodeUpdateRequestDTO = {
            "isNew":          this.domain.newRecord,
            "defectRecord":   record,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };

        this.defectCodeFormViewService.saveUpdateDefectCode( params )
            .subscribe(data => {
                $log.info( 'saveUpdateDefectCode: ', data );
                if ( data.message ) {
                    let warningMessage = this.getVariMessage(data.message);
                    warningMessage = warningMessage.replace("%1%", this.getVariMessage(this.vari[0].DEFECT_CODE));
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    let defectRecord = data.defectRecord;
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(defectRecord);
                        this.domain.gridDataResults.push(defectRecord);
                        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, defectRecord);
                        }
                        this.domain.gridDataResults[this.domain.currentRecordIndex] = defectRecord;
                    }
                    this.domain.currentSelectedRecord = defectRecord;
                    this.domain.saveCancel();
                    this.domain.dispatchEvent('RECORD_CHANGED');
                }
            } );
    }

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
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
