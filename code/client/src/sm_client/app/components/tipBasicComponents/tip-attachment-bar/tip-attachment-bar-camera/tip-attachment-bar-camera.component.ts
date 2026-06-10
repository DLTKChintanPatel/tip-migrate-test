import { Component, input, output, viewChild, signal, ChangeDetectionStrategy, OnDestroy, TemplateRef } from '@angular/core';
import { TipAttachmentSettings } from '../tip-attachment-bar.component';
import $log from 'hlog'
import { removeNegativeTabIndexFromExistingModals } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipAttachmentBarService } from '../tip-attachment-bar.service';
import { ExtendedTipAttachment } from '../tip-attachment-bar-core.component';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { first } from 'rxjs/operators'
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export type TipCameraAttachmentRef = {
  name: string,
  fileData: any
}

type TipCameraBarState = {
  useFallback: boolean
  showVideo: boolean;
  showImage: boolean;
  recording: boolean;
  captured: boolean;
}

@Component({
  selector: 'tip-attachment-bar-camera',
  templateUrl: './tip-attachment-bar-camera.component.html',
  styleUrls: ['./tip-attachment-bar-camera.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ]
})
export class TipAttachmentBarCameraComponent implements OnDestroy {

  // ✨ Signal inputs (backward compatible)
  lang = input<any>();
  settings = input<TipAttachmentSettings>();
  uniqueId = input<string>();
  attachments = input<ExtendedTipAttachment[]>();

  // ✨ Signal outputs (backward compatible)
  saveAttachment = output<ExtendedTipAttachment>();
  onOpen = output<any>();

  // ✨ Signal ViewChild
  cameraModal = viewChild<TemplateRef<any>>('cameraModal');

  // ✨ Internal state as signals
  state = signal<TipCameraBarState>({
    "showImage": false,
    "showVideo": false,
    "recording": false,
    "captured": false,
    "useFallback": false
  });
  modalInput = signal("");
  selectedDevice = signal<any>(null);
  devices = signal<any[]>([]);
  recordedUrl = signal<string>(null);

  recordVideo: any;
  previewVideo: any;
  imageCanvas: any;
  isCameraAvailable: boolean;
  recorder: any;
  currentStream: any;
  fileData: any;
  restoreTabIndex: Function;
  modalRef: BsModalRef;

  constructor(private attachmentService: TipAttachmentBarService, private bsModalService: BsModalService) {
    this.isCameraAvailable = window.location.protocol == 'https:' || window.location.hostname == 'localhost' || window.location.hostname == '127.0.0.1';
    this.setDefaults();
  }

  ngOnDestroy(): void {
    this.cleanup();
    if (this.restoreTabIndex) {
      this.restoreTabIndex();
    }
  }

  setDefaults() {
    this.modalInput.set("");
    this.devices.set([]);
    this.recorder = null;
    this.currentStream = null;
    this.fileData = null;
    this.selectedDevice.set(null);
    this.recordedUrl.set(null);
    this.state.set({
      "showImage": false,
      "showVideo": false,
      "recording": false,
      "captured": false,
      "useFallback": false
    });
  }

  startRecord() {
    if (this.state().useFallback) {
      this.startRecordForFallback();
    } else {
      this.startRecordByDevice();
    }
  }

  startRecordForFallback() {
    let fileElem = document.createElement("INPUT");
    fileElem.setAttribute('type', 'file');
    fileElem.setAttribute('accept', 'video/*;capture=camcorder');
    fileElem.addEventListener('change', (evt: any) => {
      fileElem.remove();
      const fileData = evt.target.files[0];
      if (fileData) {
        this.modalInput.set(fileData.name);
        let suffixes = ['.png', '.jpg', '.jpeg'];
        let matches = suffixes.filter(suffix => {
          let index = fileData.name.indexOf(suffix);
          let uppercaseIndex = fileData.name.indexOf(suffix.toUpperCase());
          return ((index != -1) && (index == fileData.name.length - suffix.length)) || ((uppercaseIndex != -1) && (uppercaseIndex == fileData.name.length - suffix.length));
        });
        if (matches.length > 0) {
          this.state.update(s => ({ ...s, showVideo: false, showImage: false, captured: true }));
        } else {
          this.recordedUrl.set(URL.createObjectURL(fileData));
          this.state.update(s => ({ ...s, showImage: false, showVideo: true, captured: true }));
          this.recordVideo.src = this.recordedUrl();
          this.recordVideo.load();
          this.recordVideo.play();
        }
      }
    }, false);
    fileElem.click();
  }

  startRecordByDevice() {
    // TODO: Fix hlog usage - $log.info('clicked start record');
    if (!this.recorder) {
      // TODO: Fix hlog usage - $log.info('starting record');
      this.recorder = new MediaRecorder(this.currentStream, { "mimeType": 'video/webm' });
      let data = [];
      let handleRecordStop = () => {
        // TODO: Fix hlog usage - $log.info('handling record stop');
        if (this.recorder) {
          // TODO: Fix hlog usage - $log.info('actually handling record stop');
          this.fileData = new Blob(data, { "type": 'video/webm' });
          const currentRecordedUrl = this.recordedUrl();
          if (currentRecordedUrl) {
            URL.revokeObjectURL(currentRecordedUrl);
          }
          this.recordedUrl.set(URL.createObjectURL(this.fileData));
          this.state.update(s => ({ ...s, showImage: false, showVideo: true, captured: true }));
          this.recorder = null;
          this.recordVideo.src = this.recordedUrl();
          this.recordVideo.load();
          this.recordVideo.play();
        }
        this.state.update(s => ({ ...s, recording: false }));
      };
      this.recorder.onstop = handleRecordStop;
      this.recorder.onerror = handleRecordStop;
      this.recorder.ondataavailable = (e) => {
        data.push(e.data);
      };
      this.state.update(s => ({ ...s, recording: true }));
      this.recorder.start();
    }
  }

  stopRecord() {
    // TODO: Fix hlog usage - $log.info('clicked stop record');
    if (this.recorder && this.recorder.state == 'recording') {
      // TODO: Fix hlog usage - $log.info('stopping record');
      this.recorder.stop();
    }
  }

  imageCapture() {
    let context = this.imageCanvas.getContext('2d');
    // TODO: Fix hlog usage - $log.info('clicked capture');
    if (this.recorder && this.recorder.state == 'recording') {
      // TODO: Fix hlog usage - $log.info('stopping preexisting record');
      let oldRecorder = this.recorder;
      this.recorder = null;
      oldRecorder.stop();
    }
    this.state.update(s => ({ ...s, showImage: true, showVideo: false, captured: true }));
    context.drawImage(this.previewVideo, 0, 0, this.imageCanvas.width, this.imageCanvas.height);
  }

  cleanup() {
    const currentRecordedUrl = this.recordedUrl();
    if (currentRecordedUrl) {
      URL.revokeObjectURL(currentRecordedUrl);
    }
    if (this.previewVideo && this.previewVideo.srcObject) {
      this.previewVideo.srcObject.getVideoTracks().forEach((track) => {
        track.stop();
      });
    }
  }

  deviceChange() {
    const currentDevice = this.selectedDevice();
    if (currentDevice && currentDevice.deviceId) {
      this.cleanup();
      setTimeout(() => {
        navigator.mediaDevices
          .getUserMedia({ "video": { "deviceId": { "exact": currentDevice.deviceId } } })
          .then((stream) => {
            // TODO: Fix hlog usage - $log.info('got user media!');
            this.previewVideo.srcObject = stream;
            this.currentStream = stream;
            this.previewVideo.onloadmetadata = (e) => {
              this.previewVideo.play();
            };
          }).catch((error) => {
            // TODO: Fix hlog usage - $log.info('rejected', error);
          });
      });
    }
  }

  enumerateAllVideoMediaDevices() {
    navigator.mediaDevices.getUserMedia({ "video": true }).then((fullStream) => {
      navigator.mediaDevices.enumerateDevices().then(devices => {
        const videoDevices = devices.filter(device => device.kind == "videoinput");
        this.devices.set(videoDevices);
        this.selectedDevice.set(videoDevices ? (videoDevices.length > 0 ? videoDevices[0] : null) : null);
        for (let track of fullStream.getTracks()) {
          track.stop();
        }
        this.deviceChange();
      });
    });
  }

  openModal() {
    this.restoreTabIndex = removeNegativeTabIndexFromExistingModals();
    const modalTemplate = this.cameraModal();
    this.modalRef = this.bsModalService.show(modalTemplate, {
      class: "modal-md camera-modal-dialog",
      keyboard: true,
      ignoreBackdropClick: true,
      animated: false,
    });
    this.modalRef.onHidden
      .pipe(first())
      .subscribe(() => {
        this.cleanup();
        if (this.restoreTabIndex) {
          this.restoreTabIndex();
        }
        this.restoreTabIndex = null;
      });
    this.onOpen.emit(undefined);
  }

  setModalChildComponents() {
    const currentUniqueId = this.uniqueId();
    this.imageCanvas = document.getElementById(currentUniqueId + "imageCanvas");
    this.previewVideo = document.getElementById(currentUniqueId + "previewVideo");
    this.recordVideo = document.getElementById(currentUniqueId + "recordVideo");
  }

  captureImage() {
    this.openModal();
    setTimeout(() => {
      this.setDefaults();
      this.setModalChildComponents();
      this.devices.set([]);
      if (navigator && navigator.mediaDevices && navigator.mediaDevices.getUserMedia && navigator.mediaDevices.enumerateDevices) {
        this.enumerateAllVideoMediaDevices();
      } else {
        this.state.update(s => ({ ...s, useFallback: true }));
      }
    }, 200)
  }

  okButtonClicked() {
    this.modalRef.hide();
    let fileName = this.modalInput();
    let suffixes = ['.png', '.jpg', '.jpeg', '.webm', '.mov'];
    let matches = suffixes.filter(suffix => {
      let index = fileName.indexOf(suffix);
      let uppercaseIndex = fileName.indexOf(suffix.toUpperCase());
      return ((index != -1) && (index == fileName.length - suffix.length)) || ((uppercaseIndex != -1) && (uppercaseIndex == fileName.length - suffix.length));
    });
    if (!this.fileData) {
      this.imageCanvas.toBlob((blob) => {
        this.fileData = blob;
        if (matches.length == 0) {
          if (navigator.platform != "iPad" && navigator.platform != "iPhone" && navigator.platform != "iPod") {
            fileName = fileName + '.png';
          } else {
            fileName = fileName + '.jpg';
          }
        }
        this.uploadAttachment(this.fileData, fileName);
      });
    } else {
      if (matches.length == 0) {
        if (navigator.platform != "iPad" && navigator.platform != "iPhone" && navigator.platform != "iPod") {
          fileName = fileName + '.webm';
        } else {
          fileName = fileName + '.mov';
        }
      }
      this.uploadAttachment(this.fileData, fileName);
    }
  }

  uploadAttachment(fileData, filename) {
    const currentSettings = this.settings();
    const currentLang = this.lang();
    const currentAttachments = this.attachments();
    this.attachmentService.uploadFileChecks(
      true,
      null,
      { name: filename, fileData: fileData },
      currentSettings,
      currentLang,
      currentAttachments,
      (attachment) => this.saveAttachment.emit(attachment)
    );
  }

  cancelButtonClicked() {
    this.modalRef.hide();
  }

}
