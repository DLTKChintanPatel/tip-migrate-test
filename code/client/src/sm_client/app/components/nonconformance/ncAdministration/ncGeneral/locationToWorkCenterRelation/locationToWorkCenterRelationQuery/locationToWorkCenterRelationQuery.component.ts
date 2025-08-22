// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnInit, OnDestroy, ViewChild } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { LocationToWorkCenterRelationDomain } from '../locationToWorkCenterRelation.domain';
import { LocationToWorkCenterRelationService } from '../locationToWorkCenterRelation.service';
import { LocationToWorkCenterRelationCommonController } from '../locationToWorkCenterRelationCommon.component';
import { LocationToWorkCenterRelationQueryService } from './locationToWorkCenterRelationQuery.service';
import { LocationCodeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/locationCodeListRequestDTO.model";
import { LocationFindFormComponent, LocationFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';

@Component({
    selector: 'location-to-work-center-relation-query',
    templateUrl: './locationToWorkCenterRelationQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule
    ],
    
})
export class LocationToWorkCenterRelationQueryComponent extends LocationToWorkCenterRelationCommonController implements OnInit, OnDestroy {
    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    @ViewChild(LocationFindFormComponent) set locationFindFormInit(e: LocationFindFormComponent) {
        this.locationFindForm.componentSetter(e);
    }
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    
    constructor(public locationToWorkCenterRelationQueryService: LocationToWorkCenterRelationQueryService, locationToWorkCenterRelationService: LocationToWorkCenterRelationService, 
        locationToWorkCenterRelationDomain: LocationToWorkCenterRelationDomain, tipSharedService: TipSharedService) {
        super('locationToWorkCenterRelationQuery', locationToWorkCenterRelationDomain, locationToWorkCenterRelationService, tipSharedService);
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
        this.locationToWorkCenterRelationQueryService.listLocationCodes(params).subscribe(data => {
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
