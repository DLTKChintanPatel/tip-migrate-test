import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { tcmTransactionInState } from "./tcmTransactionIn.state";
import { CommonModule } from "@angular/common";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { FormsModule } from "@angular/forms";
import { TcmTransactionInComponent } from "./tcmTransactionIn.component";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
        TipAttachmentBarModule,
        UIRouterModule.forChild({
            states: [tcmTransactionInState]
        })
    ],
    declarations: [TcmTransactionInComponent]
})
export class TcmTransactionInModule{};