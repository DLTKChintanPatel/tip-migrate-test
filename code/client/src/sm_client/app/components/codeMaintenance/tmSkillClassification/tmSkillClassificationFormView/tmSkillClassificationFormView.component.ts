// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { TmSkillClassificationFormViewService } from './tmSkillClassificationFormView.service';
import { TmSkillClassificationDomain } from '../tmSkillClassification.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
// import { MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import lodash from 'lodash';
import { dateToFrmtDateDetailedWithoutAmPm } from 'src/sm_client/app/utils/dateUtils';
import { GInspSkillClass } from 'src/sm_client/app/common/dataservice/domain/gInspSkillClass.model';

@Component({
    selector: 'tm-skill-classification-form-view',
    templateUrl: './tmSkillClassificationFormView.html'
})
export class TmSkillClassificationFormView extends BaseComponentController implements OnInit, OnDestroy {
    tmSkillClassificationFormViewService: TmSkillClassificationFormViewService;
    dataService: DataService;
    domain: TmSkillClassificationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newTmSkillClassificationRecord: any;
    record: GInspSkillClass;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(tmSkillClassificationFormViewService: TmSkillClassificationFormViewService, dataService: DataService,
        tmSkillClassificationDomain: TmSkillClassificationDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, @Inject('$rootScope') rootScope: any) {
        super("tmSkillClassificationFormView", dataService, uiRouter, tmSkillClassificationDomain, rootScope)

        this.tmSkillClassificationFormViewService = tmSkillClassificationFormViewService;
        this.domain = tmSkillClassificationDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
        
    }

    ngOnInit(): void {
        super.onInit();
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(this.record) && !this.domain.isNewRecord());
    }

    ngAfterViewInit(): void {
        if(!objectIsEmpty(this.domain.currentSelectedRecord)) {
            this.codeMaintenanceFormViewComponent.changeRecordTo(this.domain.currentSelectedRecord);
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationCheck() {
        if (!this.record.skillClass || !this.record.skillClass.trim()) {
            this.messageDialogBoxService.show(this.vari[0].ENTER_VALID_SKILL_CLASSIFICATION, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                $('#actionCode').focus();
            });
            return true;
        }
        return false;
    }

    dateToFrmtDateDetailedWithoutAmPm (date) {
        return dateToFrmtDateDetailedWithoutAmPm(date);
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
       
        let record = lodash.cloneDeep(this.record);
        record.businessUnit = this.userData.businessUnit
        let params = {
            "isNew":                     this.domain.newRecord,
            "skillClassificationRecord": record,
            "businessUnit":              this.userData.businessUnit
        };

        this.tmSkillClassificationFormViewService.saveUpdateTmSkillClassification( params )
            .subscribe( data => {
                $log.info( 'saveUpdateTmSkillClassification: ', data );
                if ( data.message ) {
                    let message = this.getVariMessage(data.message);
                    // DUPLICATE_RECORD_IN_OTHER_BU
                    message = message.replace("%1%", this.vari[0].SKILL_CLASSIFICATION);
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK)
                } else {
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(record, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(record);
                    this.domain.clearFlags();
                }
            } );
    
    }

    filterBy(record, item) {
         return item.skillClass == record.skillClass;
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

    recordChanged(record: any) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }
}
