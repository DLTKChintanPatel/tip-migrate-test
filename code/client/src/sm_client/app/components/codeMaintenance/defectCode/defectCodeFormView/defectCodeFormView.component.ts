// LINT_TAG E1F051AB6A63756B85329B346DDD881362690210E8E0D9F6B4941D24199990EE
'use strict';
import { Component, Inject, OnDestroy, OnInit, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { UIRouter } from '@uirouter/angular';
import { DefectCodeFormViewService } from './defectCodeFormView.service';
import { DefectCodeDomain } from '../defectCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import lodash from 'lodash';
import { DefectCodeCommonController } from '../defectCodeCommon.controller';
import { DefectCodeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defectCodeUpdateRequestDTO.model';
import $log from 'hlog';
import { TipTrimSpaceModule } from '../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module'; 
import { DatePipe } from '@angular/common';

@Component({
    selector: 'defect-code-form-view',
    templateUrl: './defectCodeFormView.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [TipTrimSpaceModule, FormsModule, TipAttributeDirectivesModule, DatePipe]
})
export class DefectCodeFormView extends DefectCodeCommonController implements OnInit, OnDestroy {
    defectCodeFormViewService: DefectCodeFormViewService;
    angularDataService: AngularDataService;
    domain: DefectCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newDefectCodeRecord: any;
    record = signal<any>({});
    vari: any[];
    
    // Computed signals for disabled states
    isDefectCodeDisabled = computed(() => 
        this.domain.viewOnly || this.record()?.RStatus == 'I' || this.domain.newRecord != true
    );
    
    isDescriptionDisabled = computed(() => 
        this.domain.viewOnly || this.record()?.RStatus == 'I' || this.record().businessUnit != this.userData.businessUnit
    );
    
    isFieldsetDisabled = computed(() => 
        this.domain.viewOnly || this.record()?.RStatus == 'I' || this.record().businessUnit != this.userData.businessUnit
    );

    constructor(defectCodeFormViewService: DefectCodeFormViewService, angularDataService: AngularDataService,
        defectCodeDomain: DefectCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService) {

        super("defectCodeFormView", angularDataService, uiRouter, defectCodeDomain, tipSharedService);
        
        this.defectCodeFormViewService = defectCodeFormViewService;
        this.domain = defectCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;

        this.record.set({});
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record.set(lodash.cloneDeep(this.domain.currentSelectedRecord));
        }

        if (this.domain.recordEdited) {
            this.record.set(this.getNewDefectCodeRecord());
        }
    }

    ngOnInit(): void {
        super.onInit();
        this.setAccess();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });
        this.subscribeToEventQueueService(this.domain, "DELETE_DATA", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, "VALIDATE_SAVE_DATA", () => {
            if (this.record().defectCode && this.record().defectCode != "") {
                this.domain.dispatchEvent('SAVE_DATA', this.record());
            } else {
                this.messageDialogBoxService.show(
                    this.getVariMessage(this.vari[0].ENTER_DEFECT_CODE), MESSAGE_DIALOG_BOX.OK);
            }
        });
        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });
        this.subscribeToEventQueueService(this.domain, "CREATE_DATA", () => {
            this.record.set(this.getNewDefectCodeRecord());
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getNewDefectCodeRecord() {
        return {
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
                "appliesToMtbfReporting":   "F",
        };
    }

    changeRecordTo(record) {
        this.record.set(record ? lodash.cloneDeep(record) : {});
    }

    updateRecordProperty(property: string, value: any): void {
        this.record.update(r => {
            r[property] = value;
            return r;
        });
        this.domain.recordIsEdited();
    }

    onRecordChange(property: string, value: any): void {
        this.updateRecordProperty(property, value);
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
