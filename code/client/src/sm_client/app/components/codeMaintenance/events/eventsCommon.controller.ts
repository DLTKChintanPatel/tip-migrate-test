// LINT_TAG 708ECE9B4D630F7F2D5E560682BB0D06E69B9F12BEA10E9062D288FA68CBE9FA
'use strict';
import BaseComponentController from "../../baseComponent.controller";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {EventsDomain} from "./events.domain";
import {EventUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/eventUpdateRequestDTO.model";
import {map} from "rxjs/operators";
import {firstValueFrom} from "../../../utils/observableUtils";

export class EventsCommonController extends BaseComponentController {
    navigationService: NavigationService;
    domain: EventsDomain;
    constructor(name: string, eventsDomain: EventsDomain, tipSharedService: TipSharedService, private router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, eventsDomain, tipSharedService);
        this.domain = eventsDomain;
        this.setAccess();
    }

    navToTab(url: string, reload?: boolean): void {
        if (reload) {
            this.router.navigate([this.navigationService.getRouteForState(url)], { queryParams: {}, {reload:url} });
        } else {
            this.router.navigate([this.navigationService.getRouteForState(url)]);
        }

    }

    isFieldReadOnly(): boolean {
        return this.domain.isViewOnly() ||
            (this.domain.newRecord == false &&
                (this.objectIsNullOrEmpty(this.domain.currentSelectedRecord) ||
                    this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit ||
                    this.domain.currentSelectedRecord.RStatus == "I"
                )
            );
    }

    setAccess(): void {
        this.validateUnAuthorizedAccess(this.domain.getMenuAccessKey(), "NOT_AUTHORIZED");
        this.domain.accessType = this.userData.menuAccessMap.SNfrmSnEvents214 ? this.userData.menuAccessMap.SNfrmSnEvents214.accessType : 'V';
        if (this.domain.accessType && this.domain.accessType == 'E') {
            this.domain.setViewOnly(false);
        } else {
            this.domain.setViewOnly(true);
        }
    }

    showWarningMessage(msg: string) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    triggerSave() : void {
        if (!this.tipSharedService.stateInfoService.getCurrentState().includes('uiconfig')) {
            this.domain.dispatchEvent('SAVE_DATA');
        } else {
            this.saveData(this.domain.currentSelectedRecord).then(success => {
                if (success) {
                    this.domain.dispatchEvent('SAVE_CONFIGURATION');
                }
            });
        }
    }

    saveData(record) : Promise<boolean|void> {
        let params : EventUpdateRequestDTO = {
            "isNew":        this.domain.newRecord,
            "event":        record,
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.tipSharedService.angularDataService.saveUpdateEvent( params ).pipe(map(response => response.body)))
            .then( data => {
                if ( data.message ) {
                    if ( data.message == "DUPLICATE" ) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('DUPLICATE'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            setTimeout(() => {
                                $('#eventType').focus();
                            }, 100);
                        });
                    } else {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    return false;
                } else {
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(data.event);
                        this.domain.currentGridResults.push(data.event);
                        this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index >= 0) {
                            this.domain.originalGridData[index] = data.event;
                        }
                        if (this.domain.currentRecordIndex >= 0) {
                            this.domain.currentGridResults[this.domain.currentRecordIndex] = data.event;
                        }
                    }
                    this.domain.currentSelectedRecord = data.event;
                    this.domain.saveCancel();
                    return true;
                }
            } );
    }
}