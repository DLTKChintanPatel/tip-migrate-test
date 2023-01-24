import { map } from 'rxjs/operators';
import $log from 'hlog';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DmTypeHistoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmTypeHistoryRequestDTO.model';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class DmTypeHistoryService {
    constructor (private angularDataService: AngularDataService) {
    }

    getDmTypeHistoryList(request: DmTypeHistoryRequestDTO){
        return this.angularDataService.getDmTypeHistoryList(request).pipe(
            map(response => response.body)
        )
    }

    getMemo ( request: MemoRequestDTO ) {
        return this.angularDataService.getMemo( request ).pipe(
            map(response => response.body)
        );
    }

    getDMTypeHistoryListGridColumns(lang){
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'revisionDate',
                "caption":   lang.DATE_REVISED,
                "dataType" : 'date'
            },
            {
                "alignment": 'center',
                "dataField": 'dmTypeCode',
                "caption":   lang.DM_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.DESCRIPTION
            },
            // { TODO: Document Header Page
            //     "alignment": 'center',
            //     "dataField": '',
            //     "caption":   lang.DM_TYPE
            // },
            {
                "alignment": 'center',
                "dataField": 'reqReviewScheduled',
                "caption":   lang.REQUIRE_PERIODIC_DOCUMENT_REVIEW
            },
            {
                "alignment": 'center',
                "dataField": 'frequencyType',
                "caption":   lang.FREQUENCY_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'frequencyNumber',
                "caption":   lang.FREQUENCY
            },
            {
                "alignment": 'center',
                "dataField": 'alwViewObsDoc',
                "caption":   lang.ALLOW_DM_VIEWER_TO_DISPLAY_OBSOLETE_DOCUMENTS
            },
            {
                "alignment": 'center',
                "dataField": 'alwViewExpReviewDateDoc',
                "caption":   lang.ALLOW_DM_VIEWER_TO_DISPLAY_DOCUMENTS_WITH_A_PAST_DUE_PERIODIC_REVIEW_DATE 
            },
            {
                "alignment": 'center',
                "dataField": 'alwViewSupersededDoc',
                "caption":   lang.ALLOW_DM_VIEWER_TO_DISPLAY_SUPERSEDED_DOCUMENTS
            },
            // {TODO: Allow DM Type Code to be available on the DM Viewer Query dropdown....
            //     "alignment": 'center',
            //     "dataField": '',
            //     "caption":   lang.DM_TYPE
            // },
            {
                "alignment": 'center',
                "dataField": 'useAsFillInTemplate',
                "caption":   lang.DOC_USED_TEMPLATES_FILL_IN_FORM
            },
            {
                "alignment": 'center',
                "dataField": 'autoAssignDocAuthor',
                "caption":   lang.AUTO_FILL_AUTHOR
            },
            {
                "alignment": 'center',
                "dataField": 'autoAssignDocOwner',
                "caption":   lang.AUTO_FILL_OWNER
            },
            {
                "alignment": 'center',
                "dataField": 'autoFillTitle',
                "caption":   lang.AUTO_FILL_THE_TITLE_WITH_THE_DOCUMENT_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'autoSaveDoc',
                "caption":   lang.AUTO_SAVE_THE_EVALUATION_TAB_AFTER_SELECTING_A_DOCUMENT_TO_INSERT
            },
            {
                "alignment": 'center',
                "dataField": 'autoProcessFromWe',
                "caption":   lang.AUTO_PROCESS_FROM_WAITING_EVALUATION_WE_WHEN_CREATING_A_NEW_DOCUMENT
            },
            {
                "alignment": 'center',
                "dataField": 'autoReleaseDoc',
                "caption":   lang.AUTO_RELEASE_DOCUMENTS
            },
            {
                "alignment": 'center',
                "dataField": 'typeRestricted',
                "caption":   lang.SECURITY_RESTRICTED_OR_UNRESTRICTED
            },
            {
                "alignment": 'center',
                "dataField": 'assignAuthOwner',
                "caption":   lang.AT_STATUS_OF_REL_ASSIGN_TO_AUTHOR_OR_OWNER
            },
            {
                "alignment": 'center',
                "dataField": 'autoLinkDoc',
                "caption":   lang.AUTO_LINK_ACQUIRED_DOCUMENT_OFF_ADUIT_MODULE_RECEIVING_INSPECTION_OR_PO_PO_LINE
            },
            {
                "alignment": 'center',
                "dataField": 'promptForCommentsReassign',
                "caption":   lang.WHEN_REASSIGNING_THIS_DOCUMENT_TYPE_PROMPT_USER_FOR_COMMENT_INPUT
            },
            {
                "alignment": 'center',
                "dataField": 'forceReassignComment',
                "caption":   lang.FORCE_REASSIGNMENT_COMMENT
            },
            {
                "alignment": 'center',
                "dataField": 'reassignResetEscalation',
                "caption":   lang.WHEN_REASSIGNMENT_THIS_DOCUMENT_TYPE_RESET_ESCALATION_INFORMATION
            },
            {
                "alignment": 'center',
                "dataField": 'forceReverseComment',
                "caption":   lang.FORCE_REVERSAL_COMMENT
            },
            // {TODO: When Processing a Parent Document, Process any Child Document(s)...
            //     "alignment": 'center',
            //     "dataField": '',
            //     "caption":   lang.DM_TYPE
            // },
            // { TODO: Default Value for "Revision Superseds Prevoius Revisions" Check box
            //     "alignment": 'center',
            //     "dataField": '',
            //     "caption":   lang.DM_TYPE
            // },
            {
                "alignment": 'center',
                "dataField": 'lockSupersededFld',
                "caption":   lang.LOCK_THE_REVISION_SUPERSEDES_PREVIOUS_REVISIONS_CHECK_BOX
            },
            {
                "alignment": 'center',
                "dataField": 'alwVdFromWe',
                "caption":   lang.ALLOW_VOID_FROM_STATUS_WE
            },
            {
                "alignment": 'center',
                "dataField": 'alwVdFromApp',
                "caption":   lang.ALLOW_VOID_FROM_STATUS_WA
            },
            {
                "alignment": 'center',
                "dataField": 'alwVdFromWrel',
                "caption":   lang.ALLOW_VOID_FROM_STATUS_WR
            },
            {
                "alignment": 'center',
                "dataField": 'alwVdFromRel',
                "caption":   lang.ALLOW_VOID_FROM_STATUS_REL
            },
            {
                "alignment": 'center',
                "dataField": 'editCommentsWoReverse',
                "caption":   lang.ALLOW_EDITING_COMMENTS_WITHOUT_REVERSE
            },
            {
                "alignment": 'center',
                "dataField": 'editKeywordsWoReverse',
                "caption":   lang.ALLOW_EDITING_KEYWORD_WITHOUT_REVERSE
            },
            {
                "alignment": 'center',
                "dataField": 'editParentdocWoReverse',
                "caption":   lang.ALLOW_EDITING_PARENT_DOCUMENT_WITHOUT_REVERSE
            },
            {
                "alignment": 'center',
                "dataField": 'editTitleWoReverse',
                "caption":   lang.ALLOW_EDITING_TITLE_WITHOUT_REVERSE
            },
            {
                "alignment": 'center',
                "dataField": 'editIdentifierWoReverse',
                "caption":   lang.ALLOW_EDITING_IDENTIFIER_WITHOUT_REVERSE
            },
            {
                "alignment": 'center',
                "dataField": 'editAuthorWoReverse',
                "caption":   lang.ALLOW_EDITING_AUTHOR_WITHOUT_REVERSE
            },
            {
                "alignment": 'center',
                "dataField": 'editOwnerWoReverse',
                "caption":   lang.ALLOW_EDITING_OWNER_WITHOUT_REVERSE 
            },
            {
                "alignment": 'center',
                "dataField": 'editDocRevisionWoReverse',
                "caption":   lang.ALLOW_EDITING_DOC_REVISION_REVERSE
            }
        ];
        return columns;
    }
}