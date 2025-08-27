// LINT_TAG 4878202B051C8DDE77A1D34DB9DFC55DA1E26517C406FE6ADF0FB003458E1CA1
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { RouterModule } from '@angular/router';
import { Component, OnInit, OnDestroy, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

// MIGRATION: UI-Router removed, using Angular Router
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { ActivatedRoute } from '@angular/router';
import { FactoryCodeService } from './factoryCode.service';
import { FactoryCodeDomain } from './factoryCode.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from '../../../components/common/enums-angular';
import { FactoryCodeCommonController } from './factoryCodeCommon.controller';
import { FactoryCodeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/factoryCodeUpdateRequestDTO.model';

@Component({
    selector: 'factory-code',
    templateUrl: './factoryCode.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})

export class FactoryCode extends FactoryCodeCommonController implements OnInit, OnDestroy {
    factoryCodeService: FactoryCodeService;
    angularDataService: AngularDataService;
    domain: FactoryCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    // MIGRATION: StateParams replaced with Angular Router params
    stateParams: any;

    constructor(factoryCodeService: FactoryCodeService, angularDataService: AngularDataService,
        factoryCodeDomain: FactoryCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, private activatedRoute: ActivatedRoute){
            super('factoryCode', angularDataService, navigationService, factoryCodeDomain, tipSharedService);

            this.factoryCodeService = factoryCodeService;
            this.angularDataService = angularDataService;
            this.domain = factoryCodeDomain;
            this.messageDialogBoxService = messageDialogBoxService;
            this.navigationService = navigationService;
            this.vari = this.angularDataService.languageObject;

            this.validateUnAuthorizedAccess("MDfrmFactory953", "NOT_AUTHORIZED");
    }

    ngOnInit(): void {
        super.onInit();
        // MIGRATION: UI-Router StateParams replaced with Angular Router params
        this.stateParams = this.activatedRoute.snapshot.queryParams;
        if (this.stateParams && this.stateParams.accessType == "E") {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    triggerSave() {
        this.domain.dispatchEvent('SAVE_FACTORY_CODE_CHANGES');
    }

    cancelData() {
        if (this.domain.newRecord) {
            if (this.domain.currentSelectedRecord) {
                this.domain.saveCancel();
                this.domain.dispatchEvent('CANCEL_FACTORY_CODE_CHANGES');
            } else {
                this.domain.saveCancel();
                this.navToQueryTab();
            }
        } else {
            this.domain.saveCancel();
            this.domain.dispatchEvent('CANCEL_FACTORY_CODE_CHANGES');
        }
    }

    createNewSegment() {
        this.domain.createRecord();
        this.navToFormViewTab();
        this.domain.dispatchEvent('CREATE_FACTORY_CODE_RECORD');
    }

    triggerDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if(response == this.enums.MESSAGE_DIALOG_BOX.YES) this.deleteSegment();
            });
    }

    deleteSegment() {
        let params: FactoryCodeUpdateRequestDTO = {
            isNew:          false,
            factoryRecord:  this.domain.currentSelectedRecord,
            businessUnit:   this.userData.businessUnit,
            isReactivating: false
        };
        params.factoryRecord.RStatus = "I";

        this.factoryCodeService.saveUpdateFactoryCode( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveUpdateFactoryCode: ', data );
                if ( data?.message ) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].FACTORY_CODE);
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeFromGrid();
                }
            } );
    }

    reactivateSegment() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].FACTORY_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params: FactoryCodeUpdateRequestDTO = {
                        isNew:          false,
                        factoryRecord:  this.domain.currentSelectedRecord,
                        businessUnit:   this.userData.businessUnit,
                        isReactivating: true
                    };
                    params.factoryRecord.RStatus = "A";

                    this.factoryCodeService.saveUpdateFactoryCode( params )
                        .subscribe( data => {
                            // TODO: Fix hlog usage - $log.info( 'saveUpdateFactoryCode: ', data );
                            if ( data?.message ) {
                                params.factoryRecord.RStatus = "I";
                                //DUPLICATE_RECORD_IN_OTHER_BU
                                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].FACTORY_CODE);
                                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK)
                            } else {
                                this.removeFromGrid();
                            }
                        } );
                }
            });
    }

    removeFromGrid() {
        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
        if (index != -1) {
            this.domain.originalGridData.splice(index, 1);
        }
        if (this.domain.gridDataResults.length > 0) {
            this.domain.gridDataResults.splice(this.domain.currentRecordIndex, 1);
            if (this.domain.currentRecordIndex > 0) {
                this.domain.currentRecordIndex--;
            }
            this.domain.currentSelectedRecord = this.domain.gridDataResults[this.domain.currentRecordIndex];
            this.domain.saveCancel();
            this.domain.dispatchEvent('DELETE_FACTORY_CODE_RECORD');
        }
        if (this.domain.originalGridData.length == 0) {
            this.domain.currentSelectedRecord = null;
            this.domain.saveCancel();
            this.navToQueryTab();
        }
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    allowPrev () {
        return this.domain.gridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0;
    }

    allowNext () {
        return this.domain.gridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < this.domain.gridDataResults.length - 1;
    }
}
