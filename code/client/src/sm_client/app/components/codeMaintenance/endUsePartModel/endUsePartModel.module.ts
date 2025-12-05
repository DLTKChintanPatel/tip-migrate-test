import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { EndUsePartModel }  from './endUsePartModel.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { EndUsePartModelQueryModule } from './endUsePartModelQuery/endUsePartModelQuery.module';
import { EndUsePartModelListModule } from './endUsePartModelList/endUsePartModelList.module';
import { EndUsePartModelFormViewModule } from './endUsePartModelFormView/endUsePartModelFormView.module';
import { EndUsePartModelLoginIdRelationModule } from './endUsePartModelLoginIdRelation/endUsePartModelLoginIdRelation.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        EndUsePartModelQueryModule,
        EndUsePartModelListModule,
        EndUsePartModelFormViewModule,
        EndUsePartModelLoginIdRelationModule,
        EndUsePartModel
    ],
})
class EndUsePartModelModule { }

export { EndUsePartModelModule };