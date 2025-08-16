import { Component, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RestService } from '../../common/dataservice/restService.service';

export interface AttachmentSettings {
  moduleType: string;
  businessUnit: string;
  attachmentGrp: number;
  maxAttachmentSize: number;
  allowProprietary: boolean;
  canShowProprietary: boolean;
  isViewOnly: boolean;
  useDmTemplate?: boolean;
  insertFileOnly?: boolean;
  viewingDoc?: boolean;
}

export interface AttachmentUploadDTO {
  moduleType: string;
  updateKind: string;
  attachmentGrp: number;
  atSn: number;
  atRev: number;
  filename: string;
  storeFile: string;
  businessUnit: string;
  storeDoc: string;
  dmsn: number;
  proprietary: string;
  dmsnBusinessUnit: string;
  docRev: string;
  docViewed: string;
  attachment: string;
}

export interface AttachmentFile {
  filename: string;
  filenameShort: string;
  atSn: number;
  atRev: number;
  businessUnit: string;
  proprietary: string;
  storeFile: string;
  storeDoc: string;
  attachmentGrp: number;
  isDmTemplate?: boolean;
}

@Component({
  selector: 'attachment-bar',
  templateUrl: './attachmentBar.html',
  styleUrls: ['./attachmentBar.css'],
    standalone: false
})
export class AttachmentBarComponent implements OnInit, OnDestroy {
  @Input() settings: AttachmentSettings;
  @Input() vari: any;
  @Output() saveParent = new EventEmitter<{attachmentGrp: number}>();

  attachments: AttachmentFile[] = [];
  listMenuStatus = { isopen: false };
  hasAttachments = false;
  canDoUpload = false;
  maintenanceType = '';
  showDelete = false;
  maintenanceMenuStatus = { isopen: false };

  private attachmentUploadDTO: AttachmentUploadDTO = {
    moduleType: '',
    updateKind: '',
    attachmentGrp: 0,
    atSn: 0,
    atRev: 0,
    filename: '',
    storeFile: '',
    businessUnit: '',
    storeDoc: '',
    dmsn: 0,
    proprietary: '',
    dmsnBusinessUnit: '',
    docRev: '',
    docViewed: '',
    attachment: ''
  };

  private inputElem: HTMLInputElement | null = null;
  private fileRef: File | null = null;
  private apiBaseUrl: string;

  constructor(
    private http: HttpClient,
    private restService: RestService
  ) {
    this.apiBaseUrl = this.restService.getUrl();
  }

  ngOnInit(): void {
    if (this.settings) {
      this.getFiles(this.settings);
    }
    
    // Watch for canDoUpload changes to trigger base64 conversion
    this.watchCanDoUpload();
  }

  private watchCanDoUpload(): void {
    let previousCanDoUpload = this.canDoUpload;
    const checkCanDoUpload = () => {
      if (this.canDoUpload && this.canDoUpload !== previousCanDoUpload) {
        previousCanDoUpload = this.canDoUpload;
        this.canDoUpload = false;
        this.convertToBase64();
      } else {
        previousCanDoUpload = this.canDoUpload;
      }
      setTimeout(checkCanDoUpload, 100);
    };
    checkCanDoUpload();
  }

  ngOnDestroy(): void {
    // Cleanup if needed
  }

  onToggle(open: boolean): void {
    this.maintenanceMenuStatus.isopen = open;
    if (!open) {
      this.closeMaintenanceMenu();
    }
  }

  closeMaintenanceMenu(): void {
    this.maintenanceMenuStatus.isopen = false;
    this.maintenanceType = '';
    this.showDelete = false;
  }

  okMaintenanceMenu(): void {
    if (this.maintenanceType === 'remove') {
      this.showDelete = true;
    } else if (this.maintenanceType === 'insert') {
      this.doInsert();
    }
  }

  selectFile(aFile: AttachmentFile): void {
    this.attachmentUploadDTO = { ...this.attachmentUploadDTO, ...aFile };
  }

  private doInsert(): void {
    this.canDoUpload = false;
    this.closeMaintenanceMenu();

    if (this.inputElem == null) {
      this.inputElem = document.createElement('INPUT') as HTMLInputElement;
      this.inputElem.setAttribute('type', 'file');
      this.inputElem.setAttribute('ng-model', 'file');
      this.inputElem.setAttribute('ng-change', 'uploadFileChecks()');

      this.inputElem.addEventListener('change', (evt: Event) => {
        const target = evt.target as HTMLInputElement;
        const selectedFiles = target.files;
        if (selectedFiles && selectedFiles.length > 0) {
          this.fileRef = selectedFiles[0];
          this.uploadFileChecks();
          target.value = '';
        }
      }, false);
    }
    this.inputElem.click();
  }

  uploadFileChecks(): void {
    if (!this.fileRef) {
      return;
    }

    if (this.fileRef.size > this.settings.maxAttachmentSize * 1048576) {
      this.showModal({
        modalHeader: 'Error:',
        modalMessage: `File size cannot exceed ${this.settings.maxAttachmentSize} MB`,
        canShowCancel: false,
        modalOkText: 'Ok',
        modalCancelText: 'Cancel'
      });
      this.fileRef = null;
      return;
    }

    const existingFile = this.attachments.find(att => att.filename === this.fileRef!.name);
    
    if (existingFile) {
      this.attachmentUploadDTO = { ...this.attachmentUploadDTO, ...existingFile };
      this.attachmentUploadDTO.updateKind = 'Update';

      this.showModal({
        modalHeader: 'Warning:',
        modalMessage: 'An existing attachment with that name already exists. Do you wish to update it?',
        canShowCancel: true,
        modalOkText: 'Ok',
        modalCancelText: 'Cancel'
      }).then((result) => {
        if (result === 'ok') {
          this.canDoUpload = true;
        } else {
          this.canDoUpload = false;
          this.fileRef = null;
        }
      });
      return;
    } else {
      this.attachmentUploadDTO.updateKind = 'Insert';
    }

    if (this.settings.allowProprietary && this.settings.canShowProprietary) {
      this.showModal({
        modalHeader: 'Warning:',
        modalMessage: 'Is this attachment considered "Proprietary" or "Export Restricted"?',
        canShowCancel: true,
        modalOkText: 'Yes',
        modalCancelText: 'No'
      }).then((result) => {
        this.attachmentUploadDTO.proprietary = result === 'ok' ? 'T' : 'F';
        this.canDoUpload = true;
      });
      return;
    } else {
      this.attachmentUploadDTO.proprietary = 'F';
      this.canDoUpload = true;
    }
  }

  private convertToBase64(): void {
    if (!this.fileRef) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      if (evt.target?.result) {
        const buffer = evt.target.result as ArrayBuffer;
        let binary = '';
        const bytes = new Uint8Array(buffer);
        const len = bytes.byteLength;
        for (let i = 0; i < len; i++) {
          binary += String.fromCharCode(bytes[i]);
        }
        this.attachmentUploadDTO.attachment = window.btoa(binary);
        this.uploadFile();
      }
    };
    reader.readAsArrayBuffer(this.fileRef);
  }

  private uploadFile(): void {
    if (!this.fileRef) return;

    this.attachmentUploadDTO.moduleType = this.settings.moduleType;
    this.attachmentUploadDTO.filename = this.fileRef.name;
    this.attachmentUploadDTO.attachmentGrp = this.settings.attachmentGrp;
    this.attachmentUploadDTO.storeFile = 'T';
    this.attachmentUploadDTO.storeDoc = 'F';
    this.attachmentUploadDTO.businessUnit = this.settings.businessUnit;
    this.attachmentUploadDTO.dmsnBusinessUnit = this.settings.businessUnit;
    this.attachmentUploadDTO.docViewed = 'F';

    const url = this.apiBaseUrl + 'updateAttachment';

    this.http.put<any>(url, this.attachmentUploadDTO).subscribe({
      next: (response) => {
        if (response.attachmentGrp != null && response.attachmentGrp > 0) {
          this.attachments = this.attachments.filter(att => att.filename !== this.attachmentUploadDTO.filename);
          
          this.attachmentUploadDTO.atSn = response.atSn;
          this.attachmentUploadDTO.atRev = response.atRev;
          const attachmentFile: AttachmentFile = {
            ...this.attachmentUploadDTO,
            filenameShort: this.attachmentUploadDTO.filename
          };
          this.attachments.push(attachmentFile);
          this.settings.attachmentGrp = response.attachmentGrp;
          
          this.attachments.forEach(element => {
            element.attachmentGrp = response.attachmentGrp;
          });
          
          this.saveParent.emit({attachmentGrp: response.attachmentGrp});
        } else {
          this.showModal({
            modalHeader: 'Error:',
            modalMessage: response.message,
            canShowCancel: false,
            modalOkText: 'Ok',
            modalCancelText: 'Cancel'
          });
        }
      },
      error: (error) => {
        console.error('Upload error:', error);
      }
    });
  }

  deleteFile(): void {
    this.attachmentUploadDTO.updateKind = 'Delete';
    this.attachmentUploadDTO.moduleType = this.settings.moduleType;
    this.closeMaintenanceMenu();
    
    const url = this.apiBaseUrl + 'updateAttachment';

    this.http.put<any>(url, this.attachmentUploadDTO).subscribe({
      next: (response) => {
        this.attachments = this.attachments.filter(att => att.filename !== this.attachmentUploadDTO.filename);
        
        this.attachments.forEach(element => {
          element.attachmentGrp = response.attachmentGrp;
        });

        if (this.hasAttachments) {
          this.settings.attachmentGrp = response.attachmentGrp;
        } else {
          this.settings.attachmentGrp = 0;
        }

        this.saveParent.emit({attachmentGrp: this.settings.attachmentGrp});
      },
      error: (error) => {
        console.error('Delete error:', error);
      }
    });
  }

  downloadFile(aFile: AttachmentFile): void {
    const url = this.apiBaseUrl + 'downloadAttachment';
    this.settings.viewingDoc = true;

    const form = document.createElement('form');
    form.method = 'POST';
    form.action = url;
    form.enctype = 'application/x-www-form-urlencoded';

    const addHiddenField = (name: string, value: any) => {
      const hiddenField = document.createElement('input');
      hiddenField.setAttribute('type', 'hidden');
      hiddenField.setAttribute('name', name);
      hiddenField.setAttribute('value', value.toString());
      form.appendChild(hiddenField);
    };

    addHiddenField('moduleType', this.settings.moduleType);
    addHiddenField('atSn', aFile.atSn);
    addHiddenField('atRev', aFile.atRev);
    addHiddenField('businessUnit', aFile.businessUnit);

    document.body.appendChild(form);
    form.submit();
    document.body.removeChild(form);
  }

  getFiles(settings: AttachmentSettings): void {
    const request = {
      moduleType: settings.moduleType,
      businessUnit: settings.businessUnit,
      attachmentGrp: settings.attachmentGrp,
      rStatus: 'A',
      atSn: 0,
      atRev: 0
    };

    const url = this.apiBaseUrl + 'getAttachmentList';

    this.http.put<AttachmentFile[]>(url, request).subscribe({
      next: (response) => {
        this.attachments = response;
        this.hasAttachments = this.attachments.length > 0;
      },
      error: (error) => {
        console.error('Get files error:', error);
      }
    });
  }

  private showModal(modalSettings: any): Promise<string> {
    return new Promise((resolve) => {
      const modalId = 'modal-' + Date.now();
      const modalHtml = `
        <div class="modal fade" id="${modalId}" tabindex="-1" role="dialog">
          <div class="modal-dialog modal-sm" role="document">
            <div class="modal-content">
              <div class="modal-header">
                <h4 class="modal-title">${modalSettings.modalHeader}</h4>
              </div>
              <div class="modal-body">${modalSettings.modalMessage}</div>
              <div class="modal-footer">
                <button type="button" class="btn btn-primary modal-ok">${modalSettings.modalOkText}</button>
                ${modalSettings.canShowCancel ? `<button type="button" class="btn btn-default modal-cancel">${modalSettings.modalCancelText}</button>` : ''}
              </div>
            </div>
          </div>
        </div>
      `;

      document.body.insertAdjacentHTML('beforeend', modalHtml);
      const modal = document.getElementById(modalId);
      
      if (modal) {
        const okButton = modal.querySelector('.modal-ok');
        const cancelButton = modal.querySelector('.modal-cancel');

        if (okButton) {
          okButton.addEventListener('click', () => {
            this.hideModal(modal);
            resolve('ok');
          });
        }

        if (cancelButton) {
          cancelButton.addEventListener('click', () => {
            this.hideModal(modal);
            resolve('cancel');
          });
        }

        // Show modal using Bootstrap
        (modal as any).modal({
          backdrop: 'static',
          keyboard: true
        });
      }
    });
  }

  private hideModal(modal: HTMLElement): void {
    (modal as any).modal('hide');
    setTimeout(() => {
      modal.remove();
    }, 300);
  }
}