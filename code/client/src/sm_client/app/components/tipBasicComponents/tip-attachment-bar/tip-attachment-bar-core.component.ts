import * as lodash from 'lodash';
import { Component, input, output, viewChild, effect, signal, computed, ChangeDetectionStrategy, untracked } from '@angular/core';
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
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    TipAttachmentBarMaintenanceComponent,
    TipAttachmentBarCameraComponent,
    TipAttachmentBarListComponent,
    TipAttachmentBarContentComponent,
    TipDownloadFileComponent,
  ]
})
export class TipAttachmentBarCoreComponent {
  static numberOfAttachmentBar = 1;

  // ✨ Signal inputs (backward compatible)
  allowedFileTypes = input<TipAttachmentSettings["allowedFileTypes"]>();
  allowProprietary = input<TipAttachmentSettings["allowProprietary"]>();
  attachmentGrp = input<TipAttachmentSettings["attachmentGrp"]>();
  attachmentGrpList = input<TipAttachmentSettings["attachmentGrpList"]>();
  businessUnit = input<TipAttachmentSettings["businessUnit"]>();
  canInsertAttachment = input<TipAttachmentSettings["canInsertAttachment"]>();
  canShowProprietary = input<TipAttachmentSettings["canShowProprietary"]>();
  excludeDocRev = input<TipAttachmentSettings["excludeDocRev"]>();
  insertFileOnly = input<TipAttachmentSettings["insertFileOnly"]>();
  invalidFileMessage = input<TipAttachmentSettings["invalidFileMessage"]>();
  invalidWidthAndHeightMessage = input<TipAttachmentSettings["invalidWidthAndHeightMessage"]>();
  isViewOnly = input<TipAttachmentSettings["isViewOnly"]>();
  moduleType = input<TipAttachmentSettings["moduleType"]>();
  maxAttachmentSize = input<TipAttachmentSettings["maxAttachmentSize"]>();
  maxHeightSizeOfAttachment = input<TipAttachmentSettings["maxHeightSizeOfAttachment"]>();
  maxNumberOfAttachments = input<TipAttachmentSettings["maxNumberOfAttachments"]>();
  maxWidthSizeOfAttachment = input<TipAttachmentSettings["maxWidthSizeOfAttachment"]>();
  refreshCount = input<number>();
  requirePagesForPdfFiles = input<TipAttachmentSettings["requirePagesForPdfFiles"]>();
  reuseAttachGrp = input<TipAttachmentSettings["reuseAttachGrp"]>();
  useDmTemplate = input<TipAttachmentSettings["useDmTemplate"]>();
  lang = input<any>();
  validateAttachmentDimension = input<TipAttachmentSettings["validateAttachmentDimension"]>();
  viewingDoc = input<TipAttachmentSettings["viewingDoc"]>();
  fileOpenOverrideExtensions = input<TipAttachmentSettings["fileOpenOverrideExtensions"]>();

  // ✨ Signal outputs (backward compatible)
  saveAttachmentGrp = output<number>();
  updateViewingDoc = output<boolean>();
  attachmentsChanged = output<ExtendedTipAttachment[]>();
  fileOpenRequested = output<ExtendedTipAttachment>();

  // ✨ Signal ViewChildren
  maintenanceComponent = viewChild<TipAttachmentBarMaintenanceComponent>(TipAttachmentBarMaintenanceComponent);
  downloadFileComponent = viewChild<TipDownloadFileComponent>(TipDownloadFileComponent);

  // ✨ Internal state as signals
  maintenanceVisible = signal(false);
  attachments = signal<ExtendedTipAttachment[]>([]);
  settings = signal<TipAttachmentSettings>({} as TipAttachmentSettings);

  userData: any;
  private lastLoadingRequestId = signal(0);
  private loadedAttachmentCoreSettings = signal<TipAttachmentCoreSetting>({
    businessUnit: "",
    attachmentGrp: 0,
    moduleType: "G"
  });
  uniqueId: string;

  constructor(private tipAttachmentBarService: TipAttachmentBarService, private angularDataService: AngularDataService) {
    this.uniqueId = "tip-attachment-bar-unique-" + TipAttachmentBarCoreComponent.numberOfAttachmentBar++;
    if (angularDataService.getUser()) {
      this.userData = angularDataService.getUser().getUserData();
    }
    this.changeSettings();

    // ✨ Effect 1: Track core fields for loading attachments from server
    effect(() => {
      // Track only the fields that trigger attachment reload
      this.refreshCount();
      this.attachmentGrp();
      this.attachmentGrpList();
      this.businessUnit();
      this.moduleType();

      // Check if we should load attachments (use untracked to prevent circular dependencies)
      untracked(() => {
        if (this.shouldLoadSettingsFromSignals()) {
          this.lastLoadingRequestId.update(id => id + 1);
          this.getFile(this.lastLoadingRequestId());
        }
      });
    });

    // ✨ Effect 2: Track ALL inputs to update local settings object
    effect(() => {
      // Track ALL input signals - when any changes, update settings
      this.allowedFileTypes();
      this.allowProprietary();
      this.attachmentGrp();
      this.attachmentGrpList();
      this.businessUnit();
      this.canInsertAttachment();
      this.canShowProprietary();
      this.excludeDocRev();
      this.insertFileOnly();
      this.invalidFileMessage();
      this.invalidWidthAndHeightMessage();
      this.isViewOnly();
      this.maxAttachmentSize();
      this.maxHeightSizeOfAttachment();
      this.maxNumberOfAttachments();
      this.maxWidthSizeOfAttachment();
      this.moduleType();
      this.refreshCount();
      this.requirePagesForPdfFiles();
      this.reuseAttachGrp();
      this.useDmTemplate();
      this.validateAttachmentDimension();
      this.viewingDoc();
      this.fileOpenOverrideExtensions();

      // Update local settings object (use untracked to prevent circular dependencies)
      untracked(() => {
        this.changeSettings();
      });
    });
  }

  changeSettings() {
    this.settings.set({
      allowedFileTypes: this.allowedFileTypes(),
      allowProprietary: this.allowProprietary(),
      attachmentGrp: this.attachmentGrp(),
      attachmentGrpList: this.attachmentGrpList(),
      businessUnit: this.businessUnit(),
      canInsertAttachment: this.canInsertAttachment(),
      canShowProprietary: this.canShowProprietary(),
      excludeDocRev: this.excludeDocRev(),
      insertFileOnly: this.insertFileOnly(),
      invalidFileMessage: this.invalidFileMessage(),
      invalidWidthAndHeightMessage: this.invalidWidthAndHeightMessage(),
      isViewOnly: this.isViewOnly(),
      maxAttachmentSize: this.maxAttachmentSize(),
      maxHeightSizeOfAttachment: this.maxHeightSizeOfAttachment(),
      maxNumberOfAttachments: this.maxNumberOfAttachments(),
      maxWidthSizeOfAttachment: this.maxWidthSizeOfAttachment(),
      moduleType: this.moduleType(),
      requirePagesForPdfFiles: this.requirePagesForPdfFiles(),
      reuseAttachGrp: this.reuseAttachGrp(),
      useDmTemplate: this.useDmTemplate(),
      validateAttachmentDimension: this.validateAttachmentDimension(),
      viewingDoc: this.viewingDoc(),
      fileOpenOverrideExtensions: this.fileOpenOverrideExtensions(),
    });
  }

  shouldLoadSettingsFromSignals(): boolean {
    const loaded = this.loadedAttachmentCoreSettings();
    return (this.moduleType() != loaded.moduleType
      || this.businessUnit() != loaded.businessUnit
      || this.attachmentGrpList() != loaded.attachmentGrpList
      || this.attachmentGrp() != loaded.attachmentGrp);
  }

  hideMaintenance() {
    const maintenance = this.maintenanceComponent();
    maintenance?.closeMaintenanceMenu();
  }

  async loadAttachmentsAfterDelay(requestId: number) {
    setTimeout(() => {
      if (requestId === this.lastLoadingRequestId()) {
        this.getFile(requestId);
      }
    }, ATTACHMENT_LOAD_DELAY_IN_MS)
  }

  async getFile(requestId: number) {
    let attachments: ExtendedTipAttachment[] = [];
    const currentModuleType = this.moduleType();
    const currentBusinessUnit = this.businessUnit();
    const currentAttachmentGrp = this.attachmentGrp();
    const currentAttachmentGrpList = this.attachmentGrpList();
    const currentSettings = this.settings();

    if (currentModuleType
      && currentBusinessUnit
      && (currentAttachmentGrp
        || currentAttachmentGrpList)) {
      let request: AttachmentRequestDTO = {};

      request.moduleType = (currentModuleType == "CA_SUPREC") ? "CA" : currentModuleType;
      request.businessUnit = currentBusinessUnit;
      request.attachmentGrp = currentAttachmentGrp;
      request.rStatus = "A";
      request.atSn = 0;
      request.atRev = 0;
      //rjs: attachmentGrpList for concatenated views is view only
      if (currentAttachmentGrpList) {
        request.attachmentGrpList = currentAttachmentGrpList;
      }
      try {
        const response = await this.tipAttachmentBarService.getAttachmentList(request).toPromise();
        if (requestId !== this.lastLoadingRequestId()) {
          return attachments;
        }
        const promises: Promise<ExtendedTipAttachment[]>[] = [];
        for (let attachment of response.body) {
          if (attachment.dmsn && attachment.dmsnBusinessUnit) {
            promises.push(this.tipAttachmentBarService.loadDmAttachment(attachment, Boolean(this.userData), currentSettings.useDmTemplate))
          } else {
            const extendedAttachment: ExtendedTipAttachment = {
              filenameShort: "",
              ...attachment
            }
            extendedAttachment.filenameShort = this.tipAttachmentBarService.generateFileNameShortForNonDm(extendedAttachment);
            promises.push(Promise.resolve([extendedAttachment]));
          }
        }
        if (requestId !== this.lastLoadingRequestId()) {
          return attachments;
        }
        this.setLoadedAttachmentCoreSettings(request);
        const resultantAttachments = await Promise.all(promises)
        attachments = attachments.concat(...resultantAttachments)
      } catch (ex) {
        console.log(ex);
      }
    } else if(currentAttachmentGrp == 0) {
      this.loadedAttachmentCoreSettings.update(settings => ({
        ...settings,
        attachmentGrp: 0
      }));
    }
    this.attachments.set(attachments);
      this.attachmentsChanged.emit(attachments);
      return attachments;
  }

  setLoadedAttachmentCoreSettings(request: AttachmentRequestDTO) {
    this.loadedAttachmentCoreSettings.set({
      attachmentGrp: request.attachmentGrp,
      moduleType: request.moduleType,
      attachmentGrpList: request.attachmentGrpList,
      businessUnit: request.businessUnit
    });
  }

  saveAttachment(attachment: ExtendedTipAttachment) {
    const currentAttachments = this.attachments();
    const attachments = currentAttachments.filter(r => r.filename != attachment.filename);

    attachments.push(attachment);
    attachments.forEach(r => r.attachmentGrp = attachment.attachmentGrp);
    this.attachments.set(attachments);
    this.emitAttachmentGrp(attachment.attachmentGrp)
    // ✨ Emit event to notify parent that attachments have changed (save)
    this.attachmentsChanged.emit(this.attachments());
  }

  emitAttachmentGrp(grp: number) {
    this.settings.update(s => ({ ...s, attachmentGrp: grp }));
    this.loadedAttachmentCoreSettings.update(s => ({ ...s, attachmentGrp: grp }));
    this.saveAttachmentGrp.emit(grp);
  }

  deleteAttachment(attachment: ExtendedTipAttachment) {
    const currentAttachments = this.attachments();
    const attachments = currentAttachments.filter(r => r.filename != attachment.filename);
    const attachmentGrp = attachments.length > 0 ? attachment.attachmentGrp : 0;
    attachments.forEach((element) => {
      element.attachmentGrp = attachmentGrp;
    });
    this.attachments.set(attachments);
    this.settings.update(s => ({ ...s, attachmentGrp }));
    this.loadedAttachmentCoreSettings.update(s => ({ ...s, attachmentGrp }));
    this.saveAttachmentGrp.emit(attachmentGrp);
    // ✨ Emit event to notify parent that attachments have changed (delete)
    this.attachmentsChanged.emit(this.attachments());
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
    const overrideExts = this.fileOpenOverrideExtensions();
    if (overrideExts?.length) {
      const ext = attachment.filename?.split('.').pop()?.toLowerCase() ?? '';
      if (overrideExts.map(e => e.toLowerCase()).includes(ext)) {
        this.fileOpenRequested.emit(attachment);
        return;
      }
    }

    let att = lodash.cloneDeep(attachment);
    const maintenance = this.maintenanceComponent();
    maintenance?.closeMaintenanceMenu();
    const currentSettings = this.settings();
    const currentLang = this.lang();

    if (attachment.storeDoc != 'T' && attachment.storeFile != 'T' && !attachment.dmsn) {
      this.tipAttachmentBarService.redirectToUrl(attachment, currentLang)
    } else if (await this.tipAttachmentBarService.checkDmRecordBeforeDownload(attachment, currentLang)) {
      if (attachment.storeDoc == 'T' && attachment.storeFile == 'T') {
        att.dmsn = 0; // setting dmsn to 0 so that attachment is downloaded from the CRIT_ATTACH table instead of the DM_REPOSITORY
        if (!currentSettings.isViewOnly) {
          await this.tipAttachmentBarService.warmDmTemplate(currentLang);
        }
      }
      if (attachment.page || this.moduleTypeUsesLegacy() || !this.doesApplicationSupportSecureFileSystem()) {
        this.triggerUpdateViewingDoc(true);
        this.tipAttachmentBarService.downloadFileAsLegacy(att, currentSettings);
      } else {
        this.downloadFileUsingComponent(attachment);
      }
    }
  }

  downloadFileUsingComponent(attachment: ExtendedTipAttachment) {
    const currentSettings = this.settings();
    const fields = {
      moduleType: currentSettings.moduleType,
      atSn: attachment.atSn,
      atRev: attachment.atRev,
      businessUnit: attachment.businessUnit,
      dmsn: attachment.dmsn,
      docRev: attachment.docRev,
      dmsnBusinessUnit: attachment.dmsnBusinessUnit
    };
    const downloadComponent = this.downloadFileComponent();
    downloadComponent
      ?.downloadFileFromServer(
        { method: "POST", name: "downloadAttachment", fields },
        attachment.filename,
        false,
        !currentSettings.isViewOnly,
        attachment,
        (forEdit) => {
          this.triggerUpdateViewingDoc(true);
          if (forEdit) {
            this.emitAttachmentGrp(currentSettings.attachmentGrp);
          }
        }
      );
  }

  async saveFilesInSecuredFileSystem() {
    const attachmentGrps = [];
    const currentAttachments = this.attachments();
    const currentSettings = this.settings();
    const downloadComponent = this.downloadFileComponent();

    const promises = downloadComponent
      ?.getEditedFiles()
      .map(file => this.tipAttachmentBarService.uploadSecuredFileSystemFile(file, currentAttachments, currentSettings, (grp) => attachmentGrps.push(grp))) || [];
    const updated = await Promise.all(promises);
    if (updated.find(r => r)) {
      const maxAttachmentGrp = attachmentGrps.reduce((a, b) => Math.max(a, b), 0);
      this.emitAttachmentGrp(maxAttachmentGrp);
    }
  }

  cancelAttachmentBar() {
    const downloadComponent = this.downloadFileComponent();
    downloadComponent?.clearLocalStore();
    // Also wipe the in-memory attachment list and the loaded-core marker so an
    // unsaved insert isn't left visible after the parent cancels. Previously
    // this method only cleared the download local store; the chip / Remove
    // popover are driven by the `attachments` signal, which is populated by
    // saveAttachment() the moment the user inserts a file. Resetting
    // loadedAttachmentCoreSettings forces the next settings-input change to
    // re-fetch via getFile(), so screens that had genuinely persisted
    // attachments before the cancelled edit will reload them from the server
    // through the normal effect chain.
    this.attachments.set([]);
    this.loadedAttachmentCoreSettings.set({
      businessUnit:  "",
      attachmentGrp: 0,
      moduleType:    "G"
    });
  }

}
