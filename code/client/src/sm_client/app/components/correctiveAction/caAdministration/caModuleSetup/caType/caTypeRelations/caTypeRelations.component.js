// LINT_TAG DCD842B15E5F49B9B5FC438E325B68D43F3B4EE415F5D1B93190E2D319D7A957
'use strict';
import template from './caTypeRelations.html!text';
import controller from './caTypeRelations.controller';

let caTypeRelationsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelationsComponent;