import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CritAssetUsageEntryComponent } from './critAssetUageEntry.component';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';
import { AssetNumberFindFormModule } from '../../findFormAngular/assetNumberFindForm/assetNumberFindForm.module';
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
  declarations: [CritAssetUsageEntryComponent],
  imports: [
    CommonModule,
    GridModule,
    FormsModule,
    AssetNumberFindFormModule,
    TipAttributeDirectivesModule
  ],
  exports: [
    CritAssetUsageEntryComponent
  ]
})
export class CritAssetUsageEntryModule { }
