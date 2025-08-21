import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceFormViewComponent  } from './genericCodeMaintenanceFormView.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        TipAttributeDirectivesModule,
        RouterModule,
        GenericCodeMaintenanceFormViewComponent
    ],
    exports: [GenericCodeMaintenanceFormViewComponent]
})
class GenericCodeMaintenanceFormViewModule { }

export { GenericCodeMaintenanceFormViewModule };
