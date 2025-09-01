// LINT_TAG A7781E596F0B9AC9688862D5EF9C98B81C4F1E5187C4D3428046FA57815CC974
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { RouterModule } from '@angular/router';
import { Component, OnInit, OnDestroy, Inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { DesignAuthorityCommonController } from './designAuthorityCommon.controller';
import { DesignAuthorityService } from './designAuthority.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DesignAuthorityDomain } from './designAuthority.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { DesignAuthorityUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/designAuthorityUpdateRequestDTO.model';

@Component({
    selector: 'design-authority',
    templateUrl: './designAuthority.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})
export class DesignAuthority extends DesignAuthorityCommonController implements OnInit, OnDestroy {
    designAuthorityService: DesignAuthorityService;
    angularDataService: AngularDataService;
    domain: DesignAuthorityDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    userData: any;

    constructor(designAuthorityService: DesignAuthorityService, angularDataService: AngularDataService, designAuthorityDomain: DesignAuthorityDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super('designAuthority', angularDataService, navigationService, designAuthorityDomain, tipSharedService);

        this.designAuthorityService = designAuthorityService;
        this.angularDataService = angularDataService;
        this.domain = designAuthorityDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.returnLanguage();
        this.userData = this.angularDataService.getUser().getUserData();

        this.domain.viewOnly = this.userData.menuAccessMap.MDfrmDesignAuthority953.accessType == 'E' ? false : true;
        this.domain.businessUnit = this.userData.businessUnit;
    }

    ngOnInit(): void {
        super.onInit();
    }
 
    ngOnDestroy(): void {
        super.onDestroy();
    }

    triggerSave() {
        this.domain.dispatchEvent('SAVE_DATA');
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
        let warningMessage = this.getVariMessage(this.vari[0].DELETE_RECORD_CONFIRM);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSegment();
                }
            });        
    }

    deleteSegment() {
        let params: DesignAuthorityUpdateRequestDTO = {
            "isNew":         false,
            "designRecord":  this.domain.currentSelectedRecord,
            "businessUnit":  this.userData.businessUnit,
            "isReacivating": false,
        };
        params.designRecord.RStatus = "I";

        this.designAuthorityService.saveUpdateDesignAuthority( params ).toPromise()
            .then( data => {
                // TODO: Fix hlog usage - $log.info( 'saveUpdateDesignAuthority: ', data );
                if ( data.message ) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    let warningMessage = this.vari[0][data.message];
                    warningMessage = warningMessage.replace("%1%", this.vari[0].DESIGN_AUTHORITY);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeFromGrid();
                }
            } );
    }

    reactivateSegment() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].DESIGN_AUTHORITY);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params: DesignAuthorityUpdateRequestDTO = {
                        "isNew":         false,
                        "designRecord":  this.domain.currentSelectedRecord,
                        "businessUnit":  this.userData.businessUnit,
                        "isReacivating": true,
                    };
                    params.designRecord.RStatus = "A";

                    this.designAuthorityService.saveUpdateDesignAuthority( params ).toPromise()
                        .then( data => {
                            // TODO: Fix hlog usage - $log.info( 'saveUpdateDesignAuthority: ', data );
                            if ( data.message ) {
                                //DUPLICATE_RECORD_IN_OTHER_BU
                                params.designRecord.RStatus = "I";
                                let warningMessage = this.vari[0][data.message];
                                warningMessage = warningMessage.replace("%1%", this.vari[0].DESIGN_AUTHORITY);
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
            this.domain.dispatchEvent('DELETE_DATA');
        }
        if (this.domain.originalGridData.length == 0) {
            this.domain.currentSelectedRecord = null;
            this.domain.saveCancel();
            this.navToListTab();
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

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    allowPrev () {
        return this.domain.gridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0;
    }

    allowNext () {
        return this.domain.gridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < this.domain.gridDataResults.length - 1;
    }

    navToListTab() {
        this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.designauthority.designauthoritylist')]));
    }

    navToQueryTab() {
        this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.designauthority.designauthorityquery')]));
    }
}// Missing CommonModule export
