import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import * as lodash from 'lodash';
import moment from 'moment';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { IpFirstPassYieldReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipFirstPassYieldReportRequestDTO.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { fillUpFromToDatesIfNull } from 'src/sm_client/app/utils/tipElementUtils';
import BaseComponentController from '../../../baseComponent.controller';
import { CommodityFindFormComponent, CommodityFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { FactoryFindFormComponent, FactoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { OperationFindFormComponent, OperationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { PartGroupFindFormComponent, PartGroupFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partGroupFindForm/partGroupFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { ProgramFindFormComponent, ProgramFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { ProjectFindFormComponent, ProjectFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { FirstPassYieldService } from './firstPassYield.service';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

interface QueryParamsType extends IpFirstPassYieldReportRequestDTO {
    fromDate?: Date,
    toDate?: Date,
};  

@Component({
  selector: 'first-pass-yield',
  templateUrl: './firstPassYield.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FormsModule,
        PartNumberFindFormComponent,
        WorkOrderFindFormComponent,
        OperationFindFormComponent,
        FactoryFindFormComponent,
        WorkCenterFindFormComponent,
        CommodityFindFormComponent,
        PartGroupFindFormComponent,
        LocationFindFormComponent,
        ProjectFindFormComponent,
        ProgramFindFormComponent,
        TipAttributeDirectivesModule
    ],})
export class FirstPassYield extends BaseComponentController implements OnInit, OnDestroy {
  workOrderMRUValues: string[];
  partNumberMRUValues: string[];
  workCenterMRUValues: string[];
  commodityCodeMRUValues: string[];
  params: QueryParamsType;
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

  constructor(private firstPassYieldService: FirstPassYieldService, angularDataService: AngularDataService, 
    navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
    super("firstpassyield", angularDataService, navigationService, null, tipSharedService, router);
  }

  ngOnInit(): void {
    super.onInit();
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

  isValid(record: QueryParamsType) {
    if (moment(record.fromDate).isAfter(record.toDate)) {
        return false;
    }
    return true;
  }

  runReport() {
    fillUpFromToDatesIfNull(this.params, "fromDate", "toDate");
    if ( this.params && this.params.fromDate && this.params.toDate ) {
        if (!this.isValid(this.params)) {
            this.tipSharedService.messageDialogBoxService.show("FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE", this.enums.MESSAGE_DIALOG_BOX.OK);
            return ;
        }
        this.addMruEntries();
        this.getReport();
    } else {
        this.tipSharedService.messageDialogBoxService.show("RPT_GEN_DATE_REQ", this.enums.MESSAGE_DIALOG_BOX.OK);
    }
  }

  getReport() {
    let params = lodash.cloneDeep(this.params);
    if (params.fromDate) {
        params.dateFrom = dateToFrmtDate(params.fromDate);
    }
    if (params.toDate) {
        params.dateTo = dateToFrmtDate(params.toDate);
    }
    this.firstPassYieldService.getFirstPassYieldReport(params).subscribe( result => {
        let message = result.headers.get('Warning');
        if (message) {
            this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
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
      this.params.workOrder = row.workOrder;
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
