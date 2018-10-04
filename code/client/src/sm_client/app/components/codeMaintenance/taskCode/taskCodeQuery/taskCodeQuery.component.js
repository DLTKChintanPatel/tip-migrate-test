// LINT_TAG 99A6CB092CC6A743A2DCC21BA9A44C505D188A15E23CF16178B78E30180FC9FC
'use strict';
import template from './taskCodeQuery.html!text';
import controller from './taskCodeQuery.controller';

let taskCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default taskCodeQueryComponent;
