import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";
import {TipAttributeDirectivesModule} from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import {InternalCustSerialNumRelList} from "./internalCustSerialNumRelList.component";
// MIGRATION: State import disabled
// import {internalCustSerialNumRelListState} from [state file];
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GridModule],
    declarations: [InternalCustSerialNumRelList],})
class InternalCustSerialNumRelListModule { }

export { InternalCustSerialNumRelListModule };
