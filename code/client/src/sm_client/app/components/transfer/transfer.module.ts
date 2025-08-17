import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TransferComponent } from "./transfer.component";

// import { ComponentModule } from "../components.module";
import { FormsModule } from "@angular/forms";
import { provideHttpClient, withInterceptorsFromDi } from "@angular/common/http";
import { TipAttachmentBarModule } from "../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipInfoDrilldownModule } from "../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { transferState } from "./transfer.state";
import { UIRouterModule } from "@uirouter/angular";

@NgModule({ 
    declarations: [TransferComponent], 
    imports: [CommonModule,
        FormsModule,
        // ComponentModule,
        TipAttachmentBarModule,
        TipInfoDrilldownModule,
        UIRouterModule.forChild({
            states: [
                transferState
            ]
        })], providers: [provideHttpClient(withInterceptorsFromDi())] })
class TransferModule { }
export { TransferModule };