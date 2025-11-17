import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { PartGroupFormViewService } from './partGroupFormView.service';
import { PartGroupDomain } from '../partGroup.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { PartGroup } from 'src/sm_client/app/common/dataservice/domain/partGroup.model';
import { PartGroupUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/partGroupUpdateRequestDTO.model';
import * as lodash from 'lodash';
import { PartGroupDTO } from 'src/sm_client/app/common/dataservice/dto/partGroupDTO.model';
import { isNullOrEmptyZeroAsNotNull } from "src/sm_client/app/utils/objectUtils";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
@Component({
    selector: 'part-group-form-view',
    templateUrl: './partGroupFormView.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        FormsModule,
        CommonModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class PartGroupFormView extends BaseComponentController implements OnInit, OnDestroy {
    partGroupFormViewService: PartGroupFormViewService;
    angularDataService: AngularDataService;
    domain: PartGroupDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newPartGroupRecord: any;
    record: PartGroupDTO;
    vari: any[];
    readOnly: boolean;
    warningMessOkClickAction: any;
    test: any;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(partGroupFormViewService: PartGroupFormViewService,
            partGroupDomain: PartGroupDomain, tipSharedService: TipSharedService, router: Router) {
        super("partGroupFormView", tipSharedService.angularDataService, tipSharedService.navigationService, partGroupDomain, tipSharedService, router);

        this.partGroupFormViewService = partGroupFormViewService;
        this.domain = partGroupDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.record = {};
        this.warningMessOkClickAction = null;
    }

    ngOnInit(): void {
        super.onInit();

        if (this.domain && this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        }

        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
        }

        if (this.domain.recordEdited) {
            this.record = {
                "businessUnit": this.userData.businessUnit
            };
        }
        
        this.subscribeToEventQueueService( this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            if(this.domain && this.domain.currentSelectedRecord) {
                this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
            }
        } );
        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', () => {
            if (this.record.partGroup && this.record.partGroup != "") {
                this.saveData(); 
            } else {
                this.warningMessage = this.vari[0].ENTER_PART_GROUP;
                this.warningMessOkClickAction = () => {
                    setTimeout(() => {
                        $('#partGroup').focus();
                    }, 500);
                };
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            }
        });
        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
            if(this.domain && this.domain.currentSelectedRecord) {
                this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
            }
        });
        this.subscribeToEventQueueService(this.domain, 'CREATE_DATA', () => {
            this.record = {
                "businessUnit": this.userData.businessUnit
            };
            this.domain.recordEdited = true;
        });
        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            if(this.domain.currentSelectedRecord && this.domain.currentSelectedRecord) {
                this.record = lodash.cloneDeep(this.domain.currentSelectedRecord);
            }
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationCheck() {
        let isValid = true;
        if (isNullOrEmptyZeroAsNotNull(this.record.partGroup)) {
            isValid = false;
            let warningMessage = this.vari[0].ENTER_PART_GROUP ? this.vari[0].ENTER_PART_GROUP : "Please enter a Part Group before continuing";
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK).then(response => {
                if (response == MESSAGE_DIALOG_BOX.OK) {
                    this.doFocus('partGroup');
                }
            });
        }

        return isValid;
    }

    saveData(): void {
        if (!this.validationCheck()) {
            return;
        }
        let params: PartGroupUpdateRequestDTO = {
            "isNew":           this.domain.newRecord,
            "partGroupRecord": this.record,
            "businessUnit":    this.userData.businessUnit,
            "reactivating":    false
        };

        this.partGroupFormViewService.saveUpdatePartGroup( params )
            .subscribe( data => {
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    warningMessage = warningMessage.replace("%1%", this.vari[0].PART_GROUP);
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK).then(response => {
                        if (response == MESSAGE_DIALOG_BOX.OK) {
                            this.doFocus('partGroup');
                        }
                    });;
                } else {
                    let partGroup = data.partGroup;
                    if (this.domain.newRecord) {
             
                        this.codeMaintenanceFormViewComponent.updateRecordInGrid(partGroup, this.filterBy.bind(this));
                        this.codeMaintenanceFormViewComponent.changeRecordTo(partGroup);
                        this.domain.clearFlags();
                    }
                    this.domain.currentSelectedRecord = partGroup || {};
                    this.domain.saveCancel();
                    this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
                }
            } );
    }

    filterBy(record: PartGroup, item: PartGroup): boolean {
        return item.partGroup == record.partGroup;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean  {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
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

    recordChanged(record: any) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }
}
