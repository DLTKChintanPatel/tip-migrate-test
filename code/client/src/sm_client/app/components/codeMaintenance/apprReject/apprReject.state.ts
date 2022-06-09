'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { ApprReject } from './apprReject.component'

export const ApprRejectState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.apprreject",
  url: "/apprreject",
  component: ApprReject,
  abstract: true
};