import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { UIRouter } from '@uirouter/angular';
import moment from 'moment';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { IpFaiReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipFaiReportRequestDTO.model';
import { SfeWorkOrderDTO } from 'src/sm_client/app/common/dataservice/dto/sfeWorkOrderDTO.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { fillUpFromToDatesIfNull } from 'src/sm_client/app/utils/tipElementUtils';
import BaseComponentController from '../../../baseComponent.controller';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from '../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from '../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { TipDownloadFileComponent } from '../../../tipBasicComponents/tip-download-file/tip-download-file.component';
import { IpFaiDomain } from './ipFai.domain';
import { IpFaiService } from './ipFai.service'; 

@Component({
  selector: 'first-pass-yield',
  templateUrl: './ipFai.html'
})
export class IpFai extends BaseComponentController implements OnInit, OnDestroy {
  ipFaiService: IpFaiService;
  dataService: DataService;
  vari: any[];
  domain: IpFaiDomain;
  messageDialogBoxService: MessageDialogBoxService;
  uiRouter: UIRouter;

  workOrderMRUValues: string[];
  partNumberMRUValues: string[];
  params: IpFaiReportRequestDTO;

  @ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent : PartNumberFindFormComponent;
  @ViewChild(WorkOrderFindFormComponent) workOrderFindFormComponent : WorkOrderFindFormComponent;
  @ViewChild(TipDownloadFileComponent) tipDowloadFileComponent: TipDownloadFileComponent;

  constructor(ipFaiService: IpFaiService, dataService: DataService, ipFaiDomain: IpFaiDomain, 
    messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
    super("ipfai", dataService, uiRouter, ipFaiDomain, tipSharedService);

    this.domain = ipFaiDomain;
    this.dataService = dataService;
    this.messageDialogBoxService = messageDialogBoxService;
    this.userData = this.dataService.getUser().getUserData();
    this.ipFaiService = ipFaiService;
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
    this.workOrderMRUValues = this.ipFaiService.getMRUList("workOrderMRU");
    this.partNumberMRUValues = this.ipFaiService.getMRUList("partNumberMRU");
  }

  isValid(record: IpFaiReportRequestDTO) {
    if (moment(record.firstDateFrom).isAfter(record.firstDateTo)) {
        return false;
    }
    return true;
  }

  runReport() {
      fillUpFromToDatesIfNull(this.params, "firstDateFrom", "firstDateTo");
      if (!this.isValid(this.params)) {
          this.messageDialogBoxService.show("FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE", this.enums.MESSAGE_DIALOG_BOX.OK);
          return ;
      }
      if ( this.params.ipsn || this.params.partNumber || this.params.partRevision || this.params.firstDateFrom || this.params.firstDateTo ||
              this.params.serialNum || this.params.reviewedBy || this.params.mfgProcessRef || this.params.workOrder ) {
          this.params.firstDateFrom = dateToFrmtDate(this.params.firstDateFrom);
          this.params.firstDateTo = dateToFrmtDate(this.params.firstDateTo);
          this.addMruEntries();
          this.getFaiReport();
      } else {
          this.messageDialogBoxService.show("RPT_GEN_AT_LEAST_ONE", this.enums.MESSAGE_DIALOG_BOX.OK);
      }
  }

  getFaiReport() {
      this.tipDowloadFileComponent.downloadFileFromServer( 
        {
          method: "PUT", 
          name: 'ip/getFaiReport', 
          fields: this.params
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
      this.params.workOrder = (row[0] as SfeWorkOrderDTO).workOrder;
  }
}