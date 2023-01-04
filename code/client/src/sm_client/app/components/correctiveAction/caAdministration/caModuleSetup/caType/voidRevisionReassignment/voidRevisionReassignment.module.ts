import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { CaTypeVoidRevisionReassignment } from "./voidRevisionReassignment.component";
import { caTypeVoidRevisionReassignmentState } from "./voidRevisionReassignment.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        caTypeVoidRevisionReassignmentState
      ]
    }),
  ],
  declarations: [ CaTypeVoidRevisionReassignment ],
  entryComponents: []
})
class CaTypeVoidRevisionReassignmentModule { }

export { CaTypeVoidRevisionReassignmentModule };
