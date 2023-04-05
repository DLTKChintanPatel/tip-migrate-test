// LINT_TAG 9319F60C7293653641B38A71D16A4437A51F8AA1A675675C9F007438E671D0B6
'use strict';
import $log from 'hlog';
import BaseComponentController from "../../../baseComponent.controller";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import {UIRouter} from "@uirouter/core";
import {cancelAttachmentBars} from "../../../attachmentBar/attachmentBar";
import lodash from "lodash";
import {InternalCustSerialNumRelDomain} from "./internalCustSerialNumRel.domain";

export class InternalCustSerialNumRelCommonController extends BaseComponentController {
    constructor(name:string, public domain: InternalCustSerialNumRelDomain, public tipSharedService:TipSharedService) {
        super(name, tipSharedService.angularDataService, tipSharedService.uiRouter, domain, tipSharedService);
        this.activate();
    }

    activate() {
        super.activate();
    }

    isInternalCustSerialNumRelViewOnly() {
        let isViewOnly = false;
        if (this.domain.accessType != 'E' || !this.domain.selectedListRow || this.domain.selectedListRow.businessUnit != this.userData.businessUnit) {
            isViewOnly = true;
        }
        return isViewOnly;
    }

    dataModified() {
        if (!this.isInternalCustSerialNumRelViewOnly() ) {
            this.domain.dataChanged = true;
            this.domain.saveDataDisable = false;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
        }
    }

    checkIfUnsavedDataAvailable() {
        if (this.domain.dataChanged) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    removeHeadAndBodyTagsFromHTML ( memoText ) {
        let htmlText = memoText;
        $log.info( 'Original text :' + htmlText );
        let wrapped = $( "<div>" + htmlText + "</div>" );
        wrapped.find( "meta" ).remove();
        wrapped.find( "title" ).remove();
        memoText = wrapped.html();
        $log.info( 'Modified text with Head and Body removed :' + memoText );
        return memoText;
    }

}

