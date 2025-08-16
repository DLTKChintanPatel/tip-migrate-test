import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { BusinessUnitOnlyRequestDTO } from '../../../../common/dataservice/dto/businessUnitOnlyRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class DmTypeActivationService {

    constructor(private angularDataService: AngularDataService) {
    }

    getDmProcessHeaderList(params: BusinessUnitOnlyRequestDTO) {
        return this.angularDataService.getDmProcessHeaderList(params).pipe(map(result => result.body));
    }
}

