import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { SaveWarehouseRecordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveWarehouseRecordRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class WarehouseService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    deleteOrReactivateWarehouseRecord(params: SaveWarehouseRecordRequestDTO) {
        return this.angularDataService.saveOrUpdateWarehouse(params).pipe(
            map(response => response.body)
        );
    }
}