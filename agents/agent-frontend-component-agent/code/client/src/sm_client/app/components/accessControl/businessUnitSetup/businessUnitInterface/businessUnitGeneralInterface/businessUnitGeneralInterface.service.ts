import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { AgentsAdministrationRequestDTO } from "src/sm_client/app/common/dataservice/dto/agentsAdministrationRequestDTO.model";
import { AgentsAdministrationSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/agentsAdministrationSaveRequestDTO.model";
import { AgentsInfoRequestDTO } from "src/sm_client/app/common/dataservice/dto/agentsInfoRequestDTO.model";
import { D365RestConnectionRequestDTO } from "src/sm_client/app/common/dataservice/dto/d365RestConnectionRequestDTO.model";
import { DbConnectionRequestDTO } from "src/sm_client/app/common/dataservice/dto/dbConnectionRequestDTO.model";
import { InterfaceProfileRequestDTO } from "src/sm_client/app/common/dataservice/dto/interfaceProfileRequestDTO.model";
import { MrpVersionsRequestDTO } from "src/sm_client/app/common/dataservice/dto/mrpVersionsRequestDTO.model";
import { pwAdminRequestDTO } from "src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model";
import { RestConnectionRequestDTO } from "src/sm_client/app/common/dataservice/dto/restConnectionRequestDTO.model";
import { SoapConnectionRequestDTO } from "src/sm_client/app/common/dataservice/dto/soapConnectionRequestDTO.model";
import { SrCategoryListRequestDTO } from "src/sm_client/app/common/dataservice/dto/srCategoryListRequestDTO.model";
import { UpdateAgentStatusViewRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateAgentStatusViewRequestDTO.model";
import { UpdateHostOrganizationRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateHostOrganizationRequestDTO.model";






@Injectable({
    providedIn: 'root'
})
export class BusinessUnitGeneralInterfaceService {

    constructor(private angularDataService: AngularDataService) {};

    getAcPwAdmin(params: pwAdminRequestDTO) {
        return this.angularDataService.getAcPwAdmin(params).pipe(
            map(response => response.body)
        )
    }

    getInterFaceProfile(params: InterfaceProfileRequestDTO) {
        return this.angularDataService.getInterFaceProfile(params).pipe(
            map(response => response.body )
        )
    }

    getMrpTypes() {
        return this.angularDataService.getMrpTypes().pipe(
            map(response => response.body)
        )
    }

    geMrpVersions(params: MrpVersionsRequestDTO) {
        return this.angularDataService.geMrpVersions(params).pipe(
            map(response => response.body)
        )
    }

    getGSetup(params) {
        return this.angularDataService.getGSetup(params).pipe(
            map(response => response.body)
        )
    }

    saveInterFaceProfile(params: InterfaceProfileRequestDTO) {
        return this.angularDataService.saveInterFaceProfile(params).pipe(
            map(response => response.body)
        )
    }

    deleteInterFaceProfile(params: InterfaceProfileRequestDTO) {
        return this.angularDataService.deleteInterFaceProfile(params).pipe(
            map(response => response.body)
        )
    }

    testDbConnection(params: DbConnectionRequestDTO) {
        return this.angularDataService.testDbConnection(params).pipe(
            map(response => response.body)
        )
    }

    getSupplierList(params: SrCategoryListRequestDTO) {
        return this.angularDataService.getSupplierList(params).pipe(
            map(response => response.body)
        )
    }

    getIPTypeList() {
        return this.angularDataService.getIPTypeList().pipe(
            map(response => response.body)
        )
    }

    getAgentsInfo(params: AgentsInfoRequestDTO) {
        return this.angularDataService.getAgentsInfo(params).pipe(
            map(response => response.body)
        )
    }

    updateHostOrganizationForAgents(params: UpdateHostOrganizationRequestDTO) {
        return this.angularDataService.updateHostOrganizationForAgents(params).pipe(
            map(response => response.body)
        )
    }

    testSoapMethod(params: SoapConnectionRequestDTO) {
        return this.angularDataService.testSoapMethod(params).pipe(
            map(response => response.body)
        )
    }

    fetchSoapMethodXml() {
        return this.angularDataService.fetchSoapMethodXml().pipe(
            map(response => response.body)
        )
    }

    testRestConnection(params: RestConnectionRequestDTO) {
        return this.angularDataService.testRestConnection(params).pipe(
            map(response => response.body)
        )
    }

    testD365RestConnection(params: D365RestConnectionRequestDTO) {
        return this.angularDataService.testD365RestConnection(params).pipe(
            map(response => response.body)
        )
    }

    getAgentsAdministrationInfo(params: AgentsAdministrationRequestDTO) {
        return this.angularDataService.getAgentsAdministrationInfo(params).pipe(
            map(response => response.body)
        )
    }

    saveAgentsAdministrationInfo(params: AgentsAdministrationSaveRequestDTO) {
        return this.angularDataService.saveAgentsAdministrationInfo(params).pipe(
            map(response => response.body)
        )
    }

    getVersionInfo() {
        return this.angularDataService.getVersionInfo().pipe(
            map(response => response.body)
        )
    }

    
}