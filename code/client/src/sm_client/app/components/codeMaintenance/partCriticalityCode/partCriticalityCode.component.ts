import { RouterModule } from '@angular/router';// LINT_TAG 2E4D0CDE02D835BCF79D3C37CB092C1D6F7D1B4E3D2506AAA65AA4D723D1F8CB
'use strict';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { PartCriticalityCodeDomain } from './partCriticalityCode.domain';
import { PartCriticalityCodeCommonController } from './partCriticalityCodeCommon.controller';
import { PartCriticalityCodeService } from './partCriticalityCode.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { PartCriticalityUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/partCriticalityUpdateRequestDTO.model';
import * as lodash from 'lodash';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'part-criticality-code',
    templateUrl: './partCriticalityCode.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})

export class PartCriticalityCode extends PartCriticalityCodeCommonController implements OnInit, OnDestroy {
    partCriticalityCodeService: PartCriticalityCodeService;
    angularDataService: AngularDataService;
    domain: PartCriticalityCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    accessType: String;
    constructor(partCriticalityCodeService: PartCriticalityCodeService, angularDataService: AngularDataService, partCriticalityCodeDomain: PartCriticalityCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super('partcriticalitycode', angularDataService, navigationService, partCriticalityCodeDomain, tipSharedService);
        
        this.partCriticalityCodeService = partCriticalityCodeService;
        this.angularDataService = angularDataService;
        this.domain = partCriticalityCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
        // if (!this.$state.previousState.includes("app.codemaintenance.partcriticalitycode")) {
        //     this.domain.clear();
        // }
        
        this.setAccess();
    }

    ngOnInit(): void {
        super.onInit();
        this.accessType = lodash.get(this.userData.menuAccessMap.MDfrmPartCriticalityCode953, "accessType" , "N");
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.originalGridDataResults.length - 1;
        this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
    }

    allowNext() {
        return ( this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && !this.domain.recordEdited && this.domain.currentRecordIndex < ( this.domain.originalGridDataResults.length - 1 ) ) ? true : false;
    }

    allowPrev() {
        return ( this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && !this.domain.recordEdited && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivatePartCriticality();
                }
            });
    }

    reactivatePartCriticality() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].PART_CRITICALITY_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivatePartCriticality();
                    this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.partcriticalitycode.partcriticalitycodelist')]), { queryParams: {}, {'reload': 'app.codemaintenance.partcriticalitycode.partcriticalitycodelist'} });
                }
            });
    }

    deleteOrReactivatePartCriticality() {
        let params : PartCriticalityUpdateRequestDTO = {
            partCriticality: this.domain.currentSelectedRecord,
            businessUnit:    this.domain.currentSelectedRecord.businessUnit,
            isReactivating:  this.domain.currentSelectedRecord.RStatus === "I" ? true : false
        };
        if (this.domain.currentSelectedRecord.RStatus === "A") {
            this.domain.currentSelectedRecord.RStatus = "I";
        } else {
            this.domain.currentSelectedRecord.RStatus = "A";
        }
        this.partCriticalityCodeService.saveOrUpdatePartCriticality(params).subscribe((data) => {
            if (data.message) {
                if (this.domain.currentSelectedRecord.RStatus === "A") {
                    this.domain.currentSelectedRecord.RStatus = "I";
                }
                //DUPLICATE_RECORD_IN_OTHER_BU
                let warningMessage = this.vari[0][data.message];
                warningMessage = warningMessage.replace("%1%", this.vari[0].PART_CRITICALITY_CODE);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
                this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.partcriticalitycode.partcriticalitycodelist')]), { queryParams: {}, {'reload': 'app.codemaintenance.partcriticalitycode.partcriticalitycodelist'} });
            }
        });
    }

    removeFromGrid() {
        this.domain.originalGridDataResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter((item) => item !== this.domain.currentSelectedRecord);
        if (this.domain.originalGridDataResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.originalGridDataResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
        this.domain.createMapSource();
        this.domain.dispatchEvent('PART_CRITICALITY_CODE_RECORD_CHANGED');
    }

    createNewPartCriticalityCode() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.domain.dispatchEvent('PART_CRITICALITY_CODE_RECORD_CHANGED');
        this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.partcriticalitycode.partcriticalitycodeformview')]));
    }

    cancelChanges() {
        this.clearFlags();
        this.domain.dispatchEvent('PART_CRITICALITY_CODE_RECORD_CHANGED');
    }

    saveChanges() {
        this.domain.dispatchEvent('SAVE_PART_CRITICALITY_CODE_CHANGES');
    }

    dataModified() {
        this.domain.recordEdited = true;
    }

    disableCreate() {
        return !(this.userData.menuAccessMap.MDfrmPartCriticalityCode953 && this.userData.menuAccessMap.MDfrmPartCriticalityCode953.accessType == 'E') ||
        (this.domain.recordEdited);
    }
}// Missing CommonModule export
