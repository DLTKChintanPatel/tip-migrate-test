import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FileFormComponent } from "./fileForm.component";
import { NgxDropzoneModule } from 'ngx-dropzone';

@NgModule({
    imports: [
        CommonModule,
        NgxDropzoneModule
    ],
    declarations: [FileFormComponent],
    exports: [
        FileFormComponent
    ],
})
class FileFormModule { }

export { FileFormModule };