import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import {TipSharedService} from "src/sm_client/app/sharedTools/tipSharedService.service";
import {ItemMasterDomain} from "./itemMaster.domain";
import {map} from "rxjs/operators";
import {
    TipQaDropDownSelectOptions,
    TipQaUiElement,
    TipQaUiElementId
} from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import {GetItemMasterQueryResponseObject} from "../../../common/dataservice/dto/getItemMasterQueryResponseObject.model";

export class ItemMasterCommonController extends BaseComponentController {
    domain: ItemMasterDomain;
    receiving: boolean;
    lookUpUIElementById: Map<TipQaUiElementId, TipQaUiElement>;

    constructor(name: string, itemMasterDomain: ItemMasterDomain, tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, tipSharedService.uiRouter, itemMasterDomain, tipSharedService);
        this.domain = itemMasterDomain;
        this.setAccess();
    }

    navToTab(url: string, reload?: boolean): void {
        if (reload) {
            this.uiRouter.stateService.go(url, {}, {reload:url});
        } else {
            this.uiRouter.stateService.go(url);
        }

    }

    isFieldReadOnly(): boolean {
        return this.domain.isViewOnly() ||
            (this.domain.newRecord == false &&
                (this.objectIsNullOrEmpty(this.domain.currentSelectedRecord) ||
                    this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit ||
                    this.domain.currentSelectedRecord.RStatus == "I"
                )
            );
    }

    setAccess(): void {
        this.validateUnAuthorizedAccess(this.domain.getMenuAccessKey(), "NOT_AUTHORIZED");
        this.domain.accessType = this.userData.menuAccessMap.MDfrmItemMaster953 ? this.userData.menuAccessMap.MDfrmItemMaster953.accessType : 'V';
        if (this.domain.accessType && this.domain.accessType == 'E') {
            this.domain.setViewOnly(false);
        } else {
            this.domain.setViewOnly(true);
        }
    }

    showWarningMessage(msg: string) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    setRecord(record): void {
        this.domain.modifiedItemMasterRecord = null;
        this.domain.currentSelectedRecord = record;
        this.domain.recordCreationInProcess = false;
        this.domain.deleteDisable = this.domain.accessType != "E";
        this.domain.createNewDisable = this.domain.accessType != "E";
        this.domain.headerDisable = this.domain.accessType != "E";
        this.updateHeaderInfo(record);
        this.domain.dispatchEvent('RECORD_CHANGED_OR_SAVED_OR_CANCELED');
    }

    openCurrentRecordModal(data, isScreenReadOnly) : void {
        if (data) {
            this.domain.dispatchEvent("OPEN_HOLD_MODAL", {gItemMasterHold: data, isScreenReadOnly: isScreenReadOnly});
        }
    }

    updateHeaderInfo(data: GetItemMasterQueryResponseObject): void {
        this.domain.headerData.partNumber = data ? data.partNumber : "";
        this.domain.headerData.partDesc = data ? data.partDesc : "";

        if (data && data.manufacturingPlanRequired) {
            this.domain.headerData.manufacturingPlanRequired = data.manufacturingPlanRequired === 'T' ? 'T' : 'F';
            this.domain.headerData.planningApprovalType = data.planningApprovalType;
        } else {
            this.domain.headerData.manufacturingPlanRequired = 'F';
            this.domain.headerData.planningApprovalType = data ? data.planningApprovalType : null;
        }
    }

    getSnSetUp(): void {
        this.tipSharedService.angularDataService.getSnSetup().pipe(map(response => response.body)).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.snSetupObj = data.snSetup;
            }
        });
    }

    disableValidationIcons(elements): void {
        elements.forEach(element => {
            element.isValidationIconDisabled = true;
        });
    }

    getMslLevelObjectArray(): any {
        return [
            {   
                id: '',
                name: '',
                toString: function() {
                    return '';
                  }
            },
            {
                id: '1',
                name: '1'
            },
            {
                id: '2',
                name: '2'
            },
            {
                id: '3',
                name: '3'
            },
            {
                id: '3a',
                name: '3a'
            },
            {
                id: '4',
                name: '4'
            },
            {
                id: '5',
                name: '5'
            },
            {
                id: '5a',
                name: '5a'
            },
            {
                id: '6',
                name: '6'
            },
        ];
    }

    getPartTypeObjectArray(): any {
        return [
            {   
                id: '',
                name: '',
                toString: function() {
                    return '';
                  }
            },
            {
                id: 'DETAIL PART',
                name: 'DETAIL PART'
            },
            {
                id: 'SUB-ASSEMBLY',
                name: 'SUB-ASSEMBLY'
            },
            {
                id: 'SOFTWARE',
                name: 'SOFTWARE'
            },
            {
                id: 'STD CATALOG',
                name: 'STD CATALOG'
            },
            {
                id: 'COTS',
                name: 'COTS'
            },
        ];
    }

}
