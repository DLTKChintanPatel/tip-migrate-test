import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

import {TmJobTypeDomain} from './tmJobType.domain';
import BaseComponentController from '../../../../baseComponent.controller';
import * as lodash from 'lodash';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
// TODO: Fix hlog import - import $log from "hlog";
import { dateToFrmtDateDetailed } from '../../../../../utils/dateUtils';

export class TmJobTypeCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    tmJobTypeService: any;
    domain: TmJobTypeDomain;
 
    constructor(name: string,tmJobTypeService: any, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tmJobTypeDomain: TmJobTypeDomain, tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, navigationService, tmJobTypeDomain, tipSharedService);
        this.domain = tmJobTypeDomain;
        this.tmJobTypeService = tmJobTypeService;
        this.messageDialogBoxService = messageDialogBoxService;
    }
    setAccess() {
        this.validateUnAuthorizedAccess("TMfrmTMJobCode575", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.TMfrmTMJobCode575 && this.userData.menuAccessMap.TMfrmTMJobCode575.accessType == 'E') {
            if (this.domain.currentSelectedRecord && this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit) {
                this.domain.viewOnly = true;
            } else {
                this.domain.viewOnly = false;
            }
        } else {
            this.domain.viewOnly = true;
        }
    }
    navToListTab() {
        this.navigationService.goToState('app.trainingmanagement.tmjobtype.tmjobtypelist');
    }

    navToQueryTab() {
        this.navigationService.goToState('app.trainingmanagement.tmjobtype.tmjobtypequery');
    }

    navToFormViewTab() {
        this.navigationService.goToState('app.trainingmanagement.tmjobtype.tmjobtypeformview');
    }
    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('RECORD_CHANGED');
    }
    saveData(record) {
        record = lodash.cloneDeep(record);
        record.dateRevised = dateToFrmtDateDetailed(record.dateRevised);
        let params = {
            "isNew":         this.domain.newRecord,
            "jobTypeRecord": record,
            "businessUnit":  this.userData.businessUnit
        };

        this.tmJobTypeService.saveUpdateTmJobCode( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'tmjobCode: ', data );
                if ( data.message ) {
                    let message = this.getVariMessage(data.message);
                    // DUPLICATE_RECORD_IN_OTHER_BU
                    message = message.replace("%1%", this.vari[0].JOB_CODE);
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedRecord = data.jobTypeRecord;
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( data.jobTypeRecord );
                        this.domain.currentGridResults.push(data.jobTypeRecord);
                        this.domain.currentRecordIndex = ( this.domain.currentGridResults.length - 1 );
                    } else {
                        this.domain.originalGridData[this.domain.originalGridData.indexOf(this.domain.currentGridResults[this.domain.currentRecordIndex])] = data.jobTypeRecord;
                        this.domain.currentGridResults[this.domain.currentRecordIndex] = data.jobTypeRecord;
                    }
                    this.domain.saveCancel();
                    this.domain.dispatchEvent('RECORD_CHANGED');
                }
            } );
    }
}
