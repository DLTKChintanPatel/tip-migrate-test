// LINT_TAG E9C0949C003ED2FB45801554CE046E19B6A73DFAE0F96D1AC97A2D5DD20693AD
'use strict';
import template from './caTypeRelDefectLocation.html-modified.js';
import controller from './caTypeRelDefectLocation.controller';

let caTypeRelDefectLocationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelDefectLocationComponent;