import { Component, Input, OnInit } from '@angular/core';
import { TipAttachmentSettings } from '../tip-attachment-bar.component';

@Component({
  selector: 'tip-attachment-bar-camera',
  templateUrl: './tip-attachment-bar-camera.component.html',
  styleUrls: ['./tip-attachment-bar-camera.component.scss']
})
export class TipAttachmentBarCameraComponent implements OnInit {

  @Input() settings: TipAttachmentSettings;
  isCameraAvailable: boolean;

  constructor() {
    this.isCameraAvailable = window.location.protocol == 'https:' || window.location.hostname == 'localhost' || window.location.hostname == '127.0.0.1';
  }

  ngOnInit(): void {
  }

  captureImage() {

  }

}
