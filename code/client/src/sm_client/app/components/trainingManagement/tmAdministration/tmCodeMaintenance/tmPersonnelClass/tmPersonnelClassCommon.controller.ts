import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import {TmPersonnelClassDomain} from './tmPersonnelClass.domain';
import BaseComponentController from '../../../../baseComponent.controller';
import * as lodash from 'lodash';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
// TODO: Fix hlog import - import $log from "hlog";
import { dateToFrmtDateDetailed } from '../../../../../utils/dateUtils';

export class TmPersonnelClassCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    tmPersonnelClassService: any;
    domain: TmPersonnelClassDomain;
 
    constructor(name: string,tmPersonnelClassService: any, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tmPersonnelClassDomain: TmPersonnelClassDomain, tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, navigationService, tmPersonnelClassDomain, tipSharedService);
        this.domain = tmPersonnelClassDomain;
        this.tmPersonnelClassService = tmPersonnelClassService;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    setScreenAccess() {
        this.validateUnAuthorizedAccess("TMfrmTMPersonnelClass575", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.TMfrmTMPersonnelClass575 && this.userData.menuAccessMap.TMfrmTMPersonnelClass575.accessType == 'E') {
            this.domain.screenIsViewOnly = false;
        } else {
            this.domain.screenIsViewOnly = true;
        }
    }
    
    setRecordAccess() {
        if(this.domain.newRecord) {
            this.domain.recordIsViewOnly = false;
        } else if (this.domain.currentSelectedRecord && this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit) {
            this.domain.recordIsViewOnly = true;
        } else {
            this.domain.recordIsViewOnly = false;
        }
    }

    navToListTab() {
        this.navigationService.goToState('app.trainingmanagement.tmpersonnelclass.tmpersonnelclasslist');
    }

    navToQueryTab() {
        this.navigationService.goToState('app.trainingmanagement.tmpersonnelclass.tmpersonnelclassquery');
    }

    navToFormViewTab() {
        this.navigationService.goToState('app.trainingmanagement.tmpersonnelclass.tmpersonnelclassformview');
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
                // TODO: Fix hlog usage - $log.info( 'saveUpdateTmPersonnelClass: ', data );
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
