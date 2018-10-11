// LINT_TAG F6290E8758EA50DF1EF99AF52296BAF4470C098C9708671C5A61C4BEFD37529D
'use strict';
import template from './customerMaster.html!text';
import controller from './customerMaster.controller';

let customerMasterComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default customerMasterComponent;