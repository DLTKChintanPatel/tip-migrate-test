// LINT_TAG A975EAD9FB695111B33EBBB60389C252D74D5E11A47058A1605AEA17C65B0F8B
'use strict';
import template from './manufacturerSiteList.html!text';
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
