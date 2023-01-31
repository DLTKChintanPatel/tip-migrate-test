import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { ExportLicenseListComponent } from "./exportLicenseList.component";
import { exportLicenseListState } from "./exportLicenseList.state";




@NgModule({
    declarations: [
        ExportLicenseListComponent
    ],
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        GridModule,
        UIRouterModule.forChild({
            states: [
                exportLicenseListState
            ]
        }),
    ]
})
class ExportLicenseListModule {};

export { ExportLicenseListModule };