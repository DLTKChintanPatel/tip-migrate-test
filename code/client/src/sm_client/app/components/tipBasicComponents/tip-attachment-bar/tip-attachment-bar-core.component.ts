import * as lodash from 'lodash';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, ViewChild , input} from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AttachmentRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentRequestDTO.model';
import { AttachmentResponseDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentResponseDTO.model';
import { TipDownloadFileComponent } from '../tip-download-file/tip-download-file.component';
import { TipAttachmentBarMaintenanceComponent } from './tip-attachment-bar-maintenance/tip-attachment-bar-maintenance.component';
import { TipAttachmentCoreSetting, TipAttachmentModuleType, TipAttachmentSettings } from './tip-attachment-bar.component';
import { TipAttachmentBarService } from './tip-attachment-bar.service';
import { TipAttachmentBarCameraComponent } from './tip-attachment-bar-camera/tip-attachment-bar-camera.component';
import { TipAttachmentBarListComponent } from './tip-attachment-bar-list/tip-attachment-bar-list.component';
import { TipAttachmentBarContentComponent } from './tip-attachment-bar-content/tip-attachment-bar-content.component';

const ATTACHMENT_LOAD_DELAY_IN_MS = 100;

export interface ExtendedTipAttachment extends AttachmentResponseDTO {
  filenameShort: string
  dmStatus?: string;
  docSuperseded?: string;
  latestDmStatus?: string;
  isDmTemplate?: boolean;
  docTitle?: string;
  documentRevision?: string;
  documentIdentifier?: string;
  moduleType?: TipAttachmentModuleType;
  // Additional properties from AttachmentResponseDTO that may not be properly inherited
  attachmentGrp?: number;
  filename?: string;
  storeFile?: string;
  storeDoc?: string;
  dmsn?: number;
  page?: number;
  atSn?: number;
  atRev?: number;
  businessUnit?: string;
  docRev?: string;
  docViewed?: string;
}

@Component({
  selector: 'tip-attachment-bar-core',
  templateUrl: './tip-attachment-bar-core.component.html',
  styleUrls: ['./tip-attachment-bar-core.component.scss'],
  standalone: true,
  imports: [
    TipAttachmentBarMaintenanceComponent,
    TipAttachmentBarCameraComponent,
    TipAttachmentBarListComponent,
    TipAttachmentBarContentComponent,
    TipDownloadFileComponent,
  ]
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
  lang = input<any>();
  @Input() validateAttachmentDimension?: TipAttachmentSettings["validateAttachmentDimension"];
  @Input() viewingDoc?: TipAttachmentSettings["viewingDoc"];

  @Output() saveAttachmentGrp = new EventEmitter<number>()
  @Output() updateViewingDoc = new EventEmitter<boolean>();
  // ✨ Emit when attachments are loaded/changed (for parent to react)
  @Output() attachmentsChanged = new EventEmitter<ExtendedTipAttachment[]>();

  @ViewChild(TipAttachmentBarMaintenanceComponent) maintenanceComponent: TipAttachmentBarMaintenanceComponent;
  @ViewChild(TipDownloadFileComponent) downloadFileComponent: TipDownloadFileComponent;

  maintenanceVisible: boolean = false;
  attachments: ExtendedTipAttachment[] = [];
  userData: any;
  settings: TipAttachmentSettings;
  private lastLoadingRequestId: number = 0;
  private loadedAttachmentCoreSettings: TipAttachmentCoreSetting;
  uniqueId: string;
  constructor(private tipAttachmentBarService: TipAttachmentBarService, private angularDataService: AngularDataService) {
    this.uniqueId = "tip-attachment-bar-unique-" + TipAttachmentBarCoreComponent.numberOfAttachmentBar++;
    if (angularDataService.getUser()) {
      this.userData = angularDataService.getUser().getUserData();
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
    return changes["refreshCount"] || Boolean(Object.keys(this.settings).find(field => Boolean(changes[field])))
  }

  shouldLoadSettings(changes: SimpleChanges): boolean {
    const fieldsToCheck: (keyof TipAttachmentSettings)[] = ["attachmentGrp", "attachmentGrpList", "businessUnit", "moduleType"];
    return (changes["refreshCount"] || Boolean(fieldsToCheck.find(field => Boolean(changes[field]))))
      && (this.moduleType != this.loadedAttachmentCoreSettings.moduleType
        || this.businessUnit != this.loadedAttachmentCoreSettings.businessUnit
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

      request.moduleType = (this.moduleType == "CA_SUPREC") ? "CA" : this.moduleType;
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
            promises.push(this.tipAttachmentBarService.loadDmAttachment(attachment, Boolean(this.userData), this.settings.useDmTemplate))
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
    } else if(this.attachmentGrp == 0) {
      this.loadedAttachmentCoreSettings.attachmentGrp = 0;
    }
    this.attachments = attachments;
    // ✨ Emit event to notify parent that attachments have been loaded
    this.attachmentsChanged.emit(attachments);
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
    this.emitAttachmentGrp(attachment.attachmentGrp)
    // ✨ Emit event to notify parent that attachments have changed (save)
    this.attachmentsChanged.emit(this.attachments);
  }

  emitAttachmentGrp(grp) {
    this.settings.attachmentGrp = grp;
    this.loadedAttachmentCoreSettings.attachmentGrp = grp;
    this.saveAttachmentGrp.emit(grp);
  }

  deleteAttachment(attachment: ExtendedTipAttachment) {
    const attachments = this.attachments.filter(r => r.filename != attachment.filename);
    const attachmentGrp = attachments.length > 0 ? attachment.attachmentGrp : 0;
    attachments.forEach((element) => {
      element.attachmentGrp = attachmentGrp;
    });
    this.attachments = attachments;
    this.settings.attachmentGrp = attachmentGrp;
    this.loadedAttachmentCoreSettings.attachmentGrp = attachmentGrp;
    this.saveAttachmentGrp.emit(attachmentGrp);
    // ✨ Emit event to notify parent that attachments have changed (delete)
    this.attachmentsChanged.emit(this.attachments);
  }

  triggerUpdateViewingDoc(viewingDoc: boolean) {
    this.updateViewingDoc.emit(viewingDoc);
  }

  moduleTypeUsesLegacy() {
    return false;
  }

  doesApplicationSupportSecureFileSystem() {
    return (window as any).showDirectoryPicker
      && (this.lang()?.ACTIVATE_SECURED_FILE_SYSTEM_ACCESS == 'TRUE');
  }

  async downloadAttachment(attachment: ExtendedTipAttachment) {
    let att = lodash.cloneDeep(attachment);
    this.maintenanceComponent.closeMaintenanceMenu();
    if (attachment.storeDoc != 'T' && attachment.storeFile != 'T' && !attachment.dmsn) {
      this.tipAttachmentBarService.redirectToUrl(attachment, this.lang())
    } else if (await this.tipAttachmentBarService.checkDmRecordBeforeDownload(attachment, this.lang())) {
      if (attachment.storeDoc == 'T' && attachment.storeFile == 'T') {
        att.dmsn = 0; // setting dmsn to 0 so that attachment is downloaded from the CRIT_ATTACH table instead of the DM_REPOSITORY
        if (!this.settings.isViewOnly) {
          await this.tipAttachmentBarService.warmDmTemplate(this.lang());
        }
      }
      if (attachment.page || this.moduleTypeUsesLegacy() || !this.doesApplicationSupportSecureFileSystem()) {
        this.triggerUpdateViewingDoc(true);
        this.tipAttachmentBarService.downloadFileAsLegacy(att, this.settings);
      } else {
        this.downloadFileUsingComponent(attachment);
      }
    }
  }

  downloadFileUsingComponent(attachment: ExtendedTipAttachment) {
    const fields = {
      moduleType: this.settings.moduleType,
      atSn: attachment.atSn,
      atRev: attachment.atRev,
      businessUnit: attachment.businessUnit,
      dmsn: attachment.dmsn,
      docRev: attachment.docRev,
      dmsnBusinessUnit: attachment.dmsnBusinessUnit
    };
    this.downloadFileComponent
      .downloadFileFromServer(
        { method: "POST", name: "downloadAttachment", fields },
        attachment.filename,
        false,
        !this.settings.isViewOnly,
        attachment,
        (forEdit) => {
          this.triggerUpdateViewingDoc(true);
          if (forEdit) {
            this.emitAttachmentGrp(this.settings.attachmentGrp);
          }
        }
      );
  }

  async saveFilesInSecuredFileSystem() {
    const attachmentGrps = [];
    const promises = this.downloadFileComponent
      .getEditedFiles()
      .map(file => this.tipAttachmentBarService.uploadSecuredFileSystemFile(file, this.attachments, this.settings, (grp) => attachmentGrps.push(grp)));
    const updated = await Promise.all(promises);
    if (updated.find(r => r)) {
      const maxAttachmentGrp = attachmentGrps.reduce((a, b) => Math.max(a, b), 0);
      this.emitAttachmentGrp(maxAttachmentGrp);
    }
  }

  cancelAttachmentBar() {
    this.downloadFileComponent.clearLocalStore();
  }

}
