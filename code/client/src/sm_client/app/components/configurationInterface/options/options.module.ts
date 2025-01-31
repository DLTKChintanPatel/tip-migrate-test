


import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxRadioGroupModule, DxSelectBoxModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { NotificationTemplateFindFormModule } from "../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { OptionsComponent } from "./options.component";
import { optionsState } from "./options.state";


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
        UIRouterModule.forChild({
            states: [
                optionsState
            ]
        }),
    ],
    declarations: [ OptionsComponent ]
})

export class OptionsModule {};