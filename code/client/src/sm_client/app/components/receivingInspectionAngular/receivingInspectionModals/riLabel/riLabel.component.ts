// LINT_TAG AFEF6EA79B712213F829A71FB31CF95236E6AE5EF9A7CD456EA5730D283E69A5
'use strict';
import ReceivingInspectionController from '../../receivingInspection.controller';
import GridController, { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';
import { downloadFileFromServer } from '../../../common/downloadFile/downloadFile.controller';
import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipDownloadFileComponent } from '../../../tipBasicComponents/tip-download-file/tip-download-file.component';
import { ReceivingInspectionCommonController } from '../../receivingInspectionCommonController';
import angular from 'angular';
import { ReceivingInspectionService } from '../../receivingInspection.service';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.svc';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RiLabelService } from './riLabel.service';
import { ReceivingInspectionDomain } from '../../receivingInspection.domain';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { dateToFrmtDate, dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import { SaveLabelDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveLabelDataRequestDTO.model';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';


@Component({
    selector: 'ri-label-modal',
    templateUrl: './riLabel.html'
})
export class RiLabel extends  ReceivingInspectionCommonController implements OnInit, OnDestroy, AfterViewInit{
    
    isTraceableRecord: boolean;
    riPrintSerialLabelData: any[];
    selectedSerialList: any[];
    riPrintSerialLabelGridConfig: TipGridConfig<any>;
    form: any = {};
    completeLabelCount: number;
    riPrintSerialLabelGridContainer: string;
    riPrintSerialLabelGenericName: string;
    RITraceableResultGridContainer: string;
    gridHelper: GridHelper;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    @ViewChild('riqtyperlabelmodal', { static: false }) riqtyperlabelmodal: ElementRef;
    @ViewChild('riserialmodal', { static: false }) riserialmodal: ElementRef;
    @ViewChild('rilabeloptionmodal', { static: false }) rilabeloptionmodal: ElementRef;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    constructor(public riLabelService: RiLabelService, public domain: ReceivingInspectionDomain, public receivingInspectionService: ReceivingInspectionService, notificationService: NotificationService, tipSharedService: TipSharedService) {
        super("riLabel", receivingInspectionService, domain, notificationService, tipSharedService);
      
    }
    ngOnInit(): void {
        super.onInit();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.dataService, this.riPrintSerialLabelGridContainer, this.riPrintSerialLabelGenericName, this.dataGrid.getGridInstance());
    }

    createRiLabels(serialList?) {
        this.isTraceableRecord = serialList ? true : false;
        if (this.isTraceableRecord) {
            this.riPrintSerialLabelData = serialList;
            this.riPrintSerialLabelGridConfig = this.getRiPrintSerialLabelGridConfig();
            this.selectedSerialList = [];
        }

        if (this.userData.businessUnitObj.printCsvLblFile == 'C') {
            if ( this.domain.riSetup.labelPrompt === "T" ) {
                this.tipSharedService.messageDialogBoxAngularService.show(this.vari[0].PRINT_A_LABEL, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.createCsv();
                    }
                });
            } else {
                this.createCsv();
            }
        } else if (this.userData.businessUnitObj.printCsvLblFile == 'P') {
            this.form = {
                "riLabelOption":          '1',
                "printSerialLabelOption": '1',
                "pdfType":                'M',
            };
            ($(this.rilabeloptionmodal.nativeElement) as any).modal('show');
        } else {
            this.saveLabelData();
        }
    }

    saveLabelData() {
        let riResultCSVData = this.prepParamsForCsv();
        let params: any = {
            "businessUnit":    this.userData.businessUnit,
            "riResultCSVData": riResultCSVData
        };

        this.riLabelService.saveLabelData(params).subscribe(data => {
            if ( data.message ) {
                this.tipSharedService.messageDialogBoxAngularService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.tipSharedService.messageDialogBoxAngularService.show(this.vari[0].RI_INSP_LABEL_RECORD_SAVED, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    riLabelOptionOk () {
        this.form.lotQty = this.domain.modifiedRiIdentRec.riRecord.lotQty;
        if (this.form.riLabelOption === '6') {
            this.openSerialLabelModal();
        } else if (this.domain.modifiedRiIdentRec.riRecord.qtyAccepted != 1) {
            this.form.qtyAccepted = this.domain.modifiedRiIdentRec.riRecord.qtyAccepted;
            this.form.completeLabelCount = null;
            this.form.qtyPerLabel = 1;
            this.form.oddLabelQty = 0;
            ($(this.riqtyperlabelmodal.nativeElement) as any).modal('show');
        } else {
            this.form.qtyAccepted = this.domain.modifiedRiIdentRec.riRecord.qtyAccepted;
            this.form.completeLabelCount = 1;
            this.form.qtyPerLabel = 1;
            this.form.oddLabelQty = 0;
            this.printLabels(0);
        }
    }

    updatedQtyAccepted () {
        if (this.form.qtyAccepted > this.form.lotQty) {
            this.form.qtyAccepted = this.form.lotQty;
        } else if (this.form.qtyAccepted < 0) {
            this.form.qtyAccepted = null;
        }
        if (this.form.qtyAccepted && this.form.completeLabelCount && this.form.qtyAccepted > 0 && this.form.completeLabelCount > 0 && this.form.qtyAccepted >= this.form.completeLabelCount) {
            this.form.qtyPerLabel = Math.floor(this.form.qtyAccepted / this.form.completeLabelCount);
            this.form.oddLabelQty = Math.max(0, this.form.qtyAccepted - (this.form.completeLabelCount * this.form.qtyPerLabel));
        }
    }

    updatedCompleteLabelCount () {
        if (this.form.completeLabelCount < 1) {
            this.form.completeLabelCount = null;
        } else if (this.form.qtyAccepted && this.form.completeLabelCount && this.form.qtyAccepted > 0 && this.form.completeLabelCount > 0 && this.form.qtyAccepted >= this.form.completeLabelCount) {
            this.form.qtyPerLabel = Math.floor(this.form.qtyAccepted / this.form.completeLabelCount);
            this.form.oddLabelQty = Math.max(0, this.form.qtyAccepted - (this.form.completeLabelCount * this.form.qtyPerLabel));
        }
    }

    updatedQtyPerLabel () {
        if (this.form.qtyPerLabel < 1) {
            this.form.qtyPerLabel = null;
        } else if (this.form.qtyAccepted && this.form.qtyPerLabel && this.form.qtyAccepted > 0 && this.form.qtyPerLabel > 0) {
            this.completeLabelCount = Math.floor(this.form.qtyAccepted / this.form.qtyPerLabel);
            this.form.oddLabelQty = Math.max(0, this.form.qtyAccepted - (this.form.completeLabelCount * this.form.qtyPerLabel));
        }
    }

    qtyPerLabelOk () {
        this.printLabels(0);
    }

    printLabels (i) {
        if (this.form.riLabelOption === '6') {
            let dataGrid = this.dataGrid.getGridInstance();
            if (this.form.printSerialLabelOption === '1' || dataGrid.getSelectedRowsData().length > 0) {
                if (this.form.printSerialLabelOption === '1') {
                    this.selectedSerialList = this.riPrintSerialLabelData.map(x => x.serialNumber);
                } else {
                    this.selectedSerialList = dataGrid.getSelectedRowsData().map(x => x.serialNumber);
                }
                this.printLabel(-1);
            }
        } else if (i < this.form.completeLabelCount) {
            if ( this.domain.riSetup.labelPrompt === "T" ) {
                this.tipSharedService.messageDialogBoxAngularService.show(this.vari[0].PRINT_A_LABEL, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.printLabel(this.form.qtyPerLabel);
                        this.printLabels(i + 1);
                    }
                });
            } else {
                this.printLabel(this.form.qtyPerLabel);
                this.printLabels(i + 1);
            }
        } else if (this.form.oddLabelQty > 0) {
            if ( this.domain.riSetup.labelPrompt === "T" ) {
                this.tipSharedService.messageDialogBoxAngularService.show(this.vari[0].PRINT_A_LABEL, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.printLabel(this.form.oddLabelQty);
                    }
                });
            } else {
                this.printLabel(this.form.oddLabelQty);
            }
        }
        let dataGrid = this.dataGrid.getGridInstance();
        if(dataGrid) {
            dataGrid.deselectAll();
        }
    }

    printLabel (qty) {
       this.tipDownloadFileComponent.downloadFileFromServer({method: "PUT",name:  'ri/downloadLabel', fields: this.prepParamsForLabel(qty)});
    }

    prepParamsForLabel (qty) {
        return {
            "riLabelOption":   this.form.riLabelOption,
            "receiverNum":     this.domain.modifiedRiIdentRec.riRecord.receiverNum,
            "poNumber":        this.domain.modifiedRiIdentRec.riRecord.poNumber,
            "lineNumber":      this.domain.modifiedRiIdentRec.riRecord.lineNumber,
            "partNumber":      this.domain.modifiedRiIdentRec.riRecord.partNumber,
            "partRevision":    this.domain.modifiedRiIdentRec.riRecord.partRevision,
            "partDesc":        this.domain.riIdentRec.partDesc,
            "supplier":        this.domain.modifiedRiIdentRec.riRecord.supplier,
            "shelfLifeExpire":  ((this.domain.modifiedRiIdentRec.transactList && this.domain.modifiedRiIdentRec.transactList.length >=1) ?
                                dateToFrmtDate(this.domain.modifiedRiIdentRec.transactList[0].shelfLifeExpire):null),
            "lotQty":          this.domain.modifiedRiIdentRec.riRecord.lotQty,
            "acceptedQty":     this.domain.modifiedRiIdentRec.riRecord.qtyAccepted,
            "qty":             qty,
            "inspectedBy":     this.domain.modifiedRiIdentRec.riRecord.inspBy,
            "siteCode":        this.domain.modifiedRiIdentRec.riRecord.siteCode,
            "dateRec":         dateToFrmtDate(this.domain.modifiedRiIdentRec.riRecord.dateRec),
            "dateCompleted":   dateToFrmtDateDetailed(this.domain.modifiedRiIdentRec.riRecord.dateCompleted),
            "uom":             this.domain.modifiedRiIdentRec.riRecord.inventoryUom,
            "job":             this.domain.modifiedRiIdentRec.riRecord.wdsProject,
            "iitype":          this.domain.modifiedRiIdentRec.riRecord.iitype,
            "serialList":      this.selectedSerialList,
            "pdfType":         this.form.pdfType,
        };
    }

    createCsv () {
        this.tipSharedService.messageDialogBoxAngularService.show(this.getVariMessage('CSV_CREATED'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            this.tipDownloadFileComponent.downloadFileFromServer({method: "POST",name:  'ri/downloadCSV', fields: { 'data': JSON.stringify(this.prepParamsForCsv()) }});
        });
    }

    prepParamsForCsv () {
        return {
            "receiverNum":     this.domain.modifiedRiIdentRec.riRecord.receiverNum,
            "poNumber":        this.domain.modifiedRiIdentRec.riRecord.poNumber,
            "lineNumber":      this.domain.modifiedRiIdentRec.riRecord.lineNumber,
            "partNumber":      this.domain.modifiedRiIdentRec.riRecord.partNumber,
            "partDesc":        this.domain.riIdentRec.partDesc,
            "partRevision":    this.domain.modifiedRiIdentRec.riRecord.partRevision,
            "supplier":        this.domain.modifiedRiIdentRec.riRecord.supplier,
            "shelfLifeExpire":  ((this.domain.modifiedRiIdentRec.transactList && this.domain.modifiedRiIdentRec.transactList.length >=1) ?
                                    dateToFrmtDate(this.domain.modifiedRiIdentRec.transactList[0].shelfLifeExpire):null),
            "lotQty":          this.domain.modifiedRiIdentRec.riRecord.lotQty,
            "acceptedQty":     this.domain.modifiedRiIdentRec.riRecord.qtyAccepted,
            "inspectedBy":     this.domain.modifiedRiIdentRec.riRecord.inspBy,
            "remarks":         this.domain.modifiedRiIdentRec.riRecord.resultText,
            "siteCode":        this.domain.modifiedRiIdentRec.riRecord.siteCode,
            "wdsProject":      this.domain.modifiedRiIdentRec.riRecord.wdsProject,
            "projectDesc":     this.domain.riIdentRec.projectDesc,
            "dateCompleted":   dateToFrmtDateDetailed(this.domain.modifiedRiIdentRec.riRecord.dateCompleted),
            "uom":             this.domain.modifiedRiIdentRec.riRecord.inventoryUom,
            "serialList":      this.domain.originalRiTraceableResultList.map( entry => {
                return {
                    "serialNumber": '',
                    "lotCode":      entry.lotCode
                };
            } )
        };
    }

    openSerialLabelModal() {
        this.riPrintSerialLabelGridConfig = this.getRiPrintSerialLabelGridConfig();
        this.riPrintSerialLabelGridContainer = this.enums.RI_PRINT_SERIAL_LABEL_GRID_CONTAINER;
        this.riPrintSerialLabelGenericName = this.enums.RI_PRINT_SERIAL_LABEL_GRID_GENERIC_NAME;
        ($(this.riserialmodal.nativeElement) as any).modal('show');

        setTimeout(() => {
            this.dataGrid.getGridInstance().refresh();
            this.dataGrid.getGridInstance().repaint();
        }, 0);
    }

    getRiPrintSerialLabelGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.riPrintSerialLabelGridContainer);
        gridConfig.columns = this.riLabelService.getSeiralListColumns(this.vari[0]);
        let self = this;
        let superContentReady = gridConfig.onContentReady;

        gridConfig.onContentReady = (e) => {
            superContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectAll();
            }
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.changeSelectedRow(e.data);
            }
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    changeSelectedRow(record) {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows(record, false);
    }

    openRiLabelModal(serialList?) {
        this.createRiLabels(serialList);
    }

    checkIfIsNaN(value) {
        return isNaN(value);
    }
}



