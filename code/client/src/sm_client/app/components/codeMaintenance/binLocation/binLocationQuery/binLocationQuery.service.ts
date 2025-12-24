'use strict';
import { Injectable } from '@angular/core';
import { debounce } from 'lodash';
import { map, debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { BinLocationListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/binLocationListRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class BinLocationQueryService {

    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getBinLocationList(params: BinLocationListRequestDTO) {
        return  this.angularDataService.getBinLocationList(params).pipe(
            map(response => response.body),
            
        )
    }

}
