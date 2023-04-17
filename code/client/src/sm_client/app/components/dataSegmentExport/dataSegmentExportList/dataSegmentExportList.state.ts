import { Ng2StateDeclaration } from "@uirouter/angular";
import { DataSegmentExportListComponent } from "./dataSegmentExportList.component";

export const dataSegmentExportListState: Ng2StateDeclaration = {
    name: 'app.datasegmentexport.datasegmentexportlist',
    url: '/datasegmentexportlist',
    component: DataSegmentExportListComponent
}
