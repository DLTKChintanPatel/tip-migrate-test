// LINT_TAG F1D8944DF792D8771DB6B1DFDAB8B3F6CE4370E0363138C8A3B9783E44D089C8
'use strict';
import template from './tmLoginIdRelation.html!text';
import controller from './tmLoginIdRelation.controller';

let tmLoginIdRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmLoginIdRelationComponent;
