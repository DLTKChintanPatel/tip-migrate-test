import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { SampleMethodListRequestDTO } from "../../../../common/dataservice/dto/sampleMethodListRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class SampleMethodToSampleSizeQueryService {
    angularDataService: AngularDataService;
    constructor (angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getFullSampleMethodListForCodeMaintenance(params: SampleMethodListRequestDTO) {
        return this.angularDataService.getFullSampleMethodListForCodeMaintenance(params)
        .pipe(map(response => response.body));
    }
}