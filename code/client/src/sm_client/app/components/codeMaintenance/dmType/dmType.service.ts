'use strict';

import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DmTypePageHeaderRequestDTO } from 'src/sm_client/app/common/dataservice/domain/dmTypePageHeaderRequestDTO.model';
import { DmTypeDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmTypeDeleteRequestDTO.model';
import { DmTypeHistoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmTypeHistoryRequestDTO.model';
import { GetNotificationTemplateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getNotificationTemplateRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class DmTypeService {

    constructor(private angularDataService: AngularDataService) {
    }

    saveOrUpdateDmType(params: DmTypePageHeaderRequestDTO) {
    	return this.angularDataService.saveOrUpdateDmType(params).pipe(map(result => result.body));
  	}

	deleteDmType(params: DmTypeDeleteRequestDTO) {
		return this.angularDataService.deleteDmType(params).pipe(map(result => result.body));
	}

	getDmTypeHistoryList(params: DmTypeHistoryRequestDTO) {
		return this.angularDataService.getDmTypeHistoryList(params).pipe(map(result => result.body));
	}

	getNotificationTemplates(params: GetNotificationTemplateRequestDTO) {
		return this.angularDataService.getNotificationTemplates(params);
	}
}