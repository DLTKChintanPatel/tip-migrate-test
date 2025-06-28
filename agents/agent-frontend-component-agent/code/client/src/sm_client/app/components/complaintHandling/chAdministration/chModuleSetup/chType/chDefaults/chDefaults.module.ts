import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ManufacturerFindFormModule } from "src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.module";
import { ChDefaultsComponent } from "./chDefaults.component";
import { chDefaultsState } from "./chDefaults.state";

@NgModule({
    imports: [
        CommonModule,
        ManufacturerFindFormModule,
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                chDefaultsState
            ],
        }),
    ],
    declarations: [ChDefaultsComponent]
})

class ChDefaultsModule {  }

export { ChDefaultsModule };