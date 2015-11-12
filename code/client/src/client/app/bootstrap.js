import * as mainModule from './app.module';

angular.element(document).ready(function () {
  angular.bootstrap(document, [mainModule.name], { strictDi: true });
});
