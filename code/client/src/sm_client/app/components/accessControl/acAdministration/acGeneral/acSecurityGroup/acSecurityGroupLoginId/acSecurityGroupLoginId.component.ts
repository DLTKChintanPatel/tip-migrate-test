// LINT_TAG F83BE773515CD96B8B669ABC72FACDBBB5C17636F013ABE3EEB3F2D5C2752CC5
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// TODO: Fix hlog import - import $log from "hlog";
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController from '../../../../../baseComponent.controller';
import { AcSecurityGroupDomain } from '../acSecurityGroup.domain';
import { AcSecurityGroupLoginIdService } from './acSecurityGroupLoginId.service';
// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from '../../../../../../sharedTools/tipSharedService.service';
import { AcSecurityGroupComponent } from '../acSecurityGroup.component';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { map } from 'rxjs/operators';

@Component({
    selector: 'ac-security-group-login-id',
    templateUrl: './acSecurityGroupLoginId.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],    
})
export class AcSecurityGroupLoginIdComponent extends BaseComponentController implements OnInit, OnDestroy {
    domain: AcSecurityGroupDomain;
    acSecurityGroupLoginIdService: AcSecurityGroupLoginIdService;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    secGrpToLoginIdGridData: any[];
    gridDataCopyBeforeInserting: any[];
    oldRecord: any;
    gridListContainer: string;
    gridListConfig: TipGridConfig<any>;
    acSecurityGroupComponent: AcSecurityGroupComponent;
    @ViewChild('secGrpToLoginIdComponent') secGrpToLoginIdComponent:GridComponent;

    constructor(acSecurityGroupLoginIdService : AcSecurityGroupLoginIdService, angularDataService: AngularDataService, acSecurityGroupDomain: AcSecurityGroupDomain, navigationService: NavigationService, tipSharedService: TipSharedService, acSecurityGroupComponent: AcSecurityGroupComponent){
        super("acSecurityGroupLoginId", angularDataService, navigationService, acSecurityGroupDomain,  tipSharedService);
        this.angularDataService = angularDataService;
        this.domain = acSecurityGroupDomain;
        this.acSecurityGroupLoginIdService = acSecurityGroupLoginIdService;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.acSecurityGroupComponent = acSecurityGroupComponent;
        this.userData = this.angularDataService.getUser().getUserData();

        this.secGrpToLoginIdGridData = [];
        this.gridDataCopyBeforeInserting = [];
        this.oldRecord = {};

        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();

        if (this.domain.currentSelectedRecord) {
            this.loadSecGrpToLoginIdGridData();
        }

        if (!this.vari) {
            this.initLanguage();
        }

        super.activate();
        var self = this;

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            if (self.domain.currentSelectedRecord) {
                self.loadSecGrpToLoginIdGridData();
            }
        });
        
        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', () => {
            if (self.domain.currentSelectedRecord.securityGroup) {
                self.acSecurityGroupComponent.saveSecurityGroup(self.domain.currentSelectedRecord);
            } else {
                let warningMessage = self.vari[0].ENTER_SECURITY_GROUP;
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
    }

    loadSecGrpToLoginIdGridData() {
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "securityGroup": this.domain.currentSelectedRecord.securityGroup,
        };
        this.angularDataService.getSecGrpToLoginIdList(params).pipe(map(response => response.body)).subscribe(data => {
                // TODO: Fix hlog usage - $log.info('getSecGrpToLoginIdList: ', data);
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.loginIdList) {
                        this.secGrpToLoginIdGridData = data.loginIdList;
                    } else {
                        this.secGrpToLoginIdGridData = [];
                    }
                    this.secGrpToLoginIdComponent.getGridInstance().refresh();
                }
            });
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer); //Load default config from Grid Component
        gridConfig.columns = self.acSecurityGroupLoginIdService.getListGridColumns(this.vari[0], this.userData);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            e.component.beginUpdate();
            superOnContentReady(e);
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
        };

        return gridConfig;
    }
}
