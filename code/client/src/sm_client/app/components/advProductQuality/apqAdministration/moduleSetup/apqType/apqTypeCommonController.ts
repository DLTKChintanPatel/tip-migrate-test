// LINT_TAG B5E0E943829B9DBF3403CC4ED7BD433448F86F3D2B69C7F79277A073A79D22CC
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { UIRouter } from '@uirouter/angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { ApqTypeDomain } from './apqType.domain';
import { ApqTypeService } from './apqType.service';
import { dateToFrmtDateDetailed, frmtDateToDate } from '../../../../../utils/dateUtils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { StateInfoService } from 'src/sm_client/app/common/stateInfoService/stateInfoService.service';
import { saveAttachmentBars } from '../../../../attachmentBar/attachmentBar';

class ApqTypeCommonController extends BaseComponentController {
    apqTypeService: ApqTypeService;
    domain: ApqTypeDomain;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    templateList: any[];
    stateInfoService: StateInfoService;
    hasSavedAttachmentBars: boolean;

    constructor(name: string, apqTypeService: ApqTypeService, apqTypeDomain: ApqTypeDomain, 
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, uiRouter, apqTypeDomain, tipSharedService);
        this.apqTypeService = apqTypeService;
        this.domain = apqTypeDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.stateInfoService = tipSharedService.stateInfoService;
        // this.activate();
    }

    prepareDataForUi(record) {
        record.dateModified = dateToFrmtDateDetailed(record.dateModified);
        record.nextRunDate = frmtDateToDate(record.nextRunDate);
    }

    setRecord(record) {
        this.domain.currentSelectedRecordOriginalData = record;
        this.domain.currentSelectedRecord = lodash.cloneDeep(record);
        this.setScreenReadOnly();
        this.domain.dispatchEvent('APQ_TYPE_RECORD_CHANGED');
    }

    setScreenReadOnly() {
        if (this.userData.menuAccessMap.APQfrmApqType1080 && this.userData.menuAccessMap.APQfrmApqType1080.accessType == 'E' &&
            this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit) {
            this.domain.isScreenReadOnly = this.domain.showHistory;
            this.domain.savedIsScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
            this.domain.savedIsScreenReadOnly = true;
        }
    }

    dataModified() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    doFocus(focusId) {
        if (focusId) {
            document.getElementById(focusId).focus();
        }
    }

    validateNotificationTemplate(field) {
        if (!this.domain.currentSelectedRecord[field]) {
            return;
        }
        if (this.templateList && this.templateList.length > 0) {
            this.checkTemplateExist(field);
        } else {
            let params = {
                "moduleType":   'APQ',
                "businessUnit": this.userData.businessUnit
            };
            this.angularDataService.getNotificationTemplates(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.templateList = data.notificationTemplateList ? data.notificationTemplateList : [];
                    this.checkTemplateExist(field);
                }
            });
        }
    }

    checkTemplateExist(field) {
        let isFound = false;
        this.templateList.forEach((item) => {
            if (item.description == this.domain.currentSelectedRecord[field]) {
                isFound = true;
            }
        });

        if (!isFound) {
            this.domain.currentSelectedRecord[field] = "";
            this.dataModified();
            this.messageDialogBoxService.show(this.getVariMessage('INVALID_NOTIFICATION_TEMPLATE'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                setTimeout(() => {
                    this.doFocus(field);
                }, 0);
            });
        }
    }

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", transitionInfo.goingToState);
                let shouldPreventStateChange = this.checkShouldPreventStateChange(transitionInfo);
                if (shouldPreventStateChange) {
                    event.preventDefault();
                    if (!this.domain.saveDataWarningModalActive) {
                        this.domain.saveDataWarningModalActive = true;
                        this.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK)
                            .then(() => this.domain.saveDataWarningModalActive = false);
                    }
                    return false; 
                } else if (this.stateInfoService.getCurrentState().includes('apqtypecomments')) {
                    if (!this.hasSavedAttachmentBars) {
                        event.preventDefault();
                        let goingToState = transitionInfo.goingToState;
                        let goingToStateParams = transitionInfo.goingToStateParams;
                        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                            this.hasSavedAttachmentBars = true;
                            this.uiRouter.stateService.go(goingToState, goingToStateParams);
                        });
                    }
                    return false; 
                }
                if (!transitionInfo.goingToState.includes("app.apqtype")) {
                    this.domain.apqTypeGridData = [];
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    checkShouldPreventStateChange(transitionInfo) {
        let shouldPreventStateChange = false;
        let goingToState = transitionInfo.goingToState;
        let relationTabList = [ 'apqTypeRelApprovalGroup', 'apqTypeRelProcessReport', 'apqTypeRelTaskPlanTemplate' ];
        let apqTypeTabListWithoutListAndUiConfigTab = [ 'apqTypeActivation', 'apqTypeComments', 'apqEscalation', 'apqTypeVoidRevisionReassignment', 'apqTypeNotifications' ];
        let allowedState = [ 'app.apqtype.apqtypeactivation', 'app.apqtype.apqtypenotifications.apqtypeescalation', 'app.apqtype.apqtypevoidrevisionreassignment', 'app.apqtype.apqtypecomments', 'app.apqtype.apqtypenotifications.apqtypeescalation', 'app.apqtype.apqtypenotifications.apqnotification' ];
        if (relationTabList.indexOf(this.name) != -1) {
            shouldPreventStateChange = this.domain.relationDataEdited;
        } else if (apqTypeTabListWithoutListAndUiConfigTab.indexOf(this.name) != -1) {
            shouldPreventStateChange = this.domain.recordEdited && !allowedState.includes(goingToState);
        } else if (this.isLanguageEdited() && (!goingToState.startsWith('app.apqtype.apqtypeuiconfig') && !allowedState.includes(goingToState))) {
            shouldPreventStateChange = true;
        }
        return shouldPreventStateChange;
    }

    isLanguageEdited() {
        return this.domain.localizationService.edited;
    }

    // activate() {
    //     super.activate();
    //     if (!this.$state || !this.$state.current.name.includes('app.apqtype.apqtypeuiconfig')) {
    //         this.domain.localizationService = this.createLocalizationService(this.dataService, this.timeout);
    //         this.domain.localizationService.initialize(true);
    //     }
    // }

    // createLocalizationService(dataService, timeout) {
    //     this.domain.localizationService = new LocalizationService(dataService, timeout, {
    //         "labelEditEnabled":     this.isUiLabelEditEnabled(),
    //         "exceptionOccurred":    (message) => this.showWarningMessage(message),
    //         "selectingNewLanguage": () => {
    //             return this.isSelectingNewLanguageAllowed();
    //         },
    //         "onNewLangSelected": () => {
    //             this.scope.$broadcast(this.enums.UI_CONFIG_LANGUAGE_CHANGED_BROADCAST);
    //         }
    //     });
    //     return this.domain.localizationService;
    // }

    // isSelectingNewLanguageAllowed() {
    //     if (!this.domain.saveDataDisable || this.isLanguageEdited()) {
    //         this.showWarningMessage("SAVE_DATA_WARNING");
    //         return false;
    //     }
    //     return true;
    // }

    // isUiLabelEditEnabled() {
    //     return this.userData.isWebAdmin;
    // }
}

export default ApqTypeCommonController;