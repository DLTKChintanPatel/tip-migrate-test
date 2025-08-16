import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { ContractFindFormModule } from "../../../../../common/findFormAngular/contractFindForm/contractFindForm.module";
import { FactoryFindFormModule } from "../../../../../common/findFormAngular/factoryFindForm/factoryFindForm.module";
import { LocationFindFormModule } from "../../../../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { ProgramFindFormModule } from "../../../../../common/findFormAngular/programFindForm/programFindForm.module";
import { ProjectFindFormModule } from "../../../../../common/findFormAngular/projectFindForm/projectFindForm.module";
import { WorkCenterFindFormModule } from "../../../../../common/findFormAngular/workCenterFindForm/workCenterFindForm.module";
import { WorkOrderFindFormModule } from "../../../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { TipDateFieldModule } from "../../../../../tipBasicComponents/tip-date-field/tip-date-field.module";
import { TipDownloadFileModule } from "../../../../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { TipTreeListModule } from "../../../../../tipBasicComponents/tip-tree-list/tip-tree-list.module";
import { OutByEmployeeComponent } from "./outByEmployee.component";
import { outByEmployeeState } from "./outByEmployee.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        GridModule,
        TipTreeListModule,
        TipAttributeDirectivesModule,
        DxHtmlEditorModule,
        TipDownloadFileModule,
        TipDateFieldModule,
        UIRouterModule.forChild({
            states: [
                outByEmployeeState,
            ],
        }),
        FactoryFindFormModule,
        LocationFindFormModule,
        ContractFindFormModule,
        WorkOrderFindFormModule,
        ProgramFindFormModule,
        WorkCenterFindFormModule,
        ProjectFindFormModule,
    ],
    declarations: [OutByEmployeeComponent]
})

export class OutByEmployeeModule {  }