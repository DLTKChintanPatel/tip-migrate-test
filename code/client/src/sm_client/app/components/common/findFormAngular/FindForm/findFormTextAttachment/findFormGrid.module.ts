import { NgModule } from "@angular/core";
import { GridModule } from "../../../../tipBasicComponents/grid/grid.module";
import { FindFormTextAttachmentComponent } from "./findFormTextAttachment.component";

@NgModule({
    imports: [
        GridModule
    ],
    declarations: [FindFormTextAttachmentComponent],
    exports: [
        FindFormTextAttachmentComponent
    ]
})
class FindFormGridModule { }

export { FindFormGridModule };