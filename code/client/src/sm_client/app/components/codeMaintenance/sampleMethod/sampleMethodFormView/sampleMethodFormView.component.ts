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
    newSampleMethodRecord: any;
    record: any;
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



        // let newSampleMethodRecord = {
        //     businessUnit: this.userData.businessUnit,
        //     samplForRiTrace: false,
        //     samplForIpTrace: false,
        //     tipDefault: 'F',
        // };

        // if (this.domain.newRecord) {
        //     this.domain.recordEdited = true;
        //     this.domain.saveDataDisable = false;
        //     this.changeRecordTo(newSampleMethodRecord)
        // } else {
        //     this.changeRecordTo(this.domain.currentSelectedRecord);
        // }
        // let self = this;

        // $scope.$on('SAMPLE_METHOD_RECORD_CHANGED', function (event, arg) {
        //     self.changeRecordTo(self.domain.currentSelectedRecord);
        // });

        // $scope.$on('CANCEL_SAMPLE_METHOD_CHANGES', function() {
        //     self.changeRecordTo(self.domain.currentSelectedRecord);
        // });

        // $scope.$on('CREATE_SAMPLE_METHOD_RECORD', function (event, arg) {
        //     self.domain.recordEdited = true;
        //     self.domain.saveDataDisable = false;
        //     self.changeRecordTo(newSampleMethodRecord);
        // } );

        // $scope.$on('DELETE_SAMPLE_METHOD_RECORD', function (event, arg) {
        //     self.changeRecordTo(self.domain.currentSelectedRecord);
        // } );
        
        // $scope.$on('SAVE_SAMPLE_METHOD_CHANGES', (event) => {
        //     this.saveData();
        // });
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
        let params = {
            sampleMethod: {
                ...this.record,
                samplForRiTrace: this.record.samplForRiTrace ? 'T' : 'F',
                samplForIpTrace: this.record.samplForIpTrace ? 'T' : 'F',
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
                // if (!params.isNew) {
                //     let sampleMethodRecord = lodash.cloneDeep(data.sampleMethodRecord);
                //     let index = this.domain.originalGridData.findIndex(row => lodash.isEqual(row, this.domain.currentSelectedRecord));
                //     if (index != -1) {
                //         this.domain.originalGridData[index] = sampleMethodRecord;
                //     }
                //     if (lodash.isEqual(this.domain.currentGridResults[this.domain.currentRecordIndex], this.domain.currentSelectedRecord)) {
                //         this.domain.currentGridResults[this.domain.currentRecordIndex] = sampleMethodRecord;
                //     }
                //     this.domain.currentSelectedRecord = sampleMethodRecord;
                //     this.record = data.sampleMethodRecord;
                // } else {
                //     this.record = data.sampleMethodRecord;
                //     this.domain.originalGridData.push(this.record);
                //     this.domain.currentGridResults.push(this.record);
                //     this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
                //     this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentRecordIndex];
                // }
                // this.timeout(() => {
                //     this.clearDomainFlags();
                // }, 0);
            }
        });
    }

    filterBy(record, item) {
         return item.planCode == record.planCode;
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
