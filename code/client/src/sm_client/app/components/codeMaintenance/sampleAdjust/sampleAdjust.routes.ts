import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import("./sampleAdjust.component").then(m => m.SampleAdjust),
    children: [
      {
        path: "",
        redirectTo: "sampleadjustquery",
        pathMatch: "full"
      },
      {
        path: "sampleadjustquery",
        loadComponent: () => import("./sampleAdjustQuery/sampleAdjustQuery.component").then(m => m.SampleAdjustQuery)
      },
      {
        path: "sampleadjustlist",
        loadComponent: () => import("./sampleAdjustList/sampleAdjustList.component").then(m => m.SampleAdjustList)
      },
      {
        path: "sampleadjustformview",
        loadComponent: () => import("./sampleAdjustFormView/sampleAdjustFormView.component").then(m => m.SampleAdjustFormView)
      }
    ]
  }
];
export const SampleAdjustRoute = applyUnsavedChangesGuard(routes);
