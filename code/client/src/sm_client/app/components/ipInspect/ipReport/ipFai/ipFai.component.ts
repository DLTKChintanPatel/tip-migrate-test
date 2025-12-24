import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import * as lodash from 'lodash';
import moment from 'moment';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { IpFaiReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipFaiReportRequestDTO.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { fillUpFromToDatesIfNull } from 'src/sm_client/app/utils/tipElementUtils';
import BaseComponentController from '../../../baseComponent.controller';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { IpFaiService } from './ipFai.service';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
  selector: 'ip-fai',
  templateUrl: './ipFai.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipDateFieldModule,
        TipDownloadFileComponent,
        PartNumberFindFormComponent,
        WorkOrderFindFormComponent
    ],})
export class IpFai extends BaseComponentController implements OnInit, OnDestroy {
  workOrderMRUValues: string[];
  partNumberMRUValues: string[];
  params: IpFaiReportRequestDTO;

  @ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent : PartNumberFindFormComponent;
  @ViewChild(WorkOrderFindFormComponent) workOrderFindFormComponent : WorkOrderFindFormComponent;
  @ViewChild(TipDownloadFileComponent) tipDowloadFileComponent: TipDownloadFileComponent;

  constructor(private ipFaiService: IpFaiService, angularDataService: AngularDataService, navigationService: NavigationService, tipSharedService: TipSharedService, protected router: Router) {
    super("ipfai", angularDataService, navigationService, null, tipSharedService, router);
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
    this.workOrderMRUValues = this.ipFaiService.getMRUList("workOrderMRU");
    this.partNumberMRUValues = this.ipFaiService.getMRUList("partNumberMRU");
  }

  isValid(record: IpFaiReportRequestDTO) {
    if (moment(record.firstDateFrom).isAfter(record.firstDateTo)) {
        return false;
    }
    return true;
  }

  runReport(): void {
      if (!this.isValid(this.params)) {
          this.tipSharedService.messageDialogBoxService.show("FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE", this.enums.MESSAGE_DIALOG_BOX.OK);
          return ;
      }
      if ( this.params.ipsn || this.params.partNumber || this.params.partRevision || this.params.firstDateFrom || this.params.firstDateTo ||
              this.params.serialNum || this.params.reviewedBy || this.params.mfgProcessRef || this.params.workOrder ) {
          this.addMruEntries();
          this.evaluateAndDownloadFAIReports();
      } else {
          this.tipSharedService.messageDialogBoxService.show("RPT_GEN_AT_LEAST_ONE", this.enums.MESSAGE_DIALOG_BOX.OK);
      }
  }

  evaluateAndDownloadFAIReports(): void {
    let params = lodash.cloneDeep(this.params);
    params.firstDateFrom = dateToFrmtDate(params.firstDateFrom);
    params.firstDateTo = dateToFrmtDate(params.firstDateTo);

    this.ipFaiService.evaluateFAIRecords(params).subscribe(result => {
        if (result.body.messageType == 'WARNING') {
          this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(result.body.message), this.enums.MESSAGE_DIALOG_BOX.YESNO).then((res) => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
              this.getFaiReport(params);
            }
          });
        } else if (result.body.messageType == 'ERROR') {
          this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(result.body.message), this.enums.MESSAGE_DIALOG_BOX.OK);
          return;
        } else {
          this.getFaiReport(params);
        }
        
    });
  }

  getFaiReport(params: IpFaiReportRequestDTO) {
    this.tipDowloadFileComponent.downloadFileFromServer( 
      {
        method: "PUT", 
        name: 'ip/getFaiReport', 
        fields: params
      });
  }

  clearFields() {
      this.params = {};
      this.params.businessUnit = this.userData.businessUnit;
      this.params.loginId = this.userData.loginId;
  }

  addMruEntries() {
    if (this.params.partNumber) {
        this.ipFaiService.addMRUEntry('partNumberMRU', this.params.partNumber);
    }
    if (this.params.workOrder) {
        this.ipFaiService.addMRUEntry('workOrderMRU', this.params.workOrder);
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
}
