import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../common/dataservice/angularDataService.service";
import { AttachmentRequestDTO } from "../../../common/dataservice/dto/attachmentRequestDTO.model";
import { DeleteLoginIdRequestDTO } from "../../../common/dataservice/dto/deleteLoginIdRequestDTO.model";
import { LoginIdQueryRequestDTO } from "../../../common/dataservice/dto/loginIdQueryRequestDTO.model";
import { LoginIdRequestDTO } from "../../../common/dataservice/dto/loginIdRequestDTO.model";
import { LoginIdSecurityGroupListRequestDTO } from "../../../common/dataservice/dto/loginIdSecurityGroupListRequestDTO.model";
import { MemoRequestDTO } from "../../../common/dataservice/dto/memoRequestDTO.model";
import { PersonnelIdFindFormRequestDTO } from "../../../common/dataservice/dto/personnelIdFindFormRequestDTO.model";
import { pwAdminRequestDTO } from "../../../common/dataservice/dto/pwAdminRequestDTO.model";
import { SaveLoginIdRequestDTO } from "../../../common/dataservice/dto/saveLoginIdRequestDTO.model";
import { SupervisorAuthenticateRequestDTO } from "../../../common/dataservice/dto/supervisorAuthenticateRequestDTO.model";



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

    activateOrDeleteLoginId(params: DeleteLoginIdRequestDTO) {
        return this.angularDataService.activateOrDeleteLoginId(params).pipe(
            map(response => response.body)
        );
    }

    returnLanguage() {
        return this.angularDataService.returnLanguage();
    }

    getUser() {
        return this.angularDataService.getUser();
    }

}