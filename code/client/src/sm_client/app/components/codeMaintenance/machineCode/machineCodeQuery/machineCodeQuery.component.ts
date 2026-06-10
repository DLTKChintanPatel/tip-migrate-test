'use strict';

import { Component, OnDestroy, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MachineCodeCommonController } from '../machineCodeCommon.controller';
import { MachineCodeQueryService } from './machineCodeQuery.service';
import { SpcMachineListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/spcMachineListRequestDTO.model';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import { MachineCodeDomain } from '../machineCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'machine-code-query',
    templateUrl: './machineCodeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class MachineCodeQuery extends MachineCodeCommonController implements OnInit, OnDestroy{
    machineCodeQueryService: MachineCodeQueryService;
    angularDataService: AngularDataService;
    domain: MachineCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    constructor(machineCodeQueryService: MachineCodeQueryService, angularDataService: AngularDataService, machineCodeQueryDomain: MachineCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router){
        super('machineCodeQuery', angularDataService, navigationService, machineCodeQueryDomain, tipSharedService, router);

        this.machineCodeQueryService = machineCodeQueryService;
        this.angularDataService = angularDataService;
        this.domain = machineCodeQueryDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        if(!tipSharedService.stateInfoService.getPreviousState().includes('/app/codemaintenance/machinecode')) {
            this.domain.clear();
        }
    }

    ngOnInit() : void {
        super.onInit();
    }

    ngOnDestroy() : void {
        super.onDestroy();
    }

    // Signal update helper methods
    onQueryDataChange(property: string, event: any, isCheckbox: boolean = false): void {
        if (isCheckbox) {
            this.checkBoxToggled(event);
            this.updateQueryDataProperty(property, event.value);
        } else {
            this.updateQueryDataProperty(property, event);
        }
    }

    updateQueryDataProperty(property: string, value: any): void {
        this.domain.queryData.update(q => {
            q[property] = value;
            return q;
        });
    }

    clearQuery() {
        this.domain.queryData.set({
            "allowQueryLbu": false,
            "active":        true,
            "machine": '',
            "machineDesc": '',
        });
    }

    showChildBUCheckBox() {
        return this.userData.businessUnitObj.buIsMasterBu == 'T' && this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint == 'T';
    }

    queryData() {
        const queryDataValue = this.domain.queryData();
        let params : SpcMachineListRequestDTO = {
            machine:      queryDataValue.machine,
            machineDesc:  queryDataValue.machineDesc,
            RStatus:      queryDataValue.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            queryLbu:     queryDataValue.allowQueryLbu
        };
        this.machineCodeQueryService.listSpcMachines( params )
            .subscribe( data => {
                if ( data.message ) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.spcMachineList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.navigate(['/app/codemaintenance/machinecode/machinecodelist']);
                }
            } );
    }
}
