// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnInit, OnDestroy, ViewChild } from "@angular/core";
import { TipCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-code-maintenance-query-button-row/tip-code-maintenance-query-button-row.component';import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { LocationToFactoryRelationDomain } from "../locationToFactoryRelation.domain";
import { LocationToFactoryRelationService } from "../locationToFactoryRelation.service";
import { LocationToFactoryRelationCommonController } from "../locationToFactoryRelationCommon.controller";
import { LocationToFactoryRelationQueryService } from "./locationToFactoryRelationQuery.service";
import { LocationCodeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/locationCodeListRequestDTO.model";
import { LocationFindFormComponent, LocationFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
    selector: 'location-to-factory-relation-query',
    templateUrl: './locationToFactoryRelationQuery.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    FormsModule,
    CommonModule,
        TipCodeMaintenanceQueryButtonRowComponent,        GenericCodeMaintenanceQueryButtonRowComponent,    GenericCodeMaintenanceQueryComponent,
    LocationFindFormComponent
  ],
    
})
export class LocationToFactoryRelationQueryComponent extends LocationToFactoryRelationCommonController implements OnInit, OnDestroy {
    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    @ViewChild(LocationFindFormComponent) set locationFindFormInit(e: LocationFindFormComponent) {
        this.locationFindForm.componentSetter(e);
    }
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    
    constructor(public locationToFactoryRelationQueryService: LocationToFactoryRelationQueryService, locationToFactoryRelationService: LocationToFactoryRelationService, 
        locationToFactoryRelationDomain: LocationToFactoryRelationDomain, tipSharedService: TipSharedService) {
        super('locationToFactoryRelationQuery', locationToFactoryRelationDomain, locationToFactoryRelationService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        super.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(): void {
        let params: LocationCodeListRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "locateCode":   this.domain.queryData.locateCode ? this.domain.queryData.locateCode.toUpperCase() : "",
            "rStatus":      "A",
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.locationToFactoryRelationQueryService.listLocationCodes(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info('listLocationCodes: ', data);
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.currentRecordIndex = -1;
                this.domain.currentSelectedRecord = {};
                this.domain.setOriginalGridData(data.locCodeList);
                this.domain.setCurrentGridResults(data.locCodeList);
                this.queryComponent.navToTab(this.enums.CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }

    openLocationFindForm(): void {
        this.locationFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    locationFindFormOkClicked(selectedRows: LocationFindFormEvent): void {
        if (lodash.size(selectedRows)) {
            this.domain.queryData.locateCode = selectedRows[0].locateCode;
        }
    }
}// Missing CommonModule export
