// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import { LocationCodeQueryService } from './locationCodeQuery.service';
import {LocationCodeDomain} from '../locationCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import $log from 'hlog';
import { LoginIdFindFormComponent } from '../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { LocationCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/locationCodeListRequestDTO.model';


@Component({
	selector: 'location-code-query',
	templateUrl: './locationCodeQuery.html'
  })
export class LocationCodeQuery extends BaseComponentController implements OnInit, OnDestroy {
    locationCodeQueryService: LocationCodeQueryService;
    dataService: DataService;
    vari: any[];
    domain: LocationCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    contactLoginFind: string;
    

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;

    constructor(locationCodeQueryService: LocationCodeQueryService, dataService: DataService, 
        locationCodeDomain: LocationCodeDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("locationCodeQuery", dataService, uiRouter, locationCodeDomain, tipSharedService);
        
        this.locationCodeQueryService = locationCodeQueryService;
        this.dataService = dataService;
        this.domain = locationCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    convertToTF(flag) {
        return flag === true ? 'T' : (flag === false ? 'F' : null);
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
            "useLocToBinLocRel":        this.convertToTF(this.domain.queryData.useLocToBinLocRel),
            "appliesToAm":              this.convertToTF(this.domain.queryData.appliesToAm),
            "appliesToCa":              this.convertToTF(this.domain.queryData.appliesToCa),
            "appliesToCh":              this.convertToTF(this.domain.queryData.appliesToCh),
            "appliesToDm":              this.convertToTF(this.domain.queryData.appliesToDm),
            "appliesToGt":              this.convertToTF(this.domain.queryData.appliesToGt),
            "appliesToTcm":             this.convertToTF(this.domain.queryData.appliesToTcm),
            "appliesToIp":              this.convertToTF(this.domain.queryData.appliesToIp),
            "appliesToNc":              this.convertToTF(this.domain.queryData.appliesToNc),
            "appliesToRi":              this.convertToTF(this.domain.queryData.appliesToRi),
            "appliesToSn":              this.convertToTF(this.domain.queryData.appliesToSn),
            "appliesToTm":              this.convertToTF(this.domain.queryData.appliesToTm),
            "queryLbu":                 this.domain.queryData.usingChildren
        };

        this.locationCodeQueryService.listLocationCodes(params)
            .subscribe( data => {
                $log.info( 'listLocationCodes: ', data );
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

    loginIdFindFormGridClickOK(selectedRow) {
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

}
