import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { CommonModule } from '@angular/common';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { DxHtmlEditorModule, DxTextBoxModule } from 'devextreme-angular';
import { StandardDispositionFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/standardDispositionFindForm/standardDispositionFindForm.module';
import { TipAttachmentBarModule } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
// MIGRATION: State files will be converted to Angular Router routes
// import { factoryToDispositionRelationResultState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ FactoryToDispositionRelationResult ]
})
class FactoryToDispositionRelationResultModule { }

export { FactoryToDispositionRelationResultModule };
