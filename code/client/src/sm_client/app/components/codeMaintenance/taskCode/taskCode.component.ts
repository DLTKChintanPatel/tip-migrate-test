import { RouterModule } from '@angular/router';// LINT_TAG F367C5F444C2840AC0C5419113D0AFF34711104A84C22355E1A5F4D459B1CE05
'use strict';
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// TODO: Fix hlog import - import $log from "hlog";
import { TaskCodeCommonController } from './taskCodeCommon.controller'
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import  { TaskCodeService } from './taskCode.service'
import  { TaskCodeDomain } from './taskCode.domain'
import { TaskCodeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/taskCodeUpdateRequestDTO.model';

@Component({
	selector: 'task-code',
    templateUrl: './taskCode.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],  })
 export class TaskCode extends TaskCodeCommonController implements OnInit, OnDestroy {
   
    domain: TaskCodeDomain;
    angularDataService: AngularDataService;
    vari: any[];
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    userData: any;
    taskCodeService: TaskCodeService;
   
    constructor(taskCodeService: TaskCodeService, angularDataService: AngularDataService, taskCodeDomain: TaskCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
       
		super('taskCode', angularDataService, navigationService, taskCodeDomain, tipSharedService);
        this.domain = taskCodeDomain;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.taskCodeService = taskCodeService;
        this.vari = this.angularDataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;

        super.activate();
        super.setAccess();

        this.subscribeToEventQueueService(tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

	triggerSave() {
        this.domain.dispatchEvent('SAVE_DATA');
    }

    addOrUpdateToGridList() {
        if ( this.domain.newRecord ) {
            this.domain.originalGridData.push(this.domain.currentSelectedRecord);
            this.domain.currentTaskCodeGridResults.push(this.domain.currentSelectedRecord);
            this.domain.currentRecordIndex = ( this.domain.currentTaskCodeGridResults.length - 1 );
        } else {
            let index = this.findIndexFromList(this.domain.originalGridData, this.domain.currentSelectedRecord, 'ncTaskCodePk');
            if (index >= 0) {
                this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
            }

            this.domain.currentRecordIndex = this.findIndexFromList(this.domain.currentTaskCodeGridResults, this.domain.currentSelectedRecord, 'ncTaskCodePk');
            if (this.domain.currentRecordIndex >= 0) {
                this.domain.currentTaskCodeGridResults[this.domain.currentRecordIndex] = this.domain.currentSelectedRecord;
            }
        }
    }

	findIndexFromList(sourceList?:any, currentObj?:any, matchingKey?:any, combinationKey?:any) {
        return sourceList.findIndex(item => {
            if (combinationKey) {
                return item[matchingKey] == currentObj[matchingKey] && item[combinationKey] == currentObj[combinationKey];
            }
            return item[matchingKey] == currentObj[matchingKey];
        });
    }

    cancelData() {

		if (this.domain.newRecord) {
			if (this.domain.currentSelectedRecord) {
				this.domain.saveCancel();
				this.domain.dispatchEvent('CANCEL_DATA');
			} else {
				this.domain.saveCancel();
				this.navToQueryTab();
			}
		} else {
			this.domain.saveCancel();
			this.domain.dispatchEvent('CANCEL_DATA');
		}
    }

    createNewSegment() {
        this.domain.createRecord();
        this.navToFormViewTab();
        this.domain.dispatchEvent('CREATE_DATA');
    }

    triggerDelete() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((response) => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteOrReactivateSegment("I");
            }
        })
        
    }

    deleteOrReactivateSegment(rStatus: string) {
        let params: TaskCodeUpdateRequestDTO = {
            "isNew":        false,
            "taskRecord":   this.domain.currentSelectedRecord,
            "businessUnit": this.userData.businessUnit
        };
        params.taskRecord.RStatus = rStatus;
        if (rStatus == "A") {
            params.isReactivating = true;
        }

        this.taskCodeService.saveUpdateTaskCode( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveUpdateTaskCode: ', data );
                if ( data.message ) {
					this.messageDialogBoxService.show(data.message,this.enums.MESSAGE_DIALOG_BOX.OK ).then(()=> {});
                } else {
                    this.removeFromGrid();
                    if (this.domain.currentTaskCodeGridResults.length > 0) {
                        this.setRecord(this.domain.currentTaskCodeGridResults[this.domain.currentRecordIndex]);
                        this.domain.saveCancel();
                        this.domain.dispatchEvent('DELETE_DATA');
                    } else {
                        this.domain.currentSelectedRecord = {};
                        this.domain.saveCancel();
                        this.navToListTab();
                    }
                }
            } );

    }

    removeFromGrid() {
        this.domain.currentTaskCodeGridResults.splice(this.domain.currentRecordIndex, 1);
        let deleteIndex = this.findIndexFromList(this.domain.originalGridData, this.domain.currentSelectedRecord, 'ncTaskCodePk');
        if (deleteIndex >= 0) {
            this.domain.originalGridData.splice(deleteIndex, 1);
            if (this.domain.currentTaskCodeGridResults.length == 0) {
                this.domain.currentRecordIndex = -1;
                this.domain.currentSelectedRecord = {};
            } else if (this.domain.currentRecordIndex == this.domain.currentTaskCodeGridResults.length) {
                this.domain.currentRecordIndex--;
            }
        }
    }

    openReactivateConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].TASK_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSegment("A");
                }
            });
    }

	isRecordInactive() {
		return (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.RStatus == 'I');
	}

}

