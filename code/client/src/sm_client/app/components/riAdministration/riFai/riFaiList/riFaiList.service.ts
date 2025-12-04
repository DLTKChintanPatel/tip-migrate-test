import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root'
})
export class RiFaiListService {
    constructor ( ) {}

    getFaiListColumns ( lang: Map<string, string> ): TipGridColumn[] {
        return [
            {
                "alignment": "center",
                "dataField": 'partNumber',
                "caption":   lang['PART_NUMBER']
            },
            {
                "alignment": "center",
                "dataField": 'partRevision',
                "caption":   lang['PART_REVISION']
            },
            {
                "alignment": "center",
                "dataField": 'vnumber',
                "caption":   lang['SUPPLIER']
            },
            {
                "alignment": "center",
                "dataField": 'siteCode',
                "caption":   lang['SITE_CODE']
            },
            {
                "alignment": "center",
                "dataField": 'manufacturer',
                "caption":   lang['MANUFACTURER']
            },
            {
                "alignment": "center",
                "dataField": 'firstDate',
                "caption":   lang['DATE_FAI'],
                "dataType":  "date"
            },
            {
                "alignment": "center",
                "dataField": 'forceFiOnNextR',
                "caption":   lang['REACTIVATE_FAI']
            },
            {
                "alignment": "center",
                "dataField": 'revision',
                "caption":   lang['REVISION']
            },
            {
                "alignment": "center",
                "dataField": 'whoModified',
                "caption":   lang['REVISED_BY'],
            },
            {
                "alignment": "center",
                "dataField": 'dateModified',
                "caption":   lang['DATE_REVISED'],
                "dataType":  "date"
            },
            {
                "alignment": "center",
                "dataField": 'partType',
                "caption":   lang['PART_TYPE']
            },
            {
                "alignment": "center",
                "dataField": 'faiType',
                "caption":   lang['FAI_TYPE']
            },
            {
                "alignment": "center",
                "dataField": 'reason',
                "caption":   lang['FAI_FULL_PARTIAL_REASON']
            },
            {
                "alignment": "center",
                "dataField": 'reviewedBy',
                "caption":   lang['REVIEWED_BY']
            },
            {
                "alignment": "center",
                "dataField": 'reviewDate',
                "caption":   lang['DATE_REVIEW'],
                "dataType":  "date"
            },
            {
                "alignment": "center",
                "dataField": 'faiOrgCode',
                "caption":   lang['SUPPLIER_CODE']
            },
            {
                "alignment": "center",
                "dataField": 'poNumber',
                "caption":   lang['PO_NUMBER']
            },
            {
                "alignment": "center",
                "dataField": 'risn',
                "caption":   lang['FAI_IDENTIFIER'],
                headerCellTemplate: (headerElement, headerInfo) => {
                    $(headerElement).text(headerInfo.column.caption); // Set the column header text
                    $(headerElement).attr('title', lang['INSPECTION_SEQUENCE_NUMBER']); // Set the tooltip
                }
            },
            {
                "alignment": "center",
                "dataField": 'faiComplete',
                "caption":   lang['FIRST_ARTICLE_INSPECTION_COMPLETE']
            },
            {
                "alignment": "center",
                "dataField": 'completedBy',
                "caption":   lang['COMPLETED_BY'],
            },
            {
                "alignment": "center",
                "dataField": 'dateCompleted',
                "caption":   lang['DATE_COMPLETED'],
                "dataType":  "date"
            },
            {
                "alignment": "center",
                "dataField": 'hardCopy',
                "caption":   lang['HARD_COPY_PRINTOUT_ON_FILE'],
            }
        ];
    }
}

