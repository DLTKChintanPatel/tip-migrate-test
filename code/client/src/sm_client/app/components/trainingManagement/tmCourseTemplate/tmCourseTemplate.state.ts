import { Ng2StateDeclaration } from "@uirouter/angular";
import {TmCourseTemplate} from './tmCourseTemplate.component';

export const tmCourseTemplateState: Ng2StateDeclaration = {
    name: 'app.tmcoursetemplate',
    url: '/tmcoursetemplate',
    component: TmCourseTemplate,
    abstract: true
};