// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import BaseComponentController from '../../baseComponent.controller';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { StockRoomFindFormComponent, StockRoomFindFormEvent } from '../../common/findFormAngular/stockRoomFindForm/stockRoomFindForm.component';
import { ToolTypeFindFormComponent, ToolTypeFindFormEvent } from '../../common/findFormAngular/toolTypeFindForm/toolTypeFindForm.component';
import { MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { GtInactiveToolsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtInactiveToolsRequestDTO.model';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';

@Component({
	selector: 'gt-inactive-tools',
    templateUrl: './gtInactiveTools.html'
  })
export class GtInactiveTools extends BaseComponentController implements OnInit, OnDestroy {
    vari: any[];
    record: QueryValues = {};
    assetTypeFindForm = new LazyLoadedChildHelper<ToolTypeFindFormComponent>();
    stockRoomFindForm = new LazyLoadedChildHelper<StockRoomFindFormComponent>();

    @ViewChild(ToolTypeFindFormComponent) set assetTypeFindFormInit(e: ToolTypeFindFormComponent) {
        this.assetTypeFindForm.componentSetter(e);
    }

    @ViewChild(StockRoomFindFormComponent) set stockRoomFindFormInit(e: StockRoomFindFormComponent) {
        this.stockRoomFindForm.componentSetter(e);
    }

    @ViewChild(TipDownloadFileComponent) tipDownLoadFileComponent: TipDownloadFileComponent;

    constructor(dataService: DataService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("gtInactiveTools", dataService, uiRouter, null, tipSharedService);
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
        this.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        if (this.userData.gtData) {
            this.record.gtype = this.userData.gtData.gtype;
            this.record.stockRoom = this.userData.gtData.stockRoom;
            this.record.dateCreatedTo = new Date();
            let toDate = new Date();
            toDate.setDate(this.record.dateCreatedTo.getDate() - 30);
            this.record.dateCreatedFrom = toDate;
            this.record.activeStatus = true;
        }
    }

    monthDiff(fromDate, toDate) {
        if (!fromDate || !toDate) {
            return -1;
        } else {
            return (toDate - fromDate) / (1000 * 60 * 60 * 24);
        }
    }

    triggerReport() {
        let month = this.monthDiff(this.record.dateCreatedFrom, this.record.dateCreatedTo);
        if (month >= 0) {
            this.downloadReport();
        } else {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_DATE_RANGE"), MESSAGE_DIALOG_BOX.OK);
        }
    }

    downloadReport () {
        this.tipDownLoadFileComponent.downloadFileFromServer({method: "PUT", name: 'gt/gtInactiveTools', fields: this.prepParamsForReport()});
    }

    prepParamsForReport () {
        let params: GtInactiveToolsRequestDTO = {
            "dateCreatedFrom": this.record.dateCreatedFrom ? dateToFrmtDate(this.record.dateCreatedFrom) : null,
            "dateCreatedTo":   this.record.dateCreatedTo ? dateToFrmtDate(this.record.dateCreatedTo) : null,
            "gtype":           this.record.gtype ? this.record.gtype : "",
            "stockRoom":       this.record.stockRoom ? this.record.stockRoom : "",
            "businessUnit":    this.userData.businessUnit,
            "activeStatus":    this.record.activeStatus != undefined ? this.record.activeStatus ? 'A' : 'I' : null,
            "showQuery":       this.record.showQuery
        };

        return params;
    }

    openAssetTypeFindForm() {
        this.assetTypeFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    assetTypeFindFormGridClickOK(row: ToolTypeFindFormEvent) {
        if (row.length > 0) {
            this.record.gtype = row[0].gtype;
        }
    }

    openStockRoomForm() {
        this.stockRoomFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    stockRoomFindFormGridClickOK(row: StockRoomFindFormEvent) {
        if (row.length > 0) {
            this.record.stockRoom = row[0].stockRoom;
        }
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}

interface QueryValues {
    dateCreatedFrom?: Date;
    dateCreatedTo?: Date;
    gtype?: string;
    stockRoom?: string;
    showQuery?: boolean;
    activeStatus?: boolean;
}
