import { Ng2StateDeclaration } from "@uirouter/angular";
import { ClassSchedulingListComponent } from "./classSchedulingList.component";

export const classSchedulingListState: Ng2StateDeclaration = { 
  name: "app.trainingmanagement.tmclassscheduling.classschedulinglist",
  url: "/classschedulinglist",
  component: ClassSchedulingListComponent,
  abstract: true
};