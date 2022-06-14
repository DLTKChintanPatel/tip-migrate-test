import DataService from '../../../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {TmJobTypeDomain} from './tmJobType.domain';
import BaseComponentController from '../../../../baseComponent.controller';
import lodash from 'lodash';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import $log from 'hlog';
import { dateToFrmtDateDetailed } from '../../../../../utils/dateUtils';
 
 
export class TmJobTypeCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    tmJobTypeService: any;
    domain: TmJobTypeDomain;
 
    constructor(name: string,tmJobTypeService: any, dataService: DataService, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tmJobTypeDomain: TmJobTypeDomain, rootScope: any) {
        super(name, dataService, uiRouter, tmJobTypeDomain, rootScope);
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
        this.$state.go('app.trainingmanagement.tmpersonnelclass.tmpersonnelclasslist');
    }

    navToQueryTab() {
        this.$state.go('app.trainingmanagement.tmpersonnelclass.tmpersonnelclassquery');
    }

    navToFormViewTab() {
        this.$state.go('app.trainingmanagement.tmpersonnelclass.tmpersonnelclassformview');
    }
    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('RECORD_CHANGED');
    }
    saveData(record) {
        record = angular.copy(record);
        record.dateRevised = this.dateToFrmtDateDetailed(record.dateRevised);
        let params = {
            "isNew":                this.domain.newRecord,
            "personnelClassRecord": record,
            "businessUnit":         this.userData.businessUnit
        };

        this.dataService.saveUpdateTmPersonnelClass( params )
            .then( data => {
                $log.info( 'saveUpdateTmPersonnelClass: ', data );
                if ( data.data.message ) {
                    let message = this.getVariMessage(data.data.message);
                    // DUPLICATE_RECORD_IN_OTHER_BU
                    message = message.replace("%1%", this.vari[0].PERSONNEL_CLASS);
                    this.segmentScope.$emit("SET_WARNING_MESS", message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.currentSelectedRecord = data.data.personnelClassRecord;
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( data.data.personnelClassRecord );
                        this.domain.currentGridResults.push(data.data.personnelClassRecord);
                        this.domain.currentRecordIndex = ( this.domain.currentGridResults.length - 1 );
                    } else {
                        this.domain.originalGridData[this.domain.originalGridData.indexOf(this.domain.currentGridResults[this.domain.currentRecordIndex])] = data.data.personnelClassRecord;
                        this.domain.currentGridResults[this.domain.currentRecordIndex] = data.data.personnelClassRecord;
                    }
                    this.domain.saveCancel();
                    this.segmentScope.$broadcast('RECORD_CHANGED');
                }
            } );
    }
}
