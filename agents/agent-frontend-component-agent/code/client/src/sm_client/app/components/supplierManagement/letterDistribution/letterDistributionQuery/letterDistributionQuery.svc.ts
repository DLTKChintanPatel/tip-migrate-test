// LINT_TAG A0ACB90BA7086E4E89B1E149D23606690F9B3A6749704DDA0A1E8844C8EF195D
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