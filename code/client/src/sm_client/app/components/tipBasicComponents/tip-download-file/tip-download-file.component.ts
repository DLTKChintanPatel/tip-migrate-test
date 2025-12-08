import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Component, Input, OnInit } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { Enums } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';

type SUPPORTED_METHOD = "POST" | "PUT";
type FileDataTypeEssentials = { filename?: string }
export type DownloadAttachmentHttpParams = {
  name: string,
  method: SUPPORTED_METHOD,
  fields: any,
  listContainer?: string
}

@Component({
  selector: 'tip-download-file',
  templateUrl: './tip-download-file.component.html',
  standalone: true
})
export class TipDownloadFileComponent implements OnInit {
  @Input() public vari: any[];

  private enums = new Enums();
  private savedFiles: any[] = [];
  private editedFiles: any[] = [];

  constructor(
    private angularDataService: AngularDataService,
    private messageDialogBoxService: MessageDialogBoxService,
    private http: HttpClient) { }

  ngOnInit(): void {
  }

  public getSavedFiles() {
    return this.savedFiles;
  }

  public getEditedFiles() {
    return this.editedFiles;
  }

  public clearLocalStore() {
    this.savedFiles = [];
    this.editedFiles = [];
  }

  private isActivated() {
    let vari = this.vari;
    return (vari && vari[0] && vari[0].ACTIVATE_SECURED_FILE_SYSTEM_ACCESS == 'TRUE');
  }

  private checkFileAlreadyDownloaded(filename: string) {
    let index = this.angularDataService
      .getEditedFilesInDefinedDownloadDirectory()
      .findIndex(item => item.filename == filename);
    if (index != -1) {
      this.messageDialogBoxService.show(
        this.vari[0].THE_FILE_HAS_ALREADY_BEEN_DOWNLOADED_FOR_EDITING.replace('%1%', filename),
        this.enums.MESSAGE_DIALOG_BOX.OK);
      return true;
    } else {
      return false;
    }
  }

  static convertReserved(text: string) {
    text = text.split('%').join('%25');
    text = text.split('!').join('%21');
    text = text.split('#').join('%23');
    text = text.split('$').join('%24');
    text = text.split('&').join('%26');
    text = text.split('\'').join('%27');
    text = text.split('(').join('%28');
    text = text.split(')').join('%29');
    text = text.split('*').join('%2A');
    text = text.split('+').join('%2B');
    text = text.split(',').join('%2C');
    text = text.split('/').join('%2F');
    text = text.split(':').join('%3A');
    text = text.split(';').join('%3B');
    text = text.split('=').join('%3D');
    text = text.split('?').join('%3F');
    text = text.split('@').join('%40');
    text = text.split('[').join('%5B');
    text = text.split(']').join('%5D');
    return text;
  }

  static convertFilename(text: string) {
    text = text.split(':').join('_');
    text = text.split('/').join('_');
    text = text.split('\\').join('_');
    return text;
  }

  private convertFieldsIntoString(fields) {
    let fieldArray = [];
    for (let field in fields) {
      let fieldName = TipDownloadFileComponent.convertReserved(`${field}`);
      let fieldValue = TipDownloadFileComponent.convertReserved(`${fields[field]}`);
      fieldArray.push(`${fieldName}=${fieldValue}`);
    }
    return fieldArray.join('&');
  }

  private trySaveFileToDirectory<T extends FileDataTypeEssentials>(
    downloadParams: DownloadAttachmentHttpParams,
    fileInfo: T,
    blob: any,
    preserveOnLogout: boolean,
    forEdit: boolean) {
    if (this.angularDataService.getDefinedDownloadDirectoryHandle()) {
      return this.saveFileToDirectory(downloadParams, fileInfo, blob, preserveOnLogout, forEdit);
    } else {
      return (window as any).showDirectoryPicker().then(directoryHandle => {
        return directoryHandle.requestPermission({ "mode": 'readwrite' }).then(isGranted => {
          if (isGranted == 'granted') {
            this.angularDataService.setDefinedDownloadDirectoryHandle(directoryHandle);
            return this.saveFileToDirectory(downloadParams, fileInfo, blob, preserveOnLogout, forEdit);
          }
        }, () => {
          return false;
        });
      }, () => {
        return false;
      });
    }
  }

  private getFilename<T>(response: HttpResponse<T>) {
    let contentDisposition = response.headers.get('Content-Disposition');
    if (contentDisposition) {
      let parts = contentDisposition.split(';').map(part => part.split('=', 2).map(fields => fields.trim()));
      for (let part of parts) {
        if (part[0] == 'filename') {
          part[1] = decodeURIComponent(part[1]);
          if (part[1]) {
            return TipDownloadFileComponent.convertFilename(part[1].substring(1, part[1].length - 1));
          }
        }
      }
      return "unnamed";
    } else {
      return "unnamed";
    }
  }

  private getFileFromServer(downloadParams: DownloadAttachmentHttpParams) {
    if (downloadParams.method == 'POST') {
      this.angularDataService.updateRequests(false);
      const headers = new HttpHeaders({
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        'Accept': '*/*'
      });
      return this.http.post(
        this.angularDataService.getBaseApiUrl() + downloadParams.name,
        this.convertFieldsIntoString(downloadParams.fields),
        {
          headers: headers,
          responseType: "blob",
          observe: "response"
        }
      ).toPromise()
        .then(response => response)
        .finally(() => this.angularDataService.updateResponses(false));

      // promise = this.$http({
      //   "method": method,
      //   "url": this.angularDataService.API_BASE_URL + name,
      //   "data": this.convertFieldsIntoString(fields),
      //   "headers": {
      //     'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
      //     'Accept': '*/*'
      //   },
      //   "responseType": 'blob'
      // });
    } else {
      return this.angularDataService.doPutBlob(downloadParams.name, downloadParams.fields, undefined).toPromise();
    }
  }

  private async downloadFileToDirectory<T extends FileDataTypeEssentials>(
    downloadParams: DownloadAttachmentHttpParams,
    overrideFilename: string,
    preserveOnLogout: boolean,
    forEdit?: boolean,
    fileInfo?: T,
    afterSavingFileToDirectory?: (forEdit: boolean) => any) {
    let filename = overrideFilename;
    let blob = null;
    if (!filename) {
      const response = await this.getFileFromServer(downloadParams)
      blob = response.body;
      filename = this.getFilename(response);
      const warningMessage = response.headers.get('Warning');

      if (warningMessage) {
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        return false;
      }
    }
    this.angularDataService.updateResponses(false);
    if (!this.checkFileAlreadyDownloaded(filename)) {
      let finalForEditVerdict = false;
      if (forEdit) {
        const action = await this.messageDialogBoxService.show(this.vari[0].DO_YOU_WANT_TO_DOWNLOAD_THE_FILE_FOR_EDITING.replace('%1%', filename), this.enums.MESSAGE_DIALOG_BOX.YESNO, this.vari[0].DOWNLOADING_FILE_FOR_EDITING);
        finalForEditVerdict = action == this.enums.MESSAGE_DIALOG_BOX.YES;
      } else {
        await this.messageDialogBoxService.show(this.vari[0].THE_FILE_WILL_BE_DOWNLOADED_FOR_VIEWING.replace('%1%', filename), this.enums.MESSAGE_DIALOG_BOX.OK);
      }

      const successfullyDownloaded = await this.trySaveFileToDirectory(
        downloadParams,
        fileInfo ? fileInfo : this.convertToFileData(filename),
        blob,
        preserveOnLogout,
        finalForEditVerdict
      );
      if (successfullyDownloaded && afterSavingFileToDirectory) {
        afterSavingFileToDirectory(finalForEditVerdict);
      }
      return true;
    } else {
      return true;
    }
  }

  private convertToFileData(filename: string) {
    return {
      filename
    }
  }

  private appendFileWithRefToGlobalStore(fileData) {
    let savedFiles = this.angularDataService
      .getSavedFilesInDefinedDownloadDirectory()
      .filter(other => other.filename != fileData.filename);
    savedFiles.push(fileData);
    this.angularDataService.setSavedFilesInDefinedDownloadDirectory(savedFiles);
  }

  private appendFileWithRefToGlobalEditStore(fileData) {
    let savedFiles = this.angularDataService
      .getEditedFilesInDefinedDownloadDirectory()
      .filter(other => other.filename != fileData.filename);
    savedFiles.push(fileData);
    this.angularDataService.setEditedFilesInDefinedDownloadDirectory(savedFiles);
  }
  private appendFileWithRefToLocalStore(fileData, preserveOnLogout: boolean) {
    let savedFiles = this.savedFiles
      .filter(other => other.filename != fileData.filename);
    savedFiles.push(fileData);
    this.savedFiles = savedFiles;
    if(!preserveOnLogout) {
      this.appendFileWithRefToGlobalStore(fileData);
    }
  }
  private appendFileWithRefToLocalEditStore(fileData, preserveOnLogout: boolean) {
    let editedFiles = this.editedFiles
      .filter(other => other.filename != fileData.filename);
    editedFiles.push(fileData);
    this.editedFiles = editedFiles;
    if(!preserveOnLogout) {
      this.appendFileWithRefToGlobalEditStore(fileData);
    }
  }

  private async saveFileToDirectory<T extends FileDataTypeEssentials>(
    downloadParams: DownloadAttachmentHttpParams,
    fileInfo: T,
    blob,
    preserveOnLogout: boolean = false,
    forEdit: boolean) {
    try {
      if (!blob) {
        const response = await this.getFileFromServer(downloadParams)
        blob = response.body;
        const warningMessage = response.headers.get('Warning');
        if (warningMessage) {
          await this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
          return false;
        }
      }

      const filename = fileInfo.filename;
      const fileHandle = await this.angularDataService
        .getDefinedDownloadDirectoryHandle()
        .getFileHandle(filename, { "create": true });
      const stream = await fileHandle.createWritable({ "keepExistingData": false });
      await stream.truncate(0)
      await stream.write(blob)
      await stream.close()
      const file = await fileHandle.getFile();
      let thisFile = {
        ...fileInfo,
        "fileHandle": fileHandle,
        "initialLastModified": file.lastModified
      };
      // Filtering savedFiles for if there is a name collision because we are only enforcing
      // uniqueness for edited files, not merely viewed files.
      this.appendFileWithRefToLocalStore(thisFile, preserveOnLogout);
      if (forEdit) {
        this.appendFileWithRefToLocalEditStore(thisFile, preserveOnLogout);
      }
      return true;
    } catch (ex) {
      return false;
    }
  }

  private downloadFileAsLegacy(downloadParams: DownloadAttachmentHttpParams, overrideFilename: string) {
    let promise = this.getFileFromServer(downloadParams);
    return promise.then((resp) => {
      this.angularDataService.updateResponses(false);
      let message = resp.headers.get('Warning');
      if (message) {
        const translatedMessage = this.getTranslatedMessage(message);
        this.messageDialogBoxService.show(translatedMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        return false;
      } else {
        let filename = overrideFilename ? overrideFilename : this.getFilename(resp);
        let dllink = document.createElement('a');
        dllink.href = window.URL.createObjectURL(resp.body);
        dllink.setAttribute("download", filename);
        document.body.appendChild(dllink);
        dllink.click();
        document.body.removeChild(dllink);
        return true;
      }
    }).catch((error) => {
      this.angularDataService.updateResponses(false);
      let message = error.message || 'Unknown error'; 
      // Check if it's a server response with Warning header
      if (error && error.headers && error.headers.get('Warning')) {
        message = error.headers.get('Warning');
      }
      const translatedMessage = this.getTranslatedMessage(message);
      this.messageDialogBoxService.show(translatedMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
      return false;
    });
  }
  /**
   * Previously it was like downloadFileFromServer (method, name, fields, overrideFilename = null, preserveOnLogout = false)
   * @param downloadParams will now contain method, name and fields
   * @param overrideFilename same as before, if a filename is passed, it will be used instead of the filename comes from server
   * @param preserveOnLogout If false and secured file system is on, then the files downloaded in secured file system will be deleted once logout, otherwise will be kept
   * @param forEdit If secured file system is on, then it will keep the files in a edited store
   * @param fileInfo Detailed file info
   * @param afterSavingFileToDirectory Will be invoked once the files are downloaded
   * @returns 
   */
  public async downloadFileFromServer<T extends FileDataTypeEssentials>(
    downloadParams: DownloadAttachmentHttpParams,
    overrideFilename?: string,
    preserveOnLogout: boolean = false,
    forEdit?: boolean,
    fileInfo?: T,
    afterSavingFileToDirectory?: (forEdit: boolean) => any) {
    
    if (downloadParams.listContainer) {
      const recordCount = this.getRecordCountFromListContainer(downloadParams.fields, downloadParams.listContainer);
      if (recordCount > 20) {
        const response = await this.messageDialogBoxService.show(this.vari[0].REPORT_GENERATION_DELAY_CONFIRMATION, this.enums.MESSAGE_DIALOG_BOX.YESNO);
        if (response != this.enums.MESSAGE_DIALOG_BOX.YES) {
          return;
        }
      }
    }
    
    if (!(window as any).showDirectoryPicker || !this.isActivated()) {
      const successful = await this.downloadFileAsLegacy(downloadParams, overrideFilename);
      if (successful && afterSavingFileToDirectory) {
        afterSavingFileToDirectory(false);
      }
      return successful;
    } else {
      return this.downloadFileToDirectory(downloadParams, overrideFilename, preserveOnLogout, forEdit, fileInfo, afterSavingFileToDirectory);
    }
  }

  private getRecordCountFromListContainer(fields: any, listContainer: string): number {
    if (!fields || !listContainer) return 0;
    const recordList = fields[listContainer];
    return Array.isArray(recordList) ? recordList.length : 0;
  }

  /**
   * Previously like downloadFileAsDataFromServer (method, name, fields)
   * @param downloadParams will now contain method, name and fields
   * @returns 
   */
  public downloadFileAsDataFromServer(downloadParams: DownloadAttachmentHttpParams) {
    let promise = this.getFileFromServer(downloadParams);
    return promise.then((resp) => {
      this.angularDataService.updateResponses(false);
      let message = resp.headers.get('Warning');
      if (message) {
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        return null;
      } else {
        let filename = this.getFilename(resp);
        return {
          "filename": filename,
          "data": resp.body
        };
      }
    });
  }

  private getTranslatedMessage(messageKey: string): string {
    if (this.vari && this.vari[0] && this.vari[0][messageKey]) {
      return this.vari[0][messageKey];
    }
    return messageKey;
  }

}
