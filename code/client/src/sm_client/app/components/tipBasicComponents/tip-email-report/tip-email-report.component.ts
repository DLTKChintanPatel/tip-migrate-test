import { Component, ElementRef, EventEmitter, Input, OnInit, OnDestroy, Output, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AmReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/amReportRequestDTO.model';
import { BaseReportDTO } from 'src/sm_client/app/common/dataservice/dto/baseReportDTO.model';
import { CaReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caReportRequestDTO.model';
import { GtProcessReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtProcessReportRequestDTO.model';
import { IpReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipReportRequestDTO.model';
import { NcReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncReportRequestDTO.model';
import { ReceivingInspectionRecordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/receivingInspectionRecordRequestDTO.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { Enums } from '../../common/enums-angular';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GtMasterReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtMasterReportRequestDTO.model';

type EmailClassParamsType = { emailClass: "AmReportRequestDTO", emailParams: AmReportRequestDTO }
  | { emailClass: "CaReportRequestDTO", emailParams: CaReportRequestDTO }
  | { emailClass: "GtProcessReportRequestDTO", emailParams: GtProcessReportRequestDTO }
  | { emailClass: "IpReportRequestDTO", emailParams: IpReportRequestDTO }
  | { emailClass: "NcReportRequestDTO", emailParams: NcReportRequestDTO }
  | { emailClass: "ReceivingInspectionRecordRequestDTO", emailParams: ReceivingInspectionRecordRequestDTO }
  | { emailClass: "GtMasterReportRequestDTO", emailParams: GtMasterReportRequestDTO }

export type EmailDataType = {
  emailTo?: string,
  emailCc?: string,
  emailSubject?: string,
  bodyHeader?: string,
  emailBody?: string,
  emailFrom?: string,
}

@Component({
  selector: 'tip-email-report',
  templateUrl: './tip-email-report.component.html'
})
export class TipEmailReportComponent implements OnInit, OnDestroy {

  @Input() vari: any[];
  @Output() reportSelectChoice = new EventEmitter<any>()

  @ViewChild('emailReport') emailReport: ElementRef;
  @ViewChild('emailReportOption') emailReportOption: ElementRef;

  emailData: EmailDataType = {};
  private userData: any;
  private enums = new Enums();
  private emailClassAndParams: EmailClassParamsType;
  
  // MEMORY LEAK FIX: Array to track subscriptions for proper cleanup
  private subscriptions: Subscription[] = [];

  constructor(private angularDataService: AngularDataService,
    private messageDialogBoxService: MessageDialogBoxService) {
    this.userData = this.angularDataService.getUser().getUserData();
  }

  ngOnInit(): void {
  }

  // MEMORY LEAK FIX: Implement OnDestroy to clean up resources
  ngOnDestroy(): void {
    // Clean up all subscriptions to prevent memory leaks
    if (this.subscriptions && this.subscriptions.length > 0) {
      this.subscriptions.forEach(subscription => {
        if (subscription && typeof subscription.unsubscribe === 'function') {
          subscription.unsubscribe();
        }
      });
      // Clear array to help with garbage collection
      this.subscriptions = [];
    }
  }


  private initialize(emailData?: EmailDataType) {
    this.emailData = emailData ? emailData : {};
  }

  emailReportSendFunction() {
    if (this.validateInfo()) {
      let params = this.prepParamsForReport();
      // MEMORY LEAK FIX: Track HTTP subscription for cleanup
      const subscription = this.angularDataService.emailReport(params)
        .subscribe(data => {
          if (data.body.message) {
            this.messageDialogBoxService.show(data.body.message, this.enums.MESSAGE_DIALOG_BOX.OK);
          }
          if (data.body) {
            return data.body;
          }
        });
      // Add to subscriptions array for proper cleanup in ngOnDestroy
      this.subscriptions.push(subscription);
    }
  }

  private validateEmails(string) {
    var regex = /^([\w-.]+@([\w-]+\.)+[\w-]{2,4})?$/;
    var result = string.replace(/\s/g, "").split(/,|;/);
    for (var i = 0; i < result.length; i++) {
      if (!regex.test(result[i])) {
        return false;
      }
    }
    return true;
  }

  private validateInfo() {
    if (this.emailData.emailTo == null || this.emailData.emailTo == undefined || this.emailData.emailTo == "" || !this.validateEmails(this.emailData.emailTo)) {
      this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_VALID_EMAIL_STRING, this.enums.MESSAGE_DIALOG_BOX.OK);
      return false;
    }
    if (this.emailData.emailCc != null && this.emailData.emailCc != undefined && this.emailData.emailCc != "" && !this.validateEmails(this.emailData.emailCc)) {
      this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_VALID_EMAIL_STRING, this.enums.MESSAGE_DIALOG_BOX.OK);
      return false;
    }

    return true;
  }

  private prepParamsForReport() {
    const { emailClass, emailParams } = this.emailClassAndParams;
    let params: BaseReportDTO = {
      "emailTo": this.emailData.emailTo,
      "emailCc": this.emailData.emailCc,
      "emailSubject": this.emailData.emailSubject,
      "emailBody": this.emailData.bodyHeader ? this.appendBodyHeader() : (this.emailData.emailBody ? this.emailData.emailBody : ""),
      "businessUnit": this.userData.businessUnit,
      "emailFrom": this.emailData.emailFrom ? this.emailData.emailFrom : null

    };
    params.emailClass = emailClass;
    if (emailClass == "AmReportRequestDTO") {
      params.amProcessReport = emailParams;
    }
    if (emailClass == "CaReportRequestDTO") {
      params.caReportRequestDTO = emailParams;
    }
    if (emailClass == "GtProcessReportRequestDTO") {
      params.gtProcessReportRequestDTO = emailParams;
    }
    if (emailClass == "IpReportRequestDTO") {
      params.ipReportRequestDTO = emailParams;
    }
    if (emailClass == "NcReportRequestDTO") {
      params.ncReportRequestDTO = emailParams;
    }
    if (emailClass == "ReceivingInspectionRecordRequestDTO") {
      params.receivingInspectionRecordRequestDTO = emailParams;
    }
    if (emailClass == "GtMasterReportRequestDTO") {
      params.gtMasterReportRequestDTO = emailParams;
    }
    return params;
  }

  emailReportCancelFunction() {
    this.clearFields();
    hideModal(this.emailReport.nativeElement);
  }

  private clearFields() {
    this.emailData = {};
  }

  //report option
  downloadReportSelect() {
    hideModal(this.emailReportOption.nativeElement);
    this.reportSelectChoice.emit('download');
  }

  emailReportSelect() {
    hideModal(this.emailReportOption.nativeElement);
    this.reportSelectChoice.emit('email');
  }

  cancelReportSelect() {
    hideModal(this.emailReportOption.nativeElement);
  }

  private appendBodyHeader() {
    return this.emailData.bodyHeader + "\n\n" + this.emailData.emailBody;
  }

  public openEmailReport(emailClassAndParams: EmailClassParamsType, emailData?: EmailDataType) {
    showModal(this.emailReport.nativeElement)
    if (!emailClassAndParams.emailParams) {
      emailClassAndParams.emailParams = {}
    }
    if (!emailClassAndParams.emailClass) {
      hideModal(this.emailReport.nativeElement);
    }
    this.emailClassAndParams = emailClassAndParams;
    this.initialize(emailData);
  }

  public openReportOption() {
    showModal(this.emailReportOption.nativeElement)
  }
}