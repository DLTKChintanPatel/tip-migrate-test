import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        
      ]
    }),
  ],
  declarations: [],
  entryComponents: []
})
class CmTypeModule { }

export { CmTypeModule };
