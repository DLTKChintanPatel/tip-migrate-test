// LINT_TAG 7515CD23BF2D20440B1A574176704772E6ECBB9B8829D69C031629493D595EC0

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../common/dataservice/angularDataService.service";
import DataService from "../../common/dataservice/dataService";
import { BaseRequestDTO } from "../../common/dataservice/dto/baseRequestDTO.model";
import { TipGridColumn } from "../tipBasicComponents/grid/grid.types";
import { CorrectiveActionRequestDTO } from "../../common/dataservice/dto/correctiveActionRequestDTO.model";
import { CaReverseRequestDTO } from "../../common/dataservice/dto/caReverseRequestDTO.model";
import { pwAdminRequestDTO } from "../../common/dataservice/dto/pwAdminRequestDTO.model";
import { CaReportTypeRelRequestDTO } from "../../common/dataservice/dto/caReportTypeRelRequestDTO.model";

@Injectable({
    providedIn: "root"
})

export class CorrectiveActionService {

    constructor ( private dataService: DataService, private angularDataService: AngularDataService ) {
    }

    getCaRecord ( params: CorrectiveActionRequestDTO ) {
        return this.angularDataService.getCaRecord( params, false ).pipe(map(result => result.body));
    }

    reverseCa(params: CaReverseRequestDTO) {
        return this.angularDataService.reverseCa(params).pipe(map(result => result.body));
    }

    getCaTypeList () {
        let userData = this.dataService.getUser().getUserData();
        let params: BaseRequestDTO = {
            "businessUnit": userData.businessUnit
        };
        return this.angularDataService.getCaTypeList(params).pipe(map(result => result.body));
    }

    getCaPwAdmin(params: pwAdminRequestDTO) {
        return this.angularDataService.getCaPwAdmin( params ).pipe(map(result => result.body));
    }

    getCaProcessReportList( params: BaseRequestDTO ) {
        return this.angularDataService.getCaProcessReportList(params).pipe(map(result => result.body));
    }

    getCaTypeReportTypeRelList( params: CaReportTypeRelRequestDTO ) {
        return this.angularDataService.getCaTypeReportTypeRelList(params).pipe(map(result => result.body));
    }

    getCaTypeListGridColumns ( lang ) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'type',
                "caption":   lang.CA_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.CA_TYPE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'typeStyle',
                "caption":   lang.TYPE_STYLE
            },
            {
                "alignment": 'center',
                "dataField": 'caTypeClass',
                "caption":   lang.TYPE_CLASSIFICATION
            }
        ];
        return columns;
    }

}
