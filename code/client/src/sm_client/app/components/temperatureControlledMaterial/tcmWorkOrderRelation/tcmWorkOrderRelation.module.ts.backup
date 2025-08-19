import { TipDownloadFileModule } from './../../tipBasicComponents/tip-download-file/tip-download-file.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TcmWorkOrderRelationComponent } from './tcmWorkOrderRelation.component'
// MIGRATION: UI-Router import disabled during Angular Router migration
// import { UIRouterModule } from '@uirouter/angular';
// MIGRATION: State files will be converted to Angular Router routes
// import { tcmWorkOrderRelationState } from ...;
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from '@angular/forms';
import { TcmWorkOrderRelationListModule } from "./tcmWorkOrderRelationList/tcmWorkOrderRelationList.module";
import { WorkOrderFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module';

@NgModule({
    imports: [ 
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        TipDownloadFileModule,
        WorkOrderFindFormModule,
        // MIGRATION: UI-Router state disabled during Angular Router migration
        // UIRouterModule.forChild({ states: [] }),
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        TcmWorkOrderRelationListModule
    ],
    declarations: [TcmWorkOrderRelationComponent],
    
})
class TcmWorkOrderRelationModule { }
export { TcmWorkOrderRelationModule };