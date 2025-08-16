import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TipAttachmentBarDmInsertComponent } from './tip-attachment-bar-dm-insert.component';
import { DmDocumentFindFormModule } from '../../../../common/findFormAngular/dmDocumentFindForm/dmDocumentFindForm.module';
import { TipAttributeDirectivesModule } from '../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from '@angular/forms';



@NgModule({
  declarations: [
    TipAttachmentBarDmInsertComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    DmDocumentFindFormModule,
    TipAttributeDirectivesModule,
  ],
  exports: [
    TipAttachmentBarDmInsertComponent
  ]
})
export class TipAttachmentBarDmInsertModule { }
