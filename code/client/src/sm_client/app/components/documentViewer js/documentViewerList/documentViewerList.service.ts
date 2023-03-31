import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { DmTypeRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmTypeRequestDTO.model";
import { DocumentFamilyViewRequestDTO } from "src/sm_client/app/common/dataservice/dto/documentFamilyViewRequestDTO.model";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
  })
export class DocumentViewerListService {
    constructor (private angularDataService: AngularDataService) {
    }

    getDmType(params: DmTypeRequestDTO) {
        return this.angularDataService.getDmType(params).pipe(map(result => result.body));
    }

    getDMFamilyViewerList(request: DocumentFamilyViewRequestDTO) {
        return this.angularDataService.getDMFamilyViewerList(request).pipe(map(result => result.body));
    }

    getDmViewerListColumns(lang: Map<string, string>): TipGridColumn[] {
        return [
            {
                "alignment": "center",
                "dataField": 'dmsn',
                "caption":   lang["DM_NUMBER"]
            },
            {
                "alignment": "center",
                "dataField": 'dmStatus',
                "caption":   lang["STATUS"]
            },
            {
                "alignment": "center",
                "dataField": 'docTitle',
                "caption":   lang["TITLE"]
            },
            {
                "alignment": "center",
                "dataField": 'documentIdentifier',
                "caption":   lang["IDENTIFIER"]
            },
            {
                "alignment": "center",
                "dataField": 'filename',
                "caption":   lang["DOCUMENT"]
            },
            {
                "alignment":    "center",
                "dataField":    'documentRevision',
                "caption":      lang["DOCUMENT_REVISION"],
                "cellTemplate": function ( container, options ) {
                    if ( options.data.docSuperseded == 'T' ) {
                        container.addClass( 'tip-yellow-background' );
                    } else if (options.data.dmStatus == 'OBS') {
                        container.addClass( 'tip-red-background' );
                    }
                    //container[0].innerText = options.data.docRev ? options.data.docRev : "";
                    container[0].innerText = options.data.documentRevision ? options.data.documentRevision : "";
                },
            },
            {
                "alignment": "center",
                "dataField": 'dmReferenceDoc',
                "caption":   lang["REFERENCE_DOCUMENT"]
            },
            {
                "alignment": "center",
                "dataField": 'docRev',
                "caption":   lang["DM_REVISION"]
            },
            {
                "alignment": "center",
                "dataField": 'dmTypeCode',
                "caption":   lang["DM_TYPE_CODE"]
            },
            {
                "alignment": "center",
                "dataField": 'dmCategory',
                "caption":   lang["DM_CATEGORY_CODE"]
            },
            {
                "alignment": "center",
                "dataField": 'whoResp',
                "caption":   lang["ASSIGNED_TO"]
            },
            {
                "alignment": "center",
                "dataField": 'docAuthor',
                "caption":   lang["AUTHOR"]
            },
            {
                "alignment": "center",
                "dataField": 'owner',
                "caption":   lang["OWNER"]
            },
            // {
            //     "alignment": "center",
            //     "dataField": 'dateReleased',
            //     "caption":   lang["DOCUMENT_RELEASED"]
            // },
            {
                "alignment": "center",
                "dataField": 'ownedByParent', // NEED TO FIND
                "caption":   lang["OWNED_BY_PARENT"]
            },
            {
                "alignment": "center",
                "dataField": 'parentDocument',
                "caption":   lang["PARENT_DOC"]
            },
            {
                "alignment": "center",
                "dataField": 'parentDmsn', // NEED TO FIND
                "caption":   lang["PARENT_DM_NUMBER"]
            },
            {
                "alignment": "center",
                "dataField": 'parentDocRev', // NEED TO FIND
                "caption":   lang["PARENT_DM_REVISION"]
            },
            {
                "alignment": "center",
                "dataField": 'deptNumber',
                "caption":   lang["DEPARTMENT_NUMBER"]
            },
            {
                "alignment":          "center",
                "dataField":          'docSuperseded',
                "caption":            lang["DOC_SUPERESED"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.docSuperseded == 'T' || data.docSuperseded == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": "center",
                "dataField": 'dateCreate',
                "dataType":  'date',
                "caption":   lang["DATE_CREATED"]
            },
            {
                "alignment": "center",
                "dataField": 'dateReleased',
                "dataType":  'date',
                "caption":   lang["DATE_RELEASED"]
            },
            {
                "alignment": "center",
                "dataField": 'docReviewDate',
                "dataType":  'date',
                "caption":   lang["DOC_REVIEW_DATE"]
            },
            {
                "alignment": "center",
                "dataField": 'contract',
                "caption":   lang["CONTRACT"]
            },
            {
                "alignment": "center",
                "dataField": 'project',
                "caption":   lang["PROJECT"]
            },
            {
                "alignment": "center",
                "dataField": 'priorityRating',
                "caption":   lang["PRIORITY_RATING"]
            },
            {
                "alignment": "center",
                "dataField": 'factoryCode',
                "caption":   lang["FACTORY_CODE"]
            },
            {
                "alignment": "center",
                "dataField": 'location',
                "caption":   lang["LOCATION_CODE"]
            },
            {
                "alignment": "center",
                "dataField": 'programCode',
                "caption":   lang["PROGRAM_CODE"]
            },
            {
                "alignment": "center",
                "dataField": 'poNumber',
                "caption":   lang["PO_NUMBER"]
            },
            {
                "alignment": "center",
                "dataField": 'poLine',
                "caption":   lang["PO_LINE"]
            },
            {
                "alignment": "center",
                "dataField": 'productGroup',
                "caption":   lang["PRODUCT_GROUP"]
            },
            {
                "alignment": "center",
                "dataField": 'productSubgroup',
                "caption":   lang["PRODUCT_SUB_GROUP"]
            },
            {
                "alignment": "center",
                "dataField": 'fracasIdentifier',
                "caption":   lang["FRACAS_IDENTIFIER"]
            },
            {
                "alignment": "center",
                "dataField": 'alwViewExpReviewDateDoc', // NEED TO FIND
                "caption":   lang["DISPLAY_DOC_PAST_DUE_DATE"],
                "width":     200
            },
            {
                "alignment": "center",
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            },
            {
                "alignment": "center",
                "dataField": 'releaseNum', // NEED TO FIND
                "caption":   lang["RELEASE_NUMBER"]
            }
        ];
    }

    getIndentureGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "dataField": "dmsn",
                "caption":   lang["DOC_NUM"],
                "alignment": "center",
            },
            {
                "dataField":    "docRev",
                "caption":      lang["DM_REVISION"],
                "alignment":    "center",
                "cellTemplate": function ( container, options ) {
                    if ( options.data.docSuperseded == 'T' ) {
                        container.addClass( 'tip-yellow-background' );
                    } else if (options.data.dmStatus == 'OBS') {
                        container.addClass( 'tip-red-background' );
                    }
                    container[0].innerText = options.data.docRev ? options.data.docRev : "";
                },
            },
            {
                "dataField": "dmStatus",
                "caption":   lang["DOC_STATUS"],
                "alignment": "center",
            },
            {
                "dataField": "docTitle",
                "caption":   lang["DOC_TITLE"],
                "alignment": "center",
            },
            {
                "dataField": "filename",
                "caption":   lang["DOCUMENT"],
                "alignment": "center",
            },
            {
                "dataField": "ownedByParent",
                "caption":   lang["OWNED_BY_PARENT"],
                "alignment": "center",
            },
            {
                "dataField":          "docSuperseded",
                "caption":            lang["DOC_SUPERESED"],
                "alignment":          "center",
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.docSuperseded == 'T' || data.docSuperseded == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "dataField": "documentRevision",
                "caption":   lang["DOCUMENT_REVISION"],
                "alignment": "center",
            },
            {
                "dataField": "dmCategory",
                "caption":   lang["DM_CATEGORY_CODE"],
                "alignment": "center",
            },
            {
                "dataField": "dmTypeCode",
                "caption":   lang["DM_TYPE_CODE"],
                "alignment": "center",
            },
            {
                "dataField": "dmReferenceDoc",
                "caption":   lang["REFERENCE_DOCUMENT"],
                "alignment": "center",
            },
            {
                "dataField": "documentIdentifier",
                "caption":   lang["IDENTIFIER"],
                "alignment": "center",
            }
        ];
        return columns;
    }
}