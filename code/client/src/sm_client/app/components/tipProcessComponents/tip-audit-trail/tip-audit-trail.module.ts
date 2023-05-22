import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TipAuditTrailComponent } from './tip-audit-trail.component';
import { GridModule } from '../../tipBasicComponents/grid/grid.module';
import { TipAttachmentBarModule } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { FormsModule } from '@angular/forms';
import { DxHtmlEditorModule } from 'devextreme-angular';



@NgModule({
  declarations: [
    TipAuditTrailComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    TipAttachmentBarModule,
    DxHtmlEditorModule
  ],
  exports: [
    TipAuditTrailComponent
  ]
})
export class TipAuditTrailModule { }
