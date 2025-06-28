import {Ng2StateDeclaration} from "@uirouter/angular";
import {RevisionHistory} from './revisionHistory.component';

export const revisionHistoryState: Ng2StateDeclaration = {
    name: "app.imsetup.revisionhistory",
    url: "/revisionhistory",
    component: RevisionHistory
};