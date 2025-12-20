import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { GtCertificationLetter }  from './gtCertificationLetter.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        TipDownloadFileModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
        // MIGRATION: GtCertificationLetter removed - now standalone component
    ],
})
class GtCertificationLetterModule { }

export { GtCertificationLetterModule };
