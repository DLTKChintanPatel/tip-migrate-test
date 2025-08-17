import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { AutoFillInspectionProcessCodeRequestDTO } from "../../../../common/dataservice/dto/autoFillInspectionProcessCodeRequestDTO.model";
import { FindFormProjectListRequestDTO } from "../../../../common/dataservice/dto/findFormProjectListRequestDTO.model";
import { GetGWorkOrderOperationStepsListRequestDTO } from "../../../../common/dataservice/dto/getGWorkOrderOperationStepsListRequestDTO.model";
import { ItemMasterRequestDTO } from "../../../../common/dataservice/dto/itemMasterRequestDTO.model";
import { WorkOrderRequestDTO } from "../../../../common/dataservice/dto/workOrderRequestDTO.model";
import { TipGridColumn } from "../../../tipBasicComponents/grid/grid.types";
import { LocationCodeListRequestDTO } from "../../../../common/dataservice/dto/locationCodeListRequestDTO.model";
import { IPSetupResponseDTO } from "../../../../common/dataservice/dto/iPSetupResponseDTO.model";
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class IpMainIdentService {

    constructor(private angularDataService: AngularDataService) {};

    getInspectionIdentProcessCodeColumns(lang) {
        let column: TipGridColumn[] = [
            {
                "alignment": "center",
                "dataField": "processCode",
                "caption":   lang.PROCESS_CODE,
            },
            {
                "alignment": "center",
                "dataField": "processDesc",
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": "center",
                "dataField": "processSpec",
                "caption":   lang.SPECIFICATION,
            },
            {
                "alignment": "center",
                "dataField": "customerApproval",
                "caption":   lang.CUSTOMER_APPROVAL_VARIFICATION,
            },
            {
                "alignment": "center",
                "dataField": "specialProcess",
                "caption":   lang.SPECIAL_PROCESS_SUPPLIER_CODE,
            },
            {
                "alignment": "center",
                "dataField": "whoModified",
                "caption":   lang.REVISED_BY,
            },
            {
                "alignment": "center",
                "dataField": "dateModified",
                "dataType":  'date',
                "caption":   lang.DATE_REVISED,
            }
        ];

        return column;
    }

    saveIpIdent(params, isCreate) {
        if (isCreate) {
            return this.angularDataService.createIpRecord(params).pipe(
                map(response => response.body)
            );
        } else {
            return this.angularDataService.updateIpRecord(params).pipe(
                map(response => response.body)
            );
        }
    }

    findWorkOrderOperationStepsList(params: GetGWorkOrderOperationStepsListRequestDTO) {
        return this.angularDataService.findWorkOrderOperationStepsList(params);
    }

    getAutoFillingInspectionProcessCodes(params: AutoFillInspectionProcessCodeRequestDTO) {
        return this.angularDataService.getAutoFillingInspectionProcessCodes(params).pipe(
            map(response => response.body)
        )
    }

    getWorkOrder(params: WorkOrderRequestDTO) {
        return this.angularDataService.getWorkOrder(params).pipe(
            map(response => response.body)
        )
    }

    getItemMaster(params: ItemMasterRequestDTO) {
       return this.angularDataService.getItemMaster(params).pipe(
        map(response => response.body)
       )
    }

    getProjectList(params: FindFormProjectListRequestDTO) {
        return this.angularDataService.getProjectList(params).pipe(
            map(response => response.body)
        )
    }

    getOperation(params) {
        return this.angularDataService.getOperation(params).pipe(
            map(response => response.body)
        )
    }

    getWorkOrderOperationStepsListFindForm(params: GetGWorkOrderOperationStepsListRequestDTO) {
        return this.angularDataService.getWorkOrderOperationStepsListFindForm(params).pipe(
            map(response => response.body)
        )
    }

    getLocationFactoryRelList(params: LocationCodeListRequestDTO) {
        return this.angularDataService.getLocationFactoryRelList(params).pipe(map(response => response.body));
    }

    getIpSetup(): Observable<IPSetupResponseDTO> {
        return this.angularDataService.getIpSetup().pipe(
            map(response => response.body)
        );
    }


}