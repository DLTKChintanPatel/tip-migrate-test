// LINT_TAG 63AE79441B19C0757CC47646E8718ED841315303D40F18A5C21B51BC3DF88B03
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DesignAuthorityUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/designAuthorityUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class DesignAuthorityFormViewService {
    angularDataService: AngularDataService;
    
    saveUpdateDesignAuthority(params: DesignAuthorityUpdateRequestDTO) {
        return this.angularDataService.saveUpdateDesignAuthority(params).pipe(
          map(response => response.body)
        );
    }

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }
}