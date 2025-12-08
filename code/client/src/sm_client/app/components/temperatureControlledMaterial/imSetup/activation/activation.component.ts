import {Component, OnDestroy, OnInit, viewChild, signal, effect, ChangeDetectorRef, ChangeDetectionStrategy} from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {ImSetupDomain} from '../imSetup.domain';
import {ImSetupCommonController} from "../imSetupCommon.controller";
import {GtLocationRequestDTO} from "src/sm_client/app/common/dataservice/dto/gtLocationRequestDTO.model";
import {LazyLoadedChildHelper} from "../../../../sharedTools/LazyLoadedChildHelper";
import {ToolTypeFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/toolTypeFindForm/toolTypeFindForm.component";
import {
    StockRoomFindFormComponent
} from "src/sm_client/app/components/common/findFormAngular/stockRoomFindForm/stockRoomFindForm.component";
import { GtLocationResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtLocationResponseDTO.model';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'imsetup-activation',
    templateUrl: './activation.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        StockRoomFindFormComponent,
        ToolTypeFindFormComponent,
        TipAttributeDirectivesModule
    ],
})
export class Activation extends ImSetupCommonController implements OnInit, OnDestroy {
    domain: ImSetupDomain;
    gtLocations = signal<GtLocationResponseDTO[]>([]);

    toolTypeFindForm = new LazyLoadedChildHelper<ToolTypeFindFormComponent>();
    stockRoomFindForm = new LazyLoadedChildHelper<StockRoomFindFormComponent>();

    toolTypeFindFormChild = viewChild(ToolTypeFindFormComponent);
    stockRoomFindFormChild = viewChild(StockRoomFindFormComponent);

    constructor(imSetupDomain: ImSetupDomain, tipSharedService: TipSharedService, protected router: Router, private cdr: ChangeDetectorRef) {
        super("activation", imSetupDomain, tipSharedService, router);
        this.domain = imSetupDomain;

        // Connect viewChild signals to LazyLoadedChildHelper
        effect(() => {
            const toolTypeComponent = this.toolTypeFindFormChild();
            if (toolTypeComponent) {
                this.toolTypeFindForm.componentSetter(toolTypeComponent);
            }
        });

        effect(() => {
            const stockRoomComponent = this.stockRoomFindFormChild();
            if (stockRoomComponent) {
                this.stockRoomFindForm.componentSetter(stockRoomComponent);
            }
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.getGtLocationsList();
        // Update signal to ensure correct read-only state
        // this.updateIsFieldReadOnlySignal();
        // // Force immediate change detection to ensure edit mode state is applied
        // this.cdr.detectChanges();

        // Listen for domain state changes (e.g., when creating new record while already on this tab)
        this.subscribeToEventQueueService(this.domain, "IM_REVISION_HISTORY_RECORD_CHANGED", () => {
            this.updateIsFieldReadOnlySignal();
            this.cdr.detectChanges();
        });

        // Additional delayed check to handle async initialization timing issues
        // setTimeout(() => {
        //     this.updateIsFieldReadOnlySignal();
        //     this.cdr.detectChanges();
        // }, 0);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getGtLocationsList() {
        let params: GtLocationRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "rStatus": "A",
            "stockRoom": this.domain.currentSelectedRecord.stockRoom,
            "gtype": this.domain.currentSelectedRecord.gtype
        };
        this.gtLocations.set([]);
        this.tipSharedService.angularDataService.listStockRoomLocation(params, true).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                const locations: GtLocationResponseDTO[] = [{ "location": "", "locationDesc": "" }];
                for (let i = 0; i < data.gtLocationList.length; i++) {
                    locations.push({ "location": data.gtLocationList[i].location, "locationDesc": data.gtLocationList[i].location + (data.gtLocationList[i].locationDesc ? " - " + data.gtLocationList[i].locationDesc : "") });
                }
                this.gtLocations.set(locations);
                this.cdr.markForCheck();
            }
        });
    }

    openStockRoomFind() {
        if (!this.isFieldReadOnly()) {
            this.stockRoomFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }
    }

    stockRoomFindFormGridClickOK(rows) {
        if (rows.length > 0) {
            this.domain.currentSelectedRecord.stockRoom = rows[0].stockRoom;
            this.domain.recordEdited = true;
            this.updateIsFieldReadOnlySignal();
            this.getGtLocationsList();
            this.cdr.markForCheck();
        }
    }

    openAssetTypeFindForm() {
        if (!this.isFieldReadOnly()) {
            this.toolTypeFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }
    }

    toolTypeFindFormGridClickOK(row) {
        if (row.length > 0) {
            this.domain.currentSelectedRecord.gtype = row[0].gtype;
            this.domain.recordEdited = true;
            this.updateIsFieldReadOnlySignal();
            this.getGtLocationsList();
            this.cdr.markForCheck();
        }
    }

    // Helper functions for signal-based updates
    updateFormProperty(property: string, value: any): void {
        this.domain.currentSelectedRecord[property] = value;
        this.domain.recordEdited = true;
        this.updateIsFieldReadOnlySignal();
        this.cdr.markForCheck();
    }

    onCheckboxChange(property: string, event: any): void {
        this.updateFormProperty(property, event);
    }

    onTextInputChange(property: string, event: any): void {
        this.updateFormProperty(property, event);
    }

    onRadioChange(property: string, event: any): void {
        this.updateFormProperty(property, event);
    }

    onSelectChange(property: string, event: any): void {
        this.updateFormProperty(property, event);
    }

}
