import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GCategorySaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gCategorySaveUpdateRequestDTO.model';
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root',
  })
  export class MDCategoryCodeFormViewService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }
    saveUpdateGCategory(params: GCategorySaveUpdateRequestDTO) {
      return this.angularDataService.saveUpdateGCategory(params);
      .pipe(map(response => response.body));
  }
}