import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class RskReportsService {

    constructor(private angularDataService: AngularDataService) {}

    getRskTypesForReport(params: BaseRequestDTO) {
        return this.angularDataService.getRskTypesForReport(params).pipe(
            map(response => response.body)
        );
    }
}