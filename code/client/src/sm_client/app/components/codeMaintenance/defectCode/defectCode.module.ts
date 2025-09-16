import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { DefectCodeQueryModule } from './defectCodeQuery/defectCodeQuery.module';
import { DefectCodeListModule } from './defectCodeList/defectCodeList.module';
import { DefectCodeFormViewModule } from './defectCodeFormView/defectCodeFormView.module';
import { DefectCode }  from './defectCode.component';
import { defectCodeState } from './defectCode.state';
@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                defectCodeState
            ]
        }),
        DefectCodeQueryModule,
        DefectCodeListModule,
        DefectCodeFormViewModule,
        DefectCode
    ],
})
class DefectCodeModule { }

export { DefectCodeModule };
