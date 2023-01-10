import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { SaveMotdDTO } from "src/sm_client/app/common/dataservice/dto/saveMotdDTO.model";

@Injectable({
    providedIn: 'root',
})

export class MotdService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    deleteMotd(params: SaveMotdDTO) {
        return this.angularDataService.deleteMotd(params).pipe(
            map(response => response.body)
        );
    }

    getToolTypeToStockRoom(params: BaseRequestDTO) {
        return this.angularDataService.getToolTypeToStockRoom(params).pipe(
            map(response => response.body)
        );
    }

}