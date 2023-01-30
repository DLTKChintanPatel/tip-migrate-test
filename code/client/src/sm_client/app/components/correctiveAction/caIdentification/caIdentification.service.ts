// LINT_TAG D9839E283AF929DA47068A0FF75B736AA8FB4ADB0E4B60ADC806E4E6AC6831A2
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { CaAssociatedPartsListRequestDTO } from "src/sm_client/app/common/dataservice/dto/caAssociatedPartsListRequestDTO.model";
import { CaAssociatedPartsRequestDTO } from "src/sm_client/app/common/dataservice/dto/caAssociatedPartsRequestDTO.model";
import { CaFactoryCodeRequestDTO } from "src/sm_client/app/common/dataservice/dto/caFactoryCodeRequestDTO.model";
import { CaLinkedDocumentListRequestDTO } from "src/sm_client/app/common/dataservice/dto/caLinkedDocumentListRequestDTO.model";
import { CorrectiveActionRequestDTO } from "src/sm_client/app/common/dataservice/dto/correctiveActionRequestDTO.model";
import { ItemMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import { LocationCodeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/locationCodeListRequestDTO.model";
import { LocationCodeRequestDTO } from "src/sm_client/app/common/dataservice/dto/locationCodeRequestDTO.model";
import { PartNumberRequestDTO } from "src/sm_client/app/common/dataservice/dto/partNumberRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { SupplierNameRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";
import { WorkCenterListRequestDTO } from "src/sm_client/app/common/dataservice/dto/workCenterListRequestDTO.model";
import { WorkOrderRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderRequestDTO.model";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: "root"
})
export class CaIdentificationService {
    constructor(private angularDataService: AngularDataService) {
    }

    getCaData(data) {
        if (data) {
            let request: CorrectiveActionRequestDTO = {
                "businessUnit": data.businessUnit,
                "casn": data.casn,
                "typeRev": data.typeRev,
                "caType": data.caType,
                "loginId": data.loginId,
                "isCaViewOnly": data.isCaViewOnly
            };
            return this.angularDataService.getCaRecord(request, false).pipe(map(result => result.body));
        } else {
            return;
        }
    }

    getSupplierDefaultContacts(request: SupplierDefaultContactRequestDTO) {
        return this.angularDataService.getSupplierDefaultContacts(request).pipe(map(result => result.body));
    }

    validateSupplier(params: SupplierNameRequestDTO) {
        return this.angularDataService.getSupplierName(params).pipe(map(result => result.body));
    }

    validatePO(params: PartNumberRequestDTO) {
        return this.angularDataService.validatePO(params).pipe(map(result => result.body));
    }

    getItemMaster(params: ItemMasterRequestDTO) {
        return this.angularDataService.getItemMaster(params).pipe(map(result => result.body));
    }

    getWorkOrder(params: WorkOrderRequestDTO) {
        return this.angularDataService.getWorkOrder(params).pipe(map(result => result.body));
    }

    findWorkCenterList(request: WorkCenterListRequestDTO) {
        return this.angularDataService.findWorkCenterList(request).pipe(map(result => result.body));
    }

    getCaLinkedDocumentList ( params: CaLinkedDocumentListRequestDTO ) {
        return this.angularDataService.getCaLinkedDocumentList( params ).pipe(map(result => result.body));
    }

    getLocationCodes ( params: LocationCodeRequestDTO ) {
        return this.angularDataService.getLocationCodeList( params ).pipe(map(result => result.body));
    }

    getCaFactoryCodes ( params: CaFactoryCodeRequestDTO ) {
        return this.angularDataService.getCaFactoryCodes( params ).pipe(map(result => result.body));
    }

    getCaAssociatedPartNumbersList(params: CaAssociatedPartsListRequestDTO) {
        return this.angularDataService.getCaAssociatedPartNumbersList(params).pipe(map(result => result.body));
    }

    saveCaAssociatedPartNumber(params) {
        return this.angularDataService.saveCaAssociatedPartNumber(params).pipe(map(result => result.body));
    }

    deleteCaAssociatedPartNumber(params: CaAssociatedPartsRequestDTO) {
        return this.angularDataService.deleteCaAssociatedPartNumber(params).pipe(map(result => result.body));
    }

    getAssociatedPartNumbersColumns(lang: Map<string, string>, self: any): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'caAssociatedParts.partNumber',
                "caption":      lang["PART_NUMBER"],
                "allowEditing": self.caRecord && self.caRecord.caStatus == 'NEW' && self.domain.userHasEditAccess  && self.domain.relatedCaTypeAllowsEdit,
                "cellTemplate": "associatedPartNumberViewTemplate",
                "editCellTemplate": "associatedPartNumberEditTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'partDescription',
                "caption":      lang["DESCRIPTION"],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'partRevision',
                "caption":      lang["PART_REVISION"],
                "allowEditing": false
            }
        ];
        return columns;
    }

    getCaLinkedDocumentGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'modLinkFrom',
                "dataType":  'string',
                "caption":   lang["MODULE"],
            },
            {
                "alignment": 'center',
                "dataField": 'modLinkNum',
                "dataType":  'string',
                "caption":   lang["DOCUMENT"],
                "width":     "165px"
            },
            {
                "alignment": 'center',
                "dataField": 'ismaster',
                "dataType":  'boolean',
                "caption":   lang["IS_MASTER"],
            }
        ];
        return columns;
    }

}
