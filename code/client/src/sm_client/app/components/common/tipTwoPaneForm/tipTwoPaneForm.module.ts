import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TipTwoPaneFormComponent } from "./tipTwoPaneForm.component";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        TipTwoPaneFormComponent
    ],
    exports: [
        TipTwoPaneFormComponent
    ],
})
class TipTwoPaneFormModule { }

export { TipTwoPaneFormModule };