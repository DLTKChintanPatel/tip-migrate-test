import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { InterfaceProfileRequestDTO } from 'src/sm_client/app/common/dataservice/dto/interfaceProfileRequestDTO.model';
import { SaveWarehouseRecordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveWarehouseRecordRequestDTO.model';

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