// LINT_TAG B5537BA63C33640A77FF7F7762FA022031C4B042849517F40EC5FCD721034E73
'use strict';
import template from './assetCriticalitycodeQuery.html-modified.js';
import controller from './assetCriticalitycodeQuery.controller';

let assetCriticalitycodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetCriticalitycodeQueryComponent;
