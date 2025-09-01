// LINT_TAG 4D6DE08051AA5FA85E0429FCB1E00E312141ADC01B49589449B60429DE7DA383
'use strict';

import { Component, OnDestroy, OnInit, Inject } from '@angular/core';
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

// TODO: Fix hlog import - import $log from "hlog";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'machine-code-query',
    templateUrl: './machineCodeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ]
})

export class MachineCodeQuery extends MachineCodeCommonController implements OnInit, OnDestroy{
    machineCodeQueryService: MachineCodeQueryService;
    angularDataService: AngularDataService;
    domain: MachineCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    constructor(machineCodeQueryService: MachineCodeQueryService, angularDataService: AngularDataService, machineCodeQueryDomain: MachineCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router){
        super('machineCodeQuery', angularDataService, navigationService, machineCodeQueryDomain, tipSharedService);

        this.machineCodeQueryService = machineCodeQueryService;
        this.angularDataService = angularDataService;
        this.domain = machineCodeQueryDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        if(!tipSharedService.stateInfoService.getPreviousState().includes('app.codemaintenance.machinecode')) {
            this.domain.clear();
        }
    }

    ngOnInit() : void {
        super.onInit();
    }

    ngOnDestroy() : void {
        super.onDestroy();
    }

    clearQuery() {
        // TODO: Fix hlog usage - $log.info( 'clearQuery' );
        this.domain.userData = {
            "allowQueryLbu": false,
            "active":        true,
            "machine": '',
            "machineDesc": '',
        };
    }

    showChildBUCheckBox() {
        return this.userData.businessUnitObj.buIsMasterBu == 'T' && this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint == 'T';
    }

    queryData() {
        // TODO: Fix hlog usage - $log.info( 'queryData' );
        let params : SpcMachineListRequestDTO = {
            machine:      this.domain.userData.machine,
            machineDesc:  this.domain.userData.machineDesc,
            RStatus:      this.domain.userData.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            queryLbu:     this.domain.userData.allowQueryLbu
        };
        this.machineCodeQueryService.listSpcMachines( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'machineCodeList: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.spcMachineList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.machinecode.machinecodelist')]));
                }
            } );
    }
}
