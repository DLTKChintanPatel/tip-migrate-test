import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from '@angular/common';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { DxHtmlEditorModule, DxTextBoxModule } from 'devextreme-angular';
import { StandardDispositionFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/standardDispositionFindForm/standardDispositionFindForm.module';
import { TipAttachmentBarModule } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { factoryToDispositionRelationResultState } from './factoryToDispositionRelationResult.state';
import { FactoryToDispositionRelationResult } from './factoryToDispositionRelationResult.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GridModule,
    DxTextBoxModule,
    DxHtmlEditorModule,
    StandardDispositionFindFormModule,
    TipAttachmentBarModule,
    UIRouterModule.forChild({
      states: [
        factoryToDispositionRelationResultState
      ]
    }),
  ],
  declarations: [ FactoryToDispositionRelationResult ]
})
class FactoryToDispositionRelationResultModule { }

export { FactoryToDispositionRelationResultModule };
