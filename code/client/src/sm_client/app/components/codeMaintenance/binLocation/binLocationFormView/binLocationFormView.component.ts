'use strict';
import { BinLocationCommonController } from '../BinLocationCommon.controller';
import { Component, OnDestroy, OnInit, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BinLocationFormViewService } from './binLocationFormView.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { BinLocationDomain } from '../binLocation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import {  GBinLocationCodes } from 'src/sm_client/app/common/dataservice/domain/gBinLocationCodes.model.js';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../utils/dateUtils';
import * as lodash from 'lodash';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';

@Component({
	selector: 'bin-location-form-view',
	templateUrl: './binLocationFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        TipTrimSpaceModule,
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class BinLocationFormView extends BinLocationCommonController implements OnInit, OnDestroy {
    binLocationFormViewService: BinLocationFormViewService;
    domain: BinLocationDomain;
    messageDialogBoxService: MessageDialogBoxService;

    // Signal property
    record = signal<GBinLocationCodes>({} as GBinLocationCodes);

    constructor(binLocationFormViewService: BinLocationFormViewService, angularDataService: AngularDataService, binLocationDomain: BinLocationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("binLocationFormView", angularDataService, navigationService, binLocationDomain, tipSharedService, router);

        this.binLocationFormViewService = binLocationFormViewService;
        this.domain = binLocationDomain;
        this.messageDialogBoxService =  messageDialogBoxService;

        if (this.domain.currentSelectedRecord() && this.domain.recordEdited() == false) {
            this.record.set(lodash.cloneDeep(this.domain.currentSelectedRecord()));
        } else if (this.domain.newRecord() && objectIsEmpty(this.record())) {
            this.record.set(lodash.cloneDeep(this.getNewBinLocationRecord()));
            this.isViewOnly();
        }

        if (this.domain.recordEdited()) {
            this.record.update(r => {
                r.businessUnit = this.userData.businessUnit;
                return r;
            });
        }

    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.record.set(lodash.clone(this.domain.currentSelectedRecord()));
            this.isViewOnly();

        });

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            if (this.record().binLocationCode && this.record().binLocationCode != "") {
                this.saveData(this.record());
            } else {
                this.messageDialogBoxService.show(this.lang().ENTER_BIN_LOCATION,this.enums.MESSAGE_DIALOG_BOX.OK ).then(()=> {});
            }
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.record.set(lodash.clone(this.domain.currentSelectedRecord()));
            this.isViewOnly();

        });

        this.subscribeToEventQueueService(this.domain, "CREATE_DATA", () => {
              this.record.set(lodash.clone(this.getNewBinLocationRecord()));
              this.isViewOnly();
        });

        this.subscribeToEventQueueService(this.domain, "DELETE_DATA", () => {
            this.record.set(lodash.clone(this.domain.currentSelectedRecord()));
            this.isViewOnly();
      });

    }

    ngOnDestroy(): void {
        super.onDestroy();
        
    }

    isViewOnly(): void {
        if (this.userData.menuAccessMap.MDfrmBinLocation953 && this.userData.menuAccessMap.MDfrmBinLocation953.accessType == 'E' && this.record() && this.userData.businessUnit == this.record().businessUnit) {
            this.domain.viewOnly.set(false);
        } else {
            this.domain.viewOnly.set(true);
        }
    }

    // Helper function to update record properties
    updateRecordProperty(property: string, value: any): void {
        this.record.update(r => {
            r[property] = value;
            return r;
        });
        this.domain.recordIsEdited();
    }

    dateToFrmtDateDetailedWithoutAmPm(date) {
        return dateToFrmtDateDetailedWithoutAmPm(date);
    }

    getNewBinLocationRecord() {
        return {
            businessUnit: this.userData.businessUnit,
            RStatus: 'A',
            binLocationCode: "",
            binLocationCodeDesc: ""
        }
    }

    saveData(record) {
        let params = {
            "isNew":          this.domain.newRecord(),
            "binRecord":      record,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": false
        };

        this.binLocationFormViewService.saveUpdateBinLocation( params )
            .subscribe( data => {
                if ( data.message ) {
                    let warningMessage = this.lang()[data.message];
                    warningMessage = warningMessage.replace("%1%", this.lang().BIN_LOCATION);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {});
                } else {
                    this.domain.currentSelectedRecord.set(data.binRecord);
                    if ( this.domain.newRecord() == true ) {
                        this.domain.originalGridData.update(gridData => [...gridData, data.binRecord]);
                        this.domain.originalGridDataResults.push(data.binRecord);
                        this.domain.currentRecordIndex = ( this.domain.originalGridDataResults.length - 1 );
                    } else {
                        this.domain.originalGridDataResults[this.domain.currentRecordIndex] = data.binRecord;
                        this.domain.currentSelectedRecord.set(data.binRecord);
                        let index = this.domain.originalGridData().findIndex(binRecord => binRecord.binLocationCode == this.domain.currentSelectedRecord().binLocationCode);
                        this.domain.originalGridData.update(gridData => {
                            const updated = [...gridData];
                            updated[index] = data.binRecord;
                            return updated;
                        });
                    }
                    this.domain.saveCancel();
                    this.domain.dispatchEvent('RECORD_CHANGED');
                }
            } );
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited() && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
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

}

