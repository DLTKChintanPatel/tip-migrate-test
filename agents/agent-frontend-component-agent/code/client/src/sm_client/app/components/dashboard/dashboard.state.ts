import { Ng2StateDeclaration } from "@uirouter/angular";
import { DashboardComponent } from './dashboard.component';

export const dashboardState: Ng2StateDeclaration = {
    name: 'app.dashboard',
    url: '/dashboard',
    component: DashboardComponent,
};