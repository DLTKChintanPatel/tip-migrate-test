import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "../../../../../common/dataservice/angularDataService.service";
import { GageRRAnalysisQueryRequestDTO } from '../../../../../common/dataservice/dto/gageRRAnalysisQueryRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class GageRRQueryService {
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