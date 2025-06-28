import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TcBOMUpperQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcBOMUpperQueryRequestDTO.model";



@Injectable({
    providedIn: 'root'
})
export class TraceableBOMQueryService {

    constructor(private angularDataService: AngularDataService) {};

    getTraceableBOMList(params: TcBOMUpperQueryRequestDTO) {
        return this.angularDataService.getTraceableBOMUpperList(params).pipe(
            map(response => response.body)
        );
    }
}