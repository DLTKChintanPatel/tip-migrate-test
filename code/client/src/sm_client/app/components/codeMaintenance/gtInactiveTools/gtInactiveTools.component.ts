'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import BaseComponentController from '../../baseComponent.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { StockRoomFindFormComponent, StockRoomFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/stockRoomFindForm/stockRoomFindForm.component';
import { ToolTypeFindFormComponent, ToolTypeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/toolTypeFindForm/toolTypeFindForm.component';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { GtInactiveToolsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtInactiveToolsRequestDTO.model';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { fillUpFromToDatesIfNull } from 'src/sm_client/app/utils/tipElementUtils';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'gt-inactive-tools',
    templateUrl: './gtInactiveTools.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        DxCheckBoxModule,
        FormsModule,
        TipDownloadFileComponent,
        TipAttributeDirectivesModule,
        ToolTypeFindFormComponent,
        StockRoomFindFormComponent
    ]
})
export class GtInactiveTools extends BaseComponentController implements OnInit, OnDestroy {
    vari: any[];
    record: QueryValues = {};
    reportType: ReportType = {};
    assetTypeFindForm = new LazyLoadedChildHelper<ToolTypeFindFormComponent>();
    stockRoomFindForm = new LazyLoadedChildHelper<StockRoomFindFormComponent>();

    @ViewChild(ToolTypeFindFormComponent) set assetTypeFindFormInit(e: ToolTypeFindFormComponent) {
        this.assetTypeFindForm.componentSetter(e);
    }

    @ViewChild(StockRoomFindFormComponent) set stockRoomFindFormInit(e: StockRoomFindFormComponent) {
        this.stockRoomFindForm.componentSetter(e);
    }

    @ViewChild(TipDownloadFileComponent) tipDownLoadFileComponent: TipDownloadFileComponent;

    constructor(angularDataService: AngularDataService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("gtInactiveTools", angularDataService, navigationService, null, tipSharedService, router);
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
        this.reportType = { 'value': 'PDF', 'text': '{{vm.vari[0].PDF_FILE}}' };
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
        fillUpFromToDatesIfNull(this.record, "dateCreatedFrom", "dateCreatedTo");
        let month = this.monthDiff(this.record.dateCreatedFrom, this.record.dateCreatedTo);
        if (month >= 0) {
            showModal('#downloadCommentsModel');
        } else {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_DATE_RANGE"), MESSAGE_DIALOG_BOX.OK);
        }
    }

    downloadReport () {
        hideModal('#downloadCommentsModel');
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
            "showQuery":       this.record.showQuery,
            "isReportTypePDF":  this.reportType.value == "EXCEL" ? false : true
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

    getDownloadOptions() {
        var options = [
            { 'value': 'PDF', 'text': this.vari[0].PDF_FILE },
            { 'value': 'EXCEL', 'text': this.vari[0].EXCEL_FILE }
        ];
        return options;
    }

    trackTabBy(obj: any) {
		return obj.value;
	}
}

export type ReportType = {
    value?: string,
    text?: string
}

interface QueryValues {
    dateCreatedFrom?: Date;
    dateCreatedTo?: Date;
    gtype?: string;
    stockRoom?: string;
    showQuery?: boolean;
    activeStatus?: boolean;
}
