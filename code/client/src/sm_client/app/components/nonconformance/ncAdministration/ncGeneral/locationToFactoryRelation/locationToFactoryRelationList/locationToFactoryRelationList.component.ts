import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from "@angular/core";
import { TipSharedService } from "../../../../../../sharedTools/tipSharedService.service";
import { LocationToFactoryRelationDomain } from "../locationToFactoryRelation.domain";
import { LocationToFactoryRelationService } from "../locationToFactoryRelation.service";
import { LocationToFactoryRelationCommonController } from "../locationToFactoryRelationCommon.controller";
import { LocationToFactoryRelationListService } from "./locationToFactoryRelationList.service";
import { CodeMaintenanceGridInfo } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { GenericCodeMaintenanceListComponent } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component";
import { DOMAIN_EVENT_TYPES } from '../../../../../common/enums-angular';
import { GenericCodeMaintenanceUtils } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import { GLocationCodes } from "../../../../../../common/dataservice/domain/gLocationCodes.model";

@Component({
    selector: 'location-to-factory-relation-list',
    templateUrl: './locationToFactoryRelationList.html',
    standalone: false
})
export class LocationToFactoryRelationListComponent extends LocationToFactoryRelationCommonController implements OnInit, OnDestroy, AfterViewInit {
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;
    gridInfo: CodeMaintenanceGridInfo<GLocationCodes> = {};

    constructor(public locationToFactoryRelationListService: LocationToFactoryRelationListService, locationToFactoryRelationService: LocationToFactoryRelationService, 
        locationToFactoryRelationDomain: LocationToFactoryRelationDomain, tipSharedService: TipSharedService) {
        super('locationToFactoryRelationList', locationToFactoryRelationDomain, locationToFactoryRelationService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        super.activate();
        this.gridInfo.gridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.LOCATION_TO_FACTORY_LIST_GRID_GENERIC_NAME;
        this.gridInfo.gridGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.LOCATION_TO_FACTORY_LIST_GRID_GENERIC_NAME;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<GLocationCodes, DOMAIN_EVENT_TYPES>(this.gridInfo, this.angularDataService, 
            this.domain, this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent),
            this.locationToFactoryRelationListService.getLocationCodeListGridColumns(this.vari[0]),
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }
}