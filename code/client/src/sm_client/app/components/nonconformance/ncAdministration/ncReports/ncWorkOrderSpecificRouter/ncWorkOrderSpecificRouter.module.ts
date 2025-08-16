import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { WorkOrderFindFormModule } from '../../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module';
import { TipDownloadFileModule } from '../../../../tipBasicComponents/tip-download-file/tip-download-file.module';
import { NcWorkOrderSpecificRouter }  from './ncWorkOrderSpecificRouter.component';
import { ncWorkOrderSpecificRouterState } from './ncWorkOrderSpecificRouter.state';

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    CommonModule,
    WorkOrderFindFormModule,
    UIRouterModule.forChild({
      states: [
        ncWorkOrderSpecificRouterState
      ]
    }),
  ],
  declarations: [ NcWorkOrderSpecificRouter ],
  
})
class NcWorkOrderSpecificRouterModule { }

export { NcWorkOrderSpecificRouterModule };
