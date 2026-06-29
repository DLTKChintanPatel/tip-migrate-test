import { Component, input, output, viewChild, signal, ChangeDetectionStrategy, effect } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipAttachmentBarCoreComponent } from './tip-attachment-bar-core.component';
import * as lodash from 'lodash';
import { DmWhereUsedDTO } from 'src/sm_client/app/common/dataservice/dto/dmWhereUsedDTO.model';
import { DmWhereUsedRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmWhereUsedRequestDTO.model';
import { TipAttachmentBarService } from './tip-attachment-bar.service';
import { CommonModule } from '@angular/common';
import { CadAttachmentViewerComponent } from 'src/sm_client/app/components/common/cadViewer/cadAttachmentViewer.component';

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

export interface AdditionalDmWhereUsedData {
  /**
   * Represents either part number or asset number of DM Where used data
   */
  partAssetNum?: string,
  /**
   * Represents either Criteria code or Serial number or task code, generally stored in the DM_WHERE_USED data
   */
  critTaskSerial?: string,
  /**
  * Type code of modules, generally stored in the DM_WHERE_USED data
  */
  paramTypeCode?: string,
    /**
   * Name of the attachment bar on which attachment is added, generally stored in the DM_WHERE_USED data
   */
  attachBarName?: string,
    /**
   * Module Sn or Supplier Number, generally stored in the DM_WHERE_USED data
   */
  seqSuppNum?: string,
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
  excludeDocRev?: boolean,
  /**
   * The attachment group which is currently saved in the corresponding database table. Use it to update DM_WHERE_USED data.
   */
  prevAttachGrp?: number,
  /**
   * The Plan Number associated with the attachment bar, generally stored in the DM_WHERE_USED data.
   */
  planNumber?: string,
  /**
   * The Plan Revision associated with the attachment bar, generally stored in the DM_WHERE_USED data.
   */
  planRevision?: string,
  /**
   * The Operation Code associated with the attachment bar, generally stored in the DM_WHERE_USED data.
   */
  operationCode?: string,
  /**
   * The Module Code, generally stored in the DM_WHERE_USED table.
   * This additional property is used instead of original moduleType property as they can be different in some cases. E.g: APQ > Task Code
   */
  whereUsedModule?: string,
  /**
   * dmWhereUsedDTOList to update DM_WHERE_USED data.
   */
  dmWhereUsedDTOList?: DmWhereUsedDTO[],
  /**
   * additional data for DM where used like part number, asset number, attachbar name
   */
  additionalDmWhereUsedData?: AdditionalDmWhereUsedData,
  /**
   * Revision counter used to force Angular change detection when navigating between items with same attachment groups
   */
  revision?: number,
  /**
   * File extensions that should trigger `fileOpenRequested` instead of the normal download.
   * Example: ['glb', 'gltf'] — clicking a matching file emits the attachment object
   * so the consumer can open it in a custom viewer.
   */
  fileOpenOverrideExtensions?: string[],
}

// This component is a wrapper to support changes in the reference of attachment settings
@Component({
  selector: 'tip-attachment-bar',
  templateUrl: './tip-attachment-bar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
        CommonModule, TipAttachmentBarCoreComponent, CadAttachmentViewerComponent
    ]
})
export class TipAttachmentBarComponent {
    // ✨ Signal inputs (backward compatible with non-signal parents)
    settings = input<TipAttachmentSettings>();
    lang = input<any>();

    // ✨ Signal outputs (backward compatible)
    settingsChange = output<TipAttachmentSettings>();
    saveAttachmentGrp = output<TipAttachmentBarSaveAttachmentGrpEvent>();
    attachmentsChanged = output<any[]>();
    fileOpenRequested = output<any>();

    // ✨ Signal ViewChild
    coreComponent = viewChild<TipAttachmentBarCoreComponent>(TipAttachmentBarCoreComponent);

    // ✨ Internal state as signal
    refreshCount = signal(0);
    // Parameters driving the shared <cad-attachment-viewer> overlay (it owns the
    // download + cache; we just hand it the attachment group / BU to render).
    cadViewerOpen = signal(false);
    cadViewerGrp  = signal<number>(0);
    cadViewerBu   = signal<string>('');
    private isFirstChange = true;

    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService, public attachmentService: TipAttachmentBarService) {
      this.angularDataService = angularDataService;

      // ✨ Replace ngOnChanges with effect
      effect(() => {
          const currentSettings = this.settings();
          // Track settings changes and increment refresh count (skip first change)
          if (currentSettings) {
              if (this.isFirstChange) {
                  this.isFirstChange = false;
              } else {
                  this.refreshCount.update(count => count + 1);
              }
          }
      });
    }

    triggerSaveAttachmentGrp($event: TipAttachmentBarSaveAttachmentGrpEvent) {
      this.saveAttachmentGrp.emit($event);
    }

    updateViewingDoc(viewingDoc: boolean) {
      const currentSettings = this.settings();
      if (currentSettings) {
          // ✨ Emit the updated settings (parent is responsible for updating)
          const updatedSettings = {
              ...currentSettings,
              viewingDoc
          };
          this.settingsChange.emit(updatedSettings);
      }
    }

    // ✨ Propagate attachmentsChanged event from core to parent
    onAttachmentsChanged(attachments: any[]) {
      this.attachmentsChanged.emit(attachments);
    }

    openInCadViewer(attachment: any) {
      this.fileOpenRequested.emit(attachment);
      const settings = this.settings();
      // Hand the shared <cad-attachment-viewer> the parameters it needs — it does the
      // metadata lookup, download and (cached) blob handling itself.
      this.cadViewerBu.set(String(attachment.businessUnit ?? settings?.businessUnit ?? ''));
      this.cadViewerGrp.set(Number(settings?.attachmentGrp ?? attachment.attachmentGrp ?? 0));
      this.cadViewerOpen.set(true);
    }

    closeCadViewer() {
      this.cadViewerOpen.set(false);
      this.cadViewerGrp.set(0);
    }

    static async saveAttachmentBars(attachmentBars: TipAttachmentBarComponent[]) {
      const promises = attachmentBars.filter(r => r != null).map(r => {
          const core = r.coreComponent();  // ✨ Call signal
          return core?.saveFilesInSecuredFileSystem();
      });
      await Promise.all(promises);
      if(attachmentBars.length > 0) {
        await attachmentBars[0].angularDataService.deleteEditedFilesFromDirectory();
      }
    }

    static async cancelAttachmentBars(attachmentBars: TipAttachmentBarComponent[]) {
      const promises = attachmentBars.filter(r => r != null).map(r => {
          const core = r.coreComponent();  // ✨ Call signal
          return core?.cancelAttachmentBar();
      });
      await Promise.all(promises);
      if(attachmentBars.length > 0) {
        await attachmentBars[0].angularDataService.deleteEditedFilesFromDirectory();
      }
    }

    /**
     * This method is used to update the DM_WHERE_USED data for the given attachment bars.
     * @param attachmentBars - The list of attachment bars for which the DM_WHERE_USED data needs to be updated.
     */
    static updateDmWhereUsedList(attachmentBars: TipAttachmentBarComponent[]): void {
      if (!lodash.size(attachmentBars)) {
        return;
      }

      let dmWhereUsedDTOList: DmWhereUsedDTO[] = [];
      for (let att of attachmentBars) {
        const attSettings = att.settings();  // ✨ Call signal
        if (!attSettings) continue;

        if (lodash.size(attSettings.dmWhereUsedDTOList)) {
          dmWhereUsedDTOList = dmWhereUsedDTOList.concat(attSettings.dmWhereUsedDTOList);
        } else {
          dmWhereUsedDTOList.push({
            attachmentGrp:   attSettings.attachmentGrp ?? 0,
            prevAttachGrp:   attSettings.prevAttachGrp ?? 0,
            whereUsedModule: attSettings.whereUsedModule,
            moduleType:      attSettings.moduleType,
            businessUnit:    attSettings.businessUnit,
            planNumber:      attSettings.planNumber,
            planRevision:    attSettings.planRevision,
            operationCode:   attSettings.operationCode,
            partAssetNum:    attSettings.additionalDmWhereUsedData?.partAssetNum,
            critTaskSerial:  attSettings.additionalDmWhereUsedData?.critTaskSerial,
            paramTypeCode:   attSettings.additionalDmWhereUsedData?.paramTypeCode,
            attachBarName:   attSettings.additionalDmWhereUsedData?.attachBarName,
            seqSuppNum:      attSettings.additionalDmWhereUsedData?.seqSuppNum,
          });
        }
      }
      dmWhereUsedDTOList.forEach(dto => dto.whereUsedModule = dto.whereUsedModule ?? dto.moduleType);
      dmWhereUsedDTOList = dmWhereUsedDTOList.filter(dto => dto.attachmentGrp != dto.prevAttachGrp);
      if (lodash.size(dmWhereUsedDTOList)) {
        let req: DmWhereUsedRequestDTO = {
          dmWhereUsedDTOList: dmWhereUsedDTOList
        }
        attachmentBars[0].attachmentService.updateDmWhereUsedList(req).subscribe(data => {
          if (data.message) {
            const langMap = attachmentBars[0].lang();  // ✨ Call signal
            let message: string = langMap?.[data.message];
            attachmentBars[0].attachmentService.showGenericErrorInModal(message ?? data.message, langMap);
          }
        });
      }
    }

    /**
     * Alternative method to update DM Where Used list using settings objects directly
     * This avoids timing issues with Angular change detection and input signals
     *
     * @param settingsArray - Array of TipAttachmentSettings objects with dmWhereUsedDTOList populated
     * @param service - TipAttachmentBarService instance for API calls
     * @param langMap - Language map for error messages
     */
    static updateDmWhereUsedListFromSettings(
        settingsArray: TipAttachmentSettings[],
        service: TipAttachmentBarService,
        langMap: any
    ): void {
        if (!lodash.size(settingsArray)) {
            return;
        }

        let dmWhereUsedDTOList: DmWhereUsedDTO[] = [];

        // Process each settings object
        for (let settings of settingsArray) {
            if (!settings) continue;

            if (lodash.size(settings.dmWhereUsedDTOList)) {
                // Settings has populated dmWhereUsedDTOList - use it
                dmWhereUsedDTOList = dmWhereUsedDTOList.concat(settings.dmWhereUsedDTOList);
            } else {
                // Settings doesn't have dmWhereUsedDTOList - create single entry
                dmWhereUsedDTOList.push({
                    attachmentGrp:   settings.attachmentGrp ?? 0,
                    prevAttachGrp:   settings.prevAttachGrp ?? 0,
                    whereUsedModule: settings.whereUsedModule,
                    moduleType:      settings.moduleType,
                    businessUnit:    settings.businessUnit,
                    planNumber:      settings.planNumber,
                    planRevision:    settings.planRevision,
                    operationCode:   settings.operationCode,
                    partAssetNum:    settings.additionalDmWhereUsedData?.partAssetNum,
                    critTaskSerial:  settings.additionalDmWhereUsedData?.critTaskSerial,
                    paramTypeCode:   settings.additionalDmWhereUsedData?.paramTypeCode,
                    attachBarName:   settings.additionalDmWhereUsedData?.attachBarName,
                    seqSuppNum:      settings.additionalDmWhereUsedData?.seqSuppNum,
                });
            }
        }

        // Set default whereUsedModule if not specified
        dmWhereUsedDTOList.forEach(dto => dto.whereUsedModule = dto.whereUsedModule ?? dto.moduleType);

        // Filter out unchanged attachments (where attachmentGrp == prevAttachGrp)
        dmWhereUsedDTOList = dmWhereUsedDTOList.filter(dto => dto.attachmentGrp != dto.prevAttachGrp);

        // Call API if there are changes
        if (lodash.size(dmWhereUsedDTOList)) {
            let req: DmWhereUsedRequestDTO = {
                dmWhereUsedDTOList: dmWhereUsedDTOList
            };
            service.updateDmWhereUsedList(req).subscribe(data => {
                if (data.message) {
                    let message: string = langMap?.[data.message];
                    service.showGenericErrorInModal(message ?? data.message, langMap);
                }
            });
        }
    }
}

export type TipAttachmentBarSaveAttachmentGrpEvent = number;
