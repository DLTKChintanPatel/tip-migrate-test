'use strict';
import { Injectable } from "@angular/core";
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { FactoryCodeUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/factoryCodeUpdateRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class FactoryCodeFormViewService {
    angularDataService: AngularDataService;
    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    saveUpdateFactoryCode(params: FactoryCodeUpdateRequestDTO) {
        return this.angularDataService.saveUpdateFactoryCode(params).pipe(
            map(response => response.body)
        );
    }
}
