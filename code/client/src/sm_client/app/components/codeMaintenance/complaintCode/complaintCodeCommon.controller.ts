
import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {ComplaintCodeDomain} from './complaintCode.domain';
import BaseComponentController from '../../baseComponent.controller';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import $log from "hlog";
import {MESSAGE_DIALOG_BOX} from "../../common/enums-angular";
import {ComplaintCodeService} from "./complaintCode.service";
import { ComplaintCodeUpdateRequestDTO } from "../../../common/dataservice/dto/complaintCodeUpdateRequestDTO.model";

export class ComplaintCodeCommonController extends BaseComponentController {
    domain: ComplaintCodeDomain;
    complaintCodeService: ComplaintCodeService;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    constructor(complaintCodeService: ComplaintCodeService, dataService: DataService, uiRouter : UIRouter, complaintCodeDomain: ComplaintCodeDomain, rootScope: any,
                 messageDialogBoxService: MessageDialogBoxService ) {
        super("complaintCode", dataService, uiRouter, complaintCodeDomain, rootScope);
        this.domain = complaintCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.complaintCodeService = complaintCodeService;
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmComplaintCode953", "NOT_AUTHORIZED");
        this.domain.viewOnly = !(this.userData.menuAccessMap.MDfrmComplaintCode953 && this.userData.menuAccessMap.MDfrmComplaintCode953.accessType == "E");
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.setAccess();
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    saveData(record) {
        let params: ComplaintCodeUpdateRequestDTO = {
            "isNew":           this.domain.newRecord,
            "complaintRecord": record,
            "businessUnit":    this.userData.businessUnit,
            "isReactivating":  false
        };

        this.complaintCodeService.saveUpdateComplaintCode( params )
            .subscribe( data => {
                $log.info( 'saveUpdateComplaintCode: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message];
                    warningMessage = warningMessage.replace("%1%", this.vari[0].COMPLAINT_CODE);
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    let complaintRecord = data.complaintRecord;
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(complaintRecord);
                        this.domain.gridDataResults.push(complaintRecord);
                        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, complaintRecord);
                        }
                        this.domain.gridDataResults[this.domain.currentRecordIndex] = complaintRecord;
                    }
                    this.domain.currentSelectedRecord = complaintRecord;
                    this.domain.saveCancel();
                    this.domain.dispatchEvent('RECORD_CHANGED');
                }
            } );
    }

    navToListTab() {
        this.uiRouter.stateService.go('app.codemaintenance.complaintcode.complaintcodelist');
    }

    navToQueryTab() {
        this.uiRouter.stateService.go('app.codemaintenance.complaintcode.complaintcodequery');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.codemaintenance.complaintcode.complaintcodeformview');
    }
}
