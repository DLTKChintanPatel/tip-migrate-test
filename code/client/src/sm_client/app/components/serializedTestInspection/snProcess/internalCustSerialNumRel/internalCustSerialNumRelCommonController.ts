// LINT_TAG 9319F60C7293653641B38A71D16A4437A51F8AA1A675675C9F007438E671D0B6
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import BaseComponentController from "../../../baseComponent.controller";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import * as lodash from 'lodash';
import {InternalCustSerialNumRelDomain} from "./internalCustSerialNumRel.domain";

export class InternalCustSerialNumRelCommonController extends BaseComponentController {
    constructor(name:string, public domain: InternalCustSerialNumRelDomain, public tipSharedService:TipSharedService) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService);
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
        // TODO: Fix hlog usage - $log.info( 'Original text :' + htmlText );
        let wrapped = $( "<div>" + htmlText + "</div>" );
        wrapped.find( "meta" ).remove();
        wrapped.find( "title" ).remove();
        memoText = wrapped.html();
        // TODO: Fix hlog usage - $log.info( 'Modified text with Head and Body removed :' + memoText );
        return memoText;
    }

}

