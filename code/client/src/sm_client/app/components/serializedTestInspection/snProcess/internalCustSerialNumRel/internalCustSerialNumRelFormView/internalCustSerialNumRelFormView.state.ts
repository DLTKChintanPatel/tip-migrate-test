// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import  {InternalCustSerialNumRelFormView} from "./internalCustSerialNumRelFormView.component";

export const InternalCustSerialNumRelFormViewState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
    name: "app.internalcustserialnumrel.internalcustserialnumrelformview",
    url: "/internalcustserialnumrelformview",
    component: InternalCustSerialNumRelFormView,
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'internalcustserialnumrelformview',
//   loadComponent: () => import('./internalcustserialnumrelformview.component').then(m => m.InternalCustSerialNumRelFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/internalcustserialnumrelformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('InternalCustSerialNumRelFormView')]);