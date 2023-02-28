import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import {TipSharedService} from "src/sm_client/app/sharedTools/tipSharedService.service";
import {ItemMasterDomain} from "./itemMaster.domain";
import {map} from "rxjs/operators";
import {DOMAIN_EVENT_TYPES} from "../../common/enums-angular";
import {TipQaUiElement, TipQaUiElementId} from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import {TipUiSortableOptions} from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import {GetItemMasterQueryResponseObject} from "../../../common/dataservice/dto/getItemMasterQueryResponseObject.model";

export class ItemMasterCommonController extends BaseComponentController {
    domain: ItemMasterDomain;
    receiving: boolean;
    lookUpUIElementById: Map<TipQaUiElementId, TipQaUiElement>;

    constructor(name: string, customerMasterDomain: ItemMasterDomain, tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, customerMasterDomain, tipSharedService);
        this.domain = customerMasterDomain;
        this.setAccess();
    }

    navToTab(url: string): void {
        this.uiRouter.stateService.go(url);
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
        return this.tipSharedService.messageDialogBoxAngularService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    isRecordEdited(): boolean {
        return this.domain.newRecord || this.domain.recordEdited;
    }

    setRecord(record): void {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
    }

    openCurrentRecordModal(data, isScreenReadOnly) {
        if (data) {
            // this.scope.$parent.$parent.vm.currentHoldRecord = {};
            // angular.element("#itemMasterControlHoldModal").modal("show");
            // this.scope.$parent.$parent.vm.currentHoldRecord = angular.copy(data);
            // this.scope.$parent.$parent.vm.currentHoldRecord.isTextRevised = "F";
            // this.scope.$parent.$parent.vm.currentHoldRecord.isAttachmentRevised = "F";
            // this.scope.$parent.$parent.vm.itemHoldControlAttachSettings.attachmentGrp = this.scope.$parent.$parent.vm.currentHoldRecord.attachGrpReason;
            // this.scope.$parent.$parent.vm.disableItemControlFields = true;
            // this.scope.$parent.$parent.vm.itemHoldControlAttachSettings.isViewOnly = true;
            //
            // if (data.highestRecord == "T" && data.activeHold == "T" &&  !isScreenReadOnly) {
            //     this.scope.$parent.$parent.vm.disableItemControlFields = false;
            //     this.scope.$parent.$parent.vm.itemHoldControlAttachSettings.isViewOnly = false;
            // }
            // this.itemmasterdomain.disableItemControlFields = this.scope.$parent.$parent.vm.disableItemControlFields;
            // this.scope.$parent.$parent.vm.isDataModified = false;
            //
            // this.scope.$parent.$parent.vm.loadMemoText(this.scope.$parent.$parent.vm.currentHoldRecord);
            // this.scope.$parent.$parent.vm.formatDates(this.scope.$parent.$parent.vm.currentHoldRecord);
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

    getSortableOptionsProperties(view: TipQaUiElement[], updateTypeFunc: Function): TipUiSortableOptions {
        return {
            "receive": () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    view.forEach((element) => {
                        if (element.validationType == 'D') {
                            element.validationType = 'O';
                            updateTypeFunc();
                        }
                        return element.id;
                    });
                    this.receiving = false;
                }
            },
            "stop": () => {
                updateTypeFunc();
            }
        };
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

    disableValidationIcons(elements) {
        elements.forEach(element => {
            element.isValidationIconDisabled = true;
        });
    }

}
