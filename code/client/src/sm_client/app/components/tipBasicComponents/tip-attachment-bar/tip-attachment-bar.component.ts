import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipAttachmentBarCoreComponent } from './tip-attachment-bar-core.component';
import lodash from 'lodash';
import { DmWhereUsedDTO } from 'src/sm_client/app/common/dataservice/dto/dmWhereUsedDTO.model';
import { DmWhereUsedRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmWhereUsedRequestDTO.model';
import { TipAttachmentBarService } from './tip-attachment-bar.service';

export type TipAttachmentModuleType = "RI" | "G" | "AC" | "AM" | "CA" | "CH" | "DM" | "GT" | "IP" | "NC" | "SN" | "SPC" | "SR" | "TM" | "TCM" | "APQ" | "FME" | string;
export interface TipAttachmentCoreSetting {
  /**
   * The unique identifier for the attachment group, generally stored in table _GRP_TO_ATTACH
   */
  attachmentGrp?: number,
  /**
   * The business unit of the attachment group, same as the _GRP_TO_ATTACH, most of the times same as of the parent record
   */
  businessUnit: string,
  /**
   * The module type of the attachment, an eligible module type should have an associated <moduleType>_CRIT_ATTACH and <moduleType>_GRP_TO_ATTACH table.
   */
  moduleType: TipAttachmentModuleType,
  /**
   * To show multiple attachment grp in the same attachment bar
   */
  attachmentGrpList?: number[],
}

export interface TipAttachmentSettings extends TipAttachmentCoreSetting {
  /**
   * The file types that are allowed to uploaded in the attachment bar.
   * Inserting other file types will show a prevent message in a modal. The message can be customized by setting property invalidFileMessage.
   * Will be omitted if no value provided.
   */
  allowedFileTypes?: string[],
  /**
   * canShowProprietary must be true to make this feature available.
   * If allowProprietary is true, then a confirmation will be taken to make the attachment as proprietary.
   * Otherwise, by default, the attachment will not be marked as proprietary.
   */
  allowProprietary?: boolean,
  canShowProprietary?: boolean,
  /**
   * there is no usage of this parameter. still here because this property is being passed from many attachment bar usage.
   */
  canInsertAttachment?: boolean,
  /**
   * will allow inserting file only via attachment menu, camera will still be available
   */
  insertFileOnly?: boolean,
  /**
   * if the file does not have allowed types, then this invalidFileMessage will be shown instead of the default
   */
  invalidFileMessage?: string,
  /**
   *  need to be used in combination of maxHeightSizeOfAttachment, maxWidthSizeOfAttachment, validateAttachmentDimension.
   * 
   * the warning message if dimension of the image does not met the requirement
   */
  invalidWidthAndHeightMessage?: string,
  /**
   * if true, then all edit functionality of the attachment bar will be disabled
   */
  isViewOnly?: boolean,
  /**
   * max attachment size in Mega Byte, setting value less than or equal to zero will be ignored i.e will allow infinite size.
   */
  maxAttachmentSize?: number,
  /**
   *  need to be used in combination of maxHeightSizeOfAttachment, maxWidthSizeOfAttachment, validateAttachmentDimension.
   * 
   * the height limit of image in pixel
   */
  maxHeightSizeOfAttachment?: number,
  /**
   * maximum number of files allowed to be added
   */
  maxNumberOfAttachments?: number,
  /**
   *  need to be used in combination of maxHeightSizeOfAttachment, maxWidthSizeOfAttachment, validateAttachmentDimension.
   * 
   * the width limit of image in pixel
   */
  maxWidthSizeOfAttachment?: number,
  /**
   * Use it wisely, it might remove the ability to cancel changes
   */
  reuseAttachGrp?: boolean,
  /**
   * if true then only dm template can be added as attachment
   */
  useDmTemplate?: boolean,
  /**
   *  need to be used in combination of maxHeightSizeOfAttachment, maxWidthSizeOfAttachment, validateAttachmentDimension.
   * 
   * whether to validate image dimension, if false then all dependent properties will be ignored
   */
  validateAttachmentDimension?: boolean,
  /**
   * This is a two way binded property, this property will become true when an attachment gets downloaded.
   */
  viewingDoc?: boolean,
  /**
   * If true, then before inserting a DM document, if the file is of type pdf, then a page needs to be specified
   */
  requirePagesForPdfFiles?: boolean,
  /**
   * if true, then the document revision will not be stored, applies to "link to DM" and "Obtain DM Template"
   */
  excludeDocRev?: boolean
}

// This component is a wrapper to support changes in the reference of attachment settings
@Component({
  selector: 'tip-attachment-bar',
  templateUrl: './tip-attachment-bar.component.html'
})
export class TipAttachmentBarComponent implements OnChanges {
    @Input() settings: TipAttachmentSettings;
    // So far only viewing doc property will be updated by this output.
    @Output() settingsChange = new EventEmitter<TipAttachmentSettings>();
    @Input() vari: any

    @Output() saveAttachmentGrp = new EventEmitter<TipAttachmentBarSaveAttachmentGrpEvent>()

    @ViewChild(TipAttachmentBarCoreComponent) coreComponent: TipAttachmentBarCoreComponent;

    refreshCount = 0;
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService, private attachmentService: TipAttachmentBarService) {
      this.angularDataService = angularDataService;
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes["settings"] && !changes["settings"].isFirstChange()) {
          this.refreshCount++;
        }
    }

    triggerSaveAttachmentGrp($event) {
      this.saveAttachmentGrp.emit($event);
    }

    updateViewingDoc(viewingDoc) {
      this.settings.viewingDoc = viewingDoc;
      this.settingsChange.emit(this.settings);
    }

    static async saveAttachmentBars(attachmentBars: TipAttachmentBarComponent[]) {
      const promises = attachmentBars.map(r => r.coreComponent.saveFilesInSecuredFileSystem());
      await Promise.all(promises);
      if(attachmentBars.length > 0) {
        await attachmentBars[0].angularDataService.deleteEditedFilesFromDirectory();
      }
    }
  
    static async cancelAttachmentBars(attachmentBars: TipAttachmentBarComponent[]) {
      const promises = attachmentBars.map(r => r.coreComponent.cancelAttachmentBar());
      await Promise.all(promises);
      if(attachmentBars.length > 0) {
        await attachmentBars[0].angularDataService.deleteEditedFilesFromDirectory();
      }
    }

    static updateDmWhereUsedList(attachmentBars: TipAttachmentBarComponent[], newAttachmentGrp: number, 
      planNumber?: string, planRevision?: string, operationCode?: string): void {
      if (!lodash.size(attachmentBars)) {
        return;
      }
      let dmWhereUsedList: DmWhereUsedDTO[] = attachmentBars.map(att => {
        return {
          attachmentGrp:  newAttachmentGrp,
          prevAttachGrp:  att.settings.attachmentGrp,
          moduleType:     att.settings.moduleType,
          businessUnit:   att.settings.businessUnit,
          planNumber:     planNumber,
          planRevision:   planRevision,
          operationCode:  operationCode,
        };
      });
      let req: DmWhereUsedRequestDTO = {
        dmWhereUsedList: dmWhereUsedList
      }
      attachmentBars[0].attachmentService.updateDmWhereUsedList(req).subscribe();
    }
}


export type TipAttachmentBarSaveAttachmentGrpEvent = number;