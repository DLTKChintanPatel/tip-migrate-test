import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { TrainingManagementComponent } from './trainingManagement.component';
import { TmPersonnelMasterComponent } from './tmProcess/tmPersonnelMaster/tmPersonnelMaster.component';
import { TmPersonnelMasterListComponent } from './tmProcess/tmPersonnelMaster/tmPersonnelMasterList/tmPersonnelMasterList.component';

/**
 * Training Management Router configuration
 * 
 * Converted from UI-Router states:
 * - app.trainingmanagement (container)
 * - app.trainingmanagement.tmpersonnelmaster (personnel master container)
 * - app.trainingmanagement.tmpersonnelmaster.tmpersonnelmasterlist (personnel master list)
 * 
 * Migration Status: Phase 1 - Complete
 */
@NgModule({
  imports: [RouterModule.forChild([
    {
      path: '',
      component: TrainingManagementComponent,
      children: [
        {
          path: '',
          redirectTo: 'tmpersonnel-master',
          pathMatch: 'full'
        },
        {
          path: 'tmpersonnel-master',
          component: TmPersonnelMasterComponent,
          children: [
            {
              path: '',
              redirectTo: 'tmpersonnel-master-list',
              pathMatch: 'full'
            },
            {
              path: 'tmpersonnel-master-list',
              component: TmPersonnelMasterListComponent,
              data: { 
                title: 'TM Personnel Master List',
                breadcrumb: 'Personnel Master List'
              }
            }
          ]
        }
      ],
    }
  ])],
  exports: [RouterModule],
})
export class TrainingManagementRoutingModule {
  
  constructor() {
    // console.log('TrainingManagement Angular Router configured - 3 routes migrated from UI-Router');
  }
}