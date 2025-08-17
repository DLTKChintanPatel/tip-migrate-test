import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { LoginIdFindFormModule } from "../../../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { EmailIntegrationEventViewerComponent } from "./emailIntegrationEventViewer.component";
import { emailIntegrationEventViewerState } from "./emailIntegrationEventViewer.state";
import { TipDateFieldModule } from "../../../../../tipBasicComponents/tip-date-field/tip-date-field.module";



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        GridModule,
        LoginIdFindFormModule,
        TipAttributeDirectivesModule,
        TipDateFieldModule,
        UIRouterModule.forChild({
            states: [
                emailIntegrationEventViewerState
            ]
        }),
    ],
    declarations: [ EmailIntegrationEventViewerComponent ]
})

export class EmailIntegrationEventViewerModule {};