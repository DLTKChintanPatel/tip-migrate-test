'use strict';
import { ChDefaultsService } from './chDefaults.service';
import { ChTypeDomain } from '../chType.domain';
import { ChTypeService } from '../chType.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ChTypeCommonController } from '../chTypeCommon.controller';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { ManufacturerFindFormComponent, ManufacturerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { SourceCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sourceCodeListRequestDTO.model';
import * as lodash from 'lodash';
import { CustomerTypeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customerTypeListRequestDTO.model';
import { EventLocationListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/eventLocationListRequestDTO.model';

@Component({
    selector: 'ch-defaults',
    templateUrl: './chDefaults.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        ManufacturerFindFormComponent
    ],    
})
export class ChDefaultsComponent extends ChTypeCommonController implements OnInit, OnDestroy {

    messageDialogBoxService: MessageDialogBoxService;

    manufacturerFindFormComponent = new LazyLoadedChildHelper<ManufacturerFindFormComponent>();
    @ViewChild(ManufacturerFindFormComponent) set manufacturerFindFormInit(element: ManufacturerFindFormComponent) {
        this.manufacturerFindFormComponent.componentSetter(element);
    }
    constructor(public chDefaultsService: ChDefaultsService, public domain: ChTypeDomain, public chTypeService: ChTypeService, public tipSharedService: TipSharedService, router: Router) {
        super("chDefaults", domain, tipSharedService, router);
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

    loadSouceCodes(): void {
        if (lodash.size(this.domain.sourceCodes) < 1) {
            let params: SourceCodeListRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.chDefaultsService.getSourceCodeList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.sourceCodes = data.sourceList.map(item => item.sourceCode);
                    this.domain.sourceCodes.push("");
                    this.domain.sourceCodes.sort();
                }
            });
        }
    }

    loadCustomerTypes(): void {
        if (lodash.size(this.domain.customerTypesDetails) < 1) {
            let params: CustomerTypeListRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.chDefaultsService.getChCustomerTypeList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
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

    loadEventLocations(): void {
        if (lodash.size(this.domain.eventLocations) < 1) {
            let params: EventLocationListRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.chDefaultsService.getEventLocationListForCodeMaintenance(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.eventLocations = data.eventLocationList.map(item => item.eventLocation);
                    this.domain.eventLocations.push("");
                    this.domain.eventLocations.sort();
                }
            });
        }
    }

    customerTypesModified(): void {
        this.domain.currentSelectedRecord.dfltCustomerType = this.domain.currentSelectedRecord.dfltCustomerTypeDesc == '' ? "" : this.domain.customerTypesMap[this.domain.currentSelectedRecord.dfltCustomerTypeDesc].customerType;
        this.dataModified();
    }

    openManufacturerFind(): void {
        if (!this.domain.isScreenReadOnly) {
            this.manufacturerFindFormComponent.loadComponent().then(component => {
                component.showFindForm();
            })
        }
    }

    manufacturerFindFormGridClickOK(rows: ManufacturerFindFormEvent): void {
        if ( lodash.size(rows) > 0 ) {
            this.domain.currentSelectedRecord.dfltManufactureSite = rows[0].manufacturer;
            this.dataModified();
        }
    }
}
