import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TipAttachmentBarComponent } from './tip-attachment-bar.component';
import { DxPopoverModule, DxPopupModule } from 'devextreme-angular';
import { TipAttachmentBarMaintenanceComponent } from './tip-attachment-bar-maintenance/tip-attachment-bar-maintenance.component';
import { FormsModule } from '@angular/forms';
import { TipAttachmentBarLinkUrlComponent } from './tip-attachment-bar-maintenance/tip-attachment-bar-link-url/tip-attachment-bar-link-url.component';
import { TipAttachmentBarCameraComponent } from './tip-attachment-bar-camera/tip-attachment-bar-camera.component';
import { TipAttachmentBarListComponent } from './tip-attachment-bar-list/tip-attachment-bar-list.component';
import { TipAttachmentBarContentComponent } from './tip-attachment-bar-content/tip-attachment-bar-content.component';
import { TipAttachmentBarCoreComponent } from './tip-attachment-bar-core.component';



@NgModule({
  declarations: [
    TipAttachmentBarComponent,
    TipAttachmentBarMaintenanceComponent,
    TipAttachmentBarLinkUrlComponent,
    TipAttachmentBarCameraComponent,
    TipAttachmentBarListComponent,
    TipAttachmentBarContentComponent,
    TipAttachmentBarCoreComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    DxPopoverModule,
    DxPopupModule,
  ],
  exports: [
    TipAttachmentBarComponent
  ]
})
export class TipAttachmentBarModule { }
