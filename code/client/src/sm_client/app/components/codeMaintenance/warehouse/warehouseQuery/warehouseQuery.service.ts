import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GetWarehouseListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getWarehouseListRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class WarehouseQueryService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getWarehouseList(params: GetWarehouseListRequestDTO) {
        return this.angularDataService.getWarehouseQueryResult(params).pipe(
            map(response => response.body)
        );
    }   
}