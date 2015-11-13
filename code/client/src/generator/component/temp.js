import angular from 'angular';
import ngNewRouter from 'angular/router';
import <%= name %>Component from './<%= name %>.component';

let <%= name %>Module = angular.module('<%= name %>', [
	'ngNewRouter'
])
.directive('<%= name %>', <%= name %>Component);

export default <%= name %>Module;
