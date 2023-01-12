import { Ng2StateDeclaration } from "@uirouter/angular";
import { TmCourseTemplateList } from "./tmCourseTemplateList.component";

export const tmCourseTemplateListState: Ng2StateDeclaration = {
    name: 'app.tmcoursetemplate.tmcoursetemplatelist',
    url: '/tmcoursetemplatelist',
    component: TmCourseTemplateList
}