import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { commodityCodeClauseCodeRelationState } from './commodityCodeClauseCodeRelation.state';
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
    UIRouterModule.forChild({
      states: [
        commodityCodeClauseCodeRelationState
      ]
    }),
  ],
  declarations: [CommodityCodeClauseCodeRelation]
})
class CommodityCodeClauseCodeRelationModule { }

export { CommodityCodeClauseCodeRelationModule };
