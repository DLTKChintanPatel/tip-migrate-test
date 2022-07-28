import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { UIRouter } from '@uirouter/angular';
import moment from 'moment';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { IpFirstPassYieldReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipFirstPassYieldReportRequestDTO.model';
import { SfeWorkOrderDTO } from 'src/sm_client/app/common/dataservice/dto/sfeWorkOrderDTO.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import BaseComponentController from '../../../baseComponent.controller';
import { CommodityFindFormComponent, CommodityFindFormEvent } from '../../../common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { FactoryFindFormComponent, FactoryFindFormEvent } from '../../../common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { LocationFindFormComponent, LocationFindFormEvent } from '../../../common/findFormAngular/locationFindForm/locationFindForm.component';
import { OperationFindFormComponent, OperationFindFormEvent } from '../../../common/findFormAngular/operationFindForm/operationFindForm.component';
import { PartGroupFindFormComponent, PartGroupFindFormEvent } from '../../../common/findFormAngular/partGroupFindForm/partGroupFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from '../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { ProgramFindFormComponent, ProgramFindFormEvent } from '../../../common/findFormAngular/programFindForm/programFindForm.component';
import { ProjectFindFormComponent, ProjectFindFormEvent } from '../../../common/findFormAngular/projectFindForm/projectFindForm.component';
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from '../../../common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from '../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { FirstPassYieldDomain } from './firstPassYield.domain';
import { FirstPassYieldService } from './firstPassYield.service';

interface ParamsType extends IpFirstPassYieldReportRequestDTO {
    fromDate?: Date,
    toDate?: Date,
};  

@Component({
  selector: 'first-pass-yield',
  templateUrl: './firstPassYield.html'
})
export class FirstPassYield extends BaseComponentController implements OnInit, OnDestroy {
  firstPassYieldService: FirstPassYieldService;
  dataService: DataService;
  vari: any[];
  domain: FirstPassYieldDomain;
  messageDialogBoxService: MessageDialogBoxService;
  uiRouter: UIRouter;

  workOrderMRUValues: string[];
  partNumberMRUValues: string[];
  workCenterMRUValues: string[];
  commodityCodeMRUValues: string[];
  params: ParamsType;
  operationFindFormParams: any = {
        unsetAll:  true,
        appliesTo: "APPLIES_TO_IP"
  };

  @ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent : PartNumberFindFormComponent;
  @ViewChild(WorkOrderFindFormComponent) workOrderFindFormComponent : WorkOrderFindFormComponent;
  @ViewChild(OperationFindFormComponent) operationFindFormComponent : OperationFindFormComponent;
  @ViewChild(FactoryFindFormComponent) factoryFindFormComponent : FactoryFindFormComponent;
  @ViewChild(WorkCenterFindFormComponent) workCenterFindFormComponent : WorkCenterFindFormComponent;
  @ViewChild(CommodityFindFormComponent) commodityFindFormComponent : CommodityFindFormComponent;
  @ViewChild(PartGroupFindFormComponent) partGroupFindFormComponent : PartGroupFindFormComponent;
  @ViewChild(LocationFindFormComponent) locationFindFormComponent : LocationFindFormComponent;
  @ViewChild(ProjectFindFormComponent) projectFindFormComponent : ProjectFindFormComponent;
  @ViewChild(ProgramFindFormComponent) programFindFormComponent : ProgramFindFormComponent;

  constructor(firstPassYieldService: FirstPassYieldService, dataService: DataService, firstPassYieldDomain: FirstPassYieldDomain, 
    messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
    super("firstpassyield", dataService, uiRouter, firstPassYieldDomain, tipSharedService);

    this.domain = firstPassYieldDomain;
    this.dataService = dataService;
    this.messageDialogBoxService = messageDialogBoxService;
    this.userData = this.dataService.getUser().getUserData();
    this.firstPassYieldService = firstPassYieldService;
    this.vari = this.dataService.returnLanguage();
    this.uiRouter = uiRouter;
  }

  ngOnInit(): void {
    super.onInit();
    this.domain.onBusinessUnitUpdated(this.userData);
    this.clearFields();
    this.loadMRUValues();
  }

  ngOnDestroy(): void {
    super.onDestroy();
  }

  loadMRUValues() {
    this.workOrderMRUValues = this.firstPassYieldService.getMRUList("workOrderMRU");
    this.partNumberMRUValues = this.firstPassYieldService.getMRUList("partNumberMRU");
    this.workCenterMRUValues = this.firstPassYieldService.getMRUList("workCenterMRU");
    this.commodityCodeMRUValues = this.firstPassYieldService.getMRUList("commodityCodeMRU");
  }

  isValid(record: ParamsType) {
    if (moment(record.fromDate).isAfter(record.toDate)) {
        return false;
    }
    return true;
  }

  runReport() {
    if ( this.params && this.params.fromDate && this.params.toDate ) {
        if (!this.isValid(this.params)) {
            this.messageDialogBoxService.show("FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE", this.enums.MESSAGE_DIALOG_BOX.OK);
            return ;
        }
        if (this.params.fromDate) {
            this.params.dateFrom = dateToFrmtDate(this.params.fromDate);
        }
        if (this.params.toDate) {
            this.params.dateTo = dateToFrmtDate(this.params.toDate);
        }
        this.addMruEntries();
        this.getReport();
    } else {
        this.messageDialogBoxService.show("RPT_GEN_DATE_REQ", this.enums.MESSAGE_DIALOG_BOX.OK);
    }
  }

  getReport() {
    this.firstPassYieldService.getFirstPassYieldReport(this.params).subscribe( result => {
        let message = result.headers.get('Warning');
        if (message) {
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            let contentDispositionHeader = result.headers.get('Content-Disposition');
            let fileName = contentDispositionHeader.split(';')[1].trim().split('=')[1].slice(1, -1);
            let file = result.body;
            let dllink = document.createElement('a');
            dllink.href = window.URL.createObjectURL(file);
            dllink.setAttribute("download", fileName);
            document.body.appendChild(dllink);
            dllink.click();
            document.body.removeChild(dllink);
        }
    });
  }

  clearFields() {
    this.params = {};
    this.params.toDate = new Date();
    let millis = this.params.toDate.getTime() - 2592000000; //30 day window
    this.params.fromDate = new Date(millis);
    this.params.businessUnit = this.userData.businessUnit;
    this.params.groupBy = "partNumber";
    this.params.yieldBy = "none";
  }

  addMruEntries() {
    if (this.params.workOrder) {
        this.firstPassYieldService.addMRUEntry('workOrderMRU', this.params.workOrder);
    }
    if (this.params.partNumber) {
        this.firstPassYieldService.addMRUEntry('partNumberMRU', this.params.partNumber);
    }
    if (this.params.workCenter) {
        this.firstPassYieldService.addMRUEntry('workCenterMRU', this.params.workCenter);
    }
    if (this.params.commodityCode) {
        this.firstPassYieldService.addMRUEntry('commodityCodeMRU', this.params.commodityCode);
    }
  }

  openPartNumberFind() {
    this.partNumberFindFormComponent.showFindForm(null, false);
  }

  partNumberFindFormClickOK(rows: PartNumberFindFormEvent) {
      this.params.partNumber = rows[0].partNumber;
  }

  openWorkOrderFind() {
      this.workOrderFindFormComponent.showFindForm(false);
  }

  workOrderFindFormClickOK(row: WorkOrderFindFormEvent) {
      this.params.workOrder = (row[0] as SfeWorkOrderDTO).workOrder;
  }

  openOperationFindForm() {
      this.operationFindFormComponent.showFindForm(false);
  }

  operationFindFormClickOK(selectRow: OperationFindFormEvent) {
      if (selectRow && selectRow.length > 0) {
          this.params.operationCode = selectRow[0].operationCode;
      }
  }

  openFactoryCodeFindForm () {
      this.factoryFindFormComponent.showFindForm(null, false);
  }

  factoryFindFormClickOK ( selectedRow: FactoryFindFormEvent ) {
      this.params.factoryCode = selectedRow[0].factoryCode;
  }

  openWorkCenterFindForm() {
      this.workCenterFindFormComponent.showFindForm(false);
  }

  workCenterFindFormClickOK(row: WorkCenterFindFormEvent) {
      if (row && row.length > 0) {
          this.params.workCenter = row[0].workCenter;
      }
  }

  openCommodityFindForm () {
      this.commodityFindFormComponent.showFindForm(false);
  }

  commodityFindFormClickOK ( selectedRow: CommodityFindFormEvent ) {
      if (selectedRow && selectedRow[0] && selectedRow[0].commRefNum) {
          this.params.commodityCode = selectedRow[0].commRefNum;
      }
  }

  openPartGroupFindForm() {
      this.partGroupFindFormComponent.showFindForm(false);
  }

  partGroupFindFormClickOK(data: PartGroupFindFormEvent) {
      this.params.partGroup = data[0].partGroup;
  }

  openLocationFindForm() {
      let findFormParams = {
        moduleType: "IP"
      };
      this.locationFindFormComponent.showFindForm(findFormParams, false);
  }

  locationFindFormClickOK(selectedRow: LocationFindFormEvent) {
      if (selectedRow && selectedRow[0] && selectedRow[0].locateCode) {
          this.params.locationCode = selectedRow[0].locateCode;
      }
  }

  openProgramFindForm () {
      this.programFindFormComponent.showFindForm(null, false);
  }

  programFindFormClickOK (selectedRow: ProgramFindFormEvent ) {
      if (selectedRow && selectedRow[0] && selectedRow[0].programCode) {
          this.params.programCode = selectedRow[0].programCode;
      }
  }

  openProjectFindForm() {
      this.projectFindFormComponent.showFindForm(null, false);
  }

  projectFindFormClickOK (selectedRow: ProjectFindFormEvent ) {
    if (selectedRow && selectedRow[0].project) {
        this.params.project = selectedRow[0].project;
    }
  }

}