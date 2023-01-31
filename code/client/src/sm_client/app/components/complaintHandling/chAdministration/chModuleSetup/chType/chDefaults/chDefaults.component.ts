// LINT_TAG 25D8A7BEFA108EDC532B1137C2E157A1D6242E84BDDBB2298AE688DE33CD0A1A
'use strict';
import { openManufacturerFindForm } from '../../../../../common/manufacturerFindForm/manufacturerFindForm.controller';
import { ChDefaultsService } from './chDefaults.service';
import { ChTypeDomain } from '../chType.domain';
import { ChTypeService } from '../chType.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { chTypeCommonController } from '../chTypeCommon.controller';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { ManufacturerFindFormComponent, ManufacturerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import angular from 'angular';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';

@Component({
    selector: 'ch-defaults',
    templateUrl: './chDefaults.html'
})
export class ChDefaultsComponent extends chTypeCommonController implements OnInit, OnDestroy {
    chDefaultsService: ChDefaultsService;
    domain: ChTypeDomain;
    chTypeService: ChTypeService;
    messageDialogBoxService: MessageDialogBoxService;
    
    manufacturerFindFormComponent = new LazyLoadedChildHelper<ManufacturerFindFormComponent>();
    @ViewChild(ManufacturerFindFormComponent) set manufacturerFindFormInit(element: ManufacturerFindFormComponent) {
        this.manufacturerFindFormComponent.componentSetter(element);
    }
    constructor(chDefaultsService: ChDefaultsService, chTypeDomain: ChTypeDomain, chTypeService: ChTypeService, tipSharedService: TipSharedService) {
        super("chDefaults", chTypeDomain, tipSharedService);
        this.chDefaultsService = chDefaultsService;
        this.domain = chTypeDomain;
        this.chTypeService = chTypeService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }
    ngOnInit(): void {
        super.onInit();
        
        this.subscribeToEventQueueService(this.domain, 'CH_TYPE_RECORD_CHANGED', () => {
            this.domain.setCustomerTypeDetails();
        });

        this.loadSouceCodes();
        this.loadCustomerTypes();
        this.loadEventLocations();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadSouceCodes() {
        if (!this.domain.sourceCodes) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.chDefaultsService.getSourceCodeList(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.sourceCodes = data.sourceList.map(item => item.sourceCode);
                    this.domain.sourceCodes.push("");
                    this.domain.sourceCodes.sort();
                }
            });
        }
    }

    loadCustomerTypes() {
        if (!this.domain.customerTypesDetails) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.chDefaultsService.getChCustomerTypeList(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.customerTypesMap = data.customerTypeList.reduce((acc, item) => Object.assign(acc, { [item.customerTypeDesc]: item }), {});
                    this.domain.customerTypesMapByType = data.customerTypeList.reduce((acc, item) => Object.assign(acc, { [item.customerType]: item }), {});
                    this.domain.customerTypesDetails = data.customerTypeList.map(item => item.customerTypeDesc);
                    this.domain.customerTypesDetails.push("");
                    this.domain.setCustomerTypeDetails();
                    this.domain.customerTypesDetails.sort();
                }
            });
        }
    }

    loadEventLocations() {
        if (!this.domain.eventLocations) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.chDefaultsService.getEventLocationListForCodeMaintenance(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.eventLocations = data.eventLocationList.map(item => item.eventLocation);
                    this.domain.eventLocations.push("");
                    this.domain.eventLocations.sort();
                }
            });
        }
    }

    customerTypesModified() {
        this.domain.currentSelectedRecord.dfltCustomerType = this.domain.customerTypesMap[this.domain.currentSelectedRecord.dfltCustomerTypeDesc].customerType;
        this.dataModified();
    }

    openManufacturerFind() {
        if (!this.domain.isScreenReadOnly) {
            // angular.element('#manufacturerQuery').modal('show');
            // showModal('#manufacturerQuery');
            openManufacturerFindForm(this);
            this.manufacturerFindFormComponent.loadComponent().then(component => {
                component.showFindForm();
            })
        }
    }

    manufacturerFindFormGridClickOK(rows: ManufacturerFindFormEvent) {
        // angular.element('#manufacturerQuery').modal('hide');
        // hideModal('#manufacturerQuery');
        if (rows.length > 0) {
            this.domain.currentSelectedRecord.dfltManufactureSite = rows[0].manufacturer;
            this.dataModified();
        }
    }
}
