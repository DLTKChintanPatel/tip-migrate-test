import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { CmTypeRelCaTypeComponent } from './cmTypeRelCaType.component';
import { cmTypeRelCaTypeState } from './cmTypeRelCaType.state';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    UIRouterModule.forChild({
      states: [
        cmTypeRelCaTypeState
      ]
    }),
  ],
  declarations: [CmTypeRelCaTypeComponent],
  entryComponents: []
})
class CmTypeRelCaTypeModule { }

export { CmTypeRelCaTypeModule };
