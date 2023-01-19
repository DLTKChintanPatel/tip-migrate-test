// LINT_TAG 9319F60C7293653641B38A71D16A4437A51F8AA1A675675C9F007438E671D0B6
'use strict';
import $log from 'hlog';
import BaseComponentController from "../../../baseComponent.controller";
import DataService from "../../../../common/dataservice/dataService";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import {UIRouter} from "@uirouter/core";
import {cancelAttachmentBars, saveAttachmentBars} from "../../../attachmentBar/attachmentBar";
import lodash from "lodash";
import {InternalCustSerialNumRelDomain} from "./internalCustSerialNumRel.domain";

export class InternalCustSerialNumRelCommonController extends BaseComponentController {
    constructor(name:string, public dataService:DataService, public uiRouter: UIRouter, public domain: InternalCustSerialNumRelDomain, public tipSharedService:TipSharedService) {
        super(name, dataService, uiRouter, domain, tipSharedService);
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




    cancelEdit () {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.saveDataDisable = true;
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = false;
            this.domain.dataChanged = false;
            this.domain.selectedListRow = lodash.cloneDeep(this.domain.originalRecord);
            this.domain.selectedListRow.isCustSnAttachmentRevised = "F";
            this.domain.selectedListRow.isCustSnTextRevised = "F";
            this.domain.dispatchEvent( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
        });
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

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                if (this.domain.dataChanged ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    //angular.element( '#internalCustSerialNumRelParentWarningModal' ).modal( 'show' );
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

