// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from '../../../../baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RskTypeDomain } from './rskType.domain';
import { RskTypeService } from './rskType.svc';
import { RskTypeHist } from 'src/sm_client/app/common/dataservice/domain/rskTypeHist.model';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import dxDataGrid from 'devextreme/ui/data_grid';
import { GNotificationTemplate } from 'src/sm_client/app/common/dataservice/domain/gNotificationTemplate.model';
import { GetNotificationTemplateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getNotificationTemplateRequestDTO.model';
import { LocalizationService } from 'src/sm_client/app/common/localizationService/localizationService';
import { LocalizationServiceType } from 'src/sm_client/app/common/localizationService/localizationService.type';

export class RskTypeCommonController extends BaseComponentController {
    templateList: GNotificationTemplate[];

    constructor(name: string, public domain: RskTypeDomain, public rskTypeService: RskTypeService, tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService);
    }

    onInit(): void {
        super.onInit();
        this.activate();
        this.setAccess();
    }
    
    activate(): void {
        super.activate();
        if (!this.tipSharedService.stateInfoService.getCurrentState().includes('app.rsktype.rsktypeuiconfig')) {
            this.domain.localizationService = this.createLocalizationService();
            this.domain.localizationService.initialize(true);
        }
    }

    createLocalizationService(): LocalizationService {
        let options: LocalizationServiceType = {
            "labelEditEnabled":     this.isUiLabelEditEnabled(),
            "exceptionOccurred":    (message) => this.showMessage(message, MESSAGE_DIALOG_BOX.OK),
            "selectingNewLanguage": () => {
                return this.isSelectingNewLanguageAllowed();
            },
            "onNewLangSelected": () => {
                this.domain.dispatchEvent("UI_CONFIG_LANGUAGE_CHANGED");
            }
        };
        return this.domain.localizationService = new LocalizationService(this.tipSharedService, options);
    }

    isSelectingNewLanguageAllowed(): boolean {
        if (!this.domain.saveDataDisable || this.isLanguageEdited()) {
            this.showMessage("SAVE_DATA_WARNING", MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    isUiLabelEditEnabled(): boolean {
        return this.userData.isWebAdmin;
    }

    isLanguageEdited(): boolean {
        return this.domain.localizationService?.edited;
    }

    showMessage(message: string, decision: string): Promise<string> {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), decision);
    }

    setAccess(): void {
        if (this.userData?.menuAccessMap?.RSKfrmRskType1124?.accessType == 'E' &&
            this.domain.currentSelectedRecord?.businessUnit == this.userData?.businessUnit) {
            this.domain.isScreenReadOnly = this.domain.showHistory;
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }

    setRecord(record: RskTypeHist, afterRecordSaved?: boolean): void {
        this.domain.currentSelectedRecord = lodash.cloneDeep(record);
        this.domain.currentSelectedRecordOriginalData = lodash.cloneDeep(record);
        this.setAccess();
        this.domain.dispatchEvent('RSK_TYPE_RECORD_CHANGED', afterRecordSaved);
    }

    dataModified(): void {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    navigateToActivationTab(): void {
        this.tipSharedService.navigationService.goToState('app.rsktype.rsktypeactivation');
    }

    navigateToListTab(): void {
        this.tipSharedService.navigationService.goToState('app.rsktype.rsktypelist');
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

    checkShouldPreventStateChange(transitionInfo?: StateTransitionInfo): boolean {
        let shouldPreventStateChange: boolean = false;
        let relationTabList: string[] = [ 'rskTypeRelApprovalGroup', 'rskTypeRelProcessReport', 'rskTypeRelPotentialAreasOfImpact', 'rskTypeRelCaType' ];
        let rskTypeTabListWithoutListAndUiConfigTab: string[] = [ 'rskTypeActivation', 'rskTypeComments', 'rskTypeEscalation', 'rskTypeVoidRevisionReassignment' ];
        let allowedState: string[] = [ 'app.rsktype.rsktypeactivation', 'app.rsktype.rsktypenotifications.rsktypeescalation', 'app.rsktype.rsktypevoidrevisionreassignment', 'app.rsktype.rsktypecomments' ];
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
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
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