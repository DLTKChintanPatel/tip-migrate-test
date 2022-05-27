import { BrowserModule } from "@angular/platform-browser";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { MachineCodeQueryModule } from './machineCodeQuery/machineCodeQuery.module';

@NgModule({
    imports: [
        BrowserModule,
        MachineCodeQueryModule,
    ],
    entryComponents: [],
})

class MachineCodeModule { }

export { MachineCodeModule };