import lodash from 'lodash';
import BaseComponentController from '../../../../baseComponent.controller';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CmTypeDomain } from './cmType.domain';
import { CmTypeService } from './cmType.svc';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import { CmType } from 'src/sm_client/app/common/dataservice/domain/cmType.model';
import { NcBaseDTO } from 'src/sm_client/app/common/dataservice/dto/ncBaseDTO.model';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';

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

    setAccess() {
        if (this.userData.menuAccessMap.CMfrmCmType1135 && this.userData.menuAccessMap.CMfrmCmType1135.accessType == 'E' &&
            this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit) {
            this.domain.isScreenReadOnly = this.domain.showHistory;
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }

    setRecord(record: CmType, afterRecordSaved?: boolean) {
        if (record) {
            this.domain.currentSelectedRecord = lodash.cloneDeep(record);
            this.domain.currentSelectedRecordOriginalData = lodash.cloneDeep(record);
            this.domain.dispatchEvent('CM_TYPE_RECORD_CHANGED', afterRecordSaved);
            this.domain.isStyleEngineering = this.domain.currentSelectedRecord.cmStyle == 'engineeringChangeRequest';
        }
    }

    navigateToActivationTab() {
        this.tipSharedService.uiRouter.stateService.go('app.cmtype.cmtypeactivation');
    }

    navigateToListTab() {
        this.tipSharedService.uiRouter.stateService.go('app.cmtype.cmtypelist');
    }

    prepareDataForUI(record: CmType) {
        if (record) {
            //this.domain.booleanFields.forEach(field => record[field] = (record[field] == "T"));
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
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    this.domain.currentSelectedRecord[field] = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData[field]);
                }
            });
        }
    }

    validateNotificationTemplate(field: string) {
        
    }
}