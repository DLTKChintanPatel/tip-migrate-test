import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { DmTypeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmTypeListRequestDTO.model';
import { DmTypeListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/dmTypeListResponseDTO.model';
import { DmTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmTypeRequestDTO.model';
import { DMTypeResponseDTO } from 'src/sm_client/app/common/dataservice/dto/dMTypeResponseDTO.model';
import { DmDocumentListResultDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentListResultDTO.model';
import { DmDocumentRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentRequestDTO.model';
import { DmDocumentResultDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentResultDTO.model';
import { DmDocumentSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentSaveRequestDTO.model';
import { DMRepositoryResultDTO } from 'src/sm_client/app/common/dataservice/dto/dMRepositoryResultDTO.model';
import { GDmVendorRelResultDTO } from 'src/sm_client/app/common/dataservice/dto/gDmVendorRelResultDTO.model';
import { TipGridColumn } from '../../tipBasicComponents/grid/grid.types';
import { DmCreateAttachmentWithoutContentDTO } from 'src/sm_client/app/common/dataservice/dto/dmCreateAttachmentWithoutContentDTO.model';

@Injectable({
    providedIn: 'root',
})
export class SmAssociatedDocumentsService {
    constructor(public angularDataService: AngularDataService) {}

    getDmTypeList(params: DmTypeListRequestDTO): Observable<DmTypeListResponseDTO> {
        return this.angularDataService.getDmTypeList(params).pipe(map(response => response.body));
    }

    getDmType(params: DmTypeRequestDTO): Observable<DMTypeResponseDTO> {
        return this.angularDataService.getDmType(params).pipe(map(response => response.body));
    }

    addGDmVendorRel(params: DmDocumentSaveRequestDTO): Observable<DMRepositoryResultDTO> {
        return this.angularDataService.addGDmVendorRel(params).pipe(map(response => response.body));
    }

    deleteGDmVendorRel(params: DmDocumentSaveRequestDTO): Observable<GDmVendorRelResultDTO> {
        return this.angularDataService.deleteGDmVendorRel(params).pipe(map(response => response.body));
    }

    getDmDocumentList(params: DmDocumentRequestDTO): Observable<DmDocumentListResultDTO> {
        return this.angularDataService.getDmDocumentList(params).pipe(map(response => response.body));
    }

    getDmDocument(params: DmDocumentRequestDTO): Observable<DmDocumentResultDTO> {
        return this.angularDataService.getDmDocument(params).pipe(map(response => response.body));
    }

    addDmDocument(params: DmDocumentSaveRequestDTO): Observable<DMRepositoryResultDTO> {
        return this.angularDataService.addDmDocument(params).pipe(map(response => response.body));
    }

    uploadDmDocumentFileAndGetUploadedFileInfo(file, documentStoredAs: string, businessUnit: string): Observable<DmCreateAttachmentWithoutContentDTO> {
        return this.angularDataService.uploadDmDocumentFileAndGetUploadedFileInfo(file, documentStoredAs, businessUnit).pipe(map(response => response.body));
    }

    getListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'dmsn',
                "caption":   lang['DM_NUMBER']
            },
            {
                "alignment":    'center',
                "dataField":    'filename',
                "allowEditing": false,
                "caption":      lang['DOCUMENT'],
                "cellTemplate": 'filenameViewTemplate'
            },
            {
                "alignment":    'center',
                "dataField":    'docTitle',
                "allowEditing": false,
                "caption":      lang['TITLE']
            },
            {
                "alignment":    'center',
                "dataField":    'docRev',
                "allowEditing": false,
                "caption":      lang['DOC_REVISION']
            },
            {
                "alignment":    'center',
                "dataField":    'dmStatus',
                "allowEditing": false,
                "caption":      lang['DM_STATUS']
            },
            {
                "alignment":    'center',
                "dataField":    'dmTypeCode',
                "allowEditing": false,
                "caption":      lang['DM_TYPE']
            },
            {
                "alignment":    'center',
                "dataField":    'dmCategory',
                "allowEditing": false,
                "caption":      lang['CATEGORY']
            },
            {
                "alignment":    'center',
                "dataField":    'deptNumber',
                "allowEditing": false,
                "caption":      lang['DEPARTMENT']
            },
            {
                "alignment":    'center',
                "dataField":    'docAuthor',
                "allowEditing": false,
                "caption":      lang['AUTHOR']
            },
            {
                "alignment":    'center',
                "dataField":    'owner',
                "allowEditing": false,
                "caption":      lang['OWNER']
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "dataType":     'datetime',
                "allowEditing": false,
                "caption":      lang['DATE_REVISED']
            },
            {
                "alignment":    'center',
                "dataField":    'docReviewDate',
                "dataType":     'datetime',
                "allowEditing": false,
                "caption":      lang['DATE_PERIODIC_REVIEW_DUE']
            },
            {
                "alignment":    'center',
                "dataField":    'poNumber',
                "dataType":     'string',
                "allowEditing": false,
                "caption":      lang['PO_NUMBER']
            },
            {
                "alignment":    'center',
                "dataField":    'releaseNum',
                "dataType":     'number',
                "allowEditing": false,
                "caption":      lang['RELEASE_NUMBER']
            },
            {
                "alignment":    'center',
                "dataField":    'poLine',
                "dataType":     'number',
                "allowEditing": false,
                "caption":      lang['PO_LINE_NUMBER']
            }
        ];
        return columns;
    }

    getDocumentsSubmittalListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                //// cellTemplate: (container, options) => {
                ////     if(options.data.businessUnit) {
                ////         container.append($compile(`<i class="glyphicon glyphicon-info-sign"></i>`)($scope));
                ////     }
                //// }
            },
            {
                "alignment": 'center',
                "dataField": 'docTitle',
                "caption":   lang['TITLE']
            },
            {
                "alignment": 'center',
                "dataField": 'documentIdentifier',
                "caption":   lang['IDENTIFIER']
            },
            {
                "alignment": 'center',
                "dataField": 'documentRevision',
                "caption":   lang['DOCUMENT_REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'dmReferenceDoc',
                "caption":   lang['REFERENCE_DOCUMENT']
            }

        ];
        return columns;
    }
}