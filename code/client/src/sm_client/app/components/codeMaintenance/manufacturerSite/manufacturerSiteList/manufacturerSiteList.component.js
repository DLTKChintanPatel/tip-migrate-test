// LINT_TAG 1C2FF711B3140967F28777D6934713B98BF79690B7EC3D802ABB802C3EAC0845
'use strict';
import template from './manufacturerSiteList.html-modified.js';
import controller from './manufacturerSiteList.controller';

let manufacturerSiteListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default manufacturerSiteListComponent;
