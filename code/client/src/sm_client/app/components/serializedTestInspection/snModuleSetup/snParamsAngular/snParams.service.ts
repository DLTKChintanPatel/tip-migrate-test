import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class SnParamsService {

    constructor(private angularDataService: AngularDataService) {
    }

	// getToolFamilyList(params: GtToolFamilyRequestDTO) {
    // 	return this.angularDataService.getToolFamilyList(params).pipe(map(result => result.body));
  	// }

    // saveOrUpdateSnParams(params: SnParamsRequestDTO) {
    // 	return this.angularDataService.saveOrUpdateSnParams(params).pipe(map(result => result.body));
  	// }
}