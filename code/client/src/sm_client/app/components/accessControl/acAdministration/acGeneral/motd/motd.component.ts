import { MotdService } from './motd.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { Component, OnInit, OnDestroy } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { MotdCommonController } from './motdCommon.controller';
import { MotdDomain, ExtendedGMotd } from './motd.domain';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import * as lodash from 'lodash';
import { GMotd } from 'src/sm_client/app/common/dataservice/domain/gMotd.model';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';

@Component({
    selector: 'motd',
    templateUrl: './motd.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule
    ],
    
})
export class Motd extends MotdCommonController implements OnInit, OnDestroy {
    messageDialogBoxService: MessageDialogBoxService;
    motdService: MotdService;

    constructor(motdService: MotdService, motdDomain: MotdDomain, tipSharedService: TipSharedService) {
        super('motd', motdDomain, tipSharedService);
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = motdDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.motdService = motdService;
    }
    
    ngOnInit(): void {
        super.onInit();
        this.userData = this.angularDataService.getUser().getUserData();
        // This check prevents multiple server call for loading the same data in MOTD screens.
        // Child Controllers send their own services when extending this controller.
        // Hence, only when navigating to MOTD screens from non-MOTD screens, the modtdService.getToolTypetoStockRoom definition is available.
        if (this.motdService.getToolTypeToStockRoom) {
            this.loadAssetTypeStockRoomList();
        }

        if (this.userData.menuAccessMap.ACfrmGMotd326.accessType == 'E') {
            this.domain.accessType = 'E';
        } else {
            this.domain.accessType = 'V';
        }

        this.domain.readOnly = this.domain.accessType != 'E';
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    isViewOnly() {
        if (this.domain.accessType != 'E') {
            return true;
        }
        if (this.domain.selectedRow && this.domain.selectedRow.businessUnit != this.userData.businessUnit) {
            return true;
        }
        return false;
    }

    loadAssetTypeStockRoomList() {
        let request = {
            "businessUnit": this.userData.businessUnit
        };
        this.domain.assetTypeStockRoomList = [];
        this.motdService.getToolTypeToStockRoom(request).subscribe((data)=>{
            this.domain.gtAccessList = data.gtAccess || [];
            if (this.domain.gtAccessList.length > 0) {
                this.domain.gtAccessList.forEach(gtAccess => {
                    let assetTypeStockRoomDesc = this.domain.getStockRoomDetailDescription(gtAccess);
                    this.domain.assetTypeStockRoomList.push(assetTypeStockRoomDesc);
                });
            }
        });
    }

    getDefaultValuesForExtension(motdData) {
        return {
            "businessUnit": motdData.businessUnit,
            "motdSn":       motdData.motdSn,
            "gmotdPk":      motdData.gmotdPk,
            "appliesToApq": false,
            "appliesToRsk": false,
            "appliesToFme": false,
            "appliesToCm":  false,
        };
    }

    addMotd() {
        this.domain.selectedRow = {} as ExtendedGMotd;
        this.domain.selectedRow.readEveryLogin = false;
        this.domain.selectedRow.appliesToAc = false;
        this.domain.selectedRow.appliesToCa = false;
        this.domain.selectedRow.appliesToGt = false;
        this.domain.selectedRow.appliesToIp = false;
        this.domain.selectedRow.appliesToNc = false;
        this.domain.selectedRow.appliesToRi = false;
        this.domain.selectedRow.appliesToSn = false;
        this.domain.selectedRow.appliesToSpc = false;
        this.domain.selectedRow.appliesToSr = false;
        this.domain.selectedRow.appliesToAm = false;
        this.domain.selectedRow.appliesToCh = false;
        this.domain.selectedRow.appliesToTm = false;
        this.domain.selectedRow.appliesToDm = false;
        this.domain.selectedRow.appliesToSpr = false;
        this.domain.selectedRow.appliesToSfe = false;
        this.domain.selectedRow.dmvUnrestricted = false;
        this.domain.selectedRow.appliesToDmv = false;
        this.domain.selectedRow.businessUnit = this.userData.businessUnit;
        this.domain.selectedRow.gMotdExt = this.getDefaultValuesForExtension(this.domain.selectedRow);
        this.domain.hideCheckAllBtn = false;
        this.recordIsEdited();
        this.navigationService.goToState("app.motd.motddetail", {},{"reload": "app.motd.motddetail"});
    }

    canSaveOrCancel() {
        if (this.domain.recordEdited) {
            return true;
        }
        return false;
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0]['DELETE_RECORD_CONFIRM'];
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    deleteSelectedRecord() {
        let selectedRowTemp = this.domain.selectedRow as GMotd
        let params = {
            "motd": {
                ...selectedRowTemp
            }
        };
        params.motd.expireDate = dateToFrmtDate(params.motd.expireDate);
        this.motdService.deleteMotd(params).subscribe(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
                this.domain.dispatchEvent("DELETE_DATA");
            }
        });
    }

    removeFromGrid() {
        this.domain.currentMotdGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(record => !lodash.isEqual(record, this.domain.selectedRow));
        if (this.domain.currentMotdGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.selectedRow = null;
        } else if (this.domain.currentRecordIndex == this.domain.currentMotdGridResults.length) {
            this.domain.currentRecordIndex--;
            this.domain.selectedRow = this.domain.currentMotdGridResults[this.domain.currentRecordIndex];
        } else {
            this.domain.selectedRow = this.domain.currentMotdGridResults[this.domain.currentRecordIndex];
        }
        this.navigationService.goToState(this.tipSharedService.stateInfoService.getCurrentState(), {},
                     {"reload": this.tipSharedService.stateInfoService.getCurrentState()});
    }

    saveChanges() {
        TipAttachmentBarComponent.saveAttachmentBars([this.domain.motdDetailsAttachmentBarComponent]).then(() =>{
            this.domain.dispatchEvent("SAVE_MOTD_CHANGES");
        });
    }

    cancelChanges() {
        TipAttachmentBarComponent.cancelAttachmentBars([this.domain.motdDetailsAttachmentBarComponent]).then(() => {
            this.domain.selectedRow = lodash.cloneDeep(this.domain.currentMotdGridResults[this.domain.currentRecordIndex]);
            this.clearDomainFlags();
            this.domain.dispatchEvent('CANCEL_MOTD_CHANGES');
        });
    }

    // navigation
    allowPrev() {
        if (this.domain.recordEdited) {
            return false;
        }
        let result = (this.domain.currentRecordIndex > 0 ? true : false);
        return result;
    }

    allowNext() {
        if (this.domain.recordEdited) {
            return false;
        }
        let result = false;
        if (this.domain.currentMotdGridResults) {
            result = (this.domain.currentRecordIndex < (this.domain.currentMotdGridResults.length - 1) ? true : false);
        }
        return result;
    }

    //navigation
    previous() {
        if (this.domain.currentMotdGridResults && this.domain.currentMotdGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.changeRecord();
        }
    }

    next() {
        if (this.domain.currentMotdGridResults && this.domain.currentMotdGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentMotdGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.changeRecord();
        }
    }

    first() {
        if (this.domain.currentMotdGridResults && this.domain.currentMotdGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.changeRecord();
        }
    }

    last() {
        if (this.domain.currentMotdGridResults && this.domain.currentMotdGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentMotdGridResults.length - 1;
            this.changeRecord();
        }
    }

    changeRecord() {
        this.domain.selectedRow = this.domain.currentMotdGridResults[this.domain.currentRecordIndex];
        this.domain.dispatchEvent('MOTD_RECORD_CHANGED');
    }

}
