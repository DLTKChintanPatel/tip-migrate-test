import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CmTypeRelApprovalGroupModule } from "./cmTypeRelApprovalGroupGenerated/cmTypeRelApprovalGroup.module";
import { CmTypeRelationsComponent } from './cmTypeRelations.component';
import { cmTypeRelationsState } from './cmTypeRelations.state';

@NgModule({
  imports: [
    CmTypeRelApprovalGroupModule,
    UIRouterModule.forChild({
      states: [
        cmTypeRelationsState
      ]
    }),
  ],
  declarations: [ CmTypeRelationsComponent ],
  entryComponents: []
})
class CmTypeRelationsModule { }

export { CmTypeRelationsModule };
