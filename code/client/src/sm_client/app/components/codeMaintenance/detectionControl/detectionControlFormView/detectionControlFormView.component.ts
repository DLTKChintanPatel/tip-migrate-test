// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { DetectionControlFormViewService } from './detectionControlFormView.service';
import { DetectionControlDomain } from '../detectionControl.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../utils/dateUtils';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from '../../tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'detection-control-form-view',
    templateUrl: './detectionControlFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class DetectionControlFormView extends BaseComponentController implements OnInit, OnDestroy {
    detectionControlFormViewService: DetectionControlFormViewService;
    angularDataService: AngularDataService;
    domain: DetectionControlDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newDetectionControlRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(detectionControlFormViewService: DetectionControlFormViewService, angularDataService: AngularDataService,
        detectionControlDomain: DetectionControlDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("detectionControlFormView", angularDataService, navigationService, detectionControlDomain, tipSharedService);

        this.detectionControlFormViewService = detectionControlFormViewService;
        this.domain = detectionControlDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
        if (this.domain.recordEdited) {
            this.record.businessUnit = this.userData.businessUnit;
        }
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationCheck() {
        let result = true;
        if (this.record) {
            let rec = this.record;
            rec.detectionControl = rec.detectionControl?.toUpperCase();
            if (!rec.detectionControl) {
                this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_A_VALUE_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    $('#detectionControl').focus();
                });
                result = false;
            }
        }
        return result;
    }

    dateToFrmtDateDetailedWithoutAmPm(date) {
        return dateToFrmtDateDetailedWithoutAmPm(date);
    }

    saveData() {
        if (this.validationCheck()) {
            if (this.domain.newRecord && this.record.detectionControl) {
                this.angularDataService.addMRUEntry('detectionControlMRU', this.record.detectionControl);
            }
            if (this.domain.newRecord) {
                this.record.businessUnit = this.userData.businessUnit;
            }
            let params = {
                "isNew": this.domain.newRecord,
                "detectionControl": this.record,
                "businessUnit": this.userData.businessUnit
            };

            this.detectionControlFormViewService.saveUpdateDetectionControl(params)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('detectionControl: ', data);
                    if (data?.message) {
                        if (data.message.includes("DUPLICATE")) {
                            let warningMessage = this.getVariMessage(data.message);
                            //DUPLICATE_RECORD_IN_OTHER_BU
                            warningMessage = warningMessage.replace("%1%", this.vari[0].DETECTION_CONTROL);
                            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                setTimeout(() => {
                                    $('#detectionControl').focus();
                                }, 100);
                            });
                        } else {
                            this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    } else {
                        this.updateRecordInGrid(data?.detectionControl);
                        this.codeMaintenanceFormViewComponent.changeRecordTo(data?.detectionControl);
                        this.domain.clearFlags();
                    }
                })

        }
    }

    updateRecordInGrid(record: any) {
        this.domain.setCurrentSelectedRecord(record);
        
        let originalGridData = this.domain.getOriginalGridData();
        let index = originalGridData.findIndex(item => item.fmeDetectionControlPk == record.fmeDetectionControlPk);
        if (index != -1) {
            originalGridData[index] = record;
        } else {
            originalGridData.push(record);
        }
        this.domain.setOriginalGridData(originalGridData);

        let currentGridResults = this.domain.getCurrentGridResults();
        index = currentGridResults.findIndex(item => item.fmeDetectionControlPk == record.fmeDetectionControlPk);
        if (index != -1) {
            currentGridResults[index] = record;
        } else {
            currentGridResults.push(record);
        }
        this.domain.setCurrentGridResults(currentGridResults);
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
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
