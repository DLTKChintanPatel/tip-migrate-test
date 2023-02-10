import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { revisionHistoryState } from './revisionHistory.state';
import { RevisionHistory } from './revisionHistory.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';


@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    GridModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        revisionHistoryState
      ]
    }),
  ],
  declarations: [RevisionHistory]
})
class RevisionHistoryModule { }

export { RevisionHistoryModule };
