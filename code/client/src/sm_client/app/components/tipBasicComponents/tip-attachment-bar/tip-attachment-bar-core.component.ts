import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { TipAttachmentBarMaintenanceComponent } from './tip-attachment-bar-maintenance/tip-attachment-bar-maintenance.component';
import { TipAttachmentCoreSetting, TipAttachmentSettings } from './tip-attachment-bar.component';
import { TipAttachmentBarService } from './tip-attachment-bar.service';

const ATTACHMENT_LOAD_DELAY_IN_MS = 300;

@Component({
  selector: 'tip-attachment-bar-core',
  templateUrl: './tip-attachment-bar-core.component.html',
  styleUrls: ['./tip-attachment-bar-core.component.scss']
})
export class TipAttachmentBarCoreComponent implements OnChanges {
  static numberOfAttachmentBar = 1;

  @Input() allowProprietary?: TipAttachmentSettings["allowProprietary"];
  @Input() attachmentGrp?: TipAttachmentSettings["attachmentGrp"];
  @Input() attachmentGrpList?: TipAttachmentSettings["attachmentGrpList"];
  @Input() businessUnit?: TipAttachmentSettings["businessUnit"];
  @Input() canInsertAttachment?: TipAttachmentSettings["canInsertAttachment"];
  @Input() canShowProprietary?: TipAttachmentSettings["canShowProprietary"];
  @Input() insertFileOnly?: TipAttachmentSettings["insertFileOnly"];
  @Input() isViewOnly?: TipAttachmentSettings["isViewOnly"];
  @Input() moduleType?: TipAttachmentSettings["moduleType"];
  @Input() maxAttachmentSize?: TipAttachmentSettings["maxAttachmentSize"];
  @Input() refreshCount?: number;
  @Input() reuseAttachGrp?: TipAttachmentSettings["reuseAttachGrp"];
  @Input() useDmTemplate?: TipAttachmentSettings["useDmTemplate"];
  @Input() vari: any
  @Input() viewingDoc?: TipAttachmentSettings["viewingDoc"];

  @Output() saveAttachmentGrp = new EventEmitter<number>()

  @ViewChild(TipAttachmentBarMaintenanceComponent) maintenanceComponent: TipAttachmentBarMaintenanceComponent;

  maintenanceVisible: boolean = false;
  attachments: any[]= [];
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
      allowProprietary: this.allowProprietary,
      attachmentGrp: this.attachmentGrp,
      attachmentGrpList: this.attachmentGrpList,
      businessUnit: this.businessUnit,
      canInsertAttachment: this.canInsertAttachment,
      canShowProprietary: this.canShowProprietary,
      insertFileOnly: this.insertFileOnly,
      isViewOnly: this.isViewOnly,
      maxAttachmentSize: this.maxAttachmentSize,
      moduleType: this.moduleType,
      reuseAttachGrp: this.reuseAttachGrp,
      useDmTemplate: this.useDmTemplate,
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
    this.maintenanceComponent.hideMaintenance();
  }

  isAttachmentLink(attachment) {
    return attachment.filename.startsWith('http://')
      || attachment.filename.startsWith('https://')
      || attachment.filename.indexOf('ftp://')
      || attachment.filename.indexOf('file:///');
  }

  async loadAttachmentsAfterDelay(requestId: number) {
    setTimeout(() => {
      if (requestId === this.lastLoadingRequestId) {
        this.getFile(requestId);
      }
    }, ATTACHMENT_LOAD_DELAY_IN_MS)
  }

  async getFile(requestId: number) {
    let attachments = [];
    if (this.moduleType
      && this.businessUnit
      && (this.attachmentGrp
        || this.attachmentGrpList)) {
      let request: any = {};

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
        const promises = [];
        for (let attachment of response.body) {
          if (attachment.dmsn && attachment.dmsnBusinessUnit) {
            promises.push(this.tipAttachmentBarService.loadDmAttachment(attachment, Boolean(this.userData)))
          } else {
            if (this.isAttachmentLink(attachment)) {
              let parts = attachment.filename.split('/');
              attachment.filenameShort = parts[parts.length - 1];
            } else {
              attachment.filenameShort = attachment.filename;
            }
            promises.push(Promise.resolve([attachment]));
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

  setLoadedAttachmentCoreSettings(request) {
    this.loadedAttachmentCoreSettings.attachmentGrp = request.attachmentGrp;
    this.loadedAttachmentCoreSettings.moduleType = request.moduleType;
    this.loadedAttachmentCoreSettings.attachmentGrpList = request.attachmentGrpList;
    this.loadedAttachmentCoreSettings.businessUnit = request.businessUnit;
  }

  saveAttachment(attachment) {
    const attachments = this.attachments.filter(r => r.filename != attachment.filename);

    attachments.push(attachment);
    attachments.forEach(r => r.attachmentGrp = attachment.attachmentGrp);
    this.attachments = attachments;
    this.settings.attachmentGrp = attachment.attachmentGrp;
    this.loadedAttachmentCoreSettings.attachmentGrp = attachment.attachmentGrp;
    this.saveAttachmentGrp.emit(attachment.attachmentGrp);
  }

}
