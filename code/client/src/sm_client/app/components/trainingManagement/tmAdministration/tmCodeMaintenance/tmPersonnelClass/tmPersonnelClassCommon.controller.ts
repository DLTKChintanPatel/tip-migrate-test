import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';

import {UIRouter} from '@uirouter/angular';
import {TmPersonnelClassDomain} from './tmPersonnelClass.domain';
import BaseComponentController from '../../../../baseComponent.controller';
import lodash from 'lodash';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import $log from 'hlog';
import { dateToFrmtDateDetailed } from '../../../../../utils/dateUtils';
 
 
export class TmPersonnelClassCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    tmPersonnelClassService: any;
    domain: TmPersonnelClassDomain;
 
    constructor(name: string,tmPersonnelClassService: any, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tmPersonnelClassDomain: TmPersonnelClassDomain, tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, uiRouter, tmPersonnelClassDomain, tipSharedService);
        this.domain = tmPersonnelClassDomain;
        this.tmPersonnelClassService = tmPersonnelClassService;
        this.messageDialogBoxService = messageDialogBoxService;
    }
    setAccess() {
        this.validateUnAuthorizedAccess("TMfrmTMPersonnelClass575", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.TMfrmTMPersonnelClass575 && this.userData.menuAccessMap.TMfrmTMPersonnelClass575.accessType == 'E') {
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
        this.uiRouter.stateService.go('app.trainingmanagement.tmpersonnelclass.tmpersonnelclasslist');
    }

    navToQueryTab() {
        this.uiRouter.stateService.go('app.trainingmanagement.tmpersonnelclass.tmpersonnelclassquery');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.trainingmanagement.tmpersonnelclass.tmpersonnelclassformview');
    }
    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('RECORD_CHANGED');
    }
    saveData(record) {
        record = lodash.cloneDeep(record);
        record.dateRevised = dateToFrmtDateDetailed(record.dateRevised);
        let params = {
            "isNew":                this.domain.newRecord,
            "personnelClassRecord": record,
            "businessUnit":         this.userData.businessUnit
        };

        this.tmPersonnelClassService.saveUpdateTmPersonnelClass( params )
            .subscribe( data => {
                $log.info( 'saveUpdateTmPersonnelClass: ', data );
                if ( data.message ) {
                    let message = this.getVariMessage(data.message);
                    // DUPLICATE_RECORD_IN_OTHER_BU
                    message = message.replace("%1%", this.vari[0].PERSONNEL_CLASS);
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.currentSelectedRecord = data.personnelClassRecord;
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( data.personnelClassRecord );
                        this.domain.currentGridResults.push(data.personnelClassRecord);
                        this.domain.currentRecordIndex = ( this.domain.currentGridResults.length - 1 );
                    } else {
                        this.domain.originalGridData[this.domain.originalGridData.indexOf(this.domain.currentGridResults[this.domain.currentRecordIndex])] = data.personnelClassRecord;
                        this.domain.currentGridResults[this.domain.currentRecordIndex] = data.personnelClassRecord;
                    }
                    this.domain.saveCancel();
                    this.domain.dispatchEvent('RECORD_CHANGED');
                }
            } );
    }
}
