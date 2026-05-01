import { Router } from '@angular/router';
import { RiFaiTransactRequestDTO } from "src/sm_client/app/common/dataservice/dto/riFaiTransactRequestDTO.model";
import { SupplierNameRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import { RiFaiDomain } from "./riFai.domain";
import { RiFaiService } from "./riFai.service";
import * as lodash from 'lodash';
import { dateToFrmtDateYyyyMmDd } from "src/sm_client/app/utils/dateUtils";

export class RiFaiCommonController extends BaseComponentController {
    domain: RiFaiDomain;
    messageDialogBoxService: MessageDialogBoxService;
    currentModified: boolean;
    isNewRecord: boolean;

    constructor(name: string, public riFaiDomain: RiFaiDomain , tipSharedService: TipSharedService, public riFaiService: RiFaiService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, riFaiDomain, tipSharedService, router);
        this.domain = riFaiDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    showOkWarningMessage(message: string): Promise<string> {
        return this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
    }

    setCurrentRecordFromSelected(): void {
        if ( this.domain.selectedRow ) {
            this.domain.currentRecord = lodash.cloneDeep( this.domain.selectedRow );
            this.validateSupplierAndGetSiteCodes();
        } else {
            this.domain.currentRecord = {};
        }

        //Get RiFAITransact
        let params: RiFaiTransactRequestDTO = {
            "riFirstArticleId": this.domain.currentRecord.riFirstArticleId,
            "revision":         this.domain.currentRecord.revision,
            "businessUnit":     this.domain.currentRecord.businessUnit
        };
        this.riFaiService.getRiFaiTransact(params).subscribe( data => {
            // TODO: Fix hlog usage - $log.info( "getRiFaiTransact: ", data );
            if ( data.message ) {
                this.showOkWarningMessage(data.message);
            } else {
                this.domain.currentRecord.riFAITransactList = data.riFAITransactList;
            }
        } );

        // handle dates
        let sr = this.domain.selectedRow;
        let cr = this.domain.currentRecord;
        if ( sr && sr.firstDate ) {
            cr.firstDate = dateToFrmtDateYyyyMmDd( sr.firstDate );
        }
        if ( sr && sr.dateModified ) {
            cr.dateModified = dateToFrmtDateYyyyMmDd( sr.dateModified );
        }
        if ( sr && sr.reviewDate ) {
            cr.reviewDate = dateToFrmtDateYyyyMmDd( sr.reviewDate );
        }
        if ( sr && sr.dateCompleted ) {
            cr.dateCompleted = dateToFrmtDateYyyyMmDd( sr.dateCompleted );
        }
        if ( sr && sr.configEffectiveDate ) {
            cr.configEffectiveDate = dateToFrmtDateYyyyMmDd( sr.configEffectiveDate );
        }
        this.currentModified = false;
        this.isNewRecord = false;
    }

    validateSupplierAndGetSiteCodes(): void {
        if (this.domain.currentRecord && this.domain.currentRecord.vnumber) {
            let params: SupplierNameRequestDTO = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.domain.currentRecord.vnumber
            };
            this.riFaiService.getSupplierName(params).subscribe(data => {
                this.domain.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
                if (this.domain.siteCodeList && this.domain.currentRecord.siteCode && this.domain.siteCodeList.indexOf(this.domain.currentRecord.siteCode) < 0) {
                    this.domain.currentRecord.siteCode = "";
                }
                this.domain.siteCodeList.sort();
            });
        } else if(this.domain.currentRecord) {
            this.domain.currentRecord.siteCode = "";
            this.domain.siteCodeList = [];
        }
    }
}
