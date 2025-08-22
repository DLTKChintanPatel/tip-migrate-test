// LINT_TAG C691E8B7A92391274A30D02644DB5A745FBD9CEBAB9C27898E4B8D5BC457C2D0
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {dateToFrmtDate} from '../../../../utils/dateUtils';
import { Injectable } from '@angular/core';
import { SaveOrUpdateTitleOccupationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveOrUpdateTitleOccupationRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class TitleOccupationDetailsService {
    angularDataService: AngularDataService

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    saveOrUpdateTitleOccupationData(params: SaveOrUpdateTitleOccupationRequestDTO) {
        return this.angularDataService.saveOrUpdateTitleOccupationData(params).pipe(
            map(response => response.body)
          );
    }
}
