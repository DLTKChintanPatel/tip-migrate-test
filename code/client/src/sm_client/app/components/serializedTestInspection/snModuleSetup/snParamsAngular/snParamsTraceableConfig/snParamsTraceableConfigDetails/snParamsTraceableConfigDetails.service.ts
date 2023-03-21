import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { BusinessUnitOnlyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/businessUnitOnlyRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class SnParamsActivationService {

    constructor(private angularDataService: AngularDataService) {
    }

    getDmProcessHeaderList(params: BusinessUnitOnlyRequestDTO) {
        return this.angularDataService.getDmProcessHeaderList(params).pipe(map(result => result.body));
    }
}

