// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { FmeTypeDomain } from './fmeType.domain';
import { FmeTypeService } from "./fmeType.service";
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { LocalizationServiceType } from 'src/sm_client/app/common/localizationService/localizationService.type';
import { LocalizationService } from 'src/sm_client/app/common/localizationService/localizationService';
import { FmeType } from 'src/sm_client/app/common/dataservice/domain/fmeType.model';
import { GetNotificationTemplateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getNotificationTemplateRequestDTO.model';
import { GNotificationTemplate } from 'src/sm_client/app/common/dataservice/domain/gNotificationTemplate.model';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import {isObjectNullOrEmpty} from "src/sm_client/app/utils/objectUtils";

type modifiedType = "dateModified";
export interface FmeTypeExtendedType extends Omit<FmeType, modifiedType> {    
    dateModified?: string | Date;
}

export class FmeTypeCommonController extends BaseComponentController {
    templateList: GNotificationTemplate[];
    record: FmeTypeExtendedType;
    hasSavedAttachmentBars: boolean;

    constructor(public name: string, public domain: FmeTypeDomain, public tipSharedService: TipSharedService, public fmeTypeService: FmeTypeService, private router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService);
    }

    activate() {
        super.activate();
        if (!this.tipSharedService.stateInfoService.getCurrentState().includes('app.fmetype.fmetypeuiconfig')) {
            this.domain.localizationService = this.createLocalizationService();
            this.domain.localizationService.initialize(true);
        }
    }

    showWarningMessage(msg: string) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK)
    }

    createLocalizationService() {
        let options: LocalizationServiceType = {
            "labelEditEnabled":     this.isUiLabelEditEnabled(),
            "exceptionOccurred":    (message: string) => this.showWarningMessage(message),
            "selectingNewLanguage": () => {
                return this.isSelectingNewLanguageAllowed();
            },
            "onNewLangSelected": () => {
                this.domain.dispatchEvent('UI_CONFIG_LANGUAGE_CHANGED');
            }
        }
        return new LocalizationService(this.tipSharedService, options);
    }

    setScreenReadOnly() {
        let menuAccess = this.getMenuAccess('FMEfrmFmeType');
        if (menuAccess && menuAccess.accessType != 'N') {
            if (menuAccess.accessType == 'E') {
                this.domain.isScreenReadOnly = this.domain.showHistory || (!isObjectNullOrEmpty(this.domain.currentSelectedRecord) && this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit);
            } else {
                this.domain.isScreenReadOnly = true;
            }
        } else {
            this.domain.isScreenReadOnly = true;
            this.warningMessage = "You are not authorized to access FME Type";
            this.router.navigate(['error'], { queryParams: { "data": this.warningMessage } });
        }
    }

    setRecord(record: FmeTypeExtendedType) {       
        this.domain.currentSelectedRecordOriginalData = lodash.cloneDeep(record);
        this.domain.currentSelectedRecord = record;
        this.setScreenReadOnly();
        this.domain.dispatchEvent('FME_TYPE_RECORD_CHANGED');
    }

    isLanguageEdited() {
        return this.domain.localizationService.edited;
    }

    isSelectingNewLanguageAllowed() {
        if (!this.domain.saveDataDisable || this.isLanguageEdited()) {
            this.showWarningMessage("SAVE_DATA_WARNING");
            return false;
        }
        return true;
    }

    dataModified() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    isUiLabelEditEnabled() {
        return this.userData.isWebAdmin;
    }

    convertDataForUi(item: FmeTypeExtendedType) {     
        this.domain.dataToConvert.forEach(x => item[x] = item[x] == "T");   
    }

    convertDataForServer(item: FmeTypeExtendedType) {        
        this.domain.dataToConvert.forEach(x => item[x] = (item[x] == 'T' || item[x] == true) ? "T" : "F");     
    }

    checkTemplateExist(field: string) {       
        let isFound = false;
        this.templateList.forEach((item) => {
            if (item.description == this.domain.currentSelectedRecord[field]) {
                isFound = true;
            }
        });

        if (!isFound) {
            this.domain.currentSelectedRecord[field] = "";
            this.dataModified();
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('INVALID_NOTIFICATION_TEMPLATE'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                setTimeout(() => {
                    $(`#${field}`).trigger("focus");     
                }, 0);
            });
        }
    }

    validateNotificationTemplate(field: string) {      
        if (!this.domain.currentSelectedRecord[field]) {
            return;
        }
        if (this.templateList && this.templateList.length > 0) {
            this.checkTemplateExist(field);
        } else {
            let params: GetNotificationTemplateRequestDTO = {
                "moduleType":   'FME',
                "businessUnit": this.userData.businessUnit
            };
            this.fmeTypeService.getNotificationTemplates(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.templateList = data.notificationTemplateList ? data.notificationTemplateList : [];
                    this.checkTemplateExist(field);
                }
            });
        }
    }

    checkShouldPreventStateChange(transitionInfo?: StateTransitionInfo) {
        let shouldPreventStateChange = false;
        let goingToState = transitionInfo.goingToState;
        let relationTabList = [ 'fmeTypeRelApprovalGroup', 'fmeTypeRelProcessReport', 'fmeTypeRelTaskPlanTemplate' ];
        let fmeTypeTabListWithoutListAndUiConfigTab = [ 'fmeTypeActivation', 'fmeTypeComments', 'fmeEscalation', 'fmeTypeVoidRevisionReassignment' ];
        let allowedState = [ 'app.fmetype.fmetypeactivation', 'app.fmetype.fmetypenotifications.fmetypeescalation', 'app.fmetype.fmetypevoidrevisionreassignment', 'app.fmetype.fmetypecomments' ];
        if (relationTabList.indexOf(this.name) != -1) {
            shouldPreventStateChange = this.domain.relationDataEdited;
        } else if (fmeTypeTabListWithoutListAndUiConfigTab.indexOf(this.name) != -1) {
            shouldPreventStateChange = this.domain.recordEdited && !allowedState.includes(goingToState);
        } else if (this.isLanguageEdited() && (!goingToState.startsWith('app.fmetype.fmetypeuiconfig') && !allowedState.includes(goingToState))) {
            shouldPreventStateChange = true;
        }
        return shouldPreventStateChange;
    }

    cleanup (eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        let doLogout = true;
        switch (eventType) {
            case "stateChange": 
                super.cleanup();
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                let shouldPreventStateChange = this.checkShouldPreventStateChange(transitionInfo);
                if (shouldPreventStateChange) {
                    if (!this.domain.saveDataWarningModalActive) {
                        this.domain.saveDataWarningModalActive = true;
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK)
                            .then(() => this.domain.saveDataWarningModalActive = false);
                    }
                    doLogout = false; 
                } else if (this.tipSharedService.stateInfoService.getCurrentState().includes('fmetypecomments')) {      
                    if (!this.hasSavedAttachmentBars) {
                        let goingToState = transitionInfo.goingToState;
                        let goingToStateParams = transitionInfo.goingToStateParams;
                        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
                            this.hasSavedAttachmentBars = true;
                            this.router.navigate([this.navigationService.getRouteForState(goingToState)], { queryParams: goingToStateParams });
                        });
                    }
                }
                if (!transitionInfo.goingToState.includes("app.fmetype")) {
                    this.domain.fmeTypeGridData = [];
                }
                break;
        }
        return doLogout;
    }
}