// LINT_TAG 8D4F3D3ECF40EFA828CB3654207CE4E4ABA19037B6790196F676974BFBB336CE
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { IpRecordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipRecordRequestDTO.model';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})

export class IpLotCertificationLetterService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getIpRecord(params: IpRecordRequestDTO) {
        return this.angularDataService.getIpRecord(params).pipe(
            map(response => response.body)
        );
    }
}