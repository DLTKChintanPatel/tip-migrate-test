// LINT_TAG FC0C41ADA92DB196FBAD4961A52B1463848DD84C1300DDEDACB2BC37F4657406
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