import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CritAssetUsageEntryComponent } from './critAssetUageEntry.component';
import { GridModule } from '../../../tipBasicComponents/grid/grid.module';
import { AssetNumberFindFormModule } from '../../findFormAngular/assetNumberFindForm/assetNumberFindForm.module';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [CritAssetUsageEntryComponent],
  imports: [
    CommonModule,
    GridModule,
    FormsModule,
    AssetNumberFindFormModule
  ],
  exports: [
    CritAssetUsageEntryComponent
  ]
})
export class CritAssetUsageEntryModule { }
