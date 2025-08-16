import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import { BaseRequestDTO } from '../../../common/dataservice/dto/baseRequestDTO.model';
import { MemoRequestDTO } from '../../../common/dataservice/dto/memoRequestDTO.model';
import { ModuleSetupRequestDTO } from '../../../common/dataservice/dto/moduleSetupRequestDTO.model';
import { QueryRequestDTO } from '../../../common/dataservice/dto/queryRequestDTO.model';
import { RIIdentificationRequestDTO } from '../../../common/dataservice/dto/rIIdentificationRequestDTO.model';
import { TCMInventoryDeleteOrReactivateRequestDTO } from '../../../common/dataservice/dto/tCMInventoryDeleteOrReactivateRequestDTO.model';
import { TCMInventorySaveOrUpdateRequestDTO } from '../../../common/dataservice/dto/tCMInventorySaveOrUpdateRequestDTO.model';
import { TCMInventoryFindFormQueryRequestDTO } from '../../../common/dataservice/dto/tcmInventoryFindFormQueryRequestDTO.model';
import { TcmRequalificationRequestDTO } from '../../../common/dataservice/dto/tcmRequalificationRequestDTO.model';
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class InventoryMasterService {
    constructor(private angularDataService: AngularDataService) {}

    

    getModuleSetupData(params: ModuleSetupRequestDTO) {
        return this.angularDataService.getModuleSetupDataForTCM(params).pipe(
            map(res => res.body)
        );
    }

    saveOrUpdateInventory(params: TCMInventorySaveOrUpdateRequestDTO) {
        return this.angularDataService.saveOrUpdateInventory(params).pipe(
            map(res => res.body)
        );
    }

    getInvAndInInventoryStatuses(params: BaseRequestDTO) {
        return this.angularDataService.getInvAndInInventoryStatuses(params).pipe(
            map(res => res.body)
        );
    }
    
    requalifyInventory(params: TcmRequalificationRequestDTO) {
        return this.angularDataService.requalifyInventory(params).pipe(
            map(res => res.body)
        );
    }
    
    deleteOrReactivateInventory(params: TCMInventoryDeleteOrReactivateRequestDTO) {
        return this.angularDataService.deleteOrReactivateInventory(params).pipe(
            map(res => res.body)
        );
    }
    
    getRIIdent(params: RIIdentificationRequestDTO) {
        return this.angularDataService.getRIIdent(params).pipe(
            map(res => res.body)
        );
    }
    
    getTcmInventoryList(params: QueryRequestDTO) {
        return this.angularDataService.getTcmInventoryList(params).pipe(
            map(res => res.body)
        );
    }
    
    getMaxContainerVal(params: TCMInventoryFindFormQueryRequestDTO) {
        return this.angularDataService.getMaxContainerVal(params).pipe(
            map(res => res.body)
        );
    }

    getTcmImSetup(params: BaseRequestDTO) {
        return this.angularDataService.getTcmImSetup(params).pipe(
            map(res => res.body)
        );
    }

    getMemo(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(
            map(res => res.body)
        );
    }

    getCopyGeneratorGridListGridColumns(lang): TipGridColumn[] {
        return [
            {
                "alignment":    'center',
                "dataField":    'recordNumber',
                "allowEditing": false,
                "caption":      lang.NEW_RECORD_COUNT,
                "dataType":     'number',
            },
            {
                "alignment":    'center',
                "dataField":    'initialContainerQty',
                "dataType":     'number',
                "allowEditing": true,
                "caption":      lang.INITIAL_RECORD_QUANTITY
            },
            {
                "alignment":    'center',
                "dataField":    'container',
                "dataType":     'string',
                "allowEditing": true,
                "caption":      lang.CONTAINER,
                "cellTemplate":     "copyRecordGeneratorGridViewTemplate",
                "editCellTemplate": "copyRecordGeneratorGridEditTemplate"
            }
        ];
    }
}