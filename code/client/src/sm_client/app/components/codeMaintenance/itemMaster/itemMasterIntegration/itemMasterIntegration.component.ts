import {Component, OnDestroy, OnInit, viewChild, effect, ChangeDetectionStrategy} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {ItemMasterDomain} from "../itemMaster.domain";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import {ItemMasterCommonController} from "../itemMasterCommon.controller";
import {ItemMasterIntegrationService} from "./itemMasterIntegration.service";
import * as lodash from 'lodash';
import {LazyLoadedChildHelper} from "../../../../sharedTools/LazyLoadedChildHelper";
import {
    CountryCodeFindFormComponent
} from "src/sm_client/app/components/common/findFormAngular/countryCodeFindForm/countryCodeFindForm.component";
import {LocationFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component";
import {
    DesignAuthorityFindFormComponent
} from "src/sm_client/app/components/common/findFormAngular/designAuthorityFindForm/designAuthorityFindForm.component";
import {
    GetItemMasterQueryResponseObject
} from "src/sm_client/app/common/dataservice/dto/getItemMasterQueryResponseObject.model";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipTrimSpaceModule } from "src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module";

type tcmOverConsumptionValidationType = {
    id: string,
    name: string
}

@Component({
    selector: 'item-master-integration',
    templateUrl: './itemMasterIntegration.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DesignAuthorityFindFormComponent,
        CountryCodeFindFormComponent,
        LocationFindFormComponent,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ItemMasterIntegration extends ItemMasterCommonController implements OnInit, OnDestroy {
    itemMasterIntegrationService: ItemMasterIntegrationService;
    domain: ItemMasterDomain;

    isDataModified: boolean;
    dataLoading: boolean;
    isScreenReadOnly: boolean;
    itemMasterRecord: GetItemMasterQueryResponseObject;

    kDefectLimitArray : number[] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    reworkLimitArray : number[] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    dellidingLimitArray : number[] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    tcmOverConsumptionValidationArray: tcmOverConsumptionValidationType[];

    countryCodeFindForm = new LazyLoadedChildHelper<CountryCodeFindFormComponent>();
    countryCodeFindFormRef = viewChild<CountryCodeFindFormComponent>(CountryCodeFindFormComponent);

    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    locationFindFormRef = viewChild<LocationFindFormComponent>(LocationFindFormComponent);

    designAuthorityFindForm = new LazyLoadedChildHelper<DesignAuthorityFindFormComponent>();
    designAuthorityFindFormRef = viewChild<DesignAuthorityFindFormComponent>(DesignAuthorityFindFormComponent);

    constructor(itemMasterIntegrationService: ItemMasterIntegrationService,
                domain: ItemMasterDomain, tipSharedService: TipSharedService, router: Router) {
        super("itemMasterIntegration", domain, tipSharedService, router);

        this.itemMasterIntegrationService = itemMasterIntegrationService;
        this.domain = domain;

        // Reactively initialize lazy loaded components when they appear in DOM
        effect(() => {
            const countryCodeForm = this.countryCodeFindFormRef();
            if (countryCodeForm) {
                this.countryCodeFindForm.componentSetter(countryCodeForm);
            }
        });

        effect(() => {
            const locationForm = this.locationFindFormRef();
            if (locationForm) {
                this.locationFindForm.componentSetter(locationForm);
            }
        });

        effect(() => {
            const designAuthorityForm = this.designAuthorityFindFormRef();
            if (designAuthorityForm) {
                this.designAuthorityFindForm.componentSetter(designAuthorityForm);
            }
        });
    }

    ngOnInit(): void {
        super.onInit();

        this.domain.createNewDisable = false;
        this.domain.deleteDisable = false;

        this.tcmOverConsumptionValidationArray = [{
            "id": 'N',
            "name": this.lang().NMP_NO_MESSAGE
        }, {
            "id": 'M',
            "name": this.lang().NMP_MESSAGE
        }, {
            "id": 'P',
            "name": this.lang().NMP_PREVENT
        }];
        this.loadDataOnScreen();

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", () => {
            this.isDataModified = false;
            // Bug 2707063: ensure form re-binds to the just-saved server record, not the
            // pre-save modifiedItemMasterRecord which can be retained across the List-tab
            // roundtrip and leak stale values back into the next save.
            this.domain.modifiedItemMasterRecord = null;
            this.loadDataOnScreen();
        });
        this.subscribeToEventQueueService(this.domain, "LOAD_ITEM_MASTER_HOLD_DATA", () => {
            this.isDataModified = false;
            this.loadDataOnScreen();
        });
        this.subscribeToEventQueueService(this.domain, "UPDATE_DOMAIN_OBJ", () => {
            this.updateDomainItemMasterObjectOnTabChange();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadDataOnScreen(): void {
        let self = this;
        this.dataLoading = true;
        this.itemMasterRecord = this.domain.modifiedItemMasterRecord ? lodash.cloneDeep(this.domain.modifiedItemMasterRecord) : lodash.cloneDeep(this.domain.getCurrentSelectedRecord());
        this.manageScreenAccess();
        setTimeout(function () {
            self.dataLoading = false;
        }, 300);
    }

    manageScreenAccess(): void {
        this.isScreenReadOnly = false;
        this.domain.saveDataDisable = !this.domain.modifiedItemMasterRecord;
        if (this.domain.accessType != "E" || (this.itemMasterRecord && (this.itemMasterRecord.businessUnit != this.userData.businessUnit || this.itemMasterRecord.RStatus != "A"))) {
            this.isScreenReadOnly = true;
            this.domain.deleteDisable = true;
            if (this.domain.accessType != "E") {
                this.domain.createNewDisable = true;
                this.domain.deleteDisable = true;
            }
        } else if (this.domain.modifiedItemMasterRecord) {
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
        }
    }

    convertStringToBoolean(property): boolean {
        return property == "T";
    }

    updateDomainItemMasterObjectOnTabChange(): void {
        if (this.itemMasterRecord) {
            if (this.isDataModified && !this.isScreenReadOnly) {
                this.domain.modifiedItemMasterRecord = this.itemMasterRecord;
            } else {
                this.domain.modifiedItemMasterRecord = this.domain.modifiedItemMasterRecord ? this.domain.modifiedItemMasterRecord : null;
            }
        }
    }

    dataChanged(): void {
        if (!this.dataLoading && !this.isScreenReadOnly) {
            this.isDataModified = true;
            this.domain.recordChanged();
        }
    }

    openCountryCodeFind(): void {
        if (!this.isScreenReadOnly) {
            setTimeout(() => {
                this.countryCodeFindForm.loadComponent().then(component => {
                    component.showFindForm();
                });
            }, 0);
        }
    }

    countryCodeFindFormGridClickOK(selectedRow): void {
        if (selectedRow && selectedRow[0].countryCode) {
            this.itemMasterRecord.countryCode = selectedRow[0].countryCode;
            this.dataChanged();
        }
    }

    openLocationCodeFindForm(): void {
        if (!this.isScreenReadOnly) {
            setTimeout(() => {
                let findFormParams = {
                    moduleType: "RI"
                };
                this.locationFindForm.loadComponent().then(component => {
                    component.showFindForm(findFormParams);
                });
            }, 0);
        }
    }

    locationFindFormGridClickOK(selectedRows): void {
        if (selectedRows && selectedRows.length > 0 && selectedRows[0] && selectedRows[0].locateCode) {
            this.itemMasterRecord.dfltLocationAccept = selectedRows[0].locateCode;
            this.dataChanged();
        }
    }

    openDesignAuthFindForm(): void {
        if (!this.isScreenReadOnly) {
            setTimeout(() => {
                this.designAuthorityFindForm.loadComponent().then(component => {
                    component.showFindForm();
                });
            }, 0);
        }
    }

    designAuthorityFindFormGridClickOK(selectedRow): void {
        if (selectedRow && selectedRow[0].designAuthority) {
            this.itemMasterRecord.designAuthority = selectedRow[0].designAuthority;
            this.dataChanged();
        }
    }

    cleanup(eventType, transitionInfo?): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if ((this.isDataModified || this.domain.modifiedItemMasterRecord) && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                } else {
                    this.updateDomainItemMasterObjectOnTabChange();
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
