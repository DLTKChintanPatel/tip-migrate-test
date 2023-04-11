import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { AppStateComponent } from "./app-state.component";
import { appState } from "./app.state";
import { UIRouterModule } from "@uirouter/angular";

@NgModule({
    imports: [ 
        CommonModule,
        UIRouterModule.forRoot({
            states: [
                appState
            ]
          }),
    ],
    declarations: [AppStateComponent],
    exports: [
        AppStateComponent
      ]
})
class AppStateModule { }
export { AppStateModule };