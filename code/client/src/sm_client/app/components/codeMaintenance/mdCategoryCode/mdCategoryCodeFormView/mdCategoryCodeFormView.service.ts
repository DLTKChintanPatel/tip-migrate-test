import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { GCategorySaveUpdateRequestDTO } from '../../../../common/dataservice/dto/gCategorySaveUpdateRequestDTO.model';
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
      return this.angularDataService.saveUpdateGCategory(params)
      .pipe(map(response => response.body));
  }
}