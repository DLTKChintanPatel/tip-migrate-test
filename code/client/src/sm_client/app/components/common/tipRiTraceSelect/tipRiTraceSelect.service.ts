import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiRecordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riRecordRequestDTO.model';
import { map } from 'rxjs/operators';
import { GetRiTransactListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getRiTransactListRequestDTO.model';

@Injectable({
  providedIn: 'root'
})
export class TipRiTraceSelectService {
  angularDataService: AngularDataService
  
  constructor(angularDataService: AngularDataService) { 
    this.angularDataService = angularDataService;
  }

  getRiRecord(params: RiRecordRequestDTO) {
    return this.angularDataService.getRiRecord(params).pipe(
        map(response => response.body)
    );
  }

  getRiTransactList(params: GetRiTransactListRequestDTO) {
    return this.angularDataService.getRiTransactList(params).pipe(
        map(response => response.body)
    );
  }
}
