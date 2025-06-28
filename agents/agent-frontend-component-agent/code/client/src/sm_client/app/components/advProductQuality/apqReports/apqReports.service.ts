import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class ApqReportsService {

    constructor(private angularDataService: AngularDataService) {}

    getApqTypesForReport(params: BaseRequestDTO) {
        return this.angularDataService.getApqTypesForReport(params).pipe(
            map(response => response.body)
        );
    }
}