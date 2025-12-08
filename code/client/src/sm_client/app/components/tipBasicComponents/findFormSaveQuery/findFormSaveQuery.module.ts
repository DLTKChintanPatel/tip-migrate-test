import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { FindFormSaveQueryComponent  } from './findFormSaveQuery.component';

@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        CommonModule,
        FindFormSaveQueryComponent
    ],
    exports: [
        FindFormSaveQueryComponent
    ],
})
class FindFormSaveQueryModule { }

export { FindFormSaveQueryModule };