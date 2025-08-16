import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { IpSkipLotListRequestDTO } from "../../../../common/dataservice/dto/ipSkipLotListRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class IpSkipLotQueryService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getIpSkipLotList(params: IpSkipLotListRequestDTO) {
        return this.angularDataService.getIpSkipLotList(params)
        .pipe(map(response => response.body));
    }
}