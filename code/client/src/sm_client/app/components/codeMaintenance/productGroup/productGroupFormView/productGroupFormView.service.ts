// LINT_TAG 9B80E1DC653E67C29554753BFC8DAA21BF0B98F286F5AFE8ABA4DDA8755851E7
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ProductGroupUpdateRequestDTO } from  'src/sm_client/app/common/dataservice/dto/productGroupUpdateRequestDTO.model';
@Injectable({
    providedIn: 'root',
  })

export class ProductGroupFormViewService {

  angularDataService: AngularDataService;

      constructor(angularDataService: AngularDataService) {
          this.angularDataService = angularDataService;
      }

      saveUpdateProductGroup(params: ProductGroupUpdateRequestDTO) {
        return this.angularDataService.saveUpdateProductGroup(params).pipe(
            map(response => response.body)
        )
    } 
}
