// LINT_TAG B28ABE32EEA11072B649DD16080A4A0FF2E5B6689ACA2ED32B42B4916401C37B
'use strict';
import template from './commodityCodeQuery.html!text';
import controller from './commodityCodeQuery.controller';

let commodityCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commodityCodeQueryComponent;
