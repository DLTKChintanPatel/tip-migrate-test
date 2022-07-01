// LINT_TAG F367C5F444C2840AC0C5419113D0AFF34711104A84C22355E1A5F4D459B1CE05
'use strict';
'use strict';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import $log from 'hlog';
import { TaskCodeCommonController } from './taskCodeCommon.controller'
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import {UIRouter} from '@uirouter/angular';
import  { TaskCodeService } from './taskCode.service'
import  { TaskCodeDomain } from './taskCode.domain'
import lodash from "lodash"
import { saveAttachmentBars } from '../../attachmentBar/attachmentBar';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';

@Component({
	selector: 'task-code',
    templateUrl: './taskCode.html'
  })
 export class TaskCode extends TaskCodeCommonController implements OnInit, OnDestroy {
   
    domain: TaskCodeDomain;
    dataService: DataService;
    vari: any[];
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    userData: any;
    taskCodeService: TaskCodeService;
   
    constructor(taskCodeService: TaskCodeService, dataService: DataService, taskCodeDomain: TaskCodeDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
       
		super('taskCode', dataService, uiRouter, taskCodeDomain, tipSharedService);
        this.domain = taskCodeDomain;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.taskCodeService = taskCodeService;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;

        super.activate();
        super.setAccess();

       
        tipSharedService.rootScope.$on('UPDATE_LANG', () => {
            this.vari = this.dataService.returnLanguage();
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
        // cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
           
        // });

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
        this.navToFormViewTab({ 'createData': true });
        this.domain.dispatchEvent('CREATE_DATA');
    }

    triggerDelete() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(() => {
            this.deleteOrReactivateSegment("I");
        })
        
    }

    deleteSegment() {
        let params = {
            "isNew":        false,
            "taskRecord":   this.domain.currentSelectedRecord,
            "businessUnit": this.userData.businessUnit
        };
        params.taskRecord.RStatus = "I";

        this.taskCodeService.saveUpdateTaskCode( params )
            .subscribe( data => {
                $log.info( 'saveUpdateTaskCode: ', data );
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
                        this.navToQueryTab();
                    }
                }
            } );
    }

    deleteOrReactivateSegment(rStatus: string) {
        let params = {
            "isNew":        false,
            "taskRecord":   this.domain.currentSelectedRecord,
            "businessUnit": this.userData.businessUnit
        };
        params.taskRecord.RStatus = rStatus;

        this.taskCodeService.saveUpdateTaskCode( params )
            .subscribe( data => {
                $log.info( 'saveUpdateTaskCode: ', data );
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
                        this.navToQueryTab();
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

    // reactivateSegment() {
    //     let params = {
    //         "isNew":          false,
    //         "taskRecord":     lodash.cloneDeep(this.domain.currentSelectedRecord),
    //         "businessUnit":   this.userData.businessUnit,
    //         "isReactivating": true
    //     };
    //     params.taskRecord.RStatus = "A";

    //     this.taskCodeService.saveUpdateTaskCode( params )
    //         .subscribe( data => {
    //             $log.info( 'saveUpdateTaskCode: ', data );
    //             if ( data.message ) {
    //                 let message = data.message;
    //                 this.warningMessage = this.getVariMessage(message);
    //                 //DUPLICATE_RECORD_IN_OTHER_BU
    //                 this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].TASK_CODE);
	// 				this.messageDialogBoxService.show(this.warningMessage,this.enums.MESSAGE_DIALOG_BOX.OK ).then(()=> {});
    //             } else {
    //                 this.removeFromGrid();
    //                 if (this.domain.currentTaskCodeGridResults.length > 0) {
    //                     this.setRecord(this.domain.currentTaskCodeGridResults[this.domain.currentRecordIndex]);
    //                     this.domain.saveCancel();
    //                     this.domain.dispatchEvent('DELETE_DATA');
    //                 } else {
    //                     this.domain.currentSelectedRecord = null;
    //                     this.domain.saveCancel();
    //                     this.navToQueryTab();
    //                 }
    //             }
    //         } );
    // }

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

