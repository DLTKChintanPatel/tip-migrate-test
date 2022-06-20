import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, ViewChild } from '@angular/core';
import { TipAttachmentBarCoreComponent } from './tip-attachment-bar-core.component';

export type TipAttachmentModuleType = "RI" | "G";

export interface TipAttachmentCoreSetting {
  attachmentGrp?: number,
  businessUnit: string,
  moduleType: TipAttachmentModuleType,
  attachmentGrpList?: number[],
}

export interface TipAttachmentSettings extends TipAttachmentCoreSetting {
  allowedFileTypes?: string[],
  allowProprietary?: boolean,
  canShowProprietary?: boolean,
  canInsertAttachment?: boolean,
  insertFileOnly?: boolean,
  invalidFileMessage?: string,
  invalidWidthAndHeightMessage?: string,
  isViewOnly?: boolean,
  maxAttachmentSize?: number,
  maxHeightSizeOfAttachment?: number,
  maxNumberOfAttachments?: number,
  maxWidthSizeOfAttachment?: number,
  reuseAttachGrp?: boolean,
  useDmTemplate?: boolean,
  validateAttachmentDimension?: boolean,
  viewingDoc?: boolean,
  requirePagesForPdfFiles?: boolean,
  excludeDocRev?: boolean
}

// This component is a wrapper to support changes in the reference of attachment settings
@Component({
  selector: 'tip-attachment-bar',
  templateUrl: './tip-attachment-bar.component.html'
})
export class TipAttachmentBarComponent implements OnChanges {
    @Input() settings: TipAttachmentSettings;
    @Input() vari: any

    @Output() saveAttachmentGrp = new EventEmitter<number>()

    @ViewChild(TipAttachmentBarCoreComponent) coreComponent: TipAttachmentBarComponent;

    refreshCount = 0;

    ngOnChanges(changes: SimpleChanges): void {
        if (changes["settings"] && !changes["settings"].isFirstChange()) {
          this.refreshCount++;
        }
    }

    triggerSaveAttachmentGrp($event) {
      this.saveAttachmentGrp.emit($event);
    }

    static saveAttachmentBars(attachmentBars: TipAttachmentBarComponent[]) {
      return Promise.resolve();
    }
  
    static cancelAttachmentBars(attachmentBars: TipAttachmentBarComponent[]) {
      return Promise.resolve();
    }
}