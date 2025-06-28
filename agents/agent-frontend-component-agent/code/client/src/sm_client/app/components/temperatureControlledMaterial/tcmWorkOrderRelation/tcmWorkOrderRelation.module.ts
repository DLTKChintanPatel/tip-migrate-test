import { TipDownloadFileModule } from './../../tipBasicComponents/tip-download-file/tip-download-file.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TcmWorkOrderRelationComponent } from './tcmWorkOrderRelation.component'
import { UIRouterModule } from '@uirouter/angular';
import { tcmWorkOrderRelationState } from './tcmWorkOrderRelation.state';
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
        UIRouterModule.forChild({
            states: [
                tcmWorkOrderRelationState
            ]
        }),
        TcmWorkOrderRelationListModule
    ],
    declarations: [TcmWorkOrderRelationComponent],
    
})
class TcmWorkOrderRelationModule { }
export { TcmWorkOrderRelationModule };