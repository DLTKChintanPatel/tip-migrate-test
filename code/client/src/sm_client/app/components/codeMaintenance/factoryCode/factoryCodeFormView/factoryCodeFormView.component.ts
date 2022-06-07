// LINT_TAG C737BA7431D63B89DD93F8981E1FD1876B58535A697306CC4CA997EE14E861A0
'use strict';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import { FactoryCodeFormViewService } from './factoryCodeFormView.service';
import FactoryCodeDomain from '../factoryCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import lodash from 'lodash';
import { FactoryCodeCommonController } from '../factoryCodeCommon.controller';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../utils/dateUtils'

@Component({
    selector: 'factory-code-form-view',
    templateUrl: './factoryCodeFormView.html',
})

export class FactoryCodeFormView extends FactoryCodeCommonController implements OnInit, OnDestroy {
    factoryCodeFormViewService: FactoryCodeFormViewService;
    dataService: DataService;
    domain: FactoryCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    record: any;
    warningMessOkClickAction: any;
    constructor(factoryCodeFormViewService: FactoryCodeFormViewService, dataService: DataService,
        factoryCodeDomain: FactoryCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, @Inject('$rootScope') rootScope: any){
        super("factoryCodeFormViewService", dataService, uiRouter, factoryCodeDomain, rootScope);
    
        this.factoryCodeFormViewService = factoryCodeFormViewService;
        this.dataService = dataService;
        this.domain = factoryCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
        
        this.warningMessOkClickAction = null;
        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record = {
                "businessUnit": this.userData.businessUnit,
                "appliesToAm":  'T',
                "appliesToIp":  'T',
                "appliesToRi":  'T',
                "appliesToNc":  'T',
                "appliesToCa":  'T',
                "appliesToDm":  'T'
            };
        }
    }
    
    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'FACTORY_CODE_RECORD_CHANGED', () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        })

        this.subscribeToEventQueueService(this.domain, 'SAVE_FACTORY_CODE_CHANGES', () => {
            if (this.record.factoryCode && this.record.factoryCode != "") {
                // this.saveData(this.record); IN PARENT
            } else {
                this.warningMessage = this.vari[0].ENTER_FACTORY_CODE;
                this.warningMessOkClickAction = () => {
                    setTimeout(() => {
                        $('#factoryCode').focus();
                    }, 500);
                };
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            }
        })

        this.subscribeToEventQueueService(this.domain, 'CANCEL_FACTORY_CODE_CHANGES', () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        })

        this.subscribeToEventQueueService(this.domain, 'CREATE_FACTORY_CODE_RECORD', () => {
            this.record = [];
            this.record = {
                "businessUnit": this.userData.businessUnit,
                "appliesToAm":  'T',
                "appliesToIp":  'T',
                "appliesToRi":  'T',
                "appliesToNc":  'T',
                "appliesToCa":  'T',
                "appliesToDm":  'T'
            };
        })
        
        this.subscribeToEventQueueService(this.domain, 'DELETE_FACTORY_CODE_RECORD', () => {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        })
    }
    
    ngOnDestroy(): void {
        super.onDestroy();
    }

    /** This module is all kinds of screwed up, needed to add this to compile this module during conversion to Angular 13.
     * Will remove after completing full migration and refactoring of module.
     */
    getDate(date: string): string {
        return dateToFrmtDateDetailedWithoutAmPm(date)
    }

    warningMessOkClick() {
        let action = this.warningMessOkClickAction;
        this.warningMessOkClickAction = null;
        if (action) {
            action();
        }
    }
}
