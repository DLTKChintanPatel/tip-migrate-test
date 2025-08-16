import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "../../../common/dataservice/angularDataService.service";
import { BaseRequestDTO } from '../../../common/dataservice/dto/baseRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class CmReportsService {

    constructor(private angularDataService: AngularDataService) {}

    getCmTypesForReport(params: BaseRequestDTO) {
        return this.angularDataService.getCmTypesForReport(params).pipe(
            map(response => response.body)
        );
    }
}