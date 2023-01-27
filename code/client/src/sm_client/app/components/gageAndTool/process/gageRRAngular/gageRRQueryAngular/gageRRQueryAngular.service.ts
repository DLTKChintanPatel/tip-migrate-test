import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GageRRAnalysisQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gageRRAnalysisQueryRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class GageRRQueryAngularService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getGageRrQueryResult(params: GageRRAnalysisQueryRequestDTO){
        return this.angularDataService.getGageRrQueryResult(params).pipe(
            map(response => response.body)
          );
    }
}