import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { ChRecordGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/chRecordGetRequestDTO.model";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { ReassignChRequestDTO } from "src/sm_client/app/common/dataservice/dto/reassignChRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { ChClosureListDTO } from "src/sm_client/app/common/dataservice/dto/chClosureListDTO.model";
import { NcSerialCreateDTO } from "src/sm_client/app/common/dataservice/dto/ncSerialCreateDTO.model";
import { ChProcessToNextStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/chProcessToNextStatusRequestDTO.model";
import { ApprovalGroupRequestDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupRequestDTO.model";
import { ChLetterListRequestDTO } from "src/sm_client/app/common/dataservice/dto/chLetterListRequestDTO.model";
import { ChCustomDataGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/chCustomDataGetRequestDTO.model";
import { ChCustomDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/chCustomDataSaveRequestDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";

@Injectable({
    providedIn: 'root'
})
export class ChClosureService {
    constructor(private angularDataService: AngularDataService){

    }

    getMemoText(request: MemoRequestDTO) {
        return this.angularDataService.getMemo(request).pipe(map(result => result.body));
    }

    saveChClosure(request: ChClosureListDTO) {
        return this.angularDataService.saveChClosure(request).pipe(map(result => result.body));
    }

    reassignCh(request: ReassignChRequestDTO) {
        return this.angularDataService.reassignCh(request).pipe(map(result => result.body));
    }

    getAllocatedBasedOnLetterForCls(request: NcSerialCreateDTO) {
        return this.angularDataService.getAllocatedBasedOnLetterForCls(request).pipe(map(result => result.body));
    }

    processToNextChStatus(request: ChProcessToNextStatusRequestDTO) {
        return this.angularDataService.processToNextChStatus(request).pipe(map(result => result.body));
    }

    getChRecord(request: ChRecordGetRequestDTO) {
        return this.angularDataService.getChRecord(request).pipe(map(result => result.body));
    }

    getApprovalData(request: ApprovalGroupRequestDTO) {
        return this.angularDataService.getApprovalData(request).pipe(map(result => result.body));
    }

    getSerialAssignGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "dataType":  'number',
                "caption":   lang.QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "dataType":  'string',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "dataType":  'string',
                "caption":   lang.LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "dataType":  'string',
                "caption":   lang.HEAT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "dataType":  'string',
                "caption":   lang.DATE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'chTransactSn',
                "dataType":  'number',
                "caption":   '',
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'chsn',
                "dataType":  'number',
                "caption":   '',
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'chLetter',
                "dataType":  'string',
                "caption":   '',
                "visible":   false
            }
        ];
        return columns;
    }

    getTraceGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "dataType":  'number',
                "caption":   lang.QUANTITY,
                "width":     80
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "dataType":  'string',
                "caption":   lang.SERIAL_NUMBER,
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "dataType":  'string',
                "caption":   lang.LOT_CODE,
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "dataType":  'string',
                "caption":   lang.HEAT_CODE,
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "dataType":  'string',
                "caption":   lang.DATE_CODE,
                "width":     110
            }
            // ,
            // {
            //     alignment: 'center',
            //     dataField: 'chTransactSn',
            //     caption: '',
            //     visible: false
            // },
            //  {
            //     alignment: 'center',
            //     dataField: 'chsn',
            //     caption: '',
            //     visible: false
            // },
            //  {
            //     alignment: 'center',
            //     dataField: 'chLetter',
            //     caption: '',
            //     visible: false
            // }

        ];
        return columns;
    }

    getAssignGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "dataType":  'number',
                "caption":   lang.QUANTITY,
                "width":     80
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "dataType":  'string',
                "caption":   lang.SERIAL_NUMBER,
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "dataType":  'string',
                "caption":   lang.LOT_CODE,
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "dataType":  'string',
                "caption":   lang.HEAT_CODE,
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "dataType":  'string',
                "caption":   lang.DATE_CODE,
                "width":     110
            }
            // ,
            // {
            //     alignment: 'center',
            //     dataField: 'chTransactSn',
            //     caption: '',
            //     visible: false
            // },
            //  {
            //     alignment: 'center',
            //     dataField: 'chsn',
            //     caption: '',
            //     visible: false
            // },
            //  {
            //     alignment: 'center',
            //     dataField: 'chLetter',
            //     caption: '',
            //     visible: false
            // }
        ];
        return columns;
    }

    getStandardClosureGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'shortDesc',
                "dataType":  'string',
                "caption":   lang.SHORT_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
                "caption":   lang.BUSINESS_UNIT
            },

        ];
        return columns;
    }

    getLoginIdGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'approvalGroup',
                "dataType":  'string',
                "caption":   lang.APPROVAL_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "dataType":  'string',
                "caption":   lang.LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'firstName',
                "dataType":  'string',
                "caption":   lang.FIRST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'lastName',
                "dataType":  'string',
                "caption":   lang.LAST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'string',
                "caption":   lang.DATE_MODIFIED
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "dataType":  'string',
                "caption":   lang.WHO_MODIFIED
            }

        ];
        return columns;
    }

    getStandardClosureData() {
        return this.angularDataService.getStandardClosureData().pipe(map(result => result.body));
    }

    getChLetterList(request: ChLetterListRequestDTO) {
        return this.angularDataService.getChLetterList(request).pipe(map(result => result.body));
    }

    getLetterListGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'chLetter',
                "dataType":  'string',
                "caption":   lang.LETTER,
            },
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "dataType":  'number',
                "caption":   lang.QUANTITY,
            },
            {
                "alignment": 'center',
                "dataField": 'complaintCode',
                "dataType":  'string',
                "caption":   lang.COMPLAINT_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'complaintCodeDescription',
                "dataType":  'string',
                "caption":   lang.DESCRIPTION
            }
        ];
        return columns;
    }

    getSavedCustomElementDataForCh ( request: ChCustomDataGetRequestDTO ) {
        return this.angularDataService.getSavedCustomElementDataForCh(request).pipe(map(result => result.body));
    }

    saveCustomElementDataForCh ( request: ChCustomDataSaveRequestDTO ) {
        return this.angularDataService.saveCustomElementDataForCh(request).pipe(map(result => result.body));
    }

    getAllCustomElements ( params: CustomElementGetRequestDTO ) {
        return this.angularDataService.getAllCustomElements(params).pipe(map(result => result.body));
    }

    updateRecordsToElementsRelation ( params: EnableCustomDataCaptureRequestDTO ) {
        return this.angularDataService.updateRecordsToElementsRelation(params).pipe(map(result => result.body));
    }

}