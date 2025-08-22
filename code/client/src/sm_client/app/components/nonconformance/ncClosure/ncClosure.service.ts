import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ApprovalGroupRequestDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupRequestDTO.model";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { NcCustomDataGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncCustomDataGetRequestDTO.model";
import { NcCustomDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncCustomDataSaveRequestDTO.model";
import { NclineClsListDTO } from "src/sm_client/app/common/dataservice/dto/nclineClsListDTO.model";
import { NcProcessToNextStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncProcessToNextStatusRequestDTO.model";
import { NcSerialClsListDTO } from "src/sm_client/app/common/dataservice/dto/ncSerialClsListDTO.model";
import { NcSerialCreateDTO } from "src/sm_client/app/common/dataservice/dto/ncSerialCreateDTO.model";
import { ReassignNcRequestDTO } from "src/sm_client/app/common/dataservice/dto/reassignNcRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { UserSettingsRequestDTO } from "src/sm_client/app/common/dataservice/dto/userSettingsRequestDTO.model";
import { UserSettingsResponseDTO } from "src/sm_client/app/common/dataservice/dto/userSettingsResponseDTO.model";
import { Observable } from "rxjs";

@Injectable({
    providedIn: "root"
})
export class NcClosureService {
    constructor(private angularDataService: AngularDataService) {
    }

    getMemoText(request: MemoRequestDTO) {
        return this.angularDataService.getMemo(request).pipe(map(result => result.body));
    }

    saveNcClosure(request: NclineClsListDTO) {
        return this.angularDataService.saveNcClosure(request).pipe(map(result => result.body));
    }

    reassignNc(request: ReassignNcRequestDTO) {
        return this.angularDataService.reassignNc(request).pipe(map(result => result.body));
    }

    getAllocatedBasedOnLetterForCls(request: NcSerialCreateDTO) {
        return this.angularDataService.getAllocatedBasedOnLetterForCls(request).pipe(map(result => result.body));
    }

    saveNcSerialClsPerLetterPerTraceability(request: NcSerialClsListDTO) {
        return this.angularDataService.saveNcSerialClsPerLetterPerTraceability(request).pipe(map(result => result.body));
    }

    deleteNcSerialCls(request: NcSerialClsListDTO) {
        return this.angularDataService.deleteNcSerialCls(request).pipe(map(result => result.body));
    }

    processToNextNcStatus(request: NcProcessToNextStatusRequestDTO) {
        return this.angularDataService.processToNextNcStatus(request).pipe(map(result => result.body));
    }

    getApprovalData(request: ApprovalGroupRequestDTO) {
        return this.angularDataService.getApprovalData(request).pipe(map(result => result.body));
    }

    getStandardClosureData() {
        return this.angularDataService.getStandardClosureData().pipe(map(result => result.body));
    }

    getSavedCustomElementDataForNc(request: NcCustomDataGetRequestDTO) {
        return this.angularDataService.getSavedCustomElementDataForNc(request).pipe(map(result => result.body));
    }

    saveCustomElementDataForNc(request: NcCustomDataSaveRequestDTO) {
        return this.angularDataService.saveCustomElementDataForNc(request).pipe(map(result => result.body));
    }

    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(params).pipe(map(result => result.body));
    }

    updateRecordsToElementsRelation(params: EnableCustomDataCaptureRequestDTO) {
        return this.angularDataService.updateRecordsToElementsRelation(params).pipe(map(result => result.body));
    }

    getSupplierDefaultContacts(params: SupplierDefaultContactRequestDTO) {
        return this.angularDataService.getSupplierDefaultContacts(params).pipe(map(result => result.body));
    }

    getUserPref(params: UserSettingsRequestDTO): Observable<UserSettingsResponseDTO> {
        return this.angularDataService.getUserPref(params).pipe(
            map(response => response.body)
        );
    }

    getSerialAssignGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang["QUANTITY"]
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   lang["SERIAL_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang["LOT_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   lang["HEAT_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   lang["DATE_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncTransactSn',
                "caption":   '',
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'ncsn',
                "caption":   '',
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'ncLetter',
                "caption":   '',
                "visible":   false
            }
        ];
        return columns;
    }

    getTraceGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang["QUANTITY"],
                "width":     80
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   lang["SERIAL_NUMBER"],
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang["LOT_CODE"],
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   lang["HEAT_CODE"],
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   lang["DATE_CODE"],
                "width":     110
            }

        ];
        return columns;
    }

    getAssignGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang["QUANTITY"],
                "width":     80
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   lang["SERIAL_NUMBER"],
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang["LOT_CODE"],
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   lang["HEAT_CODE"],
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   lang["DATE_CODE"],
                "width":     110
            }
        ];
        return columns;
    }

    getStandardClosureGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'shortDesc',
                "caption":   lang["SHORT_DESC"]
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            },

        ];
        return columns;
    }

    getLoginIdGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'approvalGroup',
                "caption":   lang["APPROVAL_GROUP"]
            },
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang["LOGIN_ID"]
            },
            {
                "alignment": 'center',
                "dataField": 'firstName',
                "caption":   lang["FIRST_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'lastName',
                "caption":   lang["LAST_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'datetime',
                "format":    'MM/dd/yyyy hh:mm:ss a',
                "caption":   lang["DATE_MODIFIED"]
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang["WHO_MODIFIED"]
            }

        ];
        return columns;
    }
}
