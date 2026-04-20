import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { AttachmentRequestDTO } from "src/sm_client/app/common/dataservice/dto/attachmentRequestDTO.model";
import { DeleteLoginIdRequestDTO } from "src/sm_client/app/common/dataservice/dto/deleteLoginIdRequestDTO.model";
import { LoginIdQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/loginIdQueryRequestDTO.model";
import { LoginIdRequestDTO } from "src/sm_client/app/common/dataservice/dto/loginIdRequestDTO.model";
import { LoginIdSecurityGroupListRequestDTO } from "src/sm_client/app/common/dataservice/dto/loginIdSecurityGroupListRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { PersonnelIdFindFormRequestDTO } from "src/sm_client/app/common/dataservice/dto/personnelIdFindFormRequestDTO.model";
import { pwAdminRequestDTO } from "src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model";
import { SaveLoginIdRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveLoginIdRequestDTO.model";
import { SupervisorAuthenticateRequestDTO } from "src/sm_client/app/common/dataservice/dto/supervisorAuthenticateRequestDTO.model";
import { OtherUserChangePinRequestDTO } from "src/sm_client/app/common/dataservice/dto/otherUserChangePinRequestDTO.model";

@Injectable({
    providedIn: 'root'
})
export class LoginIdService {

    constructor(private angularDataService: AngularDataService) {};

    saveOrUpdateLoginId( params: SaveLoginIdRequestDTO ) {
        return this.angularDataService.saveOrUpdateLoginId(params).pipe(
            map(response => response.body)
        );
    }

    getMemoText ( params: MemoRequestDTO ) {
        return this.angularDataService.getMemo( params ).pipe(
            map(response => response.body)
        );
    }

    getLoginIdQueryResult(params: LoginIdQueryRequestDTO) {
        return this.angularDataService.getLoginIdQueryResult(params).pipe(
            map(response => response.body)
        );
    }
    getLoginIdListQueryResult(params: LoginIdQueryRequestDTO) {
        return this.angularDataService.getLoginIdListQueryResult(params).pipe(
            map(response => response.body)
        );
    }

    getAcPwAdmin(params: pwAdminRequestDTO) {
        return this.angularDataService.getAcPwAdmin(params).pipe(
            map(response => response.body)
        );
    }

    getLoginIdData(params: LoginIdRequestDTO) {
        return this.angularDataService.getLoginIdData( params).pipe(
            map(response => response.body)
        );
    }

    getSecurityGroupListDataForLoginId(params: LoginIdSecurityGroupListRequestDTO) {

        return this.angularDataService.getSecurityGroupListDataForLoginId(params).pipe(
            map(response => response.body)
        )
    }

    getAdhocAttachment(params: AttachmentRequestDTO) {
        return this.angularDataService.getAdhocAttachment(params).pipe(
            map(response => response.body)
        )
    }

    validatePersonnelId(params: PersonnelIdFindFormRequestDTO) {
        return this.angularDataService.validatePersonnelId(params).pipe(
            map(response => response.body)
        )
    }

    supervisorAuthenticate(params: SupervisorAuthenticateRequestDTO) {
        return this.angularDataService.supervisorAuthenticate(params);
    }

    changeOtherUserPin(params: OtherUserChangePinRequestDTO) {
        return this.angularDataService.changeOtherUserPin(params);
    }

    checkPinHistory(params: OtherUserChangePinRequestDTO) {
        return this.angularDataService.checkPinHistory(params);
    }

    activateOrDeleteLoginId(params: DeleteLoginIdRequestDTO) {
        return this.angularDataService.activateOrDeleteLoginId(params).pipe(
            map(response => response.body)
        );
    }

    getUser() {
        return this.angularDataService.getUser();
    }

}