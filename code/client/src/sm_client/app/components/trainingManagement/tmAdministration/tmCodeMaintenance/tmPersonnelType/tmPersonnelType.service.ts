'use strict';
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../../common/dataservice/angularDataService.service";
import { PersonnelTypeUpdateRequestDTO } from "../../../../../common/dataservice/dto/personnelTypeUpdateRequestDTO.model";

@Injectable({
    providedIn: 'root',
  })
export class TmPersonnelTypeService {

    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService
    }

    deleteOrReactivateTmPersonnelType(params: PersonnelTypeUpdateRequestDTO) {
        return this.angularDataService.updateSavePersonnelType(params).pipe(
            map(response => response.body)
        )
    }

}

