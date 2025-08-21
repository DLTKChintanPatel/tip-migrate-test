import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FindFormButtonRowComponent  } from './findFormButtonRow.component';

@NgModule({
    imports: [
        CommonModule
    ],
    declarations: [FindFormButtonRowComponent],
    exports: [
        FindFormButtonRowComponent
    ],
})
class FindFormButtonRowModule { }

export { FindFormButtonRowModule };