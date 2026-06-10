import {Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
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
    gtLocations: GtLocationResponseDTO[];

    toolTypeFindForm = new LazyLoadedChildHelper<ToolTypeFindFormComponent>();
    stockRoomFindForm = new LazyLoadedChildHelper<StockRoomFindFormComponent>();

    @ViewChild(ToolTypeFindFormComponent) set toolTypeFindFormInit(e: ToolTypeFindFormComponent) {
        this.toolTypeFindForm.componentSetter(e);
    }

    @ViewChild(StockRoomFindFormComponent) set stockRoomFindFormInit(e: StockRoomFindFormComponent) {
        this.stockRoomFindForm.componentSetter(e);
    }

    constructor(imSetupDomain: ImSetupDomain, tipSharedService: TipSharedService, protected router: Router) {
        super("activation", imSetupDomain, tipSharedService, router);
        this.domain = imSetupDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.getGtLocationsList();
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
        this.gtLocations = []; 
        this.tipSharedService.angularDataService.listStockRoomLocation(params, true).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.gtLocations.push({ "location": "", "locationDesc": "" });
                for (let i = 0; i < data.gtLocationList.length; i++) {
                    this.gtLocations.push({ "location": data.gtLocationList[i].location, "locationDesc": data.gtLocationList[i].location + (data.gtLocationList[i].locationDesc ? " - " + data.gtLocationList[i].locationDesc : "") });
                }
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
            this.getGtLocationsList();
            this.domain.currentSelectedRecord.stockRoom = rows[0].stockRoom;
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
            this.getGtLocationsList();

        }
    }

}
