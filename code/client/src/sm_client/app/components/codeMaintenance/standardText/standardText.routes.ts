import { Routes } from '@angular/router';

export const StandardTextRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import('./standardText.component').then(m => m.StandardText),
        children: [
            {
                path: '',
                redirectTo: 'standardtextquery',
                pathMatch: 'full'
            },
            {
                path: 'standardtextquery',
                loadComponent: () => import('./standardTextQuery/standardTextQuery.component').then(m => m.StandardTextQuery)
            },
            {
                path: 'standardtextlist',
                loadComponent: () => import('./standardTextList/standardTextList.component').then(m => m.StandardTextList)
            },
            {
                path: 'standardtextformview',
                loadComponent: () => import('./standardTextFormView/standardTextFormView.component').then(m => m.StandardTextFormView)
            }
        ]
    }
];
