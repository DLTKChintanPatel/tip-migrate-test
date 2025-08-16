import { Ng2StateDeclaration } from '@uirouter/angular';

export const handheldAssetState: Ng2StateDeclaration = {
  name: 'app',
  abstract: true,
  url: '/app',
  template: '<div ui-view></div>'
};