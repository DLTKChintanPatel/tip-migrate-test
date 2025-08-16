import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { ProjectUpdateRequestDTO } from '../../../../common/dataservice/dto/pojectUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
  })
  export class ProjectFormViewService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }
    saveOrUpdateRecord(params: ProjectUpdateRequestDTO) {
      return this.angularDataService.saveOrUpdateProject(params).pipe(
          map(response => response.body)
        );
  }
}