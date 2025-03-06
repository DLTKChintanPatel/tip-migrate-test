import { Ng2StateDeclaration } from "@uirouter/angular";
import { TmPersonnelClassComponent } from './tmPersonnelClass.component';

export const tmPersonnelClassState: Ng2StateDeclaration = {
    name: "app.trainingmanagement.tmpersonnelclass",
    url: "/tmpersonnelclass",
    component: TmPersonnelClassComponent,
    abstract: true
};