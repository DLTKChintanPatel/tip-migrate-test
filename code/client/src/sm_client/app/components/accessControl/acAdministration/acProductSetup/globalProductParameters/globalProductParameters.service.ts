import {map} from "rxjs/operators";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {SecurityGroupSaveRequestDTO} from "src/sm_client/app/common/dataservice/dto/securityGroupSaveRequestDTO.model";
import {Injectable} from "@angular/core";
import {GSetupDTO} from "src/sm_client/app/common/dataservice/dto/gSetupDTO.model";
import {Observable} from "rxjs";

@Injectable({
    providedIn: 'root',
})

export class GlobalProductParametersService {
    constructor(private angularDataService: AngularDataService) {
    }

    saveOrUpdateSecurityGroup(params: SecurityGroupSaveRequestDTO) {
        return this.angularDataService.saveOrUpdateSecurityGroup(params).pipe(
            map(response => response.body)
        );
    }

    updateGSetup(params: GSetupDTO) {
        return this.angularDataService.updateGSetup(params).pipe(
            map(response => response.body)
        );
    }

    testAIAgentConnection(config: any): Observable<any> {
        return this.angularDataService.testDelaConnection(config).pipe(
            map((response: any) => response.body)
        );
    }

    startDelaBatchJob(): Observable<any> {
        return this.angularDataService.startDelaBatchJob().pipe(
            map((response: any) => response.body)
        );
    }

    getBatchJobStatus(): Observable<any> {
        return this.angularDataService.getBatchJobStatus().pipe(
            map((response: any) => response.body)
        );
    }

    stopDelaBatchJob(): Observable<any> {
        return this.angularDataService.stopDelaBatchJob().pipe(
            map((response: any) => response.body)
        );
    }

    getSkippedDocuments(): Observable<any> {
        return this.angularDataService.getSkippedDocuments().pipe(
            map((response: any) => response.body)
        );
    }

    retrySkippedDocuments(): Observable<any> {
        return this.angularDataService.retrySkippedDocuments().pipe(
            map((response: any) => response.body)
        );
    }

    getDelaEnabledStatus(): Observable<any> {
        return this.angularDataService.getDelaEnabledStatus().pipe(
            map((response: any) => response.body)
        );
    }

    enableDelaScheduler(): Observable<any> {
        return this.angularDataService.enableDelaScheduler().pipe(
            map((response: any) => response.body)
        );
    }

    disableDelaScheduler(): Observable<any> {
        return this.angularDataService.disableDelaScheduler().pipe(
            map((response: any) => response.body)
        );
    }
}