'use strict';
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { ClassCodeUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/classCodeUpdateRequestDTO.model";
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
  })
export class CriteriaClassificationService {

    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService
    }

    deleteOrReactivateCriteriaClassification(params: ClassCodeUpdateRequestDTO) {
        return this.angularDataService.updateSaveClassCode(params).pipe(
            map(response => response.body)
        )
    }

}

