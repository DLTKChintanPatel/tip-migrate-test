import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { Router } from '@angular/router';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ExtendedGMotdExt, MotdDomain } from "./motd.domain";
import * as lodash from 'lodash';
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";

export class MotdCommonController extends BaseComponentController {
    domain: MotdDomain;
    constructor(name: string, motdDomain: MotdDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, motdDomain, tipSharedService, router);
        this.domain = motdDomain;
    }

    getParamForExtensionToSave(record, gtDataSource) {
        if (this.objectIsEmpty(record.gMotdExt)) {
            record.gMotdExt = {};
        }
        return {
            ...record.gMotdExt,
            "appliesToApq":          record.gMotdExt.appliesToApq == true ? 'T' : 'F',
            "appliesToRsk":          record.gMotdExt.appliesToRsk == true ? 'T' : 'F',
            "appliesToFme":          record.gMotdExt.appliesToFme == true ? 'T' : 'F',
            "appliesToCm":           record.gMotdExt.appliesToCm == true ? 'T' : 'F',
            "appliesToGtStockRooms": this.getSelectedAppliesToGtStockRooms(gtDataSource),
        };
    }

    getSelectedAppliesToGtStockRooms(gtDataSource) {
        let acGtsnList = [];
        let acGtsnListString = null;

        if (lodash.get(gtDataSource, "selectedAssetTypeStockRoomRel", []).length == 0) {
            return acGtsnListString;
        }

        this.domain.gtAccessList.forEach(gtAccess => {
            let assetTypeStockRoomDesc = this.domain.getStockRoomDetailDescription(gtAccess);
            let rowIndex = gtDataSource.selectedAssetTypeStockRoomRel.findIndex(item => item == assetTypeStockRoomDesc);
            if (rowIndex > -1) {
                acGtsnList.push(gtAccess.acGtsn);
            }
        });
        acGtsnListString = acGtsnList.join(",");
        return acGtsnListString;
    }
    
    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.saveDataDisable = true;
    }

    processResponseExtensionForUI(motd) {
        if (this.objectIsEmpty(motd.gMotdExt)) {
            motd.gMotdExt = {} as ExtendedGMotdExt;
        }
        motd.gMotdExt.appliesToApq = motd.gMotdExt.appliesToApq == 'T' ? true : false;
        motd.gMotdExt.appliesToRsk = motd.gMotdExt.appliesToRsk == 'T' ? true : false;
        motd.gMotdExt.appliesToFme = motd.gMotdExt.appliesToFme == 'T' ? true : false;
        motd.gMotdExt.appliesToCm = motd.gMotdExt.appliesToCm == 'T' ? true : false;
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    navToTab(tabName: string) {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            this.router.navigate([this.navigationService.getRouteForState(tab.url)]);
        }
    }
}