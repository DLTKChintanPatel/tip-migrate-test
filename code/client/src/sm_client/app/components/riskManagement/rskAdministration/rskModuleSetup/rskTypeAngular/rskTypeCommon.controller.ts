import $log from 'hlog';
import lodash from 'lodash';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from '../../../../baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RskTypeDomain } from './rskType.domain';
import { RskTypeService } from './rskType.svc';
import { RskType } from 'src/sm_client/app/common/dataservice/domain/rskType.model';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import dxDataGrid from 'devextreme/ui/data_grid';
import { GNotificationTemplate } from 'src/sm_client/app/common/dataservice/domain/gNotificationTemplate.model';
import { GetNotificationTemplateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getNotificationTemplateRequestDTO.model';

export class RskTypeCommonController extends BaseComponentController {
    templateList: GNotificationTemplate[];

    constructor(name: string, public domain: RskTypeDomain, public rskTypeService: RskTypeService, tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
    }

    showMessage(message: string, decision: string): Promise<string> {
        return this.tipSharedService.messageDialogBoxAngularService.show(this.getVariMessage(message), decision);
    }

    setAccess(): void {
        if (this.userData.menuAccessMap.RSKfrmRskType1124 && this.userData.menuAccessMap.RSKfrmRskType1124.accessType == 'E' &&
            this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit) {
            this.domain.isScreenReadOnly = this.domain.showHistory;
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }

    setRecord(record: RskType, afterRecordSaved?: boolean): void {
        this.domain.currentSelectedRecord = lodash.cloneDeep(record);
        this.domain.currentSelectedRecordOriginalData = lodash.cloneDeep(record);
        this.domain.dispatchEvent('RSK_TYPE_RECORD_CHANGED', afterRecordSaved);
        this.setAccess();
    }

    dataModified(): void {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    navigateToActivationTab(): void {
        this.tipSharedService.uiRouter.stateService.go('app.rsktype.rsktypeactivation');
    }

    navigateToListTab(): void {
        this.tipSharedService.uiRouter.stateService.go('app.rsktype.rsktypelist');
    }

    validateNotificationTemplate(field: string): void {
        if (!this.domain.currentSelectedRecord[field]) {
            return;
        }
        if (this.templateList && this.templateList.length > 0) {
            this.checkTemplateExist(field);
        } else {
            let params: GetNotificationTemplateRequestDTO = {
                "moduleType":   'RSK',
                "businessUnit": this.userData.businessUnit
            };
            this.tipSharedService.angularDataService.getNotificationTemplates(params).subscribe(data => {
                if (data.message) {
                    this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.templateList = data.notificationTemplateList ? data.notificationTemplateList : [];
                    this.checkTemplateExist(field);
                }
            });
        }
    }

    checkTemplateExist(field: string): void {
        let isFound: boolean = false;
        this.templateList.forEach((item) => {
            if (item.description == this.domain.currentSelectedRecord[field]) {
                isFound = true;
            }
        });

        if (!isFound) {
            this.domain.currentSelectedRecord[field] = "";
            this.dataModified();
            this.showMessage('INVALID_NOTIFICATION_TEMPLATE', MESSAGE_DIALOG_BOX.OK).then(() => {
                $(`#${field}`).trigger('focus');
            });
        }
    }
    
    focusOnGridCell(dataGrid: dxDataGrid, index: number, cellName: string): void {
        dataGrid.focus(dataGrid.getCellElement(index, cellName));
        dataGrid.editCell(index, cellName);
    }

    isLanguageEdited(): boolean {
        return this.domain.localizationService?.edited;
    }

    checkShouldPreventStateChange(transitionInfo?: StateTransitionInfo): boolean {
         let shouldPreventStateChange = false;
        let relationTabList = [ 'rskTypeRelApprovalGroup', 'rskTypeRelProcessReport', 'rskTypeRelPotentialAreasOfImpact', 'rskTypeRelCaType' ];
        let rskTypeTabListWithoutListAndUiConfigTab = [ 'rskTypeActivation', 'rskTypeComments', 'rskEscalation', 'rskTypeVoidRevisionReassignment' ];
        let allowedState = [ 'app.rsktype.rsktypeactivation', 'app.rsktype.rsktypenotifications.rsktypeescalation', 'app.rsktype.rsktypevoidrevisionreassignment', 'app.rsktype.rsktypecomments' ];
        if (relationTabList.indexOf(this.name) != -1) {
            shouldPreventStateChange = this.domain.relationDataEdited;
        } else if (rskTypeTabListWithoutListAndUiConfigTab.indexOf(this.name) != -1) {
            shouldPreventStateChange = this.domain.recordEdited && !allowedState.includes(transitionInfo.goingToState);
        } else if (this.isLanguageEdited() && (!transitionInfo.goingToState.startsWith('app.rsktype.rsktypeuiconfig') && !allowedState.includes(transitionInfo.goingToState))) {
            shouldPreventStateChange = true;
        }
        return shouldPreventStateChange;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.checkShouldPreventStateChange(transitionInfo)) {
                    this.showMessage("SAVE_DATA_WARNING", MESSAGE_DIALOG_BOX.OK);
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