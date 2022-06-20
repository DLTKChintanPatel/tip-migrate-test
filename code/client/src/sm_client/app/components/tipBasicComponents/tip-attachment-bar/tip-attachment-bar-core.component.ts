import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { AttachmentRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentRequestDTO.model';
import { AttachmentResponseDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentResponseDTO.model';
import { TipAttachmentBarMaintenanceComponent } from './tip-attachment-bar-maintenance/tip-attachment-bar-maintenance.component';
import { TipAttachmentCoreSetting, TipAttachmentModuleType, TipAttachmentSettings } from './tip-attachment-bar.component';
import { TipAttachmentBarService } from './tip-attachment-bar.service';

const ATTACHMENT_LOAD_DELAY_IN_MS = 300;

export interface ExtendedTipAttachment extends AttachmentResponseDTO {
  filenameShort: string
  dmStatus?: string;
  docSuperseded?: string;
  latestDmStatus?: string;
  isDmTemplate?: boolean;
  docTitle?: string;
  documentRevision?: string;
  documentIdentifier?: string;
  moduleType?: TipAttachmentModuleType
}

@Component({
  selector: 'tip-attachment-bar-core',
  templateUrl: './tip-attachment-bar-core.component.html',
  styleUrls: ['./tip-attachment-bar-core.component.scss']
})
export class TipAttachmentBarCoreComponent implements OnChanges {
  static numberOfAttachmentBar = 1;

  @Input() allowedFileTypes?: TipAttachmentSettings["allowedFileTypes"];
  @Input() allowProprietary?: TipAttachmentSettings["allowProprietary"];
  @Input() attachmentGrp?: TipAttachmentSettings["attachmentGrp"];
  @Input() attachmentGrpList?: TipAttachmentSettings["attachmentGrpList"];
  @Input() businessUnit?: TipAttachmentSettings["businessUnit"];
  @Input() canInsertAttachment?: TipAttachmentSettings["canInsertAttachment"];
  @Input() canShowProprietary?: TipAttachmentSettings["canShowProprietary"];
  @Input() excludeDocRev?: TipAttachmentSettings["excludeDocRev"];
  @Input() insertFileOnly?: TipAttachmentSettings["insertFileOnly"];
  @Input() invalidFileMessage?: TipAttachmentSettings["invalidFileMessage"];
  @Input() invalidWidthAndHeightMessage?: TipAttachmentSettings["invalidWidthAndHeightMessage"];
  @Input() isViewOnly?: TipAttachmentSettings["isViewOnly"];
  @Input() moduleType?: TipAttachmentSettings["moduleType"];
  @Input() maxAttachmentSize?: TipAttachmentSettings["maxAttachmentSize"];
  @Input() maxHeightSizeOfAttachment?: TipAttachmentSettings["maxHeightSizeOfAttachment"];
  @Input() maxNumberOfAttachments?: TipAttachmentSettings["maxNumberOfAttachments"];
  @Input() maxWidthSizeOfAttachment?: TipAttachmentSettings["maxWidthSizeOfAttachment"];
  @Input() refreshCount?: number;
  @Input() requirePagesForPdfFiles?: TipAttachmentSettings["requirePagesForPdfFiles"];
  @Input() reuseAttachGrp?: TipAttachmentSettings["reuseAttachGrp"];
  @Input() useDmTemplate?: TipAttachmentSettings["useDmTemplate"];
  @Input() vari: any;
  @Input() validateAttachmentDimension?: TipAttachmentSettings["validateAttachmentDimension"];
  @Input() viewingDoc?: TipAttachmentSettings["viewingDoc"];

  @Output() saveAttachmentGrp = new EventEmitter<number>()

  @ViewChild(TipAttachmentBarMaintenanceComponent) maintenanceComponent: TipAttachmentBarMaintenanceComponent;

  maintenanceVisible: boolean = false;
  attachments: ExtendedTipAttachment[]= [];
  userData: any;
  settings: TipAttachmentSettings;
  private lastLoadingRequestId: number = 0;
  private loadedAttachmentCoreSettings:TipAttachmentCoreSetting;
  uniqueId: string;
  constructor(private tipAttachmentBarService: TipAttachmentBarService, private dataService: DataService) {
    this.uniqueId = "tip-attachment-bar-unique-" + TipAttachmentBarCoreComponent.numberOfAttachmentBar++;
    if (dataService.getUser()) {
      this.userData = dataService.getUser().getUserData();
    }
    this.loadedAttachmentCoreSettings = {
      businessUnit: "",
      attachmentGrp: 0,
      moduleType: "G"
    }
    this.changeSettings();
  }

  changeSettings() {
    this.settings = {
      allowedFileTypes: this.allowedFileTypes,
      allowProprietary: this.allowProprietary,
      attachmentGrp: this.attachmentGrp,
      attachmentGrpList: this.attachmentGrpList,
      businessUnit: this.businessUnit,
      canInsertAttachment: this.canInsertAttachment,
      canShowProprietary: this.canShowProprietary,
      excludeDocRev: this.excludeDocRev,
      insertFileOnly: this.insertFileOnly,
      invalidFileMessage: this.invalidFileMessage,
      invalidWidthAndHeightMessage: this.invalidWidthAndHeightMessage,
      isViewOnly: this.isViewOnly,
      maxAttachmentSize: this.maxAttachmentSize,
      maxHeightSizeOfAttachment: this.maxHeightSizeOfAttachment,
      maxNumberOfAttachments: this.maxNumberOfAttachments,
      maxWidthSizeOfAttachment: this.maxWidthSizeOfAttachment,
      moduleType: this.moduleType,
      requirePagesForPdfFiles: this.requirePagesForPdfFiles,
      reuseAttachGrp: this.reuseAttachGrp,
      useDmTemplate: this.useDmTemplate,
      validateAttachmentDimension: this.validateAttachmentDimension,
      viewingDoc: this.viewingDoc,
    };
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (this.shouldLoadSettings(changes)) {
      this.lastLoadingRequestId++;
      this.getFile(this.lastLoadingRequestId);
    }

    // this should be the last one
    if (this.shouldChangeSettings(changes)) {
      this.changeSettings();
    }
  }

  shouldChangeSettings(changes: SimpleChanges) {
    return Boolean(Object.keys(this.settings).find(field => Boolean(changes[field])))
  }

  shouldLoadSettings(changes: SimpleChanges): boolean {
    const fieldsToCheck: (keyof TipAttachmentSettings)[] = ["attachmentGrp", "attachmentGrpList", "businessUnit", "moduleType"];
    return (changes["refreshCount"] || Boolean(fieldsToCheck.find(field => Boolean(changes[field]))))
      && (this.moduleType != this.loadedAttachmentCoreSettings.moduleType
        || this.businessUnit != this.loadedAttachmentCoreSettings.moduleType
        || this.attachmentGrpList != this.loadedAttachmentCoreSettings.attachmentGrpList
        || this.attachmentGrp != this.loadedAttachmentCoreSettings.attachmentGrp);
  }

  hideMaintenance() {
    this.maintenanceComponent.closeMaintenanceMenu();
  }

  async loadAttachmentsAfterDelay(requestId: number) {
    setTimeout(() => {
      if (requestId === this.lastLoadingRequestId) {
        this.getFile(requestId);
      }
    }, ATTACHMENT_LOAD_DELAY_IN_MS)
  }

  async getFile(requestId: number) {
    let attachments: ExtendedTipAttachment[] = [];
    if (this.moduleType
      && this.businessUnit
      && (this.attachmentGrp
        || this.attachmentGrpList)) {
      let request: AttachmentRequestDTO = {};

      request.moduleType = this.moduleType;
      request.businessUnit = this.businessUnit;
      request.attachmentGrp = this.attachmentGrp;
      request.rStatus = "A";
      request.atSn = 0;
      request.atRev = 0;
      //rjs: attachmentGrpList for concatenated views is view only
      if (this.attachmentGrpList) {
        request.attachmentGrpList = this.attachmentGrpList;
      }
      try {
        const response = await this.tipAttachmentBarService.getAttachmentList(request).toPromise();
        if (requestId !== this.lastLoadingRequestId) {
          return attachments;
        }
        const promises: Promise<ExtendedTipAttachment[]>[] = [];
        for (let attachment of response.body) {
          if (attachment.dmsn && attachment.dmsnBusinessUnit) {
            promises.push(this.tipAttachmentBarService.loadDmAttachment(attachment, Boolean(this.userData)))
          } else {
            const extendedAttachment: ExtendedTipAttachment = {
              filenameShort: "",
              ...attachment
            }
            extendedAttachment.filenameShort = this.tipAttachmentBarService.generateFileNameShortForNonDm(extendedAttachment);
            promises.push(Promise.resolve([extendedAttachment]));
          }
        }
        if (requestId !== this.lastLoadingRequestId) {
          return attachments;
        }
        this.setLoadedAttachmentCoreSettings(request);
        const resultantAttachments = await Promise.all(promises)
        attachments = attachments.concat(...resultantAttachments)
      } catch (ex) {
        console.log(ex);
      }
    }
    this.attachments = attachments;
    return attachments;
  }

  setLoadedAttachmentCoreSettings(request: AttachmentRequestDTO) {
    this.loadedAttachmentCoreSettings.attachmentGrp = request.attachmentGrp;
    this.loadedAttachmentCoreSettings.moduleType = request.moduleType;
    this.loadedAttachmentCoreSettings.attachmentGrpList = request.attachmentGrpList;
    this.loadedAttachmentCoreSettings.businessUnit = request.businessUnit;
  }

  saveAttachment(attachment: ExtendedTipAttachment) {
    const attachments = this.attachments.filter(r => r.filename != attachment.filename);

    attachments.push(attachment);
    attachments.forEach(r => r.attachmentGrp = attachment.attachmentGrp);
    this.attachments = attachments;
    this.settings.attachmentGrp = attachment.attachmentGrp;
    this.loadedAttachmentCoreSettings.attachmentGrp = attachment.attachmentGrp;
    this.saveAttachmentGrp.emit(attachment.attachmentGrp);
  }

  deleteAttachment(attachment: ExtendedTipAttachment) {
    const attachments = this.attachments.filter(r => r.filename != attachment.filename);
    const attachmentGrp = attachments.length > 0 ? attachment.attachmentGrp: 0;
    attachments.forEach((element) => {
        element.attachmentGrp = attachmentGrp;
    });
    this.attachments = attachments;
    this.settings.attachmentGrp = attachmentGrp;
    this.loadedAttachmentCoreSettings.attachmentGrp = attachmentGrp;
    this.saveAttachmentGrp.emit(attachmentGrp);
  }

}
