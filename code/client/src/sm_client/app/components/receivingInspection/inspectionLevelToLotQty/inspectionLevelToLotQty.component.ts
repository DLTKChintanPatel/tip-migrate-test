import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { InspectionLevelToLotQtyCommonController } from "./inspectionLevelToLotQtyCommon.controller";
import { InspectionLevelToLotQtyDomain } from "./inspectionLevelToLotQty.domain";
import { InspectionLevelToLotQtyService } from "./inspectionLevelToLotQty.service";
import lodash from "lodash";

@Component({
    selector: 'inspection-level-to-lot-qty',
    templateUrl: './inspectionLevelToLotQty.html',
})

export class InspectionLevelToLotQty extends InspectionLevelToLotQtyCommonController implements OnInit, OnDestroy{
    inspectionLevelToLotQtyService: InspectionLevelToLotQtyService;
    dataService: DataService;
    domain: InspectionLevelToLotQtyDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];

    constructor(inspectionLevelToLotQtyService: InspectionLevelToLotQtyService, dataService: DataService, inspectionLevelToLotQtyDomain: InspectionLevelToLotQtyDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("inspectionLevelToLotQty", dataService, uiRouter, inspectionLevelToLotQtyDomain, tipSharedService);
        
        this.inspectionLevelToLotQtyService = inspectionLevelToLotQtyService;
        this.dataService = dataService;
        this.domain = inspectionLevelToLotQtyDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        if (!this.vari) {
            this.initLanguage();
        }

        super.activate();
        let self = this;
    
        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            self.vari = self.dataService.returnLanguage();
        });

        this.subscribeToEventQueueService(this.domain, 'tip:logout', (event) => {
            $log.info("InspectionLevelToLotQty tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (lodash.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
        this.validateUnAuthorizedAccess("MDfrmInspLevelToLotQty953", "NOT_AUTHORIZED");
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('INSPECTION_LEVEL_RECORD_CHANGED');
    }

    firstRecord() { 
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.inspectionLevelGridResults[this.domain.currentRecordIndex]);
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.inspectionLevelGridResults[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.inspectionLevelGridResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.inspectionLevelGridResults.length - 1;
        this.setRecord(this.domain.inspectionLevelGridResults[this.domain.currentRecordIndex]);
    }

    allowNext() {
        return ( this.domain.inspectionLevelGridResults && this.domain.inspectionLevelGridResults.length > 1 && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.inspectionLevelGridResults.length - 1 ) ) ? true : false;
    }

    allowPrev() {
        return ( this.domain.inspectionLevelGridResults && this.domain.inspectionLevelGridResults.length > 1 && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    // cleanup(eventType, transitionInfo?) {
    //     $log.info("cleanup eventType =" + eventType);
    //     switch (eventType) {
    //         case "stateChange":
    //             super.cleanup()
    //             $log.info("goingtostate=", transitionInfo.goingToState);
    //             if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
    //                 let warningMessage = this.vari[0].SAVE_DATA_WARNING;
    //                 this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    //                 return false;
    //             }
    //             break;
    //         case "unloadHandler":
    //         case "tip:logout":
    //             super.cleanup(eventType);
    //             break;
    //     }
    //     return true;
    // }
}