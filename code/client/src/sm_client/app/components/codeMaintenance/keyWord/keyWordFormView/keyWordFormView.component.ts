// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { KeyWordFormViewService } from './keyWordFormView.service';
import { KeyWordDomain } from '../keyWord.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import {KeywordRequestDTO} from "src/sm_client/app/common/dataservice/dto/keywordRequestDTO.model";
import {prepareCheckboxParams} from "../../../../utils/dxUtils/dxCheckboxUtils";
import { dateToFrmtDateDetailedWithoutAmPm } from 'src/sm_client/app/utils/dateUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from '../../tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'key-word-form-view',
    templateUrl: './keyWordFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class KeyWordFormView extends BaseComponentController implements OnInit, OnDestroy {
    keyWordFormViewService: KeyWordFormViewService;
    angularDataService: AngularDataService;
    domain: KeyWordDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newKeyWordRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(keyWordFormViewService: KeyWordFormViewService, angularDataService: AngularDataService,
        keyWordDomain: KeyWordDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("keyWordFormView", angularDataService, navigationService, keyWordDomain, tipSharedService);

        this.keyWordFormViewService = keyWordFormViewService;
        this.domain = keyWordDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationCheck() {
        if (!this.record.keyword) {
            let warningMessage = this.vari[0].PLEASE_ENTER_A_KEYWORD_BEFORE_CONTINUING;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let params : KeywordRequestDTO = {
            "gkeyword": {
                ...this.record,
                "appliesToDmViewer" :   this.record.appliesToDmViewer,
                "appliesToDm" :         this.record.appliesToDm,
            },
            "businessUnit": this.userData.businessUnit,
            "isNew":        this.domain.newRecord,
        }
        this.keyWordFormViewService.saveKeywodFormView(params)
            .subscribe(data => {
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].KEYWORD);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                } else if (data.gkeyword) {
                    let keywordRecord = data.gkeyword;
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(keywordRecord, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(keywordRecord);
                    this.domain.clearFlags();
                }
            });
    }

    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    filterBy(record, item) {
        return item.keyword == record.keyword;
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

    dateToFrmtDateDetailedWithoutAmPm(date) {
        return dateToFrmtDateDetailedWithoutAmPm(date);
    }

    recordChanged(record: any) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }

    iskeywordFieldDisabled() {
        return this.readOnly || this.domain?.currentSelectedRecord?.rstatus == 'I' || this.domain.newRecord != true;
    }

    isFieldDisabled() {
        return this.readOnly || this.domain?.currentSelectedRecord?.rstatus == 'I' || (!this.domain.isBuIndependent()
            && !this.domain.isNewRecord() && this.record.businessUnit != this.userData.businessUnit)
    }
}
