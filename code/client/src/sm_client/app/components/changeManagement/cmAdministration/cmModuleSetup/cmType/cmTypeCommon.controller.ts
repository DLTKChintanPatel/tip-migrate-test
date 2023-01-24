import BaseComponentController from '../../../../baseComponent.controller';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CmTypeDomain } from './cmType.domain';
import { CmTypeService } from './cmType.svc';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import { CmType } from 'src/sm_client/app/common/dataservice/domain/cmType.model';
import lodash from 'lodash';
import { NcBaseDTO } from 'src/sm_client/app/common/dataservice/dto/ncBaseDTO.model';

export class CmTypeCommonController extends BaseComponentController {
    domain: CmTypeDomain;
    cmTypeService: CmTypeService;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(name: string, cmTypeDomain: CmTypeDomain, cmTypeService: CmTypeService, tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, cmTypeDomain, tipSharedService);
        this.domain = cmTypeDomain;
        this.cmTypeService = cmTypeService;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
    }

    // setScreenReadOnly() {
    //     if (this.userData.menuAccessMap.CMfrmCmType1135 && this.userData.menuAccessMap.CMfrmCmType1135.accessType == 'E' &&
    //         this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit) {
    //         this.domain.isScreenReadOnly = this.domain.showHistory;
    //     } else {
    //         this.domain.isScreenReadOnly = true;
    //     }
    // // }

    // setAccess() {
    //     this.validateUnAuthorizedAccess(this.domain.getMenuAccessKey(), "NOT_AUTHORIZED");
    //     if (this.userData.menuAccessMap[this.domain.getMenuAccessKey()] && this.userData.menuAccessMap[this.domain.getMenuAccessKey()].accessType == 'E') {
    //         this.domain.setViewOnly(false);
    //     } else {
    //         this.domain.setViewOnly(true);
    //     }
    // }

    prepareDataForUI(record: CmType) {
        if (record) {
            this.domain.booleanFields.forEach(field => record[field] = (record[field] == "T"));
            this.domain.detailedDateFields.forEach(field => record[field] = dateToFrmtDateDetailed(record[field]));
        }
    }

    dataModified() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    validateLoginId(field: string) {
        if (this.domain.currentSelectedRecord[field]) {
            let params: NcBaseDTO = {
                "loginId": this.domain.currentSelectedRecord[field],
            };
            this.cmTypeService.validateAssignToData(params, true).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    // this.domain.currentSelectedRecord[field] = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData[field]);
                }
            });
        }
    }

    validateNotificationTemplate(field: string) {
        
    }
}