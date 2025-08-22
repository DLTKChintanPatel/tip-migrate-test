import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { TipSfeClockComponent } from "./tipSfeClock.component";
import { TipTwoPaneFormModule } from '../tipTwoPaneForm/tipTwoPaneForm.module';
import { NonconformanceFindFormModule } from '../findFormAngular/nonconformanceFindForm/nonconformanceFindForm.module';
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipSfeIncompleteOperationModule } from '../tipSfeIncompleteOperation/tipSfeIncompleteOperation.module';

@NgModule({
    imports: [
        CommonModule,
        BrowserModule,
        FormsModule,
        TipTrimSpaceModule,
        TipTwoPaneFormModule,
        NonconformanceFindFormModule,
        GridModule,
        TipSfeIncompleteOperationModule,
        TipSfeClockComponent
    ],
    exports: [
        TipSfeClockComponent
    ],
})
class TipSfeClockModule { }

export { TipSfeClockModule };
