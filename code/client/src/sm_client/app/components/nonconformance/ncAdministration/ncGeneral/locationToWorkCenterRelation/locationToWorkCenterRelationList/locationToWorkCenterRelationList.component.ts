import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { LocationToWorkCenterRelationDomain } from "../locationToWorkCenterRelation.domain";
import { LocationToWorkCenterRelationService } from "../locationToWorkCenterRelation.service";
import { LocationToWorkCenterRelationCommonController } from "../locationToWorkCenterRelationCommon.component"; 
import { LocationToWorkCenterRelationListService } from "./locationToWorkCenterRelationList.service";
import { CodeMaintenanceGridInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { GenericCodeMaintenanceListComponent } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component";
import { DOMAIN_EVENT_TYPES } from "src/sm_client/app/components/common/enums-angular";
import { GenericCodeMaintenanceUtils } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import { GLocationCodes } from "src/sm_client/app/common/dataservice/domain/gLocationCodes.model";
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceListModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceList/tipCodeMaintenanceList.module';

@Component({
    selector: 'location-to-work-center-relation-list',
    templateUrl: './locationToWorkCenterRelationList.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceListComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceListModule
    ],
    
})
export class LocationToWorkCenterRelationListComponent extends LocationToWorkCenterRelationCommonController implements OnInit, OnDestroy, AfterViewInit {
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;
    gridInfo: CodeMaintenanceGridInfo<GLocationCodes> = {};

    constructor(public locationToWorkCenterRelationListService: LocationToWorkCenterRelationListService, locationToWorkCenterRelationService: LocationToWorkCenterRelationService, 
        locationToWorkCenterRelationDomain: LocationToWorkCenterRelationDomain, tipSharedService: TipSharedService) {
        super('locationToWorkCenterRelationList', locationToWorkCenterRelationDomain, locationToWorkCenterRelationService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        super.activate();
        this.gridInfo.gridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.LOCATION_TO_WORK_CENTER_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.LOCATION_TO_WORK_CENTER_LIST_GRID_GENERIC_NAME;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GLocationCodes, DOMAIN_EVENT_TYPES>(this.gridInfo, this.angularDataService, 
            this.domain, this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent),
            this.locationToWorkCenterRelationListService.getLocationCodeListGridColumns(this.vari[0]),
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }
}// Missing CommonModule export
