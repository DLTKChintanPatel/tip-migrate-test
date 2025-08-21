import { NgModule  } from "@angular/core";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { MaterialExpirationWarningMessagesComponent  } from './materialExpirationWarningMessages.component';

@NgModule({
    imports: [
        GridModule,
        MaterialExpirationWarningMessagesComponent
    ],
    exports: [MaterialExpirationWarningMessagesComponent],
})
class MaterialExpirationWarningMessagesModule{};
export {MaterialExpirationWarningMessagesModule};