import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { UpdateSnSetupRequestDTO } from 'src/sm_client/app/common/dataservice/dto/updateSnSetupRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class SnParamsService {

    constructor(private angularDataService: AngularDataService) {
    }

	updateSnSetup(params: UpdateSnSetupRequestDTO) {
		return this.angularDataService.updateSnSetup(params).pipe(map(result => result.body));
	}

	// getToolFamilyList(params: GtToolFamilyRequestDTO) {
    // 	return this.angularDataService.getToolFamilyList(params).pipe(map(result => result.body));
  	// }

    // saveOrUpdateSnParams(params: SnParamsRequestDTO) {
    // 	return this.angularDataService.saveOrUpdateSnParams(params).pipe(map(result => result.body));
  	// }
}