import { ChangeDetectorRef, Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild , input} from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AmReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/amReportRequestDTO.model';
import { BaseReportDTO } from 'src/sm_client/app/common/dataservice/dto/baseReportDTO.model';
import { CaReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caReportRequestDTO.model';
import { GtProcessReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtProcessReportRequestDTO.model';
import { IpReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipReportRequestDTO.model';
import { NcReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncReportRequestDTO.model';
import { ReceivingInspectionRecordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/receivingInspectionRecordRequestDTO.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { Enums } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GtMasterReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtMasterReportRequestDTO.model';
import { denullString } from 'src/sm_client/app/utils/stringUtils';
import { FormsModule } from '@angular/forms';

type EmailClassParamsType = { emailClass: "AmReportRequestDTO", emailParams: AmReportRequestDTO, listContainer: string }
  | { emailClass: "CaReportRequestDTO", emailParams: CaReportRequestDTO, listContainer: string }
  | { emailClass: "GtProcessReportRequestDTO", emailParams: GtProcessReportRequestDTO, listContainer: string }
  | { emailClass: "IpReportRequestDTO", emailParams: IpReportRequestDTO, listContainer: string }
  | { emailClass: "NcReportRequestDTO", emailParams: NcReportRequestDTO, listContainer: string }
  | { emailClass: "ReceivingInspectionRecordRequestDTO", emailParams: ReceivingInspectionRecordRequestDTO, listContainer: string }
  | { emailClass: "GtMasterReportRequestDTO", emailParams: GtMasterReportRequestDTO, listContainer: string }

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
  templateUrl: './tip-email-report.component.html',
  standalone: true,
  imports: [
    FormsModule
  ]
})
export class TipEmailReportComponent implements OnInit {

  lang = input<any>();
  @Output() reportSelectChoice = new EventEmitter<any>()

  @ViewChild('emailReport') emailReport: ElementRef;
  @ViewChild('emailReportOption') emailReportOption: ElementRef;

  emailData: EmailDataType = {};
  private userData: any;
  private enums = new Enums();
  private emailClassAndParams: EmailClassParamsType;

  constructor(private angularDataService: AngularDataService,
    private messageDialogBoxService: MessageDialogBoxService,
    private cdr: ChangeDetectorRef) {
    this.userData = this.angularDataService.getUser().getUserData();
  }

  ngOnInit(): void {
  }

  private initialize(emailData?: EmailDataType) {
    this.emailData = emailData ? emailData : {};
    this.cdr.detectChanges();
  }

  async emailReportSendFunction() {
    if (await this.validateInfoAndConfirmProceed()) {
      let params = this.prepParamsForReport();
      this.angularDataService.emailReport(params)
        .subscribe(data => {
          if (data.body.message) {
            this.messageDialogBoxService.show(data.body.message, this.enums.MESSAGE_DIALOG_BOX.OK);
          }
          if (data.body) {
            return data.body;
          }
        });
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

  private async validateInfoAndConfirmProceed(): Promise<boolean> {
    if (this.emailData.emailTo == null || this.emailData.emailTo == undefined || this.emailData.emailTo == "" || !this.validateEmails(this.emailData.emailTo)) {
      this.messageDialogBoxService.show(this.lang().PLEASE_ENTER_VALID_EMAIL_STRING, this.enums.MESSAGE_DIALOG_BOX.OK);
      return false;
    }
    if (this.emailData.emailCc != null && this.emailData.emailCc != undefined && this.emailData.emailCc != "" && !this.validateEmails(this.emailData.emailCc)) {
      this.messageDialogBoxService.show(this.lang().PLEASE_ENTER_VALID_EMAIL_STRING, this.enums.MESSAGE_DIALOG_BOX.OK);
      return false;
    }

    // Check for 20+ records warning
    if (this.emailClassAndParams.listContainer) {
      const recordCount = this.getRecordCountFromListContainer(this.emailClassAndParams.emailParams, this.emailClassAndParams.listContainer);
      if (recordCount > 20) {
        const response = await this.messageDialogBoxService.show(this.lang().REPORT_GENERATION_DELAY_CONFIRMATION, this.enums.MESSAGE_DIALOG_BOX.YESNO);
        if (response != this.enums.MESSAGE_DIALOG_BOX.YES) {
          return false;
        }
      }
    }

    return true;
  }

  private prepParamsForReport() {
    const { emailClass, emailParams } = this.emailClassAndParams;
    let params: BaseReportDTO = {
      "emailTo": this.emailData.emailTo,
      "emailCc": this.emailData.emailCc,
      "emailSubject": this.emailData.emailSubject,
      "emailBody": this.appendBodyHeader(),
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
    return denullString(this.emailData.bodyHeader) 
         + "\n\n" 
         + denullString(this.emailData.emailBody);
  }

  public openEmailReport(emailClassAndParams: EmailClassParamsType, emailData?: EmailDataType) {
    if (!emailClassAndParams.emailParams) {
      emailClassAndParams.emailParams = {}
    }
    this.emailClassAndParams = emailClassAndParams;
    this.initialize(emailData);
    if (!emailClassAndParams.emailClass) {
      hideModal(this.emailReport.nativeElement);
      return;
    }
    showModal(this.emailReport.nativeElement)
  }

  private getRecordCountFromListContainer(fields: any, listContainer: string): number {
    if (!fields || !listContainer) return 0;
    const recordList = fields[listContainer];
    return Array.isArray(recordList) ? recordList.length : 0;
  }

  public openReportOption() {
    showModal(this.emailReportOption.nativeElement)
  }
}// Missing CommonModule export
