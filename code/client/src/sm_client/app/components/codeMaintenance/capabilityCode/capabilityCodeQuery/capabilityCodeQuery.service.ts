'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {CapabilityCodesListRequestDTO} from "src/sm_client/app/common/dataservice/dto/capabilityCodesListRequestDTO.model";
import { Observable } from 'rxjs';
import { CapabilityCodesListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/capabilityCodesListResponseDTO.model';

@Injectable({
  providedIn: 'root',
})

export class CapabilityCodeQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getCapabilityCodeList(params: CapabilityCodesListRequestDTO): Observable<CapabilityCodesListResponseDTO> {
    return this.angularDataService.getCapabilityCodeList(params).pipe(map(response => response.body));
  }
}
