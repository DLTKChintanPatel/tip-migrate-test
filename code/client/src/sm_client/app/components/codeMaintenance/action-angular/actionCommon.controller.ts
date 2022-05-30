
import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {ActionDomain} from './action.domain';
import BaseComponentController from '../../baseComponent.controller';


export class ActionCommonController extends BaseComponentController {
    domain: ActionDomain;

    constructor(name: string, dataService: DataService, uiRouter : UIRouter, actionDomain: ActionDomain, rootScope: any) {
        super(name, dataService, uiRouter, actionDomain, rootScope);

        this.domain = actionDomain;
    }

    prevRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridDataResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.originalGridDataResults.length - 1;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.setAccess();
        this.domain.dispatchEvent('ACTION_RECORD_CHANGED');
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmAction953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.MDfrmAction953 && this.userData.menuAccessMap.MDfrmAction953.accessType == 'E' && this.domain.currentSelectedRecord && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit) {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }

    // recordIsEdited() {
    //     this.domain.recordEdited = true;
    //     this.domain.saveDataDisable = false;
    // }

    // clearDomainFlags() {
    //     this.domain.recordEdited = false;
    //     this.domain.newRecord = false;
    //     this.domain.saveDataDisable = true;
    // }

    // setRecord(record) {
    //     this.domain.currentSelectedRecord = record;
    //     this.domain.dispatchEvent("COUNTRY_CODE_RECORD_CHANGED");
    // }
}