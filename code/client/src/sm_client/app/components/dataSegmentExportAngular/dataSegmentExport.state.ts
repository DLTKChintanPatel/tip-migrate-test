import { Ng2StateDeclaration } from "@uirouter/angular";
import { DataSegmentExportComponent } from './dataSegmentExport.component';

export const dataSegmentExportState: Ng2StateDeclaration = {
    name: 'app.datasegmentexport',
    url: '/datasegmentexport',
    component: DataSegmentExportComponent,
    abstract: true
};