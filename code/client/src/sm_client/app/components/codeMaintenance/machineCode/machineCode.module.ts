import { BrowserModule } from "@angular/platform-browser";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { MachineCodeQueryModule } from './machineCodeQuery/machineCodeQuery.module';
import { MachineCodeFormViewModule } from './machineCodeFormView/machineCodeFormView.module';
import { MachineCodeListModule } from './machineCodeList/machineCodeList.module';

@NgModule({
    imports: [
        BrowserModule,
        MachineCodeQueryModule,
        MachineCodeFormViewModule,
        MachineCodeListModule,
    ],
    entryComponents: [],
})

class MachineCodeModule { }

export { MachineCodeModule };