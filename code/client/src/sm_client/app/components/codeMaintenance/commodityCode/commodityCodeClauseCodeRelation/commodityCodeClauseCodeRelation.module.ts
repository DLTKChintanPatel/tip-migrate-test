import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { commodityCodeClauseCodeRelationState } from ...;
import { CommodityCodeClauseCodeRelation } from './commodityCodeClauseCodeRelation.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';
import { CommonModule } from '@angular/common';
import { DxHtmlEditorModule } from 'devextreme-angular';
import { TipAttachmentBarModule } from '../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';

@NgModule({
  imports: [
    FormsModule,
    GridModule,
    CommonModule,
    TipAttributeDirectivesModule,
    TipAttachmentBarModule,
    DxHtmlEditorModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [CommodityCodeClauseCodeRelation]
})
class CommodityCodeClauseCodeRelationModule { }

export { CommodityCodeClauseCodeRelationModule };
