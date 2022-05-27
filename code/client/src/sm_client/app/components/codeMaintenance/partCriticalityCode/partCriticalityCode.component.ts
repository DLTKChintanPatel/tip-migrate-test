// LINT_TAG 2E4D0CDE02D835BCF79D3C37CB092C1D6F7D1B4E3D2506AAA65AA4D723D1F8CB
'use strict';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { UIRouter } from '@uirouter/angular';
import DataService from '../../../common/dataservice/dataService';
import { PartCriticalityCodeDomain } from './partCriticalityCode.domain';
import { PartCriticalityCodeCommonController } from './partCriticalityCodeCommon.controller';
import { PartCriticalityCodeService } from './partCriticalityCode.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { PartCriticalityUpdateRequestDTO } from '../../../common/dataservice/dto/partCriticalityUpdateRequestDTO.model';
import { PartCriticalityUpdateResponseDTO } from '../../../common/dataservice/dto/partCriticalityUpdateResponseDTO.model';

@Component({
    selector: 'part-criticality-code',
    templateUrl: './partCriticalityCode.html',
})

export class PartCriticalityCode extends PartCriticalityCodeCommonController implements OnInit, OnDestroy {
    partCriticalityCodeService: PartCriticalityCodeService;
    dataService: DataService;
    domain: PartCriticalityCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];
    constructor(partCriticalityCodeService: PartCriticalityCodeService, dataService: DataService,
        partCriticalityCodeDomain: PartCriticalityCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, @Inject('$rootScope') rootScope: any) {
        super('partcriticalitycode', dataService, uiRouter, partCriticalityCodeDomain, rootScope);
        
        this.partCriticalityCodeService = partCriticalityCodeService;
        this.dataService = dataService;
        this.domain = partCriticalityCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
        // if (!this.$state.previousState.name.includes("app.codemaintenance.partcriticalitycode")) {
        //     this.domain.clear();
        // }
        // console.log("PartCriticalityCode:", this);
        // if (!this.vari) {
        //     this.initLanguage($timeout);
        // }

        // let self = this;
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

        this.setAccess();
    }

    ngOnInit(): void {
        super.onInit();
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

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.setAccess();
        this.domain.dispatchEvent('PART_CRITICALITY_CODE_RECORD_CHANGED');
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
                    this.uiRouter.stateService.go('app.codemaintenance.partcriticalitycode.partcriticalitycodelist', {}, {'reload': 'app.codemaintenance.partcriticalitycode.partcriticalitycodelist'});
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
        this.partCriticalityCodeService.saveOrUpdatePartCriticality(params).subscribe((data: PartCriticalityUpdateResponseDTO) => {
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
                this.uiRouter.stateService.go('app.codemaintenance.partcriticalitycode.partcriticalitycodelist', {}, {'reload': 'app.codemaintenance.partcriticalitycode.partcriticalitycodelist'});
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
        this.uiRouter.stateService.go('app.codemaintenance.partcriticalitycode.partcriticalitycodeformview');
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
}