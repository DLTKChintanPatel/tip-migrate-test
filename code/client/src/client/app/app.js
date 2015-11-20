import angular from 'angular';
import 'angular-ui-router';
import Common from './common/common';
import Components from './components/components';
import AppComponent from './app.component';

let appModule = angular.module('app', [
	'ui.router',
	Common.name,
	Components.name
])
.directive('app', AppComponent);

export default appModule;
