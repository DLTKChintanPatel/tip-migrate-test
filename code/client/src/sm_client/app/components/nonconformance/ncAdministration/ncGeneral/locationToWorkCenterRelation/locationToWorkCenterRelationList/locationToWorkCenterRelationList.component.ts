import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from "@angular/core";
import { TipSharedService } from "../../../../../../sharedTools/tipSharedService.service";
import { LocationToWorkCenterRelationDomain } from "../locationToWorkCenterRelation.domain";
import { LocationToWorkCenterRelationService } from "../locationToWorkCenterRelation.service";
import { LocationToWorkCenterRelationCommonController } from "../locationToWorkCenterRelationCommon.component"; 
import { LocationToWorkCenterRelationListService } from "./locationToWorkCenterRelationList.service";
import { CodeMaintenanceGridInfo } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { GenericCodeMaintenanceListComponent } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component";
import { DOMAIN_EVENT_TYPES } from '../../../../../common/enums-angular';
import { GenericCodeMaintenanceUtils } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import { GLocationCodes } from "../../../../../../common/dataservice/domain/gLocationCodes.model";

@Component({
    selector: 'location-to-work-center-relation-list',
    templateUrl: './locationToWorkCenterRelationList.html',
    standalone: false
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
}