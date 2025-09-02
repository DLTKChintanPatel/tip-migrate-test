import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GtToolFamilyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtToolFamilyRequestDTO.model';
import { GtTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtTypeRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class GtTypeService {

    constructor(private angularDataService: AngularDataService) {
    }

	getToolFamilyList(params: GtToolFamilyRequestDTO) {
    	return this.angularDataService.getToolFamilyList(params).pipe(map(result => result.body));
  	}

    saveOrUpdateGtType(params: GtTypeRequestDTO) {
    	return this.angularDataService.saveOrUpdateGtType(params).pipe(map(result => result.body));
  	}

	deleteGtType(params: GtTypeRequestDTO) {
		return this.angularDataService.deleteGtType(params).pipe(map(result => result.body));
	}

	// getGtTypeHistoryList(params: GtTypeHistoryRequestDTO) {
	// 	return this.angularDataService.getGtTypeHistoryList(params).pipe(map(result => result.body));
	// }

	// getNotificationTemplates(params: GetNotificationTemplateRequestDTO) {
	// 	return this.angularDataService.getNotificationTemplates(params);
	// }
}