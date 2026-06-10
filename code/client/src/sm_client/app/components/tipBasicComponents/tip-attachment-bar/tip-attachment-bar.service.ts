import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import * as lodash from 'lodash';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ApplyDMTemplateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/applyDMTemplateRequestDTO.model';
import { AttachmentRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentRequestDTO.model';
import { AttachmentResponseDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentResponseDTO.model';
import { AttachmentUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentUpdateRequestDTO.model';
import { DMDocumentDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentDTO.model';
import { DMDocumentQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentQueryRequestDTO.model';
import { DmDocumentResultDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentResultDTO.model';
import { Enums } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { TipCameraAttachmentRef } from './tip-attachment-bar-camera/tip-attachment-bar-camera.component';
import { ExtendedTipAttachment } from './tip-attachment-bar-core.component';
import { TipAttachmentFileRef } from './tip-attachment-bar-maintenance/tip-attachment-bar-file-insert/tip-attachment-bar-file-insert.component';
import { TipAttachmentSettings } from './tip-attachment-bar.component';
import { DmWhereUsedRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmWhereUsedRequestDTO.model';
import { Observable } from 'rxjs';
import { BaseDTO } from 'src/sm_client/app/common/dataservice/dto/baseDTO.model';

type SaveEachAttachmentResponse = (attachment: ExtendedTipAttachment) => any
const ONE_MEGABYTE = 1048576;
@Injectable({
  providedIn: 'root'
})
export class TipAttachmentBarService {
  enums = new Enums();
  constructor(private http: HttpClient, private angularDataService: AngularDataService, private messageDialogBoxService: MessageDialogBoxService) {
  }

  getBaseApiUrl() {
    return this.angularDataService.API_BASE_URL;
  }

  getAttachmentList(queryData: AttachmentRequestDTO) {
    let url = this.getBaseApiUrl() + "getAttachmentList";
    let queryJson = JSON.stringify(queryData);
    return this.http.put<AttachmentResponseDTO[]>(url, queryJson, { observe: 'response' })
  }

  updateAttachment(queryData: AttachmentUpdateRequestDTO) {
    let url = this.getBaseApiUrl() + "updateAttachment";
    let queryJson = JSON.stringify(queryData);
    return this.http.put<AttachmentResponseDTO>(url, queryJson, { observe: 'response' })
  }

  updateAttachmentWithMultipart(file, uploadRequestDTO: AttachmentUpdateRequestDTO) {
    return this.angularDataService.updateAttachmentWithMultipart(file, uploadRequestDTO, false).toPromise();
  }

  loadDmAttachment(attachment: AttachmentResponseDTO, authenticated: boolean, useDmTemplate: boolean): Promise<ExtendedTipAttachment[]> {
    let params: DMDocumentQueryRequestDTO = {
      "dmsn": attachment.dmsn,
      "isForAttachmentBar": 'T',
      "businessUnit": attachment.dmsnBusinessUnit,
      "authenticated": authenticated,
    };
    return this.angularDataService.retriveDMDocuments(params).toPromise().then(data => {
      /*commenting out following condition as it vanishes the DM Link if Document has been updated after being linked
      In attachments application should pull the latest document revision released.
      Change made for TFS-2356999*/
      // if (data.body.resultList) { //&& attachment.docRev
      //   data.body.resultList = data.body.resultList.filter(item => item.docRev == attachment.docRev);
      // }
      if (data.body.resultList && data.body.resultList.length > 0) {
        data.body.resultList.sort(this.compareDocRevs);
        let attachmentExtra: ExtendedTipAttachment = {
          filenameShort: data.body.resultList[0].filename,
          ...lodash.cloneDeep(attachment)
        };
        this.fillExtendedAttachmentWithDmInfo(attachmentExtra, data.body.resultList[0]);
        attachmentExtra.isDmTemplate = data.body.resultList[0].isFillInTemplate == 'T';
        attachmentExtra.storeFile = attachmentExtra.isDmTemplate && !useDmTemplate ? 'T' : 'F';
        attachmentExtra.storeDoc = 'T';
        if (data.body.resultList[0].filename || data.body.resultList[0].dmStatus == 'REL') {
          attachmentExtra.filename = data.body.resultList[0].filename;
        }
        return [attachmentExtra];
      } else {
        return [];
      }
    });
  }

  fillExtendedAttachmentWithDmInfo(extendedAttachment: ExtendedTipAttachment, dmRecord: DMDocumentDTO | DmDocumentResultDTO) {
    extendedAttachment.dmStatus = dmRecord.dmStatus;
    extendedAttachment.latestDmStatus = dmRecord.dmStatus;
    extendedAttachment.docSuperseded = dmRecord.docSuperseded;
    extendedAttachment.docTitle = dmRecord.docTitle;
    extendedAttachment.docRev = dmRecord.docRev;
    extendedAttachment.documentRevision = dmRecord.documentRevision;
    extendedAttachment.documentIdentifier = dmRecord.documentIdentifier;
  }

  applyDmTemplate(params: ApplyDMTemplateRequestDTO) {
    return this.angularDataService.applyDmTemplate(params).pipe(
      map(response => (response as any).body)
    )
  }

  compareDocRevs = (a, b) =>  {
    let partsA = this.parseDocRev(a.docRev);
    let partsB = this.parseDocRev(b.docRev);
    if (partsA.major < partsB.major) {
      return 1;
    } else if (partsA.major > partsB.major) {
      return -1;
    } else if (partsA.minor < partsB.minor) {
      return 1;
    } else if (partsA.minor > partsB.minor) {
      return -1;
    } else {
      return 0;
    }
  }

  parseDocRev(docRev) {
    let intLen = 0;
    let charCodeZero = '0'.charCodeAt(0);
    let charCodeNine = '0'.charCodeAt(0);
    for (let i = 0; i < docRev.length; i++) {
      let charCode = docRev.charCodeAt(i);
      if (charCode >= charCodeZero && charCode <= charCodeNine) {
        intLen = i + 1;
      } else {
        break;
      }
    }
    if (intLen > 0) {
      return { "major": parseInt(docRev.substring(0, intLen)), "minor": docRev.substring(intLen, docRev.length) };
    } else {
      return { "major": 0, "minor": docRev };
    }
  }

  linkUrl(params: AttachmentUpdateRequestDTO) {
    return this.updateAttachment(params).toPromise().then((response) => {
      if (response.body.attachmentGrp != null && response.body.attachmentGrp > 0) {
        return response.body;
      }
      throw response.body.message;
    })
  }

  redirectToUrl(attachment: ExtendedTipAttachment, lang) {
    if (this.isAttachmentWebLink(attachment)) {
      window.open(attachment.filename);
    } else {
      this.copyToClipboard(attachment, lang);
    }
  }

  copyToClipboard(attachment, lang) {
    let textArea = document.createElement("textarea");
    document.body.appendChild(textArea);
    let filename = attachment.filename;
    if (!filename.includes('file:///')) {
      filename = `file:///${filename}`;
    }
    textArea.value = filename;
    textArea.select();
    document.execCommand("copy");
    document.body.removeChild(textArea);

    this.messageDialogBoxService.show(filename, this.enums.MESSAGE_DIALOG_BOX.OK, lang.PATH_COPIED_TO_CLIPBOARD + ":");
  }

  downloadFileAsLegacy(aFile: ExtendedTipAttachment, settings: TipAttachmentSettings) { // not same
    let url = this.angularDataService.getBaseApiUrl() + "downloadAttachment";

    if (aFile.page != null) {
      url = url + `#page=${aFile.page}`;
    }

    let form = document.createElement("form");
    form.method = "POST";
    form.action = url;
    form.encoding = "application/x-www-form-urlencoded";

    if (aFile.page != null) {
      // Viewable docs (e.g. PDFs) open in a new tab at the requested page anchor.
      form.target = "_blank";
    } else {
      // Plain downloads must NOT submit in the main window: doing so initiates a
      // top-level navigation and fires the browser's beforeunload handler, which
      // pops a spurious "Leave site / unsaved changes" warning. Submitting into a
      // hidden iframe keeps the download off the top-level document.
      form.target = this.getOrCreateLegacyDownloadFrame().name;
    }
    if (!aFile.dmsn) {
      aFile.dmsn = 0;
    }

    let hiddenField = document.createElement("input");
    hiddenField.setAttribute("type", "hidden");
    hiddenField.setAttribute("name", "moduleType");
    hiddenField.setAttribute("value", settings.moduleType);
    form.appendChild(hiddenField);

    let keys: (keyof ExtendedTipAttachment)[] = ["atSn","atRev","businessUnit","dmsn","docRev","dmsnBusinessUnit"];

    if(aFile.page != null) {
      keys.push("page");
    }

    keys.forEach(key => {
      hiddenField = document.createElement("input");
      hiddenField.setAttribute("type", "hidden");
      hiddenField.setAttribute("name", key);
      hiddenField.setAttribute("value", aFile[key] + '');
      form.appendChild(hiddenField);
    });

    document.body.appendChild(form);
    form.submit();
    document.body.removeChild(form);
  }

  // Reusable hidden iframe used as the submit target for plain (non-viewable)
  // legacy downloads, so the download never navigates the top-level window.
  private getOrCreateLegacyDownloadFrame(): HTMLIFrameElement {
    const frameId = "tipLegacyDownloadFrame";
    let iframe = document.getElementById(frameId) as HTMLIFrameElement;
    if (!iframe) {
      iframe = document.createElement("iframe");
      iframe.id = frameId;
      iframe.name = frameId;
      iframe.style.display = "none";
      document.body.appendChild(iframe);
    }
    return iframe;
  }

  async checkDmRecordBeforeDownload(attachment: ExtendedTipAttachment, lang) {
    const header = lang.DOWNLOADING_DM_DOCUMENT;
    let messageAction = this.enums.MESSAGE_DIALOG_BOX.YESNO;
    let message = null;
    if (attachment.dmStatus == 'VD') {
        message = lang.THE_DOCUMENT_YOU_ARE_ABOUT_TO_VIEW_HAS_BEEN_MARKED_AS_OBSOLETE;
      } else if (attachment.dmStatus == 'OBS') {
        message = lang.THE_DOCUMENT_YOU_ARE_ABOUT_TO_VIEW_HAS_BEEN_MARKED_AS_VOID;
      } else if (attachment.docSuperseded == 'T') {
        message = lang.THE_DOCUMENT_YOU_ARE_ABOUT_TO_VIEW_HAS_BEEN_SUPERSEDED;
      } else if (attachment.dmsn && attachment.latestDmStatus != 'REL') {
        message = lang.DM_DOCUMENT_NOT_RELEASED_WARN.replace('%1%', `${attachment.dmsn}`);
    }

    let action: any = this.enums.MESSAGE_DIALOG_BOX.YES;
    if(message) {
      action = await this.messageDialogBoxService.show(message, messageAction, header);
    }
    return action == this.enums.MESSAGE_DIALOG_BOX.YES;
  }

  async warmDmTemplate(lang) {
    await this.messageDialogBoxService.show(lang.LINKED_DM_TEMPLATE_WARNING, this.enums.MESSAGE_DIALOG_BOX.OK, lang.DOWNLOADING_LINKED_DM_TEMPLATE);
  }

  async uploadSecuredFileSystemFile(aFile, existingAttachments: ExtendedTipAttachment[], settings: TipAttachmentSettings, next: (attachmentGrp: number) => any) {
    if (existingAttachments.findIndex(attachment => attachment.filename == aFile.filename) != -1) {
      const file = await aFile.fileHandle.getFile()
      if (file.lastModified != aFile.initialLastModified) {
        const attachmentUploadDTO: AttachmentUpdateRequestDTO = {};
        attachmentUploadDTO.updateKind = "Update";
        attachmentUploadDTO.atSn = aFile.atSn;
        attachmentUploadDTO.atRev = aFile.atRev;
        attachmentUploadDTO.moduleType = settings.moduleType;
        attachmentUploadDTO.filename = aFile.filename;
        attachmentUploadDTO.attachmentGrp = settings.attachmentGrp;
        attachmentUploadDTO.storeFile = "T";
        attachmentUploadDTO.storeDoc = "F";
        attachmentUploadDTO.dmsn = 0;
        attachmentUploadDTO.businessUnit = aFile.businessUnit;
        attachmentUploadDTO.docViewed = "F";
        attachmentUploadDTO.proprietary = aFile.proprietary;
        attachmentUploadDTO.reuseAttachGrp = settings.reuseAttachGrp ? settings.reuseAttachGrp : false;
        const response = await this.angularDataService.updateAttachmentWithMultipart(file, attachmentUploadDTO, false).toPromise();
        next(response.body.attachmentGrp);
        return true;
      }
    }
    return false;
  }

  // code for uploading file

  doAllTheFilesHaveAllowedTypes(fileList: TipAttachmentFileRef[], settings: TipAttachmentSettings, lang: any) {
    if (settings.allowedFileTypes && settings.allowedFileTypes.length > 0) { // check if all of the files have allowed type
      let showExtensionWarning = false;
      fileList.forEach(file => {
        let filenameSplit = file.name.split(".");
        let fileExtension = filenameSplit[filenameSplit.length - 1];
        showExtensionWarning = showExtensionWarning || (settings.allowedFileTypes.indexOf(fileExtension) == -1);
      });

      if (showExtensionWarning) {
        let message = settings.invalidFileMessage ? settings.invalidFileMessage : lang.SELECTED_FILE_TYPE_IS_NOT_ALLOWED_TO_UPLOAD_PLEASE_SELECT_ALLOWED_FILE_TYPES;

        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK, lang.ERROR + ":");
        return false;
      }
    }
    return true;
  }

  doAllTheFilesPassSizeLimit(fileList: TipAttachmentFileRef[], isImageOrVideo: boolean, settings: TipAttachmentSettings, lang: any) {

    let showAttachmentSizeWarning = false;
    let showingAttachmentWarningForSize = 0;

    if (settings.maxAttachmentSize > 0) { // check if any of the attachment exceeds limit
      fileList.forEach(file => {
        if (file.fileRef && file.fileRef.size > settings.maxAttachmentSize * ONE_MEGABYTE) {
          showAttachmentSizeWarning = true;
          showingAttachmentWarningForSize = file.fileRef.size;
        }
      });
    }

    if (showAttachmentSizeWarning) {
      let message;
      if (!isImageOrVideo) {
        message = lang.FILE_SIZE_OF_THE_FILE_BEING_SAVED_IS_GREATER_THAN_THE_MAXIMUM_ATTACHMENT_FILE_SIZE;
      } else {
        message = lang.FILE_SIZE_OF_THE_IMAGE_VIDEO_BEING_SAVED_IS_GREATER_THAN_THE_MAXIMUM_ATTACHMENT_FILE_SIZE;
      }

      let size = showingAttachmentWarningForSize;
      message = message.replace('%1%', `${Math.ceil(size / ONE_MEGABYTE)}`);
      message = message.replace('%2%', `${settings.maxAttachmentSize}`);
      this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK, lang.ERROR + ":");
      return false;
    }
    return true;
  }

  updateAttachmentDTOForEachFile(fileList: TipAttachmentFileRef[], proprietary: string) { // populate request dto for all files which are new files
    fileList.forEach(file => {
      if (!file.attachmentDTO) {
        file.attachmentDTO = { updateKind: "Insert", proprietary: proprietary };
      }
    });
  }

  async uploadFileChecks(isImageOrVideo: boolean,
    fileRefList: TipAttachmentFileRef[],
    cameraAttachment: TipCameraAttachmentRef,
    settings: TipAttachmentSettings,
    lang: any,
    existingAttachments: ExtendedTipAttachment[],
    onSaveEachAttachment: SaveEachAttachmentResponse) {
    let fileRefExist = fileRefList && fileRefList.length > 0;
    //User presses cancel on the file dialog the fileRef can be null.
    if (!fileRefExist && !cameraAttachment.fileData) {
      return;
    }

    let fileList = []; // will hold the files in this function

    if (!isImageOrVideo) {
      fileList = [...fileRefList];
    } else {
      fileList.push({ "name": cameraAttachment.name, "fileRef": cameraAttachment.fileData });
    }

    if (!this.doAllTheFilesHaveAllowedTypes(fileList, settings, lang)
      || !this.doAllTheFilesPassSizeLimit(fileList, isImageOrVideo, settings, lang)) {
      return;
    }

    let newFileNamesCount = 0;
    let showExistingFileWarning = false;
    let existingLinkedDmList: string[] = [];
    let tempFileList = [];

    fileList.forEach((file) => {
      // check if any of the filename match existing files
      // if found then user can continue the file upload as update or Else will cancel the upload operation for all files
      const existingAttachment = existingAttachments.find(r => r.filename == file.name);
      if (existingAttachment?.storeDoc == 'T' && existingAttachment.storeFile != 'T') {
        existingLinkedDmList.push(existingAttachment.filename);
      } else if (existingAttachment) {
        const attachmentUploadDTO: AttachmentUpdateRequestDTO = {...existingAttachment};
        attachmentUploadDTO.updateKind = "Update";
        showExistingFileWarning = true;
        file.attachmentDTO = lodash.cloneDeep(attachmentUploadDTO);
        tempFileList.push(file);
      } else {
        // attachmentUploadDTO.updateKind = "Insert";
        newFileNamesCount++;
        tempFileList.push(file);
      }
    });

    if (existingLinkedDmList.length) {
      let existingLinkedDmWarning = lang.EXISTING_LINKED_DM || 'EXISTING_LINKED_DM';
      existingLinkedDmWarning = existingLinkedDmWarning.replace('%1%', existingLinkedDmList.join('\n'));
      await this.showGenericErrorInModal(existingLinkedDmWarning, lang);
      fileList = tempFileList;
    }

    let existingFileWarningPromise = Promise.resolve(true);

    if (showExistingFileWarning) {
      existingFileWarningPromise = this.messageDialogBoxService.show(
        lang.EXISTING_ATTACHMENT_WITH_NAME_ALREADY_EXISTS_DO_YOU_WISH_TO_UPDATE_IT,
        this.enums.MESSAGE_DIALOG_BOX.YESNO,
        lang.WARNING + ":")
        .then(res => res == this.enums.MESSAGE_DIALOG_BOX.YES);
    }

    existingFileWarningPromise.then(allowUpdate => {
      if (allowUpdate) {

        if (newFileNamesCount > 0) { // we need to do Proprietary check for the new files
          this.doProprietaryCheck(settings, lang)
            .then(proprietary => {
              this.updateAttachmentDTOForEachFile(fileList, proprietary);
              this.uploadFileRefList(fileList, settings, lang, onSaveEachAttachment)
            })
        } else {
          this.uploadFileRefList(fileList, settings, lang, onSaveEachAttachment)
        }
      }
    });
  }

  uploadFileRefList(fileRefList: TipAttachmentFileRef[],
    settings: TipAttachmentSettings,
    lang: any,
    onSaveEachAttachment: SaveEachAttachmentResponse) { // will upload one file at a time
    if (fileRefList && fileRefList.length > 0) {
      let fileObj = fileRefList.pop(); // stack; LIFO
      if (fileObj.attachmentDTO) {
        const attachmentUploadDTO = fileObj.attachmentDTO;
        attachmentUploadDTO.attachment = undefined;
        this.uploadFile(attachmentUploadDTO, fileObj.fileRef, fileObj.name, settings, lang, onSaveEachAttachment).then((attachmentGrp) => {
          let newSettings = lodash.cloneDeep(settings);
          newSettings.attachmentGrp = attachmentGrp;
          newSettings.reuseAttachGrp = true;
          this.uploadFileRefList(fileRefList, newSettings, lang, onSaveEachAttachment);
        });
      }
    }
  }

  uploadFile(attachmentUploadDTO: AttachmentUpdateRequestDTO,
    attachmentFile: File,
    fileName: string,
    settings: TipAttachmentSettings,
    lang: any,
    onSaveEachAttachment: SaveEachAttachmentResponse) {
    attachmentUploadDTO.moduleType = settings.moduleType;
    if (!attachmentUploadDTO.updateKind) {
      attachmentUploadDTO.updateKind = "Insert";
    }
    attachmentUploadDTO.filename = fileName;
    attachmentUploadDTO.attachmentGrp = settings.attachmentGrp;
    attachmentUploadDTO.storeFile = attachmentUploadDTO.storeFile || "T";
    attachmentUploadDTO.storeDoc = attachmentUploadDTO.storeDoc || "F";
    attachmentUploadDTO.dmsn = attachmentUploadDTO.dmsn || 0;
    attachmentUploadDTO.businessUnit = settings.businessUnit;
    attachmentUploadDTO.docViewed = "F";
    attachmentUploadDTO.reuseAttachGrp = settings.reuseAttachGrp ? settings.reuseAttachGrp : false;

    return this.updateAttachmentWithMultipart(attachmentFile, attachmentUploadDTO) // using angularDataService to enable the loading screen
      .then(response => {
        if (response.body.attachmentGrp != null && response.body.attachmentGrp > 0) {
          attachmentUploadDTO.atSn = response.body.atSn;
          attachmentUploadDTO.atRev = response.body.atRev;
          attachmentUploadDTO.attachmentGrp = response.body.attachmentGrp;
          onSaveEachAttachment(this.convertUploadRequestToExtendedAttachment(attachmentUploadDTO));
          return attachmentUploadDTO.attachmentGrp;
        } else {
          this.showGenericErrorInModal(response.body.message, lang);
          return 0;
        }
      });
  }

  isAttachmentWebLink(attachment: AttachmentResponseDTO | AttachmentUpdateRequestDTO | ExtendedTipAttachment) {
    return attachment.filename.startsWith('http://')
    || attachment.filename.startsWith('https://')
    || attachment.filename.indexOf('ftp://') !== -1;
  }

  isAttachmentLink(attachment: AttachmentResponseDTO | AttachmentUpdateRequestDTO) {
    return this.isAttachmentWebLink(attachment)
      || attachment.filename.indexOf('file:///');
  }

  generateFileNameShortForNonDm(attachment: AttachmentResponseDTO | AttachmentUpdateRequestDTO) {
    let filenameShort = attachment.filename
    if (this.isAttachmentLink(attachment)) {
      let parts = attachment.filename.split('/');
      filenameShort = parts[parts.length - 1];
    }
    return filenameShort;
  }

  convertUploadRequestToExtendedAttachment(attachmentUploadDTO: AttachmentUpdateRequestDTO): ExtendedTipAttachment {
    return {
      ...attachmentUploadDTO,
      isDmTemplate: false,
      filenameShort: this.generateFileNameShortForNonDm(attachmentUploadDTO),
      index: 0
    }
  }

  doProprietaryCheck(settings: TipAttachmentSettings, lang: any) {
    if (settings.allowProprietary && settings.canShowProprietary) {
      return this.messageDialogBoxService.show(
        lang.IS_THIS_ATTACHMENT_CONSIDERED_PROPRIETARY_OR_EXPORT_CONTROLLED,
        this.enums.MESSAGE_DIALOG_BOX.YESNO,
        lang.WARNING + ":"
      ).then(res => res == this.enums.MESSAGE_DIALOG_BOX.YES ? "T" : "F");
    }
    return Promise.resolve("F")
  }

  showGenericErrorInModal(message: string, lang): Promise<string> {
    return this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK, lang.ERROR + ":")
  }

  updateDmWhereUsedList(params: DmWhereUsedRequestDTO): Observable<BaseDTO> {
      return this.angularDataService.updateDmWhereUsedList(params).pipe(map(response => (response as any).body));
  }
}
