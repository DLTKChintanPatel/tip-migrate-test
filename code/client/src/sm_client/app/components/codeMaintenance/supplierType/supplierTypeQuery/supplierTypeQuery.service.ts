'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {CodeRequestDTO} from "src/sm_client/app/common/dataservice/dto/codeRequestDTO.model";
import {map} from "rxjs/operators";
import { Observable } from 'rxjs';
import { SupplierTypeListingResponseDTO } from 'src/sm_client/app/common/dataservice/dto/supplierTypeListingResponseDTO.model';

@Injectable({
  providedIn: 'root',
})

export class SupplierTypeQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getSupplierTypeList(params: CodeRequestDTO): Observable<SupplierTypeListingResponseDTO> {
    return this.angularDataService.getSupplierTypeList(params).pipe(map(response => response.body));
  }
}
