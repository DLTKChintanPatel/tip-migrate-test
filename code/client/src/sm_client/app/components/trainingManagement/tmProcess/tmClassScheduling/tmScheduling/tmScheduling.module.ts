import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { tmSchedulingState } from "./tmScheduling.state";
import { TmSchedulingComponent } from "./tmScheduling.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { ExpiredSkillSearchFormModule } from "src/sm_client/app/components/common/findFormAngular/expiredSkillSearchForm/expiredSkillSearchForm.module";
import { PersonnelIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/personnelIdFindForm/personnelIdFindForm.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DxTextBoxModule } from "devextreme-angular";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        ExpiredSkillSearchFormModule,
        PersonnelIdFindFormModule,
        TipAttributeDirectivesModule,
        DxTextBoxModule,
        UIRouterModule.forChild({
          states: [tmSchedulingState]
        }),
    ],
    declarations: [TmSchedulingComponent],
})
export class TmSchedulingModule {}