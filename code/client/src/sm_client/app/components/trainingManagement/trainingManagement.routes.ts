import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

/**
 * Training Management Routes (Tier 1)
 *
 * Defines routes for the Training Management module and its child sections.
 * Colocated with the trainingManagement component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./trainingManagement.component').then(m => m.TrainingManagementComponent),
    children: [
      {
        path: 'tmjobtype',
        loadChildren: () => import('./tmAdministration/tmCodeMaintenance/tmJobType/tmJobType.routes').then(m => m.TmJobTypeRoutes)
      },
      {
        path: 'tmpersonnelclass',
        loadChildren: () => import('./tmAdministration/tmCodeMaintenance/tmPersonnelClass/tmPersonnelClass.routes').then(m => m.TmPersonnelClassRoutes)
      },
      {
        path: 'tmpersonneltype',
        loadChildren: () => import('./tmAdministration/tmCodeMaintenance/tmPersonnelType/tmPersonnelType.routes').then(m => m.TmPersonnelTypeRoutes)
      },
      {
        path: 'tmjobtoskill',
        loadChildren: () => import('./tmAdministration/tmGeneral/tmJobToSkill/tmJobToSkill.routes').then(m => m.TmJobToSkillRoutes)
      },
      {
        path: 'tmsetup',
        loadChildren: () => import('./tmAdministration/tmSetup/tmSetup.routes').then(m => m.TmSetupRoutes)
      },
      {
        path: 'tmclassscheduling',
        loadChildren: () => import('./tmProcess/tmClassScheduling/tmClassScheduling.routes').then(m => m.TmClassSchedulingRoutes)
      },
      {
        path: 'tmpersonnelmaster',
        loadChildren: () => import('./tmProcess/tmPersonnelMaster/tmPersonnelMaster.routes').then(m => m.TmPersonnelMasterRoutes)
      },
      {
        path: 'tmpersonneltoskillrelation',
        loadChildren: () => import('./tmProcess/tmPersonnelToSkillRelation/tmPersonnelToSkillRelation.routes').then(m => m.TmPersonnelToSkillRelationRoutes)
      },
      {
        path: 'tmskilllevel',
        loadChildren: () => import('./tmProcess/tmSkillLevel/tmSkillLevel.routes').then(m => m.TmSkillLevelRoute)
      },
      {
        path: 'tmreports',
        loadChildren: () => import('./tmReports/tmReports.routes').then(m => m.TmReportsRoutes)
      }
    ]
  }
];

export const TrainingManagementRoutes = applyUnsavedChangesGuard(routes);
