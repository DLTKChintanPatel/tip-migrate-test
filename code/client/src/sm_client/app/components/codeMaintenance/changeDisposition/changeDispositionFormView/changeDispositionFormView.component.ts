import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { ChangeDispositionFormViewService } from './changeDispositionFormView.service';
import { ChangeDispositionDomain } from '../changeDisposition.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController, { StateTransitionInfo } from '../../../baseComponent.controller';
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { CmChangeDisposition } from 'src/sm_client/app/common/dataservice/domain/cmChangeDisposition.model';
import { dateToFrmtDateDetailedWithoutAmPm } from 'src/sm_client/app/utils/dateUtils';

@Component({
    selector: 'changeDisposition-form-view',
    templateUrl: './changeDispositionFormView.html'
})
export class ChangeDispositionFormView extends BaseComponentController implements OnInit, OnDestroy {
    dataService: DataService;
    domain: ChangeDispositionDomain;
    uiRouter: UIRouter;
    record: CmChangeDisposition;
    vari: any[];
    readOnly: boolean;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(private changeDispositionFormViewService: ChangeDispositionFormViewService, dataService: DataService,
        changeDispositionDomain: ChangeDispositionDomain, private messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, @Inject('$rootScope') rootScope: any) {
        super("changeDispositionFormView", dataService, uiRouter, changeDispositionDomain, rootScope)

        this.domain = changeDispositionDomain;
        this.dataService = dataService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    dateToFrmtDateDetailedWithoutAmPm(date: any) {
        return dateToFrmtDateDetailedWithoutAmPm(date);
    }

    validationCheck() {
        if (!this.record.changeDisposition || !this.record.changeDisposition.trim()) {
            this.messageDialogBoxService.show(this.vari[0].MISSING_CHANGE_DISPOSITION_CODE, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                $('#Change_Disposition').focus();
            });
            return true;
        } else if (!this.record.changeDispositionDesc || !this.record.changeDispositionDesc.trim()) {
            this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_DESCRIPTION_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                $('#Change_Disposition_Description').focus();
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
            "isNew":                   this.domain.newRecord,
            "changeDispositionRecord": this.record,
            "businessUnit":            this.userData.businessUnit
        };

        this.changeDispositionFormViewService.saveUpdateChangeDisposition(params)
            .subscribe(data => {
                $log.info( 'saveUpdateChangeDisposition: ', data );
                if (data.message == "DUPLICATE_RECORD_IN_SAME_BU" || data.message == "DUPLICATE_RECORD_IN_OTHER_BU") {
                    let message = data.message;
                    this.warningMessage = this.getVariMessage(message);
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].CHANGE_DISPOSITION);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                        .then(() => {
                            this.doFocus("Change_Disposition");
                        });
                } else if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.changeDispositionRecord) {
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(data.changeDispositionRecord, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(data.changeDispositionRecord);
                    this.domain.clearFlags();
                }
            });
    }
    
    filterBy(record: CmChangeDisposition, item: CmChangeDisposition) {
        return item.changeDisposition == record.changeDisposition;
    }

    cleanup(eventType: string, transitionInfo?: StateTransitionInfo) {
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

    recordChanged(record: CmChangeDisposition) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }
}
