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
import { showModal } from '../../../../utils/htmlComponentUtils';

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
    readOnly: boolean;
    dateToFrmtDateDetailedWithoutAmPm: any;

    constructor(defectCodeFormViewService: DefectCodeFormViewService, dataService: DataService,
        defectCodeDomain: DefectCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, @Inject('$rootScope') rootScope: any) {

        super("defectCodeFormView", dataService, uiRouter, defectCodeDomain, rootScope)
        
        this.defectCodeFormViewService = defectCodeFormViewService;
        this.domain = defectCodeDomain;
        this.rootScope = rootScope;
        this.dateToFrmtDateDetailedWithoutAmPm = dateToFrmtDateDetailedWithoutAmPm;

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
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        });
        this.subscribeToEventQueueService(this.domain, "DELETE_DATA", () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            if (this.record.defectCode && this.record.defectCode != "") {
                this.saveData(this.record);
            } else {
                this.rootScope.$broadcast("SET_WARNING_MESS", this.vari[0].ENTER_DEFECT_CODE);
                showModal("warningMess");
            }
        });
        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        });
        this.subscribeToEventQueueService(this.domain, "CREATE_DATA", () => {
            this.record = [];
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

        this.rootScope.$on('stateChangeStart', (event) => {
            if ( this.domain.recordEdited ) {
                event.preventDefault();
                this.rootScope.$broadcast("SET_WARNING_MESS", this.vari[0].SAVE_DATA_WARNING);
                showModal("warningMess");
            }
        })
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
