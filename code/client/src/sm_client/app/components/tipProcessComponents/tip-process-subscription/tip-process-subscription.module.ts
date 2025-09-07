import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { DxTextBoxModule } from "devextreme-angular";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipProcessSubscriptionComponent  } from './tip-process-subscription.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        LoginIdFindFormModule,
        DxTextBoxModule,
        TipProcessSubscriptionComponent  // Standalone component imported instead of declared
    ],
    declarations: [
        // Standalone components should not be declared in NgModules
    ],
    exports: [TipProcessSubscriptionComponent],
})
export class TipProcessSubscriptionModule {}