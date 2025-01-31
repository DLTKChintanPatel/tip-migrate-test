import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { FindFormSaveQueryComponent } from "./findFormSaveQuery.component";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        BrowserModule,
    ],
    declarations: [
        FindFormSaveQueryComponent
    ],
    exports: [
        FindFormSaveQueryComponent
    ]
})
class FindFormSaveQueryModule { }

export { FindFormSaveQueryModule };