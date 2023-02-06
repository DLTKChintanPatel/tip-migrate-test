import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DmTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmTypeRequestDTO.model';
import { DocumentFamilyViewRequestDTO } from 'src/sm_client/app/common/dataservice/dto/documentFamilyViewRequestDTO.model';
import { DmProcessDomain } from '../dmProcess.domain';
import { TipTreeListColumn } from '../../../tipBasicComponents/tip-tree-list/tip-tree-list.types';

@Injectable({
    providedIn: 'root',
})
export class DmReleasedDocumentService {
    constructor(private angularDataService: AngularDataService, private domain: DmProcessDomain) {
    }

    getDmType(params: DmTypeRequestDTO) {
        return this.angularDataService.getDmType(params)
            .pipe(map(response => response.body));
    }
    
    getDMFamilyViewerList(params: DocumentFamilyViewRequestDTO) {
        return this.angularDataService.getDMFamilyViewerList(params)
            .pipe(map(response => response.body));
    }

    getDMFamilyViewerListAll(params: DocumentFamilyViewRequestDTO) {
        return this.angularDataService.getDMFamilyViewerListAll(params)
            .pipe(map(response => response.body));
    }

    getIndentureGridColumns(lang: Map<string, string>): TipTreeListColumn[] {
        let columns: TipTreeListColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'parentId',
                "caption":      lang["DOWNLOAD"]
                // "cellTemplate": (container) => {
                //     container.append(self.$compile(`<i class="glyphicon glyphicon-download-alt show-pointer"></i>`)(self.$scope));
                // }
            },
            {
                "dataField": "dmsn",
                "dataType":  'number',
                "caption":   lang["DM_NUMBER"],
                "alignment": "center",
            },
            {
                "dataField": "documentIdentifier",
                "dataType":  'string',
                "caption":   lang["IDENTIFIER"],
                "alignment": "center",
            },
            {
                "dataField":    "docRev",
                "dataType":     'string',
                "caption":      lang["DM_REVISION"],
                "alignment":    "center",
                "cellTemplate": function (container, options) {
                    if (options.data.docSuperseded == 'T') {
                        container.addClass('tip-yellow-background');
                    } else if (options.data.dmStatus == 'OBS') {
                        container.addClass('tip-red-background');
                    }
                    container[0].innerText = options.data.docRev ? options.data.docRev : "";
                },
            },
            {
                "dataField": "filename",
                "dataType":  'string',
                "caption":   lang["DOCUMENT"],
                "alignment": "center",
            },
            {
                "alignment": "center",
                "dataType":  'date',
                "dataField": 'dateReleased',
                "caption":   lang["DATE_RELEASED"]
            },
            {
                "dataField":          "docSuperseded",
                "caption":            lang["DOC_SUPERESED"],
                "alignment":          "center",
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.docSuperseded == 'T' || data.docSuperseded == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "dataField":          "revSupersedesPreRev",
                "caption":            lang["SUPERSEDES_PREVIOUS"],
                "alignment":          "center",
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.revSupersedesPreRev == 'T' || data.revSupersedesPreRev == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "dataField": "factoryCode",
                "dataType":  'string',
                "caption":   lang["FACTORY_CODE"],
                "alignment": "center",
            },
            {
                "alignment": "center",
                "dataField": 'location',
                "dataType":  'string',
                "caption":   lang["LOCATION_CODE"]
            },
            {
                "dataField": "dmReferenceDoc",
                "dataType":  'string',
                "caption":   lang["REFERENCE_DOCUMENT"],
                "alignment": "center",
            },
            {
                "dataField": "documentRevision",
                "dataType":  'string',
                "caption":   lang["DOCUMENT_REVISION"],
                "alignment": "center",
            },
            {
                "alignment": "center",
                "dataType":  'number',
                "dataField": 'dmrsn',
                "caption":   lang["DMRSN"]
            },
            {
                "alignment": "center",
                "dataType":  'number',
                "dataField": 'ncsn',
                "caption":   lang["NCSN"]
            },
            {
                "dataField": "documentStoredAs",
                "dataType":  'string',
                "caption":   lang["DOCUMENT_RELEASED"],
                "alignment": "center",
            }
        ];
        return columns;
    }
}
