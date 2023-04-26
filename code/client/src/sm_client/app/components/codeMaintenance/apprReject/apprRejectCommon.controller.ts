import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import {UIRouter} from '@uirouter/angular';
import BaseComponentController from '../../baseComponent.controller';
import { ApprRejectDomain } from './apprReject.domain'


export class ApprRejectCommonController extends BaseComponentController {

    domain: ApprRejectDomain;

    constructor(name: string, angularDataService: AngularDataService, uiRouter: UIRouter, apprRejectDomain: ApprRejectDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, apprRejectDomain, tipSharedService);
        this.domain = apprRejectDomain;
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmApprReject953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.MDfrmApprReject953 && this.userData.menuAccessMap.MDfrmApprReject953.accessType == 'E' && (!this.domain.currentSelectedRecord || this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit)) {
            this.domain.viewOnly = false;
        } 
         else {
            this.domain.viewOnly = true;
        }
    }



    prevRecord() {
        if (this.domain.currentGridDataResults && this.domain.currentGridDataResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentGridDataResults && this.domain.currentGridDataResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridDataResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentGridDataResults && this.domain.currentGridDataResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentGridDataResults && this.domain.currentGridDataResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentGridDataResults.length - 1;
            this.setRecord(this.domain.currentGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.currentGridDataResults.length - 1 ) ) ? true : false;
    }

    navToListTab() {
        this.uiRouter.stateService.go('app.codemaintenance.apprreject.apprrejectlist');
    }

    navToQueryTab() {
        this.uiRouter.stateService.go('app.codemaintenance.apprreject.apprrejectquery');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.codemaintenance.apprreject.apprrejectformview');
    }

   
}