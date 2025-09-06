import * as lodash from 'lodash';
import { TipQaUiElementId } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import BaseComponentController from "../baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';import { FaiDomain } from "./fai.domain";
import { FaiService } from "./fai.service";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { uiLayoutUtils } from '../../utils/uiLayoutUtils';

export class FaiCommonController extends BaseComponentController {
    currentModified: boolean;
    isNewRecord: boolean;
    loginField: string;
    prevFaiScopeAttachGrp: number;
    lookUpUIElementById: Map<TipQaUiElementId, TipQaUiElement>;

    standardView: TipQaUiElement[] = [];
    customerView: TipQaUiElement[] = [];
    mfgView: TipQaUiElement[] = [];
    eventView: TipQaUiElement[] = [];
    criticalView: TipQaUiElement[] = [];

    constructor(public name: string, 
        public faiService: FaiService,
        public domain: FaiDomain,
        public tipSharedService: TipSharedService,
        public notificationService: NotificationService,
        router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
    }

    setCurrentRecordFromSelected () {
        if ( this.domain.selectedRow ) {
            this.domain.currentRecord = lodash.cloneDeep( this.domain.selectedRow );
        } else {
            this.domain.currentRecord = {};
        }
        this.prevFaiScopeAttachGrp = this.domain.currentRecord.faiScopeAttachGrp;
        // handle dates
        let sr = this.domain.selectedRow;
        let cr = this.domain.currentRecord;
        if ( sr && sr.firstDate ) {
            cr.firstDate = new Date( sr.firstDate );
        }
        if ( sr && sr.dateModified ) {
            cr.dateModified = new Date( sr.dateModified );
        }
        if ( sr && sr.reviewDate ) {
            cr.reviewDate = new Date( sr.reviewDate );
        }
        if ( sr && sr.dateCompleted ) {
            cr.dateCompleted = new Date( sr.dateCompleted );
        }
        if ( sr && sr.configEffectiveDate ) {
            cr.configEffectiveDate = new Date( sr.configEffectiveDate );
        }
        this.currentModified = false;
        this.isNewRecord = false;
    }

    assignViewDataSources ( criticalView: TipQaUiElement[], eventView: TipQaUiElement[], mfgView: TipQaUiElement[], customerView: TipQaUiElement[], standardView: TipQaUiElement[] ) {
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( criticalView );
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( standardView );
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( eventView );
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( mfgView );
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues( customerView );
    }
}
