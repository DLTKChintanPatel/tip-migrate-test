import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseLoginIdRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseLoginIdRequestDTO.model";
import { LoginIdProgramCodeAccessSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/loginIdProgramCodeAccessSaveRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class LoginIdProgramCodeAccessService {

    constructor(private angularDataService: AngularDataService) {}

    getListGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "id":        'programCode',
                "alignment": 'center',
                "dataField": 'programCode',
                "caption":   lang.PROGRAM_CODE
            },
            {
                "id":        'programDesc',
                "alignment": 'center',
                "dataField": 'programDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "id":                 'appliesToFracas',
                "alignment":          'center',
                "dataField":          'appliesToFracas',
                "caption":            lang.APPLIES_TO_FRACAS,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToFracas == 'T' || data.appliesToFracas == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "id":                 'useAutogenTraceInRi',
                "alignment":          'center',
                "dataField":          'useAutogenTraceInRi',
                "caption":            lang.AUTO_GENERATED_TRACE_CODES_WILL_BE_APPLIED_TO_RECEIVERS,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.useAutogenTraceInRi == 'T' || data.useAutogenTraceInRi == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "id":                 'useProgramMrbAppr',
                "alignment":          'center',
                "dataField":          'useProgramMrbAppr',
                "caption":            lang.USE_PROGRAM_TO_NCR_OR_PLAN_RELATION_FOR_APPROVING_THIS_PROGRAM,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.useProgramMrbAppr == 'T' || data.useProgramMrbAppr == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "id":        'revisedBy',
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "id":        'dateRevised',
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang.DATE_REVISED
            }
        ];
        return columns;
    }

    getHistoryGridColumns(lang) {
        const columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED,
                "dataType":  'datetime',
            },
            {
                "alignment": 'center',
                "dataField": 'programCode',
                "caption":   lang.PROGRAM_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'programDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'recordStatus',
                "caption":   lang.RECORD_STATUS
            }
        ];

        return columns;
    }

    getAllBusinessUnitsGridColumns(lang) {
        const columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'programCodeAccess',
                "caption":   lang.PROGRAM_CODE_ACCESS
            },
            {
                "alignment": 'center',
                "dataField": 'programCode',
                "caption":   lang.PROGRAM_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'programDesc',
                "caption":   lang.DESCRIPTION
            }
        ];

        return columns;
    }

    getLoginIdProgramCodeAccess(params: BaseLoginIdRequestDTO) {
        return this.angularDataService
            .getLoginIdProgramCodeAccess(params);
            .pipe(
                map(response => response.body)
            );
    }

    getLoginIdProgramCodeAccessAuditTrail(params: BaseLoginIdRequestDTO) {
        return this.angularDataService
            .getLoginIdProgramCodeAccessAuditTrail(params);
            .pipe(
                map(response => response.body)
            );
    }

    getLoginIdProgramCodeAccessAllBusinessUnits(params: BaseLoginIdRequestDTO) {
        return this.angularDataService
            .getLoginIdProgramCodeAccessAllBusinessUnits(params);
            .pipe(
                map(response => response.body)
            );
    }

    saveOrUpdateLoginIdProgramCodeAccess(params: LoginIdProgramCodeAccessSaveRequestDTO) {
        return this.angularDataService
            .saveOrUpdateLoginIdProgramCodeAccess(params);
            .pipe(
                map(response => response.body)
            );
    }

    getCurrentDBTime() {
        return this.angularDataService.getCurrentDBTime();
    }
}