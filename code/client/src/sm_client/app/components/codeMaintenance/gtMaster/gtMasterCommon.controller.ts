import $log from 'hlog';
import lodash from 'lodash';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import { NotificationService } from "src/sm_client/app/common/notification/notification.svc";
import { GtMasterDomain } from "./gtMaster.domain";
import { GtMasterService } from "./gtMaster.service";
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { MessageDialogBoxAngularService } from '../../messageDialogBoxAngular/messageDialogBoxAngular.service';
import { GtTypeGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtTypeGetRequestDTO.model';

export class GtMasterCommonController extends BaseComponentController  {
    gtType: any;
    messageDialogBoxService: MessageDialogBoxAngularService;
    recalStatusList: any[];


    constructor(public name: string, 
        public gtMasterService: GtMasterService,
        public domain: GtMasterDomain,
        public tipSharedService: TipSharedService,
        public notificationService: NotificationService) {
            super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
    }

    getGtType() {
        let params: GtTypeGetRequestDTO = {
            "gtType":       this.userData.gtData.gtype,
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.gtMasterService.getGtType(params))
            .then(data => {
                $log.info("getGtType result: ", data);
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.userData.gtData.gtTypeObj = data.gtType;
                    this.gtType = this.userData.gtData.gtTypeObj;
                    this.domain.gtType = this.gtType;
                }
            });
    }

    checkIfSelectedGtMasterHasReadOnlyToolStatus() {
        let readOnly = false;
        if (this.recalStatusList && this.recalStatusList.length > 0 && this.userData.gtData && this.domain.currentSelectedRecord && this.userData.gtData.gtPwadmin && this.userData.gtData.gtPwadmin.allowMaintainRecalcStatus == 'F') {
            if (this.recalStatusList.indexOf(this.domain.currentSelectedRecord.gtStatusCode) > -1) {
                readOnly = true;
                this.messageDialogBoxService.show(this.getVariMessage("YOU_ARE_NOT_ALLOWED_TO_EDIT_WITH_A_RECALCULATE_STATUS"), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }
        this.domain.isGtMasterRecReadOnly = readOnly;
    }

    populateGtMasterDescList() {
        this.domain.gtDescriptionList = [];
        this.domain.originalGridData.map((data) => {
            this.addToGtMasterDescription(data.toolNumDesc);
        });
        this.sortGtMasterDescription();
    }

    addToGtMasterDescription(description) {
        if (description == null || description == "") {
            return;
        }
        let gtMsterDescriptionExistIntheList = (this.domain.gtDescriptionList && this.domain.gtDescriptionList.indexOf(description) != -1) ? true : false;
        if (!gtMsterDescriptionExistIntheList) {
            this.domain.gtDescriptionList.push(description);
        }
    }

    sortGtMasterDescription() {
        this.domain.gtDescriptionList.sort((a, b) => (a.toUpperCase() > b.toUpperCase()) ? 1 : -1);
        this.assignDescriptionListToGtMaster();
    }
    
    assignDescriptionListToGtMaster() {
        if (!this.domain.gtDescriptionList || this.domain.gtDescriptionList.length == 0) {
            this.domain.gtMaster.gtDescriptionList = [];
            this.domain.gtMaster.gtDescriptionList.push(" ");
        } else {
            this.domain.gtMaster.gtDescriptionList = lodash.cloneDeep(this.domain.gtDescriptionList);
        }
    }
}