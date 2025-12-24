'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SrLetterDistributionListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/srLetterDistributionListRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class LetterDistributionQueryService {
    constructor(private angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getLetterDistributionList(request: SrLetterDistributionListRequestDTO) {
        return this.angularDataService.getSrLetterDistributionList(request).pipe(map(response => response.body));
    }
}