// LINT_TAG 9E33CC89309A7C83E0F618896C51452EF769673F0BC3841F86BFF43F565BB828
'use strict';
import template from './sfeDashboard.html-modified.js';
// import controller from './sfeDashboardState.controller';
import controller from './sfeDashboard.controller';


let sfeDashboardComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sfeDashboardComponent;