import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { PositionConfig } from 'devextreme/animation/position';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { TipAttachmentSettings } from '../tip-attachment-bar.component';
import { TipAttachmentBarLinkUrlComponent } from './tip-attachment-bar-link-url/tip-attachment-bar-link-url.component';

export type TipAttachmentMaintenanceType = "insert" | "remove" | "linkUrl" | "linkFile" | "linkDm" | "linkDmTemplate" | "";

@Component({
  selector: 'tip-attachment-bar-maintenance',
  templateUrl: './tip-attachment-bar-maintenance.component.html',
  styleUrls: ['./tip-attachment-bar-maintenance.component.scss']
})
export class TipAttachmentBarMaintenanceComponent implements OnInit {
  @Input() vari: any[];
  @Input() settings: TipAttachmentSettings;
  @Input() attachments: any[];
  @ViewChild(TipAttachmentBarLinkUrlComponent) urlModal: TipAttachmentBarLinkUrlComponent;
  maintenanceVisible: boolean = false;
  popOverPosition: PositionConfig;
  showDelete: boolean = false;
  maintenanceType: TipAttachmentMaintenanceType;
  userData: any;
  businessUnitObj: any;
  selectedAttachment: any;
  forFileUrl: boolean= false;
  @Input() uniqueId: string;
  @Output() saveAttachment = new EventEmitter<any>();

  constructor(dataService: DataService) {
    this.maintenanceType = "";
    this.popOverPosition = {
      my: 'left top',
      at: 'left bottom',
      collision: 'fit flip'
    }
    if (dataService.getUser()) {
      this.userData = dataService.getUser().getUserData();
      this.businessUnitObj = this.userData.businessUnitObj;
    }
  }

  ngOnInit(): void {
  }

  toggleMaintenance() {
    this.maintenanceVisible = !this.maintenanceVisible;
  }

  hideMaintenance() {
    this.maintenanceVisible = false;
  }

  okMaintenanceMenu() {
    console.log("open");
    console.log(this.maintenanceType);
    if (this.maintenanceType == "remove") {
      this.showDelete = true;
    } else if (this.maintenanceType == "insert") {
      // doInsert();
    } else if (this.maintenanceType == "linkUrl") {
      this.doLinkUrl(false);
    } else if (this.maintenanceType == "linkFile") {
      this.doLinkUrl(true);
    } else if (this.maintenanceType == "linkDm") {
      // doLinkDm();
    } else if (this.maintenanceType == "linkDmTemplate") {
      // doLinkDmTemplate();
    }
  }
  
  closeMaintenanceMenu() {
    console.log("closed")
    this.maintenanceVisible = false;
  }
  
  selectFile(attachment) {
    this.selectedAttachment = attachment;
  }
  
  deleteFile() {
    console.log("delete", this.selectedAttachment)
  }
  
  doLinkUrl(forFileUrl) {
    this.maintenanceVisible = false;
    this.forFileUrl = forFileUrl;
    this.urlModal.showModal();
  }

  saveAttachmentTrigger($event) {
    this.saveAttachment.emit($event)
  }

}
