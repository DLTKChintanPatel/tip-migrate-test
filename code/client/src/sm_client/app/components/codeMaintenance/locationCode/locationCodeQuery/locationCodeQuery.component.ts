// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { LocationCodeQueryService } from './locationCodeQuery.service';
import {LocationCodeDomain} from '../locationCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
// TODO: Fix hlog import - import $log from "hlog";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { LocationCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/locationCodeListRequestDTO.model';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';

@Component({
	selector: 'location-code-query',
	templateUrl: './locationCodeQuery.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    LoginIdFindFormModule,
    FormsModule,
    DxCheckBoxModule,
    GenericCodeMaintenanceQueryComponent,
    GenericCodeMaintenanceQueryButtonRowComponent,
    LoginIdFindFormComponent
  ]
  })
export class LocationCodeQuery extends BaseComponentController implements OnInit, OnDestroy {
    locationCodeQueryService: LocationCodeQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: LocationCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    contactLoginFind: string;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;

    constructor(locationCodeQueryService: LocationCodeQueryService, angularDataService: AngularDataService, 
        locationCodeDomain: LocationCodeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("locationCodeQuery", angularDataService, navigationService, locationCodeDomain, tipSharedService);
        
        this.locationCodeQueryService = locationCodeQueryService;
        this.angularDataService = angularDataService;
        this.domain = locationCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    convertBooleanToString(appliesTo: any){
        if(appliesTo === true){
            return 'T';
        }else if(appliesTo === false){
            return 'F';
        }
        return appliesTo;
    }

    queryData(){
        
        let params: LocationCodeListRequestDTO = {
            "locateCode":               this.domain.queryData.locateCode,
            "locateCodeDesc":           this.domain.queryData.locateCodeDesc,
            "primaryLocationContact":   this.domain.queryData.primaryLocationContact,
            "secondaryLocationContact": this.domain.queryData.secondaryLocationContact,
            "alternateLocationContact": this.domain.queryData.alternateLocationContact,
            "rStatus":                  this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":             this.userData.businessUnit,
            "useLocToBinLocRel":        this.domain.queryData.useLocToBinLocRel,
            "appliesToAm":              this.convertBooleanToString(this.domain.queryData.appliesToAm),
            "appliesToCa":              this.convertBooleanToString(this.domain.queryData.appliesToCa),
            "appliesToCh":              this.convertBooleanToString(this.domain.queryData.appliesToCh),
            "appliesToDm":              this.convertBooleanToString(this.domain.queryData.appliesToDm),
            "appliesToGt":              this.convertBooleanToString(this.domain.queryData.appliesToGt),
            "appliesToTcm":             this.convertBooleanToString(this.domain.queryData.appliesToTcm),
            "appliesToIp":              this.convertBooleanToString(this.domain.queryData.appliesToIp),
            "appliesToNc":              this.convertBooleanToString(this.domain.queryData.appliesToNc),
            "appliesToRi":              this.convertBooleanToString(this.domain.queryData.appliesToRi),
            "appliesToSn":              this.convertBooleanToString(this.domain.queryData.appliesToSn),
            "appliesToTm":              this.convertBooleanToString(this.domain.queryData.appliesToTm),
            "queryLbu":                 this.domain.queryData.usingChildren
        };

        this.locationCodeQueryService.listLocationCodes(params)
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'listLocationCodes: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = {};
                    this.domain.setOriginalGridData(data.locCodeList);
                    this.domain.setCurrentGridResults(data.locCodeList);
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }

    openLoginIdForm(contact: string) {
        this.contactLoginFind = contact;
        this.loginIdFindFormComponent.showFindForm();
    }

    loginIdFindFormGridClickOK(selectedRow: LoginIdFindFormEvent) {
        if (selectedRow && selectedRow[0].loginId) {
            if (this.contactLoginFind == "primary") {
                this.domain.queryData.primaryLocationContact = selectedRow[0].loginId;
            }
            if (this.contactLoginFind == "secondary") {
                this.domain.queryData.secondaryLocationContact = selectedRow[0].loginId;
            }
            if (this.contactLoginFind == "alternate") {
                this.domain.queryData.alternateLocationContact = selectedRow[0].loginId;
            }
        }
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

}
