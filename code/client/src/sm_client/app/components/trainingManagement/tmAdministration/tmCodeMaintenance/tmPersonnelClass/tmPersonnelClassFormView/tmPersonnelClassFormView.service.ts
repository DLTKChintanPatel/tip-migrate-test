import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { PersonnelClassUpdateRequestDTO } from '../../../../../../common/dataservice/dto/personnelClassUpdateRequestDTO.model';


@Injectable({
    providedIn: 'root',
  })
  export class TmPersonnelClassFormViewService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }
    saveUpdateTmPersonnelClass(params: PersonnelClassUpdateRequestDTO) {
      return this.angularDataService.saveUpdateTmPersonnelClass(params)
      .pipe(map(response => response.body));
  }
}