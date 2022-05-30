'use strict';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import $log from 'hlog';
import ActionService from '../action/action.svc';
import { ActionCommonController } from './actionCommon.controller';
import DataService from '../../../common/dataservice/dataService';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import {UIRouter} from '@uirouter/angular';
import { ActionDomain } from './action.domain';
import lodash from "lodash";


@Component({
	selector: 'action',
    templateUrl: './action.html'
  })
export class Action extends ActionCommonController implements OnInit, OnDestroy {
    actionService: ActionService;
    dataService: DataService;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;



    constructor(actionService: ActionService, dataService: DataService,
        actionDomain: ActionDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("action", dataService, uiRouter, actionDomain, rootScope);
        this.actionService = actionService;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        
        $log.info("Action:", this);
        if (!this.vari) {
            this.initLanguage();
        }

        rootScope.$on('UPDATE_LANG', () => {
            this.vari = this.dataService.returnLanguage();
        });

        super.activate();

        this.setAccess();
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmAction953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.MDfrmAction953 && this.userData.menuAccessMap.MDfrmAction953.accessType == 'E' && this.domain.currentSelectedRecord && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit) {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }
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
        warningMessage = warningMessage.replace("%1%", this.vari[0].ACTION);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "businessUnit": this.domain.currentSelectedRecord.businessUnit,
                        "actionCode":   this.domain.currentSelectedRecord.actionCode
                    };

                    this.actionService.deleteOrReactivateActionCode(params).then(data => {
                        if (data.message) {
                            let warningMessage = this.vari[0][data.message];
                            warningMessage = warningMessage.replace("%1%", this.vari[0].ACTION);
                            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.removeFromGrid();
                        }
                    });
                }
            });
    }

    deleteSelectedRecord() {
        let params = {
            "businessUnit": this.domain.currentSelectedRecord.businessUnit,
            "actionCode":   this.domain.currentSelectedRecord.actionCode
        };

        this.actionService.deleteOrReactivateActionCode(params).then(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.originalGridDataResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(item => !lodash.isEqual(item, this.domain.currentSelectedRecord));
        if (this.domain.originalGridDataResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
            this.uiRouter.stateService.go('app.codemaintenance.action.actionquery');
        } else if (this.domain.currentRecordIndex == this.domain.originalGridDataResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
        this.domain.createMapSource();
        this.domain.dispatchEvent('ACTION_RECORD_CHANGED');
    }

    createNewAction() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.domain.dispatchEvent('ACTION_RECORD_CHANGED');
        this.uiRouter.stateService.go('app.codemaintenance.action.actionformview', {}, 
                                { "reload": 'app.codemaintenance.action.actionformview' });
    }

    cancelChanges() {
        this.clearFlags();
        this.domain.dispatchEvent('ACTION_RECORD_CHANGED');
    }

    clearFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
    }

    saveChanges() {
        this.domain.dispatchEvent('SAVE_ACTION_CHANGES');
    }

    dataModified() {
        this.domain.recordEdited = true;
    }
}
