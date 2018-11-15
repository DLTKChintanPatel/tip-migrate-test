// LINT_TAG E3342E746ED465519017E138B61C72B5EADECEE188EEDC974763D08CBC680372
'use strict';
import template from './caTypeRelProcessCode.html!text';
import controller from './caTypeRelProcessCode.controller';

let caTypeRelProcessCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelProcessCodeComponent;