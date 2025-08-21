// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from '../../../../baseComponent.controller';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CmTypeDomain } from './cmType.domain';
import { CmTypeService } from './cmType.svc';
import { CmType } from 'src/sm_client/app/common/dataservice/domain/cmType.model';
import { NcBaseDTO } from 'src/sm_client/app/common/dataservice/dto/ncBaseDTO.model';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import dxDataGrid from 'devextreme/ui/data_grid';

export class CmTypeCommonController extends BaseComponentController {
    domain: CmTypeDomain;
    cmTypeService: CmTypeService;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(name: string, cmTypeDomain: CmTypeDomain, cmTypeService: CmTypeService, tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, cmTypeDomain, tipSharedService);
        this.domain = cmTypeDomain;
        this.cmTypeService = cmTypeService;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
    }

    setAccess(): void {
        if (this.userData.menuAccessMap.CMfrmCmType1135 && this.userData.menuAccessMap.CMfrmCmType1135.accessType == 'E' &&
            this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit) {
            this.domain.isScreenReadOnly = this.domain.showHistory;
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }

    setRecord(record: CmType, afterRecordSaved?: boolean): void {
        if (record) {
            this.domain.currentSelectedRecord = lodash.cloneDeep(record);
            this.domain.currentSelectedRecordOriginalData = lodash.cloneDeep(record);
            this.domain.isStyleEngineering = this.domain.currentSelectedRecord.cmStyle == 'engineeringChangeRequest';
            if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.cmStyle != 'documentManagementChangeRequest') {
                this.domain.dmNumberReadOnly = true;
            } else {
                this.domain.dmNumberReadOnly = false;
            }
            this.setAccess();
            this.domain.dispatchEvent('CM_TYPE_RECORD_CHANGED', afterRecordSaved);
        }
    }

    dataModified(): void {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    validateLoginId(field: string): void {
        if (this.domain.currentSelectedRecord[field]) {
            let params: NcBaseDTO = {
                "loginId": this.domain.currentSelectedRecord[field],
            };
            this.cmTypeService.validateAssignToData(params, true).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                    this.domain.currentSelectedRecord[field] = lodash.cloneDeep(this.domain.currentSelectedRecordOriginalData[field]);
                }
            });
        }
    }

    navigateToActivationTab(): void {
        this.tipSharedService.navigationService.goToState('app.cmtype.cmtypeactivation');
    }

    navigateToListTab(): void {
        this.tipSharedService.navigationService.goToState('app.cmtype.cmtypelist');
    }
    
    focusOnGridCell(dataGrid: dxDataGrid, record: any, cellName: string): void {
        let index = dataGrid.getRowIndexByKey(record);
        dataGrid.focus(dataGrid.getCellElement(index, cellName));
        dataGrid.editCell(index, cellName);
    }

    showWarningMessage(message: string): Promise<string> {
        return this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
    }

    checkShouldPreventStateChange(transitionInfo?: StateTransitionInfo): boolean {
        let shouldPreventStateChange = false;
        let notificationTabList = [ 'cmTypeNotification', 'cmTypeEscalation' ];
        let relationTabList = [ 'cmTypeRelApprovalGroup', 'cmTypeRelCaType', 'cmTypeRelProcessReport', 'cmTypeRelTaskPlanTemplate' ];
        let cmTypeTabListWithoutListAndUiConfigTab = [ 'cmTypeActivation', 'cmTypeIntegration', 'cmTypeValidation', 'cmTypeVoidRevisionReassign', 'cmTypeComments' ];
        if (notificationTabList.indexOf(this.name) != -1 || relationTabList.indexOf(this.name) != -1 || this.name == "cmTypeUiConfig") {
            shouldPreventStateChange = this.domain.recordEdited;
        } else if (cmTypeTabListWithoutListAndUiConfigTab.indexOf(this.name) != -1) {
            let allowedState = [ 'app.cmtype.cmtypeactivation', 'app.cmtype.cmtypeintegration.cmtypeintegrationintegration', 'app.cmtype.cmtypeintegration.cmtypemoduleintegration', 'app.cmtype.cmtypevalidation', 'app.cmtype.cmtypevoidrevisionreassign', 'app.cmtype.cmtypecomments' ];
            shouldPreventStateChange = this.domain.recordEdited && !allowedState.includes(transitionInfo.goingToState);
        }
        return shouldPreventStateChange;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.checkShouldPreventStateChange(transitionInfo)) {
                    this.showWarningMessage("SAVE_DATA_WARNING");
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}