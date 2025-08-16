import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { InterfaceProfileRequestDTO } from '../../../../common/dataservice/dto/interfaceProfileRequestDTO.model';
import { SaveWarehouseRecordRequestDTO } from '../../../../common/dataservice/dto/saveWarehouseRecordRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class WarehouseFormViewService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getInterFaceProfile(params: InterfaceProfileRequestDTO) {
        return this.angularDataService.getInterFaceProfile(params).pipe(
            map(response => response.body)
        );
    }

    saveOrUpdateWarehouse(params: SaveWarehouseRecordRequestDTO) {
        return this.angularDataService.saveOrUpdateWarehouse(params).pipe(
            map(response => response.body)
        );
    }
}