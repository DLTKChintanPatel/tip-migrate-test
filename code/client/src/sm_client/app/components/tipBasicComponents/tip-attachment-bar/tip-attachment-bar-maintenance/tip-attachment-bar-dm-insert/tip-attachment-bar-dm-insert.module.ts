import { NgModule  } from "@angular/core";
import { CommonModule } from '@angular/common';
import { TipAttachmentBarDmInsertComponent } from './tip-attachment-bar-dm-insert.component';
import { DmDocumentFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/dmDocumentFindForm/dmDocumentFindForm.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from '@angular/forms';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DmDocumentFindFormModule,
        TipAttributeDirectivesModule,
        TipAttachmentBarDmInsertComponent
    ],
    exports: [
        TipAttachmentBarDmInsertComponent
    ],
})
export class TipAttachmentBarDmInsertModule { }
