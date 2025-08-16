import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { TcBOMUpperQueryRequestDTO } from '../../../../common/dataservice/dto/tcBOMUpperQueryRequestDTO.model';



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