'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { TmPersonnelType } from './tmPersonnelType.component'

export const TmPersonnelTypeState: Ng2StateDeclaration = { 
  name: "app.trainingmanagement.tmpersonneltype",
  url: "/tmpersonneltype",
  component: TmPersonnelType,
  abstract: true
};