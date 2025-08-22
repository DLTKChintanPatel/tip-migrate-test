// LINT_TAG 20BCF5FD7BA1DB130D32A9054D92AC61E4D55AC1BFD07F04BA5EF24DCBEACCB9
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DesignAuthorityUpdateRequestDTO } from './src/sm_client/app/common/dataservice/dto/designAuthorityUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class DesignAuthorityService {
    angularDataService: AngularDataService;
    
    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    saveUpdateDesignAuthority(params: DesignAuthorityUpdateRequestDTO) {
        return this.angularDataService.saveUpdateDesignAuthority(params).pipe(
          map(response => response.body)
        );
    }
}