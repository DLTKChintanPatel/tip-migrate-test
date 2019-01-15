// LINT_TAG 52795C299DFED470AF043E523AFA92C63FA86476F4D4C9B74A727594F850FBBF
'use strict';
import template from './manufacturerSite.html!text';
import controller from './manufacturerSiteState.controller';

let manufacturerSiteComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default manufacturerSiteComponent;