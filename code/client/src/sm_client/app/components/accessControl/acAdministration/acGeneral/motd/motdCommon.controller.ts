import { UIRouter } from "@uirouter/core";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { MotdDomain } from "./motd.domain";
import lodash from "lodash";

export class MotdCommonController extends BaseComponentController {
    domain: MotdDomain;
    constructor(name: string, dataService: DataService, uiRouter: UIRouter, motdDomain: MotdDomain, tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, uiRouter, motdDomain, tipSharedService);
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
            motd.gMotdExt = {};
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
}