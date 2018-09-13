// LINT_TAG 3F77FE9033B2011D112561D18F19AD8C8823052877A9692AD1798A55E9941EE4
'use strict';
import template from './dispositionCodeQuery.html!text';
import controller from './dispositionCodeQuery.controller';

let dispositionCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dispositionCodeQueryComponent;
