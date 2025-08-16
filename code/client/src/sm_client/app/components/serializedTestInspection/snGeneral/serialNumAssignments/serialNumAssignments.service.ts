import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { InternalCustSerialNumRelUpdateRequestDTO } from '../../../../common/dataservice/dto/internalCustSerialNumRelUpdateRequestDTO.model';
import { ModifyKeyDataSnAssignmentsRequestDTO } from '../../../../common/dataservice/dto/modifyKeyDataSnAssignmentsRequestDTO.model';
import { pwAdminRequestDTO } from '../../../../common/dataservice/dto/pwAdminRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class SerialNumAssignmentsService {

  constructor(private angularDataService: AngularDataService) {
  }

  getSnPwAdmin(params: pwAdminRequestDTO) {
      return this.angularDataService.getSnPwAdmin(params).pipe(map(response => response.body ));
  }

  updateInternalCustSerialNumRel(params: InternalCustSerialNumRelUpdateRequestDTO) {
      return this.angularDataService.updateInternalCustSerialNumRel(params).pipe(map(response => response.body ));
  }

  modifyKeyDataSnAssignment(params: ModifyKeyDataSnAssignmentsRequestDTO) {
      return this.angularDataService.modifyKeyDataSnAssignment(params).pipe(map(response => response.body ));
  }
}
