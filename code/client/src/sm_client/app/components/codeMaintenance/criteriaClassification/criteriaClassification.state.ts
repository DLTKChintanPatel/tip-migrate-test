'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { CriteriaClassification } from './criteriaClassification.component'

export const CriteriaClassificationState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.criteriaclassification",
  url: "/criteriaclassification",
  component: CriteriaClassification,
  abstract: true
};