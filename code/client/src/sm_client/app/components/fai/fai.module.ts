import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { faiState } from "./fai.state";
import { FormsModule } from "@angular/forms";
import { GridModule } from "../tipBasicComponents/grid/grid.module";
import { FaiComponent } from "./fai.component";
import { TipAuditTrailModule } from "../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { FaiQueryModule } from "./faiQuery/faiQuery.module";
import { FaiListModule } from "./faiList/faiList.module";
import { FaiInspectModule } from "./faiInspect/faiInspect.module";
import { TipDownloadFileModule } from "../tipBasicComponents/tip-download-file/tip-download-file.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAuditTrailModule,
        GridModule,
        UIRouterModule.forChild({
            states: [faiState]
        }),
        FaiQueryModule,
        FaiListModule,
        FaiInspectModule,
        TipDownloadFileModule
    ],
    declarations: [FaiComponent],
})

class FaiModule {};
export { FaiModule };
