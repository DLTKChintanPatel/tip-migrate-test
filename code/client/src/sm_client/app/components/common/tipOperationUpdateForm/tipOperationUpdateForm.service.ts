import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { OpenWOWaitingOperationRoutingRecordAndRouteCodeTemplateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/openWOWaitingOperationRoutingRecordAndRouteCodeTemplateRequestDTO.model';
import { OpenWOWithWaitingOperationRoutingRecordsUpdateDTO } from 'src/sm_client/app/common/dataservice/dto/openWOWithWaitingOperationRoutingRecordsUpdateDTO.model';
import { RouteCodeTemplateListUpdateDTO } from 'src/sm_client/app/common/dataservice/dto/routeCodeTemplateListUpdateDTO.model';

@Injectable({
  providedIn: 'root'
})
export class TipOperationUpdateFormService {
  
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) { 
    this.angularDataService = angularDataService;
  }

  getRouteCodeRemplateAndOpenWOWaitingOperationRouting(params: OpenWOWaitingOperationRoutingRecordAndRouteCodeTemplateRequestDTO) {
    return this.angularDataService.getRouteCodeRemplateAndOpenWOWaitingOperationRouting(params).pipe(
        map(response => response.body)
      );
  }

  updateRouteCodeTemplateList(params: RouteCodeTemplateListUpdateDTO) {
    return this.angularDataService.updateRouteCodeTemplateList(params).pipe(
        map(response => response.body)
      );
  }

  updateOpenWOWithOperationRoutingRecords ( params : OpenWOWithWaitingOperationRoutingRecordsUpdateDTO ) {
    return this.angularDataService.updateOpenWOWithOperationRoutingRecords( params ).pipe( map(response => response.body ) );
}
}
