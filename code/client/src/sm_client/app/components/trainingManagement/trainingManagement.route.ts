import { Routes } from '@angular/router';

/**
 * Training Management Routes (Tier 1)
 *
 * Defines routes for the Training Management module and its child sections.
 * Colocated with the trainingManagement component for better maintainability.
 */
export const TrainingManagementRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./trainingManagement.component').then(m => m.TrainingManagementComponent),
    children: [
      {
        path: 'tmjobtype',
        loadChildren: () => import('./tmAdministration/tmCodeMaintenance/tmJobType/tmJobType.route').then(m => m.TmJobTypeRoutes)
      },
      {
        path: 'tmpersonnelclass',
        loadChildren: () => import('./tmAdministration/tmCodeMaintenance/tmPersonnelClass/tmPersonnelClass.route').then(m => m.TmPersonnelClassRoutes)
      },
      {
        path: 'tmpersonneltype',
        loadChildren: () => import('./tmAdministration/tmCodeMaintenance/tmPersonnelType/tmPersonnelType.route').then(m => m.TmPersonnelTypeRoutes)
      },
      {
        path: 'tmjobtoskill',
        loadChildren: () => import('./tmAdministration/tmGeneral/tmJobToSkill/tmJobToSkill.route').then(m => m.TmJobToSkillRoutes)
      },
      {
        path: 'tmsetup',
        loadChildren: () => import('./tmAdministration/tmSetup/tmSetup.route').then(m => m.TmSetupRoutes)
      },
      {
        path: 'tmclassscheduling',
        loadChildren: () => import('./tmProcess/tmClassScheduling/tmClassScheduling.route').then(m => m.TmClassSchedulingRoutes)
      },
      {
        path: 'tmpersonnelmaster',
        loadChildren: () => import('./tmProcess/tmPersonnelMaster/tmPersonnelMaster.route').then(m => m.TmPersonnelMasterRoutes)
      },
      {
        path: 'tmpersonneltoskillrelation',
        loadChildren: () => import('./tmProcess/tmPersonnelToSkillRelation/tmPersonnelToSkillRelation.route').then(m => m.TmPersonnelToSkillRelationRoutes)
      },
      {
        path: 'tmskilllevel',
        loadChildren: () => import('./tmProcess/tmSkillLevel/tmSkillLevel.route').then(m => m.TmSkillLevelRoutes)
      },
      {
        path: 'tmreports',
        loadChildren: () => import('./tmReports/tmReports.route').then(m => m.TmReportsRoutes)
      }
    ]
  }
];
