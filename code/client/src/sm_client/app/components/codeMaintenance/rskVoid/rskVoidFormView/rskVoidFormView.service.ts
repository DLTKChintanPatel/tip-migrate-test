import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { RskVoidRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskVoidRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { Observable } from 'rxjs';
import { ResultDTO } from 'src/sm_client/app/common/dataservice/dto/resultDTO.model';

@Injectable({
    providedIn: 'root'
})
export class RskVoidFormViewService {
    constructor(readonly angularDataService: AngularDataService) {
    }

    voidRsk(params: RskVoidRequestDTO): Observable<ResultDTO> {
        return this.angularDataService.voidRsk(params).pipe(
            map(response => response.body)
        );
    }

    getFormFields(rskVoidRecord: RskVoidRequestDTO): TipQaUiElement[] {
        return [
            {
                id:             "rskNumber",
                elementType:    "input",
                displayLabelID: "RSK_NUMBER",
                showLabel:      true,
                isVisible:      true,
                isReadOnly:     true,
                isRequired:     false,
                drawRedBorder:  false,
                dataSource:     rskVoidRecord,
                maxlength:      10,
                bindValue:      "rsknumber",
                helpdoc_key:    "RSK_NUMBER"
            },
            {
                id:             "rskType",
                elementType:    "input",
                displayLabelID: "RSK_TYPE",
                showLabel:      true,
                isVisible:      true,
                isReadOnly:     true,
                isRequired:     false,
                drawRedBorder:  false,
                dataSource:     rskVoidRecord,
                maxlength:      10,
                bindValue:      "rskType",
                helpdoc_key:    "RSK_TYPE"
            },
            {
                id:             "rskStatus",
                elementType:    "input",
                displayLabelID: "RSK_STATUS",
                showLabel:      true,
                isVisible:      true,
                isReadOnly:     true,
                isRequired:     false,
                drawRedBorder:  false,
                dataSource:     rskVoidRecord,
                maxlength:      3,
                bindValue:      "rskStatus",
                helpdoc_key:    "RSK_STATUS"
            },
            {
                id:             "rskPn",
                elementType:    "input",
                displayLabelID: "PART_NUMBER",
                showLabel:      true,
                isVisible:      true,
                isReadOnly:     true,
                isRequired:     false,
                drawRedBorder:  false,
                dataSource:     rskVoidRecord,
                maxlength:      50,
                bindValue:      "rskPn",
                helpdoc_key:    "PART_NUMBER"
            },
            {
                id:             "rskPo",
                elementType:    "input",
                displayLabelID: "PO_NUMBER",
                showLabel:      true,
                isVisible:      true,
                isReadOnly:     true,
                isRequired:     false,
                drawRedBorder:  false,
                dataSource:     rskVoidRecord,
                maxlength:      20,
                bindValue:      "rskPo",
                helpdoc_key:    "PO_NUMBER"
            },
            {
                id:             "rskSummary",
                elementType:    "input",
                displayLabelID: "SUMMARY",
                showLabel:      true,
                isVisible:      true,
                isReadOnly:     true,
                isRequired:     false,
                drawRedBorder:  false,
                dataSource:     rskVoidRecord,
                maxlength:      255,
                bindValue:      "rskSummary",
                helpdoc_key:    "SUMMARY"
            },
            {
                id:             "rskWhoResp",
                elementType:    "input",
                displayLabelID: "ASSIGNED_TO",
                showLabel:      true,
                isVisible:      true,
                isReadOnly:     true,
                isRequired:     false,
                drawRedBorder:  false,
                dataSource:     rskVoidRecord,
                maxlength:      10,
                bindValue:      "rskWhoResp",
                helpdoc_key:    "ASSIGNED_TO"
            },
            {
                id:             "whoModified",
                elementType:    "input",
                displayLabelID: "REVISED_BY",
                showLabel:      true,
                isVisible:      true,
                isReadOnly:     true,
                isRequired:     false,
                drawRedBorder:  false,
                dataSource:     rskVoidRecord,
                maxlength:      10,
                bindValue:      "whoModified",
                helpdoc_key:    "REVISED_BY_OR_REVIEWED_BY"
            },
            {
                id:             "dateModified",
                elementType:    "input",
                displayLabelID: "DATE_REVISED",
                showLabel:      true,
                isVisible:      true,
                isReadOnly:     true,
                isRequired:     false,
                drawRedBorder:  false,
                dataSource:     rskVoidRecord,
                bindValue:      "dateModified",
                helpdoc_key:    "DATE_REVISED_OR_DATE_REVIEWED"
            },
            {
                id:             "businessUnit",
                elementType:    "input",
                displayLabelID: "BUSINESS_UNIT",
                showLabel:      true,
                isVisible:      true,
                isReadOnly:     true,
                isRequired:     false,
                drawRedBorder:  false,
                dataSource:     rskVoidRecord,
                maxlength:      3,
                bindValue:      "businessUnit",
                helpdoc_key:    "BUSINESS_UNIT"
            }
        ];
    }
}

