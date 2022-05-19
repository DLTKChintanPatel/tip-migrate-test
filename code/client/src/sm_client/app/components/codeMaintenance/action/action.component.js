// LINT_TAG D47C79288123A5717A278CF96D22C6D68B17ED7B622669D252BCA9420C095C43
'use strict';
import template from './action.html-modified.js';
import controller from './actionState.controller';

let actionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default actionComponent;
