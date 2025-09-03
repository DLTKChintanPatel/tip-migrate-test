'use strict';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {dateToFrmtDate} from '../../../../utils/dateUtils';
import { Injectable } from '@angular/core';
import { SaveOrUpdateTitleOccupationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveOrUpdateTitleOccupationRequestDTO.model';

@Injectable({
  providedIn: 'root'
})
export class TitleOccupationDetailsService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    saveOrUpdateTitleOccupationData(params: SaveOrUpdateTitleOccupationRequestDTO) {
        return this.angularDataService.saveOrUpdateTitleOccupationData(params).pipe(
            map(response => response.body)
          );
    }
}
