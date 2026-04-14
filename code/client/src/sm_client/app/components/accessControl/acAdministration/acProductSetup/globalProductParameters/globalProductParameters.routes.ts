import { Routes } from '@angular/router';

export const GlobalProductParametersRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./globalProductParameters.component').then(m => m.GlobalProductParametersComponent),
    children: [
      {
        path: '',
        redirectTo: 'globalproductparametersactivation',
        pathMatch: 'full'
      },
      {
        path: 'globalproductparametersactivation',
        loadComponent: () => import('./globalProductParametersActivation/globalProductParametersActivation.component').then(m => m.GlobalProductParametersActivationComponent)
      },
      {
        path: 'globalproductparameterscomment',
        loadComponent: () => import('./globalProductParametersComment/globalProductParametersComment.component').then(m => m.GlobalProductParametersCommentComponent)
      },
      {
        path: 'globalproductparameterscompanysetup',
        loadComponent: () => import('./globalProductParametersCompanySetup/globalProductParametersCompanySetup.component').then(m => m.GlobalProductParametersCompanySetupComponent)
      },
      {
        path: 'globalproductparametersdmviewerlist',
        loadComponent: () => import('./globalProductParametersDmViewerList/globalProductParametersDmViewerList.component').then(m => m.GlobalProductParametersDmViewerListComponent)
      },
      {
        path: 'globalproductparametersdelastatus',
        loadComponent: () => import('./globalProductParametersDelaStatus/globalProductParametersDelaStatus.component').then(m => m.GlobalProductParametersDelaStatusComponent)
      },
      {
        path: 'globalproductparametershistory',
        loadComponent: () => import('./globalProductParametersHistory/globalProductParametersHistory.component').then(m => m.GlobalProductParametersHistoryComponent)
      },
      {
        path: 'globalproductparameterspasswordauthentication',
        loadComponent: () => import('./globalProductParametersPasswordAuthentication/globalProductParametersPasswordAuthentication.component').then(m => m.GlobalProductParametersPasswordAuthenticationComponent),
        children: [
          {
            path: '',
            redirectTo: 'passwordrequirements',
            pathMatch: 'full'
          },
          {
            path: 'passwordrequirements',
            loadComponent: () => import('./globalProductParametersPasswordRequirements/globalProductParametersPasswordRequirements.component').then(m => m.GlobalProductParametersPasswordRequirementsComponent)
          },
          {
            path: 'userauthentication',
            loadComponent: () => import('./globalProductParametersUserAuthentication/globalProductParametersUserAuthentication.component').then(m => m.GlobalProductParametersUserAuthenticationComponent)
          }
        ]
      }
    ]
  }
];
