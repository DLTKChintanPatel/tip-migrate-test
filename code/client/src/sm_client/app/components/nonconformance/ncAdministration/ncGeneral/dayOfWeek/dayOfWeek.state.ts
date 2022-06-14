import { Ng2StateDeclaration } from "@uirouter/angular";
import { DayOfWeek } from './dayOfWeek.component';

export const dayOfWeekState: Ng2StateDeclaration = {
    name: 'app.dayofweek',
    url: '/dayofweek',
    component: DayOfWeek,
};