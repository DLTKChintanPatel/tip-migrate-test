// LINT_TAG FCFE6BD9803867D1A422DB63C5D6ABD625C64BE9C2B6DFE66BD473F83378A8BA
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { CustomElementGetByPkDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetByPkDTO.model';
import { FindCustomElementsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findCustomElementsRequestDTO.model';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class DataSegmentQueryService {
    dataService: AngularDataService;

    constructor(dataService: AngularDataService) {
        this.dataService = dataService;
    }

    findCustomElement(params: FindCustomElementsRequestDTO) {
        return this.dataService.findCustomElement(params); // pipe has already been used in the dataservice
    }

    getCustomElementByPk(params: CustomElementGetByPkDTO) {
        return this.dataService.getCustomElementByPk(params).pipe(
            map(result => result.body)
        );
    }
}
