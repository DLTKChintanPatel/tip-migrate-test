import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { TipAttachmentSettings } from '../tip-attachment-bar.component';
import $log from 'hlog'
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipAttachmentBarService } from '../tip-attachment-bar.service';
import { ExtendedTipAttachment } from '../tip-attachment-bar-core.component';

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
  styleUrls: ['./tip-attachment-bar-camera.component.scss']
})
export class TipAttachmentBarCameraComponent implements OnInit {

  @Input() vari: any;
  @Input() settings: TipAttachmentSettings;
  @Input() attachments: ExtendedTipAttachment[];
  @Output() saveAttachment = new EventEmitter<ExtendedTipAttachment>();
  @Output() onOpen = new EventEmitter<any>();

  @ViewChild('imageCanvas') imageCanvas: ElementRef;
  @ViewChild('recordVideo') recordVideo: ElementRef;
  @ViewChild('previewVideo') previewVideo: ElementRef;
  @ViewChild('cameraModal') cameraModal: ElementRef;

  isCameraAvailable: boolean;
  state: TipCameraBarState;
  recordedUrl: string;
  modalInput: string;
  selectedDevice: any;
  devices: any[];
  recorder: any;
  currentStream: any;
  fileData: any;

  constructor(private attachmentService: TipAttachmentBarService) {
    this.isCameraAvailable = window.location.protocol == 'https:' || window.location.hostname == 'localhost' || window.location.hostname == '127.0.0.1';
    this.setDefaults();
  }

  setDefaults() {
    this.modalInput = "";
    this.devices = [];
    this.recorder = null;
    this.currentStream = null;
    this.fileData = null;
    this.selectedDevice = null;
    this.recordedUrl = null;
    this.state = {
      "showImage": false,
      "showVideo": false,
      "recording": false,
      "captured": false,
      "useFallback": false
    };
  }

  ngOnInit(): void {
  }

  startRecord() {
    if (this.state.useFallback) {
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
        this.modalInput = fileData.name;
        let suffixes = ['.png', '.jpg', '.jpeg'];
        let matches = suffixes.filter(suffix => {
          let index = fileData.name.indexOf(suffix);
          let uppercaseIndex = fileData.name.indexOf(suffix.toUpperCase());
          return ((index != -1) && (index == fileData.name.length - suffix.length)) || ((uppercaseIndex != -1) && (uppercaseIndex == fileData.name.length - suffix.length));
        });
        if (matches.length > 0) {
          this.state.showVideo = false;
          this.state.showImage = false;
          this.state.captured = true;
        } else {
          this.recordedUrl = URL.createObjectURL(fileData);
          this.state.showImage = false;
          this.state.showVideo = true;
          this.state.captured = true;
          this.recordVideo.nativeElement.src = this.recordedUrl;
          this.recordVideo.nativeElement.load();
          this.recordVideo.nativeElement.play();
        }
      }
    }, false);
    fileElem.click();
  }

  startRecordByDevice() {
    $log.info('clicked start record');
    if (!this.recorder) {
      $log.info('starting record');
      this.recorder = new MediaRecorder(this.currentStream, { "mimeType": 'video/webm' });
      let data = [];
      let handleRecordStop = () => {
        $log.info('handling record stop');
        if (this.recorder) {
          $log.info('actually handling record stop');
          this.fileData = new Blob(data, { "type": 'video/webm' });
          if (this.recordedUrl) {
            URL.revokeObjectURL(this.recordedUrl);
          }
          this.recordedUrl = URL.createObjectURL(this.fileData);
          this.state.showImage = false;
          this.state.showVideo = true;
          this.state.captured = true;
          this.recorder = null;
          this.recordVideo.nativeElement.src = this.recordedUrl;
          this.recordVideo.nativeElement.load();
          this.recordVideo.nativeElement.play();
        }
        this.state.recording = false;
      };
      this.recorder.onstop = handleRecordStop;
      this.recorder.onerror = handleRecordStop;
      this.recorder.ondataavailable = (e) => {
        data.push(e.data);
      };
      this.state.recording = true;
      this.recorder.start();
    }
  }

  stopRecord() {
    $log.info('clicked stop record');
    if (this.recorder && this.recorder.state == 'recording') {
      $log.info('stopping record');
      this.recorder.stop();
    }
  }

  imageCapture() {
    let context = this.imageCanvas.nativeElement.getContext('2d');
    $log.info('clicked capture');
    if (this.recorder && this.recorder.state == 'recording') {
      $log.info('stopping preexisting record');
      let oldRecorder = this.recorder;
      this.recorder = null;
      oldRecorder.stop();
    }
    this.state.showImage = true;
    this.state.showVideo = false;
    this.state.captured = true;
    context.drawImage(this.previewVideo.nativeElement, 0, 0, this.imageCanvas.nativeElement.width, this.imageCanvas.nativeElement.height);
  }

  cleanup() {
    if (this.recordedUrl) {
      URL.revokeObjectURL(this.recordedUrl);
    }
    if (this.previewVideo.nativeElement.srcObject) {
      this.previewVideo.nativeElement.srcObject.getVideoTracks().forEach((track) => {
        track.stop();
      });
    }
  }

  deviceChange() {
    if (this.selectedDevice && this.selectedDevice.deviceId) {
      this.cleanup();
      setTimeout( () => {
        navigator.mediaDevices
          .getUserMedia({ "video": { "deviceId": { "exact": this.selectedDevice.deviceId } } })
          .then((stream) => {
            $log.info('got user media!');
            this.previewVideo.nativeElement.srcObject = stream;
            this.currentStream = stream;
            this.previewVideo.nativeElement.onloadmetadata = (e) => {
              this.previewVideo.nativeElement.play();
            };
          }).catch( (error) => {
            $log.info('rejected', error);
          });
      });
    }
  }

  enumerateAllVideoMediaDevices() {
    navigator.mediaDevices.getUserMedia({ "video": true }).then((fullStream) => {
      navigator.mediaDevices.enumerateDevices().then(devices => {
        this.devices = devices.filter(device => device.kind == "videoinput");
        this.selectedDevice = this.devices ? (this.devices.length > 0 ? this.devices[0] : null) : null;
        for (let track of fullStream.getTracks()) {
          track.stop();
        }
        this.deviceChange();
      });
    });
  }

  captureImage() {
    this.setDefaults();
    this.devices = [];
    if (navigator && navigator.mediaDevices && navigator.mediaDevices.getUserMedia && navigator.mediaDevices.enumerateDevices) {
      this.enumerateAllVideoMediaDevices();
    } else {
      this.state.useFallback = true;
    }
    showModal(this.cameraModal.nativeElement);
    this.onOpen.emit();
  }

  okButtonClicked() {
    this.cleanup();
    hideModal(this.cameraModal.nativeElement)
    let fileName = this.modalInput;
    let suffixes = ['.png', '.jpg', '.jpeg', '.webm', '.mov'];
    let matches = suffixes.filter(suffix => {
      let index = fileName.indexOf(suffix);
      let uppercaseIndex = fileName.indexOf(suffix.toUpperCase());
      return ((index != -1) && (index == fileName.length - suffix.length)) || ((uppercaseIndex != -1) && (uppercaseIndex == fileName.length - suffix.length));
    });
    if (!this.fileData) {
      this.imageCanvas.nativeElement.toBlob((blob) => {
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
    this.attachmentService.uploadFileChecks(
      true,
      null,
      {name: filename, fileData: fileData},
      this.settings,
      this.vari,
      this.attachments,
      (attachment) => this.saveAttachment.emit(attachment)
    );
  }

  cancelButtonClicked() {
    this.cleanup();
    hideModal(this.cameraModal.nativeElement)
  }

}
