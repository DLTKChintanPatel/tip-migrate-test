// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {AngularPartGroupService} from './angularPartGroup.service';
import {AngularPartGroupDomain} from './angularPartGroup.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { AngularPartGroupCommonController } from './angularPartGroupCommon.controller';
import $log from 'hlog';
import { PartGroupUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/partGroupUpdateRequestDTO.model';
import lodash from 'lodash';

@Component({
	selector: 'angular-part-group',
    templateUrl: './angularPartGroup.html'
  })
export class AngularPartGroup extends AngularPartGroupCommonController implements OnInit, OnDestroy{
    angularPartGroupService: AngularPartGroupService;
    dataService: DataService;
    vari: any[];
    domain: AngularPartGroupDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(angularPartGroupService: AngularPartGroupService,
        angularPartGroupDomain: AngularPartGroupDomain, tipSharedService: TipSharedService) {
        super("angularPartGroup", tipSharedService.dataService, tipSharedService.uiRouter, angularPartGroupDomain, tipSharedService);

        this.domain = angularPartGroupDomain;
        this.dataService = tipSharedService.dataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.angularPartGroupService = angularPartGroupService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = tipSharedService.uiRouter;

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CREATE_RECORD, (event) => {
            this.createNewSegment();
        })

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, (event) => {
            this.cancelData();
        })

        if ( !this.vari ) {
            this.initLanguage();
        }
        this.validateUnAuthorizedAccess("MDfrmPartGroup953", "NOT_AUTHORIZED");

        // if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
        //     this.domain.viewOnly = false;
        // } else {
        //     this.domain.viewOnly = true;
        // }
        let self = this;
        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            self.vari = self.dataService.returnLanguage();
        });
        this.subscribeToEventQueueService(this.domain, 'tip:logout', () => {
            $log.info("OperationCodeController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( lodash.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    cancelData() {
        if (this.domain.newRecord) {
            if (this.domain.currentSelectedRecord) {
                this.domain.saveCancel();
                this.domain.dispatchEvent('CANCEL_DATA');
            } else {
                this.domain.saveCancel();
                this.navToTab(CODE_MAINTENANCE_TABS.QUERY);
            }
        } else {
            this.domain.saveCancel();
            this.domain.dispatchEvent('CANCEL_DATA');
        }
    }
  
    createNewSegment() {
        this.domain.createRecord();
        this.navToTab(CODE_MAINTENANCE_TABS.FORM_VIEW);
        this.domain.dispatchEvent('CREATE_DATA');
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].ANGULAR_PART_GROUP);
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord(true);
                }
            });
    }

    deleteSelectedRecord() {
        this.deleteOrReactivateSelectedRecord(false);
    }
            

    deleteOrReactivateSelectedRecord(isReactivating: boolean) {
        // Add delete/reactivate logic here
        let params: PartGroupUpdateRequestDTO = {
            "isNew":           false,
            "partGroupRecord": this.domain.currentSelectedRecord,
            "businessUnit":    this.userData.businessUnit,
            "reactivating":    isReactivating
        };
        params.partGroupRecord.RStatus = isReactivating ? "I" : "A";

        this.angularPartGroupService.saveUpdatePartGroup( params )
            .subscribe( data => {
                $log.info( 'saveUpdatePartGroup: ', data );
                if ( data.message ) {
                    if(isReactivating) {
                        params.partGroupRecord.RStatus = "I";
                    }
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    warningMessage = warningMessage.replace("%1%", this.vari[0].PART_GROUP);
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.headerButtonRowComponent.removeFromGrid();
                    this.headerButtonRowComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );

        // Use following methods to remove row from grid and navigation
        // this.headerButtonRowComponent.removeFromGrid();
        // this.headerButtonRowComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
    }

    

   
}
