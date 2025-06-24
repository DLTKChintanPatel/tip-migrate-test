// LINT_TAG D9839E283AF929DA47068A0FF75B736AA8FB4ADB0E4B60ADC806E4E6AC6831A2
import { Inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from "@sm_client_app/common/dataservice/angularDataService.service";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { CaAssociatedPartsListRequestDTO } from "src/sm_client/app/common/dataservice/dto/caAssociatedPartsListRequestDTO.model";
import { CaAssociatedPartsRequestDTO } from "src/sm_client/app/common/dataservice/dto/caAssociatedPartsRequestDTO.model";
import { CaCreateOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/caCreateOrUpdateRequestDTO.model";
import { CaFactoryCodeRequestDTO } from "src/sm_client/app/common/dataservice/dto/caFactoryCodeRequestDTO.model";
import { CaLinkedDocumentListRequestDTO } from "src/sm_client/app/common/dataservice/dto/caLinkedDocumentListRequestDTO.model";
import { CorrectiveActionRequestDTO } from "src/sm_client/app/common/dataservice/dto/correctiveActionRequestDTO.model";
import { FindPartNumberRequestDTO } from "src/sm_client/app/common/dataservice/dto/findPartNumberRequestDTO.model";
import { ItemMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import { LocationCodeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/locationCodeListRequestDTO.model";
import { LocationCodeRequestDTO } from "src/sm_client/app/common/dataservice/dto/locationCodeRequestDTO.model";
import { NonconformanceGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceGetRequestDTO.model";
import { PartCriticalityCodeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/partCriticalityCodeListRequestDTO.model";
import { PartNumberRequestDTO } from "src/sm_client/app/common/dataservice/dto/partNumberRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { SupplierNameRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";
import { WorkCenterListRequestDTO } from "src/sm_client/app/common/dataservice/dto/workCenterListRequestDTO.model";
import { WorkOrderRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderRequestDTO.model";
import { ChProductComplaintListDTO } from "../../../common/dataservice/dto/chProductComplaintListDTO.model";
import { CmCreateOrUpdateRequestDTO } from "../../../common/dataservice/dto/cmCreateOrUpdateRequestDTO.model";
import { FmeTaskPlanSaveRequestDTO } from "../../../common/dataservice/dto/fmeTaskPlanSaveRequestDTO.model";
import { NclineListDTO } from "../../../common/dataservice/dto/nclineListDTO.model";
import { RskTaskPlanListResponseDTO } from "../../../common/dataservice/dto/rskTaskPlanListResponseDTO.model";
import { RskTaskPlanSaveRequestDTO } from "../../../common/dataservice/dto/rskTaskPlanSaveRequestDTO.model";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";
import { LocationFactoryRelListResponseDTO } from "src/sm_client/app/common/dataservice/dto/locationFactoryRelListResponseDTO.model";
import { LocationWorkCenterRelListResponseDTO } from "src/sm_client/app/common/dataservice/dto/locationWorkCenterRelListResponseDTO.model";
import { BaseDTO } from "src/sm_client/app/common/dataservice/dto/baseDTO.model";
import { DmWhereUsedRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmWhereUsedRequestDTO.model";
import { ANGULAR_DATA_SERVICE } from "@sm_client_app/common/dataservice/angularDataService.token";
import { IAngularDataService } from "@sm_client_app/common/dataservice/angularDataService.interface";

@Injectable({
    providedIn: "root"
})
export class CaIdentificationService {
    constructor(@Inject(ANGULAR_DATA_SERVICE) private angularDataService: IAngularDataService) {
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

    saveCaIdentification ( params: CaCreateOrUpdateRequestDTO ) {
        return this.angularDataService.saveCaIdentification(params).pipe(map(result => result.body));
    }

    getNcRecord(request: NonconformanceGetRequestDTO, hideLoadPanel: boolean = false) {
        return this.angularDataService.getNcRecord(request, hideLoadPanel).pipe(map(result => result.body));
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

    getFracasIdentifierList(request: BaseRequestDTO) {
        return this.angularDataService.getFracasIdentifierList(request).pipe(map(result => result.body));
    }

    listPartCriticalities(params: PartCriticalityCodeListRequestDTO) {
        return this.angularDataService.listPartCriticalities(params).pipe(map(response => response.body))
    }

    saveCaDiscrepancy(params: PartCriticalityCodeListRequestDTO) {
        return this.angularDataService.saveCaDiscrepancy(params).pipe(map(response => response.body))
    }
    
    saveNcDiscrepancy(request: NclineListDTO) {
        return this.angularDataService.saveNcDiscrepancy(request).pipe(map(result => result.body));
    }

    saveChProductComplaint(params: ChProductComplaintListDTO) {
        return this.angularDataService.saveChProductComplaint(params).pipe(map(response => response.body));
    }

    saveFmeTaskPlans(request: FmeTaskPlanSaveRequestDTO) {
        return this.angularDataService.saveFmeTaskPlans(request).pipe(map(res => res.body));
    }

    saveRskTaskPlans(params: RskTaskPlanSaveRequestDTO): Observable<RskTaskPlanListResponseDTO> {
        return this.angularDataService.saveRskTaskPlans(params).pipe(map(response => response.body));
    }
    
    saveOrUpdateCmRecord(params: CmCreateOrUpdateRequestDTO) {
        return this.angularDataService.saveOrUpdateCmRecord(params).pipe(map(result => result.body));
    }

    getLocationFactoryRelList(params: LocationCodeListRequestDTO): Observable<LocationFactoryRelListResponseDTO> {
        return this.angularDataService.getLocationFactoryRelList(params).pipe(map(response => response.body));
    }

    getLocationWorkCenterRelList(params: LocationCodeListRequestDTO): Observable<LocationWorkCenterRelListResponseDTO> {
        return this.angularDataService.getLocationWorkCenterRelList(params).pipe(map(response => response.body));
    }

    updateDmWhereUsedList(params: DmWhereUsedRequestDTO): Observable<BaseDTO> {
        return this.angularDataService.updateDmWhereUsedList(params).pipe(map(response => response.body));
    }

    getAssociatedPartNumbersColumns(lang: Map<string, string>, self: any): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'caAssociatedParts.partNumber',
                "caption":      lang["PART_NUMBER"],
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

    getCaLinkedDocumentGridColumns(self) {
        let lang = self.vari[0];
        let columns:Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'modLinkFrom',
                "caption":   lang["MODULE"],
                "allowEditing": true,
                "lookup": {
                    "dataSource": (options) => {
                        let dataSourceConfiguration = {
                            "store": self.supportedModules
                        };
                        return dataSourceConfiguration;
                    },
                    "valueExpr":   'modLinkFrom',
                    "displayExpr": 'modLinkFrom'
                }
            },
            {
                "alignment": 'center',
                "dataField": 'modLinkSn',
                "dataType":  'number',
                "caption":   lang["DOCUMENT"],
                "width":     "165px",          
                "allowEditing": true,   
                "cellTemplate": "linkedDocumentViewTemplate",
                "editCellTemplate": "linkedDocumentEditTemplate",
            },
            {
                "alignment": 'center',
                "dataField": 'ismaster',
                "dataType":  'boolean',
                "caption":   lang["IS_MASTER"],
                "allowEditing": true,
                "calculateCellValue": (data) => {
                    let cellvalue = (data.ismaster == "T" || data.ismaster == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue":  function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            }
        ];
        return columns;
    }

}
