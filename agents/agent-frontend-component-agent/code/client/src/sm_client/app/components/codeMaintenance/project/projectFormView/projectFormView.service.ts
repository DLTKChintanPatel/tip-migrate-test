import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { ProjectUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pojectUpdateRequestDTO.model';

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