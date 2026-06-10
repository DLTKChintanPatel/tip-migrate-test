import * as lodash from 'lodash';
import BaseComponentController from "../../baseComponent.controller";
import { AuditTypeHistoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/auditTypeHistoryRequestDTO.model';
import { AuditTypesRequestDTO } from 'src/sm_client/app/common/dataservice/dto/auditTypesRequestDTO.model';
import { AmType } from 'src/sm_client/app/common/dataservice/domain/amType.model';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AmTypeDomain } from './amType.domain';
import { AmTypeService } from "./amType.service";
import { AmTypeListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/amTypeListResponseDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { LocalizationServiceType } from 'src/sm_client/app/common/localizationService/localizationService.type';
import { LocalizationService } from 'src/sm_client/app/common/localizationService/localizationService';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

export class AmTypeCommonController extends BaseComponentController {
    constructor(public name: string, public domain: AmTypeDomain, 
        public tipSharedService: TipSharedService, public amTypeService: AmTypeService, navigationService: NavigationService, router: Router) {
        super(name, tipSharedService.angularDataService, navigationService, domain, tipSharedService, router);
    }

    setScreenAccess() {
        let menuItemAccess = lodash.get(this, "userData.menuAccessMap.AMfrmAmType472.accessType", "N");
        let currentSelectedRecordBu = lodash.get(this, "domain.currentSelectedRecord.businessUnit", null);
        if (menuItemAccess != "E" || this.domain.showHistory || (currentSelectedRecordBu && currentSelectedRecordBu != this.userData.businessUnit)) {
            this.domain.isScreenReadOnly = true;
        } else {
            this.domain.isScreenReadOnly = false;
        }
    }

    setRecord(record: AmType) {
        this.domain.currentSelectedRecord = record;
        this.setScreenAccess();
        this.domain.dispatchEvent("AM_TYPE_RECORD_CHANGED");
        this.domain.dispatchEvent("AM_TYPE_RECORD_CHANGED_CHILD");
    }

    loadAuditTypeListGridData() {
        let dataPromise: Promise<AmTypeListResponseDTO>;
        if (!this.domain.showHistory) {
            let params: AuditTypesRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            dataPromise = firstValueFrom(this.amTypeService.getAmTypeCurrentList(params));
        } else {
            const params: AuditTypeHistoryRequestDTO = {
                "auditTypeCode": this.domain.currentSelectedRecord.auditTypeCode,
                "businessUnit":  this.domain.currentSelectedRecord.businessUnit
            };
            dataPromise = firstValueFrom(this.amTypeService.getAuditTypeHistory(params));
        }

        return dataPromise.then((data) => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.amTypes && data.amTypes.length > 0) {
                    this.domain.amTypeGridData = data.amTypes;
                    this.domain.currentRecordIndex = 0;
                    this.setRecord(this.domain.amTypeGridData[0]);
                } else {
                    this.domain.amTypeGridData = [];
                    this.domain.currentSelectedRecord = {};
                    this.domain.currentRecordIndex = -1;
                }
                this.domain.amTypeGridOriginalData = lodash.cloneDeep(this.domain.amTypeGridData);
                this.domain.amTypeGridResults = lodash.cloneDeep(this.domain.amTypeGridData);
                this.domain.firstLoad = true;
            }
        });
    }

    activate() {
        super.activate();
        if (!this.tipSharedService.navigationService.getCurrentState().name.includes('/app/amtype/amtypeuiconfig')) {
            this.domain.localizationService = this.createLocalizationService();
            this.domain.localizationService.initialize(true);
        }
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

    isSelectingNewLanguageAllowed() {
        if (!this.domain.saveDataDisable || this.isLanguageEdited()) {
            this.showWarningMessage("SAVE_DATA_WARNING");
            return false;
        }
        return true;
    }

    isUiLabelEditEnabled() {
        return this.userData.isWebAdmin;
    }

    isLanguageEdited() {
        return this.domain.localizationService.edited;
    }

    showWarningMessage(msg: string) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK)
    }

    dataChanged() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    cleanup(eventType?: string, transitionInfo?: any) {
        let doLogout = true;
        switch ( eventType ) {
            case "stateChange": {
                super.cleanup();
                const goingToState = transitionInfo.goingToState;
                const shouldPreventStateChange =  (this.domain.recordEdited || this.isLanguageEdited()) &&
                    (!goingToState.startsWith('/app/amtype') || goingToState === '/app/amtype/amtypelist');
                if ( shouldPreventStateChange ) {
                    if (!this.domain.saveDataWarningModalActive) {
                        this.domain.saveDataWarningModalActive = true;
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("SAVE_DATA_WARNING"), this.enums.MESSAGE_DIALOG_BOX.OK)
                            .then(() => this.domain.saveDataWarningModalActive = false);
                    }
                    doLogout = false;
                }
                break;
            }
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup(eventType);
                doLogout = false;
                break;
        }
        return doLogout;
    }
}