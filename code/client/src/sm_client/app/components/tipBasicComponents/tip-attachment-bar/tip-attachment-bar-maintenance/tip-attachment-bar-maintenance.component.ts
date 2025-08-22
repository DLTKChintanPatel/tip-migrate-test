import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import * as lodash from 'lodash';
import { PositionConfig } from 'devextreme/animation/position';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipAttachmentSettings } from '../tip-attachment-bar.component';
import { TipAttachmentBarService } from '../tip-attachment-bar.service';
import { TipAttachmentBarFileInsertComponent } from './tip-attachment-bar-file-insert/tip-attachment-bar-file-insert.component';
import { TipAttachmentBarLinkUrlComponent } from './tip-attachment-bar-link-url/tip-attachment-bar-link-url.component';
import { TipAttachmentBarDmInsertComponent } from './tip-attachment-bar-dm-insert/tip-attachment-bar-dm-insert.component';
import { ExtendedTipAttachment } from '../tip-attachment-bar-core.component';
import { AttachmentUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentUpdateRequestDTO.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DxPopoverModule } from 'devextreme-angular';

export type TipAttachmentMaintenanceType = "insert" | "remove" | "linkUrl" | "linkFile" | "linkDm" | "linkDmTemplate" | "";

@Component({
  selector: 'tip-attachment-bar-maintenance',
  templateUrl: './tip-attachment-bar-maintenance.component.html',
  styleUrls: ['./tip-attachment-bar-maintenance.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    DxPopoverModule,
    TipAttachmentBarLinkUrlComponent,
    TipAttachmentBarFileInsertComponent,
    TipAttachmentBarDmInsertComponent,
    AttachmentBarLinkUrlComponent,
    AttachmentBarFileInsertComponent,
    AttachmentBarDmInsertComponent
  ]
})
export class TipAttachmentBarMaintenanceComponent implements OnInit {
  @Input() vari: any[];
  @Input() settings: TipAttachmentSettings;
  @Input() attachments: any[];
  @ViewChild(TipAttachmentBarFileInsertComponent) fileInsertComponent: TipAttachmentBarFileInsertComponent;
  @ViewChild(TipAttachmentBarLinkUrlComponent) urlModal: TipAttachmentBarLinkUrlComponent;
  @ViewChild(TipAttachmentBarDmInsertComponent) dmInsertComponent: TipAttachmentBarDmInsertComponent;
  maintenanceVisible: boolean = false;
  popOverPosition: PositionConfig;
  showDelete: boolean = false;
  maintenanceType: TipAttachmentMaintenanceType;
  userData: any;
  businessUnitObj: any;
  selectedAttachment?: ExtendedTipAttachment;
  forFileUrl: boolean= false;
  @Input() uniqueId: string;
  @Output() saveAttachment = new EventEmitter<ExtendedTipAttachment>();
  @Output() deleteAttachment = new EventEmitter<ExtendedTipAttachment>();

  constructor(angularDataService: AngularDataService, private attachmentService: TipAttachmentBarService) {
    this.maintenanceType = "";
    this.popOverPosition = {
      my: 'left top',
      at: 'left bottom',
      collision: 'fit flip'
    }
    if (angularDataService.getUser()) {
      this.userData = angularDataService.getUser().getUserData();
      this.businessUnitObj = this.userData.businessUnitObj;
    }
  }

  ngOnInit(): void {
  }

  setDefaults() {
    this.maintenanceType = "";
    this.showDelete = false;
  }

  toggleMaintenance() {
    this.setDefaults();
    this.maintenanceVisible = !this.maintenanceVisible;
  }

  okMaintenanceMenu() {
    console.log("open");
    console.log(this.maintenanceType);
    if (this.maintenanceType == "remove") {
      this.showDelete = true;
    } else if (this.maintenanceType == "insert") {
      this.doInsert();
    } else if (this.maintenanceType == "linkUrl") {
      this.doLinkUrl(false);
    } else if (this.maintenanceType == "linkFile") {
      this.doLinkUrl(true);
    } else if (this.maintenanceType == "linkDm") {
      this.doLinkDm();
    } else if (this.maintenanceType == "linkDmTemplate") {
      this.doLinkDmTemplate();
    }
  }
  
  closeMaintenanceMenu() {
    console.log("closed")
    this.maintenanceVisible = false
    this.setDefaults();
  }
  
  selectFile(attachment) {
    this.selectedAttachment = attachment;
  }
  
  deleteFile() {
    const params: AttachmentUpdateRequestDTO = {...lodash.cloneDeep(this.selectedAttachment)};
    params.updateKind = "Delete";
    params.moduleType = this.settings.moduleType;
    this.closeMaintenanceMenu();
    this.attachmentService.updateAttachment(params)
      .subscribe(response => {
        params.attachmentGrp = response.body.attachmentGrp;
        this.selectedAttachment = null;
        this.deleteAttachment.emit(this.attachmentService.convertUploadRequestToExtendedAttachment(params));
      });
  }

  doInsert() {
    this.maintenanceVisible = false;
    this.fileInsertComponent.openInput();
  }
  
  doLinkUrl(forFileUrl) {
    this.maintenanceVisible = false;
    this.forFileUrl = forFileUrl;
    this.urlModal.showModal();
  }

  doLinkDm() {
    this.closeMaintenanceMenu();
    this.dmInsertComponent.open(false);
  }

  doLinkDmTemplate() {
    this.closeMaintenanceMenu();
    this.dmInsertComponent.open(true);
  }

  saveAttachmentTrigger($event) {
    this.saveAttachment.emit($event)
  }

}
