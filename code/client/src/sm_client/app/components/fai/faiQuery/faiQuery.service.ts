import { FaiDTO } from './src/sm_client/app/common/dataservice/dto/faiDTO.model';
import { Injectable } from "@angular/core";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { map } from "rxjs/operators";

@Injectable({
    providedIn: 'root'
})
export class FaiQueryService {
    constructor(private angularDataService: AngularDataService){}

    queryFai (params: FaiDTO) {
        return this.angularDataService.queryFai( params ).pipe(
            map(response => response.body)
        );
    }

    getIpSetup () {
        return this.angularDataService.getIpSetup().pipe(
            map(response => response.body)
        );
    }

    getIpPwAdmin () {
        return this.angularDataService.getIPPwAdmin().pipe(
            map(response => response.body)
        );
    }

    getIpTypeList () {
        return this.angularDataService.getIPTypeList().pipe(
            map(response => response.body)
        );
    }
}