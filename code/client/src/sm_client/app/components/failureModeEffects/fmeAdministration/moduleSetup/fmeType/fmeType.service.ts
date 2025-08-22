import { map } from "rxjs/operators";
import { Injectable } from '@angular/core';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { FmeTypeDeleteRequestDTO } from './src/sm_client/app/common/dataservice/dto/fmeTypeDeleteRequestDTO.model';
import { FmeTypeRequestDTO } from './src/sm_client/app/common/dataservice/dto/fmeTypeRequestDTO.model';
import { FmeTypeSaveOrUpdateRequestDTO } from './src/sm_client/app/common/dataservice/dto/fmeTypeSaveOrUpdateRequestDTO.model';
import { GetNotificationTemplateRequestDTO } from "src/sm_client/app/common/dataservice/dto/getNotificationTemplateRequestDTO.model";

@Injectable({
    providedIn: 'root'
})

export class FmeTypeService {
    constructor(private angularDataService: AngularDataService) {}

    saveOrUpdateFmeType(params: FmeTypeSaveOrUpdateRequestDTO) {
        return this.angularDataService.saveOrUpdateFmeType(params).pipe(
            map(response => response.body)
        );
    }

    getFmeTypeHistList(params: FmeTypeRequestDTO) {
        return this.angularDataService.getFmeTypeHistList(params).pipe(
            map(response => response.body)
        );
    }

    deleteFmeType(params: FmeTypeDeleteRequestDTO) {
        return this.angularDataService.deleteFmeType(params).pipe(
            map(response => response.body)
        );
    }

    getNotificationTemplates(params: GetNotificationTemplateRequestDTO) {
        return this.angularDataService.getNotificationTemplates(params);
    }
}