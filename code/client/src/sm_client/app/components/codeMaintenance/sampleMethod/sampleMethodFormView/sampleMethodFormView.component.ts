// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { SampleMethodFormViewService } from './sampleMethodFormView.service';
import { SampleMethodDomain } from '../sampleMethod.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';
import lodash from 'lodash';
import { SampleMethodUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sampleMethodUpdateRequestDTO.model';
import { GSamplePlansDTO } from 'src/sm_client/app/common/dataservice/dto/gSamplePlansDTO.model';

@Component({
    selector: 'sample-method-form-view',
    templateUrl: './sampleMethodFormView.html'
})
export class SampleMethodFormView extends BaseComponentController implements OnInit, OnDestroy {
    sampleMethodFormViewService: SampleMethodFormViewService;
    dataService: DataService;
    domain: SampleMethodDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newSampleMethodRecord: GSamplePlansDTO;
    record: GSamplePlansDTO;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    focusId: string;

    constructor(sampleMethodFormViewService: SampleMethodFormViewService, dataService: DataService,
        sampleMethodDomain: SampleMethodDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("sampleMethodFormView", dataService, uiRouter, sampleMethodDomain, tipSharedService);

        this.sampleMethodFormViewService = sampleMethodFormViewService;
        this.domain = sampleMethodDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationCheck(){
        if (!this.record.planCode || this.record.planCode == '') {
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_A_SAMPLE_METHOD_BEFORE_CONTINUING');
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK).then(() => {
                $('#planCode').focus();
            });
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let params : SampleMethodUpdateRequestDTO = {
            sampleMethod: {
                ...this.record,
                samplForRiTrace: this.record.samplForRiTrace ? 'T' : 'F',
                samplForIpTrace: this.record.samplForIpTrace ? 'T' : 'F',
                businessUnit: this.userData.businessUnit,
            },
            isNew: this.domain.newRecord,
            businessUnit: this.userData.businessUnit
        };
        this.sampleMethodFormViewService.saveOrUpdateSampleMethod(params).subscribe((data: any) => {
            if(data.message){
                let message = data.message;
                this.warningMessage = this.getVariMessage(message);
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK).then(() => {
                    $('#planCode').focus();
                });
            } else if (data.sampleMethod) {
                data.sampleMethodRecord = data.sampleMethod;
                data.sampleMethodRecord.samplForRiTrace = data.sampleMethodRecord.samplForRiTrace == 'T' ? true : false;
                data.sampleMethodRecord.samplForIpTrace = data.sampleMethodRecord.samplForIpTrace == 'T' ? true : false;
                this.codeMaintenanceFormViewComponent.updateRecordInGrid(data.sampleMethodRecord, this.filterBy.bind(this));
                this.codeMaintenanceFormViewComponent.changeRecordTo(data.sampleMethodRecord);
                this.domain.clearFlags();
            }
        });
    }

    filterBy(record, item) {
         return item.gSamplePlansPk == record.gSamplePlansPk;
    }


    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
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

    recordChanged(record: any) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }
}
