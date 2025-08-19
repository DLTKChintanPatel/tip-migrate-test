


import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DxRadioGroupModule, DxSelectBoxModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { NotificationTemplateFindFormModule } from "../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { OptionsComponent } from "./options.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { optionsState } from ...;


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        GridModule,
        TipAttributeDirectivesModule,
        NotificationTemplateFindFormModule,
        DxSelectBoxModule,
        DxRadioGroupModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ OptionsComponent ]
})

export class OptionsModule {};