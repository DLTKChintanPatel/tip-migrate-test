// LINT_TAG 9CB4A5E47FE6D1E0608997BF30CD898BC770CE322D0A8FAEC23330A4CFBEAD65
'use strict';
import template from './partGroupList.html!text';
import controller from './partGroupList.controller';

let partGroupListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partGroupListComponent;
