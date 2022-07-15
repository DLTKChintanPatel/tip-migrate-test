import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { DxTextBoxModule } from "devextreme-angular";
import { LoginIdFindFormModule } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { ApqSubscriptionComponent } from "./apqSubscription.component";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        LoginIdFindFormModule,
        DxTextBoxModule
    ],
    declarations: [ApqSubscriptionComponent],
    exports: [ApqSubscriptionComponent]
})
export class ApqSubscriptionModule {}