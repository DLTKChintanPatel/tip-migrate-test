import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TipDownloadFileComponent  } from './tip-download-file.component';

@NgModule({
    imports: [
        CommonModule,
        TipDownloadFileComponent
    ],
    exports: [
        TipDownloadFileComponent
    ]
})
export class TipDownloadFileModule { }
