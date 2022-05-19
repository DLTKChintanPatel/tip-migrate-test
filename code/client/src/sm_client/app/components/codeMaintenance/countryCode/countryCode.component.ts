// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import DataService from '../../../common/dataservice/dataService';
import { dataServiceProvider, 
    messageDialogBoxServiceProvider,
    rootScopeProvider
} from '../../../common/ajs-upgraded-providers';

import {UIRouter} from '@uirouter/angular';
import {CountryCodeService} from './countryCode.svc';
import {CountryCodeDomain} from './countryCode.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { CountryCodeCommonController } from './countryCodeCommon.controller';
import {EventQueueService} from '../../../appEvent/event.queue.service';
import {AppEvent} from '../../../appEvent/app.event.class';
import {AppEventType} from '../../../appEvent/event.type';


@Component({
	selector: 'countrycode',
    templateUrl: './countryCode.html',
    providers:  [ 
        dataServiceProvider,
        messageDialogBoxServiceProvider,
        CountryCodeService,
        rootScopeProvider,
        // CountryCodeDomain,
        EventQueueService,
    ]
  })

export class CountryCode extends CountryCodeCommonController implements OnInit, OnDestroy{
    countryCodeService: CountryCodeService;
    dataService: DataService;
    vari: any[];
    domain: CountryCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    readOnly: boolean;
    eventQueue: EventQueueService;

    constructor(countryCodeService: CountryCodeService, dataService: DataService, 
        countryCodeDomain: CountryCodeDomain, messageDialogBoxService: MessageDialogBoxService, 
        uiRouter : UIRouter, @Inject('$rootScope') rootScope: any, eventQueue: EventQueueService) {
        super("countryCode", dataService, uiRouter, countryCodeDomain, rootScope);

        this.domain = countryCodeDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.countryCodeService = countryCodeService;
        this.vari = this.dataService.returnLanguage();
        this.eventQueue = eventQueue;
        console.log("CountryCode:", this);
        // if (!this.vari) {
        //    this.initLanguage($timeout);
        // }

        let self = this;
        // $scope.$on('UPDATE_LANG', function (event, arg) {
        //     self.vari = self.dataService.returnLanguage();
        // });

        // $scope.$on('tip:logout', (event) => {
        //     this.removeOrAddListeners(false);
        //     var doLogout = this.cleanup("tip:logout");
        //     if (doLogout === undefined) {
        //         doLogout = true;
        //     }
        //     if (doLogout) {
        //         this.logout(true);
        //     } else {
        //         this.springlogout();
        //     }
        // });

        // if (!this.$state.previousState.name.includes("app.codemaintenance.countrycode")) {
        //     this.domain.clear();
        // }

        this.readOnly = this.userData.menuAccessMap.ACfrmAcCountryCode330.accessType == 'E' ? false : true;
    

        
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.currentCountryCodeGridResults[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.currentCountryCodeGridResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.currentCountryCodeGridResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.currentCountryCodeGridResults.length - 1;
        this.setRecord(this.domain.currentCountryCodeGridResults[this.domain.currentRecordIndex]);
    }

    allowPrev() {
        return !this.domain.recordEdited && this.domain.currentCountryCodeGridResults && this.domain.currentRecordIndex > 0;
    }

    allowNext() {
        return !this.domain.recordEdited && this.domain.currentCountryCodeGridResults && this.domain.currentRecordIndex < this.domain.currentCountryCodeGridResults.length - 1;
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        // this.scope.$broadcast('COUNTRY_CODE_RECORD_CHANGED');
        this.eventQueue.dispatch(new AppEvent(AppEventType.COUNTRY_CODE_RECORD_CHANGED, null));
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].COUNTRY_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "gCountryCode": {
                            ...this.domain.currentSelectedRecord,
                            "rstatus": 'A'
                        }
                    };
                    this.countryCodeService.deleteOrReactivateCountryCodeRecord(params).then(data => {
                        if (!data.success) {
                            let warningMessage = data.message;
                            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.removeFromGrid();
                            this.setRecord(this.domain.currentCountryCodeGridResults[this.domain.currentRecordIndex]);
                        }
                    });
                }
            });
    }

    deleteSelectedRecord() {
        let params = {
            "gCountryCode": {
                ...this.domain.currentSelectedRecord,
                "rstatus": 'I'
            }
        };

        this.countryCodeService.deleteOrReactivateCountryCodeRecord(params).then(data => {
            if (!data.success) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
                this.uiRouter.stateService.go("app.codemaintenance.countrycode.countrycodelist", {}, { "reload": "app.codemaintenance.countrycode.countrycodelist" });
            }
        });
    }

    removeFromGrid() {
        this.domain.currentCountryCodeGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter((item) => item !== this.domain.currentSelectedRecord);
        if (this.domain.currentCountryCodeGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.currentCountryCodeGridResults.length) {
            this.domain.currentRecordIndex--;
        }
    }

    createNewCountryCode() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.domain.saveDataDisable = false;
        this.uiRouter.stateService.go('app.codemaintenance.countrycode.countrycodeformview');
        // this.scope.$broadcast('CREATE_COUNTRY_CODE_RECORD');
        this.eventQueue.dispatch(new AppEvent(AppEventType.CREATE_COUNTRY_CODE_RECORD, null));
    }

    cancelChanges() {
        this.clearDomainFlags();
        // this.scope.$broadcast('CANCEL_COUNTRY_CODE_CHANGES');
        this.eventQueue.dispatch(new AppEvent(AppEventType.CANCEL_COUNTRY_CODE_CHANGES, null));
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        // this.scope.$broadcast('SAVE_COUNTRY_CODE_CHANGES');
        this.eventQueue.dispatch(new AppEvent(AppEventType.SAVE_COUNTRY_CODE_CHANGES, null));
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

}
