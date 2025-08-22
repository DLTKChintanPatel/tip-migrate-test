import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { RiLabel } from "./riLabel.component";
import { RiLabelService } from "./riLabel.service";
// import { TipDownloadFileModule } from './riLabel.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        RiLabel,
    ],
    exports: [RiLabel],
    providers: [RiLabelService],
})
export class RiLabelModule {}

