import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { SnReportsDomain } from '../snReports.domain';
import { SnReportsCommonController } from '../snReportsCommon.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { MtbfReportingService } from './mtbfReporting.service';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { GModelNumber } from 'src/sm_client/app/common/dataservice/domain/gModelNumber.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { CommodityFindFormComponent, CommodityFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { ModelNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/modelNumberFindForm/modelNumberFindForm.component';
import { PartCriticalityFindFormComponent, PartCriticalityFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { ProductGroupFindFormComponent, ProductGroupFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.component';
import { ProgramFindFormComponent, ProgramFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { MtbfReportingRequestDTO } from 'src/sm_client/app/common/dataservice/dto/mtbfReportingRequestDTO.model';
import { FindPartNumberRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findPartNumberRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';

@Component({
    selector: 'mtbf-reporting',
    templateUrl: './mtbfReporting.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FormsModule,
        TipDownloadFileComponent,
        ProgramFindFormComponent,
        ModelNumberFindFormComponent,
        ProductGroupFindFormComponent,
        CommodityFindFormComponent,
        PartCriticalityFindFormComponent,
        PartNumberFindFormComponent,
        CapitalizeDirective
    ],})
export class MtbfReporting extends SnReportsCommonController implements OnInit, OnDestroy {
    mtbfReportingService: MtbfReportingService;
    angularDataService: AngularDataService;
    domain: SnReportsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    record: MtbfReportingRecord;
    readOnly: boolean;
    segmentTypeList: { id: string; name: string; }[];
    eventTypeList: string[];
    @ViewChild(TipDownloadFileComponent) tipDownLoadFileComponent: TipDownloadFileComponent;
    
    focusId: string;
    productGroupFindForm = new LazyLoadedChildHelper<ProductGroupFindFormComponent>();
    @ViewChild(ProductGroupFindFormComponent) set productGroupFindFormInit(element: ProductGroupFindFormComponent) {
        this.productGroupFindForm.componentSetter(element);
    }
    partCriticalityFindForm= new LazyLoadedChildHelper<PartCriticalityFindFormComponent>();
    @ViewChild(PartCriticalityFindFormComponent) set partCriticalityFindFormInit(element: PartCriticalityFindFormComponent) {
        this.partCriticalityFindForm.componentSetter(element);
    }
    modelNumberFindForm= new LazyLoadedChildHelper<ModelNumberFindFormComponent>();
    @ViewChild(ModelNumberFindFormComponent) set modelNumberFindFormInit(element: ModelNumberFindFormComponent) {
        this.modelNumberFindForm.componentSetter(element);
    }

    partNumberFindFormComponent = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindFormComponent.componentSetter(element);
    }

    programFindFormComponent = new LazyLoadedChildHelper<ProgramFindFormComponent>();
    @ViewChild(ProgramFindFormComponent) set programFindFormInit(element: ProgramFindFormComponent) {
        this.programFindFormComponent.componentSetter(element);
    }

    commodityFindFormComponent = new LazyLoadedChildHelper<CommodityFindFormComponent>();
    @ViewChild(CommodityFindFormComponent) set commodityFindFormInit(element: CommodityFindFormComponent) {
        this.commodityFindFormComponent.componentSetter(element);
    }

    constructor(mtbfReportingService: MtbfReportingService,
        snReportsDomain: SnReportsDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, protected router: Router) {
            super("ncReports",  navigationService, tipSharedService, router);

        this.mtbfReportingService = mtbfReportingService;
        this.domain = snReportsDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
        this.validateUnAuthorizedAccess('SNfrmMTBFReporting1147');
        this.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        this.segmentTypeList = [
            { "id": null, "name": '' },
            { "id": 'checkbox', "name": this.getVariMessage('CHECK_BOX') },
            { "id": 'date', "name": this.getVariMessage('DATE') },
            { "id": 'datetimewithstamp', "name": this.getVariMessage('DATE_AND_TIME') },
            { "id": 'input', "name": this.getVariMessage('TEXT_FIELD') },
            { "id": 'number', "name": this.getVariMessage('NUMERIC_FIELD') },
            { "id": 'textarea', "name": this.getVariMessage('TEXT_BOX') },
            { "id": 'attachmentbarWithTextarea', "name": this.getVariMessage('TEXT_BOX_WITH_ATTACHMENT') },
            { "id": 'dropdown', "name": this.getVariMessage('DROPDOWN_SELECT') }
        ];

        this.getEventTypeList().then(() => {
            this.resetFields();
        });
    }

    triggerReport() {
        let res = this.validate();
        if (!res.success) {
            this.warningMessage = res.messages.join("\n");
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            return;
        }
        this.validatePartNumber().then(isValid => {
            if (isValid) {
                this.downloadReport();
            }
        });
    }

    validate() {
        let result = {
            "success":  true,
            "messages": []
        };

        if (this.validateDates(this.record.dateEvaluateFrom, this.record.dateEvaluateTo) < 0) {
            result.success = false;
            result.messages.push(this.getVariMessage("ENTER_VALID_DATE_RANGE_FOR_EVALUATION_PERIOD"));
        }

        return result;
    }

    validateDates(dateFrom, dateTo) {
        if (!dateFrom || !dateTo) {
            return 1;
        }
        const _MS_PER_DAY = 1000 * 60 * 60 * 24;
        const utc1 = Date.UTC(dateFrom.getFullYear(), dateFrom.getMonth(), dateFrom.getDate());
        const utc2 = Date.UTC(dateTo.getFullYear(), dateTo.getMonth(), dateTo.getDate());

        return Math.floor((utc2 - utc1) / _MS_PER_DAY);
    }

    downloadReport() {
        this.tipDownLoadFileComponent.downloadFileFromServer({method: "PUT", name: 'fm/getMtbfReporting', fields: this.prepareParamsForReport()});
    }

    prepareParamsForReport() {
        let dateFields = [
            "dateEvaluateFrom", "dateEvaluateTo"
        ];

        let params : MtbfReportingRequestDTO = {
            ...this.record,
            "reportType":   this.record.reportType,
            "dataSource":   this.record.dataSource,
            "orderBy":      this.record.orderBy,
            "businessUnit": this.userData.businessUnit,
        };

        dateFields.forEach(fieldName => {
            params[fieldName] = this.record[fieldName] ? dateToFrmtDate(this.record[fieldName]) : null;
        });

        return params;
    }

    resetFields() {
        let nullableFields = [
            "partNumber", "serialNumber", "modelNumber", "eventType", "segmentType", "segmentName",
            "dateEvaluateFrom", "dateEvaluateTo", "partCriticalityCode", "commRefNum", "productGroup", "programCode"
        ];

        nullableFields.forEach(fieldName => {
            this.record[fieldName] = null;
        });

        this.record.reportType = "Hours";
        this.record.dataSource = "partNumber";
        this.record.orderBy = "eventType";
    }

    getEventTypeList() {
        return new Promise((resolve,reject)=> {
            this.eventTypeList = [ "" ];
            let params = {
                "businessUnit": this.userData.businessUnit,
                "rStatus":      'A'
            };
            return this.mtbfReportingService.getEventList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    reject('');
                } else if (data.eventList) {
                    this.eventTypeList.splice(1, 0, ...data.eventList.map(event => event.eventType));
                    resolve('');
                }
            });
        });
    }

    validatePartNumber(): Promise<boolean> {
        if (!this.record.partNumber) {
            return Promise.resolve(true);
        }
        let params: FindPartNumberRequestDTO = {
            "partNumber":             this.record.partNumber,
            "intervalControlledItem": 'T',
            "availableForMtbf":       'T',
            "businessUnit":           this.userData.businessUnit
        };
        return new Promise<boolean>(resolve => {
            this.mtbfReportingService.getPartNumberList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    resolve(false);
                } else if (!data.gItemMasterList || data.gItemMasterList.length == 0) {
                    this.messageDialogBoxService.show(this.getVariMessage('ENTER_A_VALID_PART_NUMBER_WITH_AVAILABLE_FOR_MTBF_REPORTING_SET'), MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.doFocus('#partNumber');
                    });
                    resolve(false);
                } else {
                    resolve(true);
                }
            });
        });
    }

    openModelNumberFindForm() {
        this.modelNumberFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    modelNumberFindFormGridClickOK(row: GModelNumber[]) {
        if (row && row.length > 0) {
            this.record.modelNumber = row[0].modelNumber;
        }
    }

    openProductGroupFindForm() {
        this.productGroupFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            })
    }

    productGroupFindFormGridClickOK(selectedRow: ProductGroupFindFormEvent) {
        if (selectedRow && selectedRow.length > 0) {
            this.record.productGroup = selectedRow[0].productGroup;
        }
    }

    openPartCriticalityForm() {
        this.partCriticalityFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    partCriticalityFindFormGridClickOK(selectedRow: PartCriticalityFindFormEvent) {
        if (selectedRow && selectedRow[0].partCriticalityCode) {
            this.record.partCriticalityCode = selectedRow[0].partCriticalityCode;
        }
    }

    openPartFind () {
        let params = {
            "forceAvailableForMtbf": true
        };
        this.partNumberFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm(false,params);
        });
    }

    partNumberFindFormGridClickOK ( rowData : PartNumberFindFormEvent) {
        if (rowData && rowData[0].partNumber) {
            this.record.partNumber = rowData[0].partNumber;
            this.record.partBuyer = rowData[0].partBuyer;
        }
    }

    openProgramFindForm () {
        this.programFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    programFindFormGridClickOK ( selectedRow : ProgramFindFormEvent) {
        if (selectedRow && selectedRow.length > 0) {
            this.record.programCode = selectedRow[0].programCode;
        }
    }

    openCommodityFindForm () {
        this.commodityFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    commodityFindFormGridClickOK ( selectedRow : CommodityFindFormEvent) {
        if (selectedRow && selectedRow.length > 0) {
            this.record.commRefNum = selectedRow[0].commRefNum;
        }
    }
}

type MtbfReportingRecord = {
    dateEvaluateFrom?: string;
    dateEvaluateTo?: string;
    eventType?: string;
    segmentName?: string;
    segmentType?: string;
    partNumber?: string;
    serialNumber?: string;
    modelNumber?: string;
    partCriticalityCode?: string;
    commRefNum?: string;
    productGroup?: string;
    programCode?: string;
    reportType?: string;
    dataSource?: string;
    orderBy?: string;
    partBuyer?: string;
};
