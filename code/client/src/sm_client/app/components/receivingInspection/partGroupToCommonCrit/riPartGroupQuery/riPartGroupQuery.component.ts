// LINT_TAG D521509A705AB4A988B0F5A9D888853C4488C0F8AF807507EDFC6EE88B57FCAB
'use strict';
import $log from 'hlog';
import PartGroupToCommonRelationController from '../riPartGroupToCommonRelation.component';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../../grid/grid.controller';
import RiPartGroupQueryService from "./riPartGroupQuery.service";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {UIRouter} from "@uirouter/angular";
import DataService from "../../../../common/dataservice/dataService";
import BaseComponentController from "../../../baseComponent.controller";
import {AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild} from "@angular/core";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import PartGroupToCommonRelationDomain from "../riPartGroupToCommonRelation.domain";
import { RiPartGroupQueryRequestDTO } from '../../../../common/dataservice/dto/riPartGroupQueryRequestDTO.model';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from "../../../common/enums-angular";
import {GenericCodeMaintenanceQueryComponent} from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component";
import PartGroupToCommonRelation from "../riPartGroupToCommonRelation.component";
@Component({
    selector: 'ri-part-group-query',
    templateUrl: './riPartGroupQuery.html'
})
 export class RiPartGroupQuery extends PartGroupToCommonRelation implements OnInit, OnDestroy, AfterViewInit {

    riPartGroupQueryService: RiPartGroupQueryService;
    dataService: DataService;
    vari: any[];
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    domain: PartGroupToCommonRelationDomain;
    partGroupDesc:string;
    partGroup:string;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(riPartGroupQueryService: RiPartGroupQueryService, dataService:DataService, ripartgrouptocommonrelationdomain: PartGroupToCommonRelationDomain,
                essageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService, @Inject('$rootScope') rootScope: any) {
        super("riPartGroupQuery", dataService, uiRouter, ripartgrouptocommonrelationdomain, tipSharedService);
        this.dataService = dataService;
        this.riPartGroupQueryService = riPartGroupQueryService;
        this.domain = ripartgrouptocommonrelationdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.domain.isPartGroupRelationActive = true;

        // if ($stateParams && $stateParams.accessType) {
        //     this.domain.accessType = $stateParams.accessType;
        // }

        this.rootScope.$broadcast('STATE_LOADED', this);
        this.vari = this.dataService.languageObject;
    }

     ngOnDestroy(): void {
         throw new Error('Method not implemented.');
     }

     ngOnInit(): void {
         throw new Error('Method not implemented.');
     }

    query() {
        let params: RiPartGroupQueryRequestDTO = {
            "partGroupDesc": this.partGroupDesc,
            "partGroup":     this.partGroup ? this.partGroup.toUpperCase() : this.partGroup,
            "businessUnit":  this.userData.businessUnit,
            "queryLbu":      this.domain.usingChildren
        };
        this.riPartGroupQueryService.getPartGroupListForPartGroupToCommonRel(params).subscribe(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.clearPartGroupToCommCritDomain();
                this.domain.setPartGroupListForUI(data.partGroupList);
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }

    clearFields() {
        this.partGroupDesc = "";
        this.partGroup = "";
        this.domain.usingChildren = false;
    }

    ngAfterViewInit(): void {
    }
}

export default RiPartGroupQuery;
