import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { RskVoidDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskVoidDataRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { Observable } from 'rxjs';
import { RskVoidDataResponseDTO } from 'src/sm_client/app/common/dataservice/dto/rskVoidDataResponseDTO.model';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';

export interface RskVoidQueryCallbacks {
    allOpenEvent: () => void;
    clearEvent: () => void;
    insertPartNumber: () => void;
}

@Injectable({
    providedIn: 'root'
})
export class RskVoidQueryService {
    constructor(readonly angularDataService: AngularDataService) {
    }

    runQuery(params: RskVoidDataRequestDTO): Observable<RskVoidDataResponseDTO> {
        return this.angularDataService.getRskVoidList(params).pipe(
            map(response => response.body)
        );
    }

    getQueryFields(queryData: RskVoidDataRequestDTO, statusList: any[], callbacks: RskVoidQueryCallbacks): TipQaUiElement[] {
        return [
            {
                id:             "rskNumber",
                elementType:    "input",
                displayLabelID: "RSK_NUMBER",
                showLabel:      true,
                isVisible:      true,
                isReadOnly:     false,
                isRequired:     false,
                drawRedBorder:  false,
                dataSource:     queryData,
                bindValue:      "rskNumber",
                maxlength:      10,
                helpdoc_key:    "RSK_Number"
            },
            {
                id:                "rskStatus",
                elementType:       "dropdownMultiButtons",
                displayLabelID:    "RSK_STATUS",
                showLabel:         true,
                isVisible:         true,
                isReadOnly:        false,
                isRequired:        false,
                drawRedBorder:     false,
                dataSource:        queryData,
                dropdownselection: statusList,
                bindValue:         "rskStatus",
                allOpenEvent:      callbacks.allOpenEvent,
                maxlength:         3,
                clearEvent:        callbacks.clearEvent
            },
            {
                id:             "rskPo",
                elementType:    "input",
                displayLabelID: "PO_NUMBER",
                showLabel:      true,
                isVisible:      true,
                isReadOnly:     false,
                isRequired:     false,
                drawRedBorder:  false,
                dataSource:     queryData,
                maxlength:      20,
                bindValue:      "rskPo",
                helpdoc_key:    "PO_NUMBER"
            },
            {
                id:             "rskLn",
                elementType:    "number",
                displayLabelID: "PO_LINE_NUMBER",
                showLabel:      true,
                isVisible:      true,
                isReadOnly:     false,
                isRequired:     false,
                drawRedBorder:  false,
                dataSource:     queryData,
                maxlength:      10,
                bindValue:      "rskLn",
                helpdoc_key:    "PO_LINE_NUMBER"
            },
            {
                id:             "partNumber",
                elementType:    "searchableinput",
                displayLabelID: "PART_NUMBER",
                isVisible:      true,
                isReadOnly:     false,
                isRequired:     false,
                drawRedBorder:  false,
                showLabel:      true,
                dataSource:     queryData,
                bindValue:      "partNumber",
                ngClickEvent:   callbacks.insertPartNumber,
                maxlength:      50
            }
        ];
    }
}
